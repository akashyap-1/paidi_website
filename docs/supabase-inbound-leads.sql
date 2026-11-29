-- Optional: let the website's contact form write leads into the CRM's Supabase.
-- This is NOT enabled by default. See the commented adapter in src/lib/submitForm.ts.
--
-- The website would use the public "anon" key, so the policy below must stay
-- insert-only: anonymous visitors can add a row and can never read, change or
-- delete one. Review it with whoever owns the CRM database before running it.

create table if not exists public.inbound_leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 320),
  company     text not null check (char_length(company) between 1 and 200),
  team_size   text check (team_size in ('1–10', '11–30', '31–60', '60+')),
  workflow    text not null check (char_length(workflow) between 1 and 5000),
  heard_from  text check (heard_from is null or char_length(heard_from) <= 500),
  source      text not null default 'website'
);

comment on table public.inbound_leads is 'Messages sent from the PAIDI website contact form.';

alter table public.inbound_leads enable row level security;

-- Start from nothing, then grant exactly one thing.
revoke all on public.inbound_leads from anon;
grant insert on public.inbound_leads to anon;

-- Anonymous visitors may insert. There is deliberately no select, update or
-- delete policy for the anon role, so those operations are refused.
drop policy if exists "website can insert leads" on public.inbound_leads;
create policy "website can insert leads"
  on public.inbound_leads
  for insert
  to anon
  with check (source = 'website');

-- Signed-in CRM users can read leads. Adjust to match the CRM's own roles.
drop policy if exists "crm users can read leads" on public.inbound_leads;
create policy "crm users can read leads"
  on public.inbound_leads
  for select
  to authenticated
  using (true);

create index if not exists inbound_leads_created_at_idx on public.inbound_leads (created_at desc);
