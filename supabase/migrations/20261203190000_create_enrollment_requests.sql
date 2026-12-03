create table if not exists public.enrollment_requests (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(trim(student_name)) between 2 and 160),
  guardian_name text not null check (char_length(trim(guardian_name)) between 2 and 160),
  phone text not null check (char_length(trim(phone)) between 8 and 30),
  email text,
  grade text not null check (char_length(trim(grade)) between 2 and 80),
  message text not null default '' check (char_length(message) <= 1000),
  status text not null default 'received' check (status in ('received', 'contacted', 'completed')),
  created_at timestamptz not null default now()
);

alter table public.enrollment_requests enable row level security;

drop policy if exists "Public can submit enrollment requests" on public.enrollment_requests;
create policy "Public can submit enrollment requests"
  on public.enrollment_requests
  for insert
  to anon, authenticated
  with check (status = 'received');

drop policy if exists "School admins can read enrollment requests" on public.enrollment_requests;
create policy "School admins can read enrollment requests"
  on public.enrollment_requests
  for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

revoke all on public.enrollment_requests from anon, authenticated;
grant insert on public.enrollment_requests to anon, authenticated;
grant select on public.enrollment_requests to authenticated;
