-- Run this in Supabase SQL Editor
create table if not exists vault_folders (id uuid primary key default gen_random_uuid(), name text, count int default 0, created_at timestamptz default now());
create table if not exists vault_items (id uuid primary key default gen_random_uuid(), folder_id uuid references vault_folders(id), title text, date text, type text, created_at timestamptz default now());
create table if not exists scripts (id uuid primary key default gen_random_uuid(), title text, preview text, groups text, price text, media text, sent_7d int default 0, earned_7d text default '-', status text default 'Active', created_at timestamptz default now());
create table if not exists queue_items (id uuid primary key default gen_random_uuid(), date text, time text, caption text, price text, created_at timestamptz default now());
create table if not exists chats (id uuid primary key default gen_random_uuid(), name text, handle text, preview text, time text, amount text, status text, online boolean default false, created_at timestamptz default now());
alter table vault_folders enable row level security;
alter table vault_items enable row level security;
alter table scripts enable row level security;
alter table queue_items enable row level security;
alter table chats enable row level security;
create policy "allow all" on vault_folders for all using (true) with check (true);
create policy "allow all" on vault_items for all using (true) with check (true);
create policy "allow all" on scripts for all using (true) with check (true);
create policy "allow all" on queue_items for all using (true) with check (true);
create policy "allow all" on chats for all using (true) with check (true);
