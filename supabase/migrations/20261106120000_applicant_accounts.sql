alter table public.profiles
  add column if not exists first_name text not null default '',
  add column if not exists last_name text not null default '',
  add column if not exists phone text not null default '',
  add column if not exists geographical_area text not null default '',
  add column if not exists resume_path text,
  add column if not exists resume_file_name text,
  add column if not exists resume_mime_type text;

alter table public.applications
  add column if not exists geographical_area text,
  add column if not exists resume_file_name text;

alter table public.profiles drop constraint if exists applicant_resume_own_folder;
alter table public.profiles add constraint applicant_resume_own_folder
  check (resume_path is null or resume_path like id::text || '/%');

create or replace function public.keep_profile_role()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and coalesce(public.current_user_role() = 'admin', false) = false then
    raise exception 'Only an admin may change account roles';
  end if;
  return new;
end;
$$;

drop trigger if exists keep_profile_role on public.profiles;
create trigger keep_profile_role
before update on public.profiles
for each row execute function public.keep_profile_role();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role, first_name, last_name, phone, geographical_area)
  values (
    new.id,
    trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')),
    new.email,
    'applicant',
    trim(coalesce(new.raw_user_meta_data ->> 'first_name', '')),
    trim(coalesce(new.raw_user_meta_data ->> 'last_name', '')),
    trim(coalesce(new.raw_user_meta_data ->> 'phone', '')),
    trim(coalesce(new.raw_user_meta_data ->> 'geographical_area', ''))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'applicant-resumes',
  'applicant-resumes',
  false,
  10485760,
  array[
    'image/png',
    'image/jpeg',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Applicants and HR read resume files" on storage.objects;
create policy "Applicants and HR read resume files"
on storage.objects for select
to authenticated
using (
  bucket_id = 'applicant-resumes'
  and (
    (storage.foldername(name))[1] = (select auth.uid()::text)
    or public.is_hr_user()
  )
);

drop policy if exists "Applicants upload their resume files" on storage.objects;
create policy "Applicants upload their resume files"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'applicant-resumes'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
  and public.current_user_role() = 'applicant'
);

drop policy if exists "Anyone can apply to published jobs" on public.applications;
drop policy if exists "Signed-in applicants apply to published jobs" on public.applications;
create policy "Signed-in applicants apply to published jobs"
on public.applications for insert
to authenticated
with check (
  public.current_user_role() = 'applicant'
  and applicant_id = auth.uid()
  and email = (auth.jwt() ->> 'email')
  and status = 'new'
  and score is null
  and recruiter_id is null
  and (resume_url is null or resume_url like 'applicant-resumes/' || auth.uid()::text || '/%')
  and exists (
    select 1 from public.jobs
    where jobs.id = applications.job_id and jobs.status = 'published'
  )
);
