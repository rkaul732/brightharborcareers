-- Saved applications are private to their applicant until submission.
create table if not exists public.application_drafts (
  id uuid primary key default gen_random_uuid(),
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (applicant_id, job_id),
  check (jsonb_typeof(answers) = 'object')
);

drop trigger if exists touch_application_drafts_updated_at on public.application_drafts;
create trigger touch_application_drafts_updated_at before update on public.application_drafts
for each row execute function public.touch_updated_at();

alter table public.application_drafts enable row level security;
revoke all on public.application_drafts from anon, authenticated;
grant select, insert, update, delete on public.application_drafts to authenticated;

drop policy if exists "Applicants read own drafts" on public.application_drafts;
create policy "Applicants read own drafts" on public.application_drafts for select to authenticated
using (applicant_id = (select auth.uid()));

-- Guest resumes remain private; anonymous visitors may upload but cannot list or read files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('guest-application-resumes', 'guest-application-resumes', false, 10485760,
  array['image/png','image/jpeg','application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

drop policy if exists "Guests upload application resumes" on storage.objects;
create policy "Guests upload application resumes" on storage.objects for insert to anon
with check (bucket_id = 'guest-application-resumes' and (storage.foldername(name))[1] = 'guest');
drop policy if exists "HR reads guest application resumes" on storage.objects;
create policy "HR reads guest application resumes" on storage.objects for select to authenticated
using (bucket_id = 'guest-application-resumes' and public.is_hr_user());

drop policy if exists "Guests apply to published jobs" on public.applications;
grant insert on public.applications to anon;
create policy "Guests apply to published jobs" on public.applications for insert to anon
with check (
  applicant_id is null and status = 'new' and score is null and recruiter_id is null
  and email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  and (resume_url is null or resume_url like 'guest-application-resumes/guest/%')
  and exists (select 1 from public.jobs where jobs.id = applications.job_id and jobs.status = 'published')
);
drop policy if exists "Applicants create own drafts" on public.application_drafts;
create policy "Applicants create own drafts" on public.application_drafts for insert to authenticated
with check (applicant_id = (select auth.uid()) and public.current_user_role() = 'applicant');
drop policy if exists "Applicants update own drafts" on public.application_drafts;
create policy "Applicants update own drafts" on public.application_drafts for update to authenticated
using (applicant_id = (select auth.uid()))
with check (applicant_id = (select auth.uid()) and public.current_user_role() = 'applicant');
drop policy if exists "Applicants delete own drafts" on public.application_drafts;
create policy "Applicants delete own drafts" on public.application_drafts for delete to authenticated
using (applicant_id = (select auth.uid()));
