(function () {
  const types = new Set(["text", "image", "testimonials"]);
  const placements = new Set(["before", "after"]);
  const alignments = new Set(["left", "center"]);
  const defaults = {
    background: "#ffffff",
    text: "#1c2f43",
    accent: "#346990",
    headingSize: 32,
    bodySize: 16,
    spacing: 32,
    alignment: "left"
  };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function color(value, fallback) {
    const candidate = String(value || "").trim();
    return /^#[0-9a-f]{6}$/i.test(candidate) ? candidate : fallback;
  }

  function size(value, minimum, maximum, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.round(Math.min(maximum, Math.max(minimum, number))) : fallback;
  }

  function safeImageUrl(value) {
    const candidate = String(value || "").trim();
    if (/^\/assets\/[a-z0-9/_.-]+$/i.test(candidate)) return candidate;
    try {
      const parsed = new URL(candidate);
      return parsed.protocol === "https:" ? parsed.href : "";
    } catch (error) {
      return "";
    }
  }

  function sanitizeRichHtml(html) {
    const template = document.createElement("template");
    template.innerHTML = String(html || "").slice(0, 30000);
    const allowed = new Set(["P", "DIV", "BR", "STRONG", "B", "EM", "I", "U", "UL", "OL", "LI"]);
    function clean(node) {
      if (node.nodeType === Node.TEXT_NODE) return escapeHtml(node.textContent);
      if (node.nodeType !== Node.ELEMENT_NODE) return "";
      if (["SCRIPT", "STYLE", "SVG", "IFRAME", "OBJECT"].includes(node.tagName)) return "";
      const children = Array.from(node.childNodes).map(clean).join("");
      if (!allowed.has(node.tagName)) return children;
      const tag = { B: "strong", I: "em" }[node.tagName] || node.tagName.toLowerCase();
      return tag === "br" ? "<br>" : `<${tag}>${children}</${tag}>`;
    }
    return Array.from(template.content.childNodes).map(clean).join("");
  }

  function normalizeSection(raw = {}) {
    const type = types.has(raw.type) ? raw.type : "text";
    const rawStyle = raw.style || {};
    return {
      id: /^[a-z0-9-]{8,64}$/i.test(String(raw.id || "")) ? raw.id : crypto.randomUUID(),
      type,
      placement: placements.has(raw.placement) ? raw.placement : "before",
      title: String(raw.title || "").slice(0, 180),
      bodyHtml: sanitizeRichHtml(raw.bodyHtml),
      imageUrl: safeImageUrl(raw.imageUrl),
      imageAlt: String(raw.imageAlt || "").slice(0, 180),
      caption: String(raw.caption || "").slice(0, 300),
      testimonials: Array.isArray(raw.testimonials) ? raw.testimonials.slice(0, 12).map((item) => ({
        quote: String(item.quote || "").slice(0, 1600),
        name: String(item.name || "").slice(0, 120),
        detail: String(item.detail || "").slice(0, 160),
        imageUrl: safeImageUrl(item.imageUrl)
      })).filter((item) => item.quote.trim() || item.name.trim()) : [],
      style: {
        background: color(rawStyle.background, defaults.background),
        text: color(rawStyle.text, defaults.text),
        accent: color(rawStyle.accent, defaults.accent),
        headingSize: size(rawStyle.headingSize, 20, 64, defaults.headingSize),
        bodySize: size(rawStyle.bodySize, 13, 24, defaults.bodySize),
        spacing: size(rawStyle.spacing, 12, 96, defaults.spacing),
        alignment: alignments.has(rawStyle.alignment) ? rawStyle.alignment : defaults.alignment
      }
    };
  }

  function normalizeSections(raw) {
    const sections = Array.isArray(raw) ? raw.slice(0, 30).map(normalizeSection) : [];
    const seen = new Set();
    sections.forEach((section) => {
      if (seen.has(section.id)) section.id = crypto.randomUUID();
      seen.add(section.id);
    });
    return sections;
  }

  function newSection(type) {
    return normalizeSection({
      id: crypto.randomUUID(),
      type,
      title: type === "text" ? "A place to grow" : type === "image" ? "Life at Bright Harbor" : "What our team says",
      bodyHtml: type === "text" ? "<p>Share what makes this opportunity meaningful.</p>" : "",
      testimonials: type === "testimonials" ? [{ quote: "Add a team member quote.", name: "Team member", detail: "Bright Harbor Healthcare", imageUrl: "" }] : []
    });
  }

  function renderSection(raw, index = 0) {
    const section = normalizeSection(raw);
    const style = section.style;
    const inlineStyle = `--section-background:${style.background};--section-text:${style.text};--section-accent:${style.accent};--section-heading:${style.headingSize}px;--section-body:${style.bodySize}px;--section-spacing:${style.spacing}px;text-align:${style.alignment}`;
    const heading = section.title ? `<h2>${escapeHtml(section.title)}</h2>` : "";
    let content = "";
    if (section.type === "text") {
      content = `<div class="job-board-rich-text">${section.bodyHtml}</div>`;
    } else if (section.type === "image") {
      content = section.imageUrl
        ? `<figure><img src="${escapeHtml(section.imageUrl)}" alt="${escapeHtml(section.imageAlt)}" loading="lazy">${section.caption ? `<figcaption>${escapeHtml(section.caption)}</figcaption>` : ""}</figure>`
        : `<p class="job-board-empty-image">Image coming soon</p>`;
    } else {
      const items = section.testimonials;
      if (items.length) {
        const active = items[((index % items.length) + items.length) % items.length];
        content = `<div class="job-board-testimonial" aria-live="polite">
          ${active.imageUrl ? `<img src="${escapeHtml(active.imageUrl)}" alt="" loading="lazy">` : ""}
          <blockquote>“${escapeHtml(active.quote)}”</blockquote>
          <p><strong>${escapeHtml(active.name)}</strong>${active.detail ? `<span>${escapeHtml(active.detail)}</span>` : ""}</p>
        </div>${items.length > 1 ? `<div class="job-board-carousel-controls">
          <button type="button" data-carousel-step="-1" data-carousel-id="${escapeHtml(section.id)}" aria-label="Previous testimonial">←</button>
          <span>${(((index % items.length) + items.length) % items.length) + 1} of ${items.length}</span>
          <button type="button" data-carousel-step="1" data-carousel-id="${escapeHtml(section.id)}" aria-label="Next testimonial">→</button>
        </div>` : ""}`;
      }
    }
    return `<section class="job-board-custom-section" style="${inlineStyle}" data-section-id="${escapeHtml(section.id)}">${heading}${content}</section>`;
  }

  window.BHCPageBuilder = { normalizeSections, newSection, renderSection, sanitizeRichHtml, safeImageUrl, escapeHtml };
})();
