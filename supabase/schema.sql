-- Buildwell enquiries table. Run once in the Supabase SQL editor.
-- The website writes and reads with the service-role key on the server only,
-- so Row Level Security is enabled with no public policies: the anon key can do nothing.

create table if not exists public.enquiries (
  id bigint generated always as identity (start with 1001) primary key,
  type text not null check (type in ('site-visit', 'quote', 'contact', 'vendor', 'brochure')),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'visit scheduled', 'quoted', 'won', 'closed')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_type_status_idx on public.enquiries (type, status);

alter table public.enquiries enable row level security;

-- Only the server (service role) may touch this table through the Data API.
-- Explicit so it works even when "Grant API access to new tables automatically" is off.
revoke all on public.enquiries from anon, authenticated;
grant select, insert, update, delete on public.enquiries to service_role;
