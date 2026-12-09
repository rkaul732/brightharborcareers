-- Only explicitly promoted admin accounts can publish job board page sections.
alter table public.profiles
  add column if not exists is_super_admin boolean not null default false;

create or replace function public.protect_super_admin_flag()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' and new.is_super_admin then
    raise exception 'Super admin access is managed outside user sessions';
  end if;
  if tg_op = 'UPDATE' and new.is_super_admin is distinct from old.is_super_admin then
    raise exception 'Super admin access is managed outside user sessions';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_super_admin_flag on public.profiles;
create trigger protect_super_admin_flag
before insert or update on public.profiles
for each row execute function public.protect_super_admin_flag();

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select role = 'admin' and is_super_admin
    from public.profiles where id = auth.uid()
  ), false)
$$;

create table if not exists public.job_board_layouts (
  id text primary key default 'default' check (id = 'default'),
  sections jsonb not null default '[]'::jsonb check (jsonb_typeof(sections) = 'array'),
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

grant select on public.job_board_layouts to anon, authenticated;
grant update on public.job_board_layouts to authenticated;

insert into public.job_board_layouts (id, sections)
values ('default', '[]'::jsonb)
on conflict (id) do nothing;

drop trigger if exists touch_job_board_layouts_updated_at on public.job_board_layouts;
create trigger touch_job_board_layouts_updated_at
before update on public.job_board_layouts
for each row execute function public.touch_updated_at();

alter table public.job_board_layouts enable row level security;

drop policy if exists "Public reads published job board layout" on public.job_board_layouts;
create policy "Public reads published job board layout"
on public.job_board_layouts for select
to anon, authenticated
using (true);

drop policy if exists "Super admins publish job board layout" on public.job_board_layouts;
create policy "Super admins publish job board layout"
on public.job_board_layouts for update
to authenticated
using (public.is_super_admin())
with check (public.is_super_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'job-board-media', 'job-board-media', true, 5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Super admins upload job board images" on storage.objects;
create policy "Super admins upload job board images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'job-board-media' and public.is_super_admin());
