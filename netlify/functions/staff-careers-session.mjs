import { randomBytes } from "node:crypto";
import { json, requiredServerEnv, supabaseRequest } from "./_lib.mjs";

const hiringTeamEmails = new Set([
  "rkaul@brightharbor.org",
  "kwolf@brightharbor.org",
  "jmwoodward@brightharbor.org"
]);

function bearerToken(event) {
  const header = Object.entries(event.headers || {}).find(([name]) => name.toLowerCase() === "authorization")?.[1] || "";
  return header.replace(/^Bearer\s+/i, "").trim();
}

async function readResponse(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error_description || body.msg || body.message || "Authentication service unavailable.");
  return body;
}

export async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Use POST." });
  const purpose = (() => {
    try { return JSON.parse(event.body || "{}").purpose; }
    catch { return ""; }
  })();
  if (purpose !== "applicant" && purpose !== "hiring") return json(400, { error: "Choose an account type." });

  const token = bearerToken(event);
  if (!token) return json(401, { error: "Sign in with your Staffing account first." });
  const { missing, values } = requiredServerEnv();
  const staffingUrl = "https://oujsnvrmvxnwlbnusbfp.supabase.co";
  const staffingKey = "sb_publishable_JRD9jTKQzMTFutVzLpsraQ_aC3Gw-Pe";
  const careersKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
  if (missing.length || !staffingUrl || !staffingKey || !careersKey) {
    return json(503, { error: "Shared staff sign-in is not configured yet." });
  }

  try {
    const staffResponse = await fetch(`${staffingUrl}/auth/v1/user`, {
      headers: { apikey: staffingKey, Authorization: `Bearer ${token}` }
    });
    if (!staffResponse.ok) return json(401, { error: "Your Staffing session has expired. Sign in again." });
    const staff = await staffResponse.json();
    const email = String(staff.email || "").toLowerCase();
    if (!staff.id || !email || !staff.email_confirmed_at) return json(403, { error: "Verify your Staffing email before continuing." });

    const passwordStatusResponse = await fetch(`${staffingUrl}/rest/v1/rpc/staff_portal_password_reset_required`, {
      method: "POST",
      headers: { apikey: staffingKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: "{}"
    });
    if (!passwordStatusResponse.ok) throw new Error("Staff password status could not be verified.");
    if (await passwordStatusResponse.json() === true) {
      return json(409, { error: "Change your temporary password at https://brightharborstaffportal.netlify.app/ before continuing." });
    }

    const staffProfileResponse = await fetch(`${staffingUrl}/rest/v1/users?id=eq.${encodeURIComponent(staff.id)}&select=id,email,full_name,role&limit=1`, {
      headers: { apikey: staffingKey, Authorization: `Bearer ${token}` }
    });
    if (!staffProfileResponse.ok) return json(403, { error: "A Staffing profile is required." });
    const [staffProfile] = await staffProfileResponse.json();
    if (!staffProfile || String(staffProfile.email || "").toLowerCase() !== email) {
      return json(403, { error: "A Staffing profile is required." });
    }
    if (purpose === "hiring" && (!hiringTeamEmails.has(email) || staffProfile.role !== "admin")) {
      return json(403, { error: "This Staffing account does not have Hiring Team access." });
    }

    const profilePath = `/rest/v1/profiles?email=eq.${encodeURIComponent(email)}&select=id,email,role&limit=1`;
    let [profile] = await supabaseRequest(profilePath);
    if (!profile) {
      await supabaseRequest("/auth/v1/admin/users", {
        method: "POST",
        body: JSON.stringify({
          email,
          password: randomBytes(36).toString("base64url"),
          email_confirm: true,
          user_metadata: { full_name: String(staffProfile.full_name || "").trim() }
        })
      });
      [profile] = await supabaseRequest(profilePath);
    }
    if (!profile) throw new Error("Careers profile could not be created.");
    if (purpose === "hiring" && profile.role !== "admin") {
      await supabaseRequest(`/rest/v1/profiles?id=eq.${encodeURIComponent(profile.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ role: "admin", full_name: String(staffProfile.full_name || "").trim() })
      });
      profile.role = "admin";
    }
    if (purpose === "applicant" && profile.role !== "applicant") {
      return json(403, { error: "This account uses Hiring Team sign in. Contact HR if you need an applicant profile." });
    }

    const link = await supabaseRequest("/auth/v1/admin/generate_link", {
      method: "POST",
      body: JSON.stringify({ type: "magiclink", email })
    });
    if (!link.hashed_token) throw new Error("Careers session could not be created.");
    const session = await readResponse(await fetch(`${values.supabaseUrl}/auth/v1/verify`, {
      method: "POST",
      headers: { apikey: careersKey, "Content-Type": "application/json" },
      body: JSON.stringify({ type: "magiclink", token_hash: link.hashed_token })
    }));
    if (session.user?.id !== profile.id || String(session.user?.email || "").toLowerCase() !== email) {
      throw new Error("Careers session did not match the verified Staffing account.");
    }
    return json(200, {
      access_token: session.access_token,
      refresh_token: session.refresh_token,
      user: { id: session.user.id, email },
      role: profile.role,
      expires_at: session.expires_at || null
    }, { "Cache-Control": "no-store" });
  } catch (error) {
    console.error("Staff Careers session exchange failed:", error);
    return json(503, { error: "Shared sign-in is temporarily unavailable. Please try again." });
  }
}
