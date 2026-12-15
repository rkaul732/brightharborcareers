# Bright Harbor Careers

Bright Harbor Careers is a dual-sided applicant tracking system for applicants and HR teams.

- Applicants can browse an image-led job board, filter roles, view full job descriptions, and submit applications.
- Applicants can create accounts, save contact details and a private uploaded resume, then use their profiles when applying.
- Staff can sign in with their Bright Harbor Staffing credentials, change a temporary password, and select their programs and primary program in a staff-only profile area.
- Internal applicants verify their Staffing account before their Careers applicant profile is created. Rebecca Kaul, Kim Wolf, and Judy Woodward use Staffing credentials for Hiring Team sign in.
- Visitors first choose between Applicant and Hiring Team.
- HR users land on a Home page with their profile, assigned jobs, to-do items, and recent communication activity.
- Recruiters can create focused jobs with Published, Draft, Internal, or Confidential status, plus salary ranges, sectioned descriptions, SEO keywords, and pipeline tracking.
- Job creation is split into Description, Application, Team Members, and Workflow sections.
- Application fields can be marked Mandatory, Optional, or Not required.
- Hiring managers can review candidates and advance interview-stage applicants.
- Admins can edit the public job board header, manage agency departments and subdepartments, and configure reusable workflows from a left-side system configuration menu.
- Admins can manage email templates, template types, merge fields, sender accounts, and automated communication rules.
- Onboarding supports hired candidates with a dual HR and new-employee interface, demographic details, document checklists, upload scanning, and HR document review actions.
- Recruiters can view candidate communication history, send manual emails, and resend previous messages.
- HR users navigate Jobs, Candidates, and Reports from the top header, with Settings and profile editing in the profile menu.
- Hiring-team users without accounts can request access for HR approval.
- Supabase stores jobs, applications, notes, scorecards, communication logs, activity, and role profiles.
- Netlify hosts the site, runs email functions, and GitHub stores the source.

## What You Need

Before going live, create accounts or projects for:

- GitHub
- Netlify
- Supabase

You can preview the app locally without Supabase. In that mode, it uses built-in demo jobs and demo applicants.

## Project Structure

```text
public/
  index.html          App shell
  styles.css          Responsive interface styling
  app.js              Applicant portal, HR workspace, Supabase REST/Auth hooks
  env.js              Empty local placeholder
  assets/             Brand and job board images
scripts/
  build.mjs           Creates Netlify-ready dist/ output
  dev-server.mjs      Runs local static preview
  load-env.mjs        Loads local .env values
  validate.mjs        Checks required ATS files and core features
supabase/
  migrations/         Database schema and row-level security policies
docs/
  architecture.md     Product and data model overview
  supabase-setup.md   Supabase setup notes
netlify.toml          Netlify build, redirects, and headers
netlify/functions/    Account request, approval, and communication email endpoints
```

## 1. Run The App Locally

Open Terminal and first move into the project folder:

```bash
cd "/Users/rebeccakaul/Documents/Bright Harbor Careers"
```

Then start the app:

```bash
npm run dev
```

If Terminal shows this prompt before you run `npm run dev`, you are in the right place:

```text
rebeccakaul@Rebeccas-MacBook-Air Bright Harbor Careers %
```

If Terminal shows `~ %`, you are still in your home folder. Run the `cd` command above first.

Open the printed URL, usually:

```text
http://localhost:5173
```

Without Supabase credentials, the app runs in demo mode. You can browse jobs, create local demo jobs, view candidates, review reports, and move candidates through the pipeline. Applicant account creation and job applications require Supabase and an HTTP local or deployed URL.

## 2. Validate And Build Locally

Run these before pushing or deploying:

```bash
npm run validate
npm run build
```

The production build is written to:

```text
dist/
```

Netlify publishes that `dist/` folder.

## 3. Create The Supabase Database

1. Open Supabase and create a new project.
2. Go to the SQL editor.
3. Open each migration file in `supabase/migrations/` in filename order:

```text
supabase/migrations/20260729160000_bright_harbor_careers.sql
supabase/migrations/20260730170000_job_board_settings.sql
supabase/migrations/20260730183000_departments.sql
supabase/migrations/20260730190000_profile_avatar.sql
supabase/migrations/20260730200000_pipeline_settings.sql
supabase/migrations/20260730210000_job_content_sections.sql
supabase/migrations/20260731120000_communications.sql
supabase/migrations/20260731130000_workflows.sql
supabase/migrations/20260731133000_application_requirement_levels.sql
supabase/migrations/20260731140000_job_status_options.sql
supabase/migrations/20260731150000_communication_template_type.sql
supabase/migrations/20260803120000_onboarding.sql
supabase/migrations/20260804120000_workflow_department_access.sql
supabase/migrations/20261106120000_applicant_accounts.sql
supabase/migrations/20261109120000_job_board_page_builder.sql
supabase/migrations/20261120120000_applicant_application_drafts.sql
```

4. Paste and run each file in Supabase before moving to the next one.

The November 20 application migration adds private saved drafts and a private resume bucket for applicants who choose to apply without an account. Signed-in applicants can open **My Applications** to review submissions and continue drafts. Guest submissions cannot appear in an account unless they are linked to one later.

To enable the page editor, run the final migration above. Then promote one existing HR admin from the Supabase SQL Editor (replace the email with that admin's address):

```sql
update public.profiles
set is_super_admin = true
where id in (select id from auth.users where email = 'admin@example.com')
  and role = 'admin';
```

Sign out and back in. Open **HR → Settings** and scroll to **Job listing page editor**. The editor supports text formatting, images, testimonial carousels, colors, type sizes, spacing, placement above or below jobs, preview, and publishing. Uploaded images are stored in the public `job-board-media` bucket; only promoted super admins can upload or publish.

This creates:

- `profiles`
- `jobs`
- `applications`
- `application_notes`
- `scorecards`
- `activity_events`
- `account_requests`
- `job_board_settings`
- `departments`
- `pipeline_settings`
- `workflows`
- profile avatar URLs
- salary ranges, job description sections, benefits, and SEO keywords for jobs
- application requirement levels and team assignments for jobs
- communication templates, sender accounts, automation rules, queued emails, and sent/failed communication logs
- onboarding records, uploaded onboarding document records, and a private onboarding document storage bucket
- department access controls for reusable workflows
- applicant profile fields, a private resume storage bucket, and signed-in application rules
- HR role types for `recruiter`, `hiring_manager`, and `admin`
- row-level security policies

Important: use the Supabase `anon` key in this app, not the `service_role` key. The `service_role` key must stay private and should never be exposed in browser code or Netlify public builds.

## 4. Add Supabase Environment Variables

There are two places to add Supabase environment variables:

- Locally, add them to a `.env` file in this project folder.
- In production, add them to Netlify environment variables.

For local setup, create this file:

```text
/Users/rebeccakaul/Documents/Bright Harbor Careers/.env
```

Put this inside it, using your real Supabase values:

```text
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-public-anon-key
STAFFING_SUPABASE_URL=https://your-staffing-project-ref.supabase.co
STAFFING_SUPABASE_ANON_KEY=your-staffing-public-anon-key
```

You can find these in Supabase under Project Settings, then API:

- `SUPABASE_URL` is the Project URL.
- `SUPABASE_ANON_KEY` is the public anon key.
- Staff sign in through the Bright Harbor Staffing Supabase Auth project across Staffing, the Staff Portal, Awards, and Careers. Temporary passwords are changed at https://brightharborstaffportal.netlify.app/ before Careers grants access. Staff still sign in separately on each site.
- The `staff-careers-session` Netlify function verifies a Staffing session and issues a Careers session for internal applicants and the three named hiring-team members. It requires `SUPABASE_SERVICE_ROLE_KEY` on the server; never put that key in `public/env.js` or browser code.

Do not use the `service_role` key in this app.

To test hiring-team account requests locally, also add the server-only values:

```text
SUPABASE_SERVICE_ROLE_KEY=your-private-service-role-key
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM=Bright Harbor Careers <hr@brightharbor.org>
HR_APPROVAL_EMAIL=hr@brightharbor.org
SITE_URL=http://localhost:5173
```

Important:

- `SUPABASE_ANON_KEY` is safe for the browser.
- `SUPABASE_SERVICE_ROLE_KEY` is private and must only be used in Netlify functions or local `.env`.
- `RESEND_API_KEY` is used by account-request and candidate communication email functions.

After adding or changing `.env`, stop the local preview and start it again:

```bash
npm run dev
```

## 5. Enable HR Sign-In And Account Requests

Bright Harbor Careers uses Supabase username-and-password sign-in for HR sessions. The username is the approved user's work email address.

In Supabase:

1. Go to Authentication.
2. Make sure the Email provider is enabled.
3. Make sure email-and-password sign-in is allowed.
4. Add your local and production URLs to the allowed redirect URLs so Supabase invites and password recovery links return to the correct site.

For Hiring Team password resets, add these exact redirect URLs in **Supabase → Authentication → URL Configuration** (use your real production domain):

```text
http://localhost:5173/?auth=recovery
https://your-careers-domain.example/?auth=recovery
```

In **Authentication → Emails → Reset password**, the reset button should link to `{{ .ConfirmationURL }}`. After updating the site, request a fresh reset email; links sent before this change still point to the old login route.

For local development, add:

```text
http://localhost:5173
```

After Netlify is deployed, also add your Netlify URL, for example:

```text
https://bright-harbor-careers.netlify.app
```

Hiring-team account requests are emailed to:

```text
hr@brightharbor.org
```

The email contains two links:

- Approve request
- Deny request

Approving a request marks it approved in Supabase and attempts to send the requester a Supabase invite so they can set a password.

### Applicant accounts and resumes

Run `supabase/migrations/20261106120000_applicant_accounts.sql` after the earlier migrations. In Supabase Authentication, allow new email-and-password sign-ups and configure email confirmation. Add these exact applicant confirmation redirects to the Auth redirect allow list, using your actual production domain:

```text
http://localhost:5173/?auth=applicant
https://your-careers-domain.example/?auth=applicant
```

Applicants open the job board, choose **Sign in or create account**, and register with their name, email, phone, general area, and a password. After confirming email, they sign in and upload a PNG, JPEG, DOC, DOCX, or PDF resume (up to 10 MB) on their profile. Files are stored in the private `applicant-resumes` bucket; only the applicant and HR roles can read them. Applying to a job requires an applicant session and uses the saved profile. Jobs that require a resume prompt the applicant to upload one first. HR can download the saved application resume from the candidate overview.

Open the site through `npm run dev` or the deployed URL for accounts. Opening `public/index.html` directly as a `file://` page cannot use the Supabase account flow.

## 6. Set Up Workflows

After running the workflows migration, sign in as an `admin` and open:

```text
Hiring Team -> profile icon -> Settings -> Workflows
```

Admins can create reusable workflows with custom labels for the five hiring stages, including `Hired`. Workflows are the main place to configure pipelines. After saving a workflow, choose which parent departments can use it, or allow all departments. Job creators select from the workflows available to the job's department from the Workflow section while creating a job.

The Create Job screen is divided into:

- Description
- Application
- Team Members
- Workflow

In the Application section, each category can be set to:

- Mandatory
- Optional
- Not required

Mandatory fields appear on the applicant form and must be completed. Optional fields appear but are not required. Not required fields are hidden from applicants.

## 7. Set Up Communications

After running the communications migration, sign in as an `admin` and open:

```text
Hiring Team -> profile icon -> Settings -> Communications
```

Admins can create templates, categorize them by template type, add merge fields such as `{{candidate_name}}`, `{{candidate_first_name}}`, `{{candidate_last_name}}`, and `{{job_title}}`, preview messages, send test emails, and attach templates to automation rules.

Built-in automation support includes:

- candidate applies
- candidate imported
- candidate moved to a pipeline stage
- candidate rejected, withdrawn, hired, or archived
- interview scheduled, rescheduled, or canceled
- offer created, sent, accepted, or declined

The current app automatically fires rules when:

- an applicant submits an application
- a hiring-team user moves a candidate into another pipeline stage

The Netlify function `run-communication-automations` finds matching rules and writes each automated email to the candidate communication history.

Delayed emails are stored in `communication_events` with a `queued` status and a `send_after` time. The Netlify scheduled function `process-communication-queue` checks that queue every 15 minutes and sends due emails.

## 8. Use Onboarding

Move a candidate to the `Hired` stage from the Reports pipeline to make them available in Onboarding.

- New employees can open `Onboarding`, review their welcome message and demographic details, and upload onboarding document packets.
- Uploaded files are scanned for required sheet indicators such as Form I-9, W-4, direct deposit, identification, licenses, and background authorization.
- HR users can open `Hiring Team -> Onboarding` to assign the new hire into the organizational hierarchy and view, save, or print uploaded documents.
- In live Supabase mode, HR onboarding assignments save to `onboarding_records`, document metadata saves to `onboarding_documents`, and stored files use the private `onboarding-documents` bucket from the onboarding migration.

### Outlook And DNS

The app is ready to send from Bright Harbor email addresses once your domain is verified with the email provider.

For the current Resend setup:

1. Create or open your Resend account.
2. Add the sending domain, such as `brightharbor.org`.
3. Ask IT to add the DNS records Resend provides. These usually include DKIM records and may include SPF or return-path records.
4. After the domain is verified, set `EMAIL_FROM` in Netlify, for example:

```text
Bright Harbor Careers <hr@brightharbor.org>
```

If your company later wants direct Microsoft Outlook / Microsoft 365 sending instead of Resend, the modular sending function can be updated to use Microsoft Graph without redesigning the template, automation, or candidate history screens.

## 9. Create Your First HR User

1. In Supabase, go to Authentication, then Users.
2. Add your first HR user with their work email.
3. Set a password, or send an invite so the user can set one.
4. Open that user in Supabase Authentication.
5. Copy the user ID.
6. Run this SQL with your real user ID and email:

```sql
update public.profiles
set
  full_name = 'Your Name',
  email = 'you@example.com',
  role = 'admin',
  title = 'HR Admin',
  department = 'People Operations'
where id = 'YOUR-SUPABASE-AUTH-USER-ID';
```

Use one of these roles:

```text
recruiter
hiring_manager
admin
```

After that, sign in from the Hiring Team login screen with the work email as the username and the password for that Supabase user. Admin and recruiter users can create jobs and publish roles. Hiring managers can review candidates.

## 10. Run Locally With Supabase

If you already created `.env`, start the app normally:

```bash
npm run dev
```

You can also pass values directly in Terminal instead of using `.env`:

```bash
SUPABASE_URL="https://your-project-ref.supabase.co" \
SUPABASE_ANON_KEY="your-public-anon-key" \
npm run dev
```

Then open:

```text
http://localhost:5173
```

The applicant side will read published jobs from Supabase. The HR side can write to Supabase after an HR user signs in and has the right role in `public.profiles`.

## 11. Push To GitHub

If this folder is not already a Git repository:

```bash
git init -b main
git add .
git commit -m "Initial Bright Harbor Careers ATS"
```

Create a new GitHub repository named something like:

```text
bright-harbor-careers
```

Then connect and push:

```bash
git remote add origin https://github.com/YOUR-USER/bright-harbor-careers.git
git push -u origin main
```

Run `npm run validate` and `npm run build` locally before pushing changes.

## 12. Deploy With Netlify

In Netlify:

1. Create a new site from Git.
2. Select the GitHub repository.
3. Use these build settings:

```text
Build command: npm run build
Publish directory: dist
Node version: 20
```

4. Add these environment variables in Netlify under Site configuration, then Environment variables:

```text
SUPABASE_URL
SUPABASE_ANON_KEY
STAFFING_SUPABASE_URL
STAFFING_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
EMAIL_FROM
HR_APPROVAL_EMAIL
SITE_URL
```

Use `hr@brightharbor.org` for `HR_APPROVAL_EMAIL`. Use your deployed Netlify URL for `SITE_URL`.

5. Deploy the site.
6. Copy the Netlify URL.
7. Add that URL to Supabase Auth redirect URLs.

After deployment, applicants can use the public careers site and HR users can sign in through the HR workspace.

## 13. Add Your First Live Job

Once your HR user is an `admin` or `recruiter`:

1. Open the Netlify site.
2. Go to HR workspace.
3. Sign in with your username and password.
4. Create a job.
5. Set the job status to `Published` when it should appear publicly. Use `Draft`, `Internal`, or `Confidential` for HR-only jobs.
6. Return to Applicant portal and confirm the job appears.

## Troubleshooting

If the applicant portal only shows demo jobs:

- Confirm `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set in Netlify.
- For local preview, confirm they are set in `/Users/rebeccakaul/Documents/Bright Harbor Careers/.env`.
- Confirm at least one job has `status = 'published'`.
- Confirm the job is not set to `draft`, `internal`, or `confidential`, because those statuses stay off the applicant-facing job board.
- Restart `npm run dev` after changing local `.env`.
- Redeploy Netlify after changing Netlify environment variables.

If the browser says it cannot connect to `localhost:5173`:

- Make sure Terminal is in the project folder:

```bash
cd "/Users/rebeccakaul/Documents/Bright Harbor Careers"
```

- Start the preview again:

```bash
npm run dev
```

- Keep that Terminal window open while you use the preview.
- Open or refresh `http://localhost:5173`.

If HR job creation does not save:

- Confirm the HR user is signed in.
- Confirm the user has a `public.profiles` row.
- Confirm `public.profiles.role` is `recruiter` or `admin`.
- Confirm the Supabase migration ran successfully.

If HR sign-in works but HR actions still fail:

- Confirm your Netlify URL is listed in Supabase Auth redirect URLs.
- Confirm you used the Supabase anon key, not the service role key.
- Sign out, then sign in again with the approved user's username and password.

If a Supabase invite or account-request email does not arrive:

- Confirm the email address was typed correctly.
- Check spam, junk, promotions, and quarantine folders.
- If the message says `Missing server environment variables: SUPABASE_SERVICE_ROLE_KEY`, add `SUPABASE_SERVICE_ROLE_KEY` in Netlify under Site configuration, then Environment variables. For local preview, add it to `/Users/rebeccakaul/Documents/Bright Harbor Careers/.env`.
- Find `SUPABASE_SERVICE_ROLE_KEY` in Supabase under Project Settings, then API. Use the private service role key only for Netlify functions or local `.env`; never put it in `public/env.js` or browser code.
- In Supabase, go to Authentication, then Logs, and look for the email attempt.
- In Supabase, go to Authentication, then URL Configuration, and add `http://localhost:5173` and your Netlify URL to the redirect URLs.
- In Supabase, go to Authentication, then Providers, and confirm Email is enabled.
- Confirm `RESEND_API_KEY`, `EMAIL_FROM`, and `HR_APPROVAL_EMAIL` are also set if the missing email is an account request to HR.
- Wait a few minutes before retrying; email sending can be rate-limited.

If candidate emails do not send:

- Confirm `RESEND_API_KEY`, `EMAIL_FROM`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` are set in Netlify.
- Confirm your Resend sending domain has been verified through DNS.
- Confirm the user sending the email is signed in as `recruiter`, `hiring_manager`, or `admin`.
- Open the candidate profile Communications tab and check whether the message is `queued`, `sent`, or `failed`.
- For delayed emails, wait for the Netlify scheduled function to run or trigger `/.netlify/functions/process-communication-queue` manually while testing.

## Useful Commands

```bash
npm run dev       # local preview
npm run validate  # check required app pieces
npm run build     # create dist/ for Netlify
```
