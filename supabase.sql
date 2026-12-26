create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 80),
  phone text not null check (char_length(phone) <= 30),
  email text not null check (char_length(email) <= 120),
  service text check (char_length(service) <= 50),
  message text not null check (char_length(message) <= 2000)
);
alter table public.leads enable row level security;
grant insert on public.leads to anon;
-- Visitors can send messages but cannot read them
create policy "visitors can send" on public.leads for insert to anon with check (true);
