-- ============================================================================
-- Mohamed Nazeh Portfolio — Testimonials Database Schema & RLS Policies
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 100),
  email text not null check (char_length(trim(email)) between 5 and 150),
  message text not null check (char_length(trim(message)) between 10 and 1000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

-- Enable Row Level Security
alter table public.testimonials enable row level security;

-- 1. Visitors (anon) can ONLY insert new testimonials with status = 'pending'
drop policy if exists "Allow public testimonial submission as pending" on public.testimonials;
create policy "Allow public testimonial submission as pending"
  on public.testimonials
  for insert
  to anon, authenticated
  with check (status = 'pending');

-- 2. Only the authenticated administrator can view all rows (including emails & pending/rejected)
drop policy if exists "Admin can read all testimonials" on public.testimonials;
create policy "Admin can read all testimonials"
  on public.testimonials
  for select
  to authenticated
  using ((auth.jwt() ->> 'email') = 'mohamednazehelkholy@gmail.com');

-- 3. Only the authenticated administrator can approve or reject testimonials
drop policy if exists "Admin can update testimonial status" on public.testimonials;
create policy "Admin can update testimonial status"
  on public.testimonials
  for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'mohamednazehelkholy@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'mohamednazehelkholy@gmail.com');

-- 4. Only the authenticated administrator can delete testimonials
drop policy if exists "Admin can delete testimonials" on public.testimonials;
create policy "Admin can delete testimonials"
  on public.testimonials
  for delete
  to authenticated
  using ((auth.jwt() ->> 'email') = 'mohamednazehelkholy@gmail.com');

-- 5. Public read-only view exposing ONLY approved testimonials (no visitor emails leaked)
create or replace view public.public_testimonials as
  select
    id,
    full_name,
    message,
    created_at
  from public.testimonials
  where status = 'approved';

revoke all on public.public_testimonials from public;
grant select on public.public_testimonials to anon, authenticated;
