create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  location text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;
grant select, insert, update, delete on public.contacts to anon;

-- DEMONSTRATION ONLY: anyone with the public key can read and change this data.
-- A production app must require sign-in and restrict rows to their owners.
drop policy if exists "demo read" on public.contacts;
drop policy if exists "demo insert" on public.contacts;
drop policy if exists "demo update" on public.contacts;
drop policy if exists "demo delete" on public.contacts;
create policy "demo read" on public.contacts for select to anon using (true);
create policy "demo insert" on public.contacts for insert to anon with check (true);
create policy "demo update" on public.contacts for update to anon using (true) with check (true);
create policy "demo delete" on public.contacts for delete to anon using (true);

-- Sample data, added only when the table is empty
insert into public.contacts (name, email, phone, location, avatar_url)
select * from (values
  ('Anna M. Hines','anna.hines@example.com','(+1) 555-0101','Burr Ridge, Illinois','https://i.pravatar.cc/200?img=47'),
  ('Candice F. Gilmore','candice.gilmore@example.com','(+1) 555-0102','Roselle, Illinois','https://i.pravatar.cc/200?img=45'),
  ('Vanessa R. Davis','vanessa.davis@example.com','(+1) 555-0103','Wann, Oklahoma','https://i.pravatar.cc/200?img=44'),
  ('Judith H. Fritsche','judith.fritsche@example.com','(+1) 555-0104','Sullivan, Kentucky','https://i.pravatar.cc/200?img=32'),
  ('Peter T. Smith','peter.smith@example.com','(+1) 555-0105','Yreka, California','https://i.pravatar.cc/200?img=12'),
  ('Emmanuel J. Delcid','emmanuel.delcid@example.com','(+1) 555-0106','Atlanta, Georgia','https://i.pravatar.cc/200?img=13'),
  ('William J. Cook','william.cook@example.com','(+1) 555-0107','Rosenberg, Texas','https://i.pravatar.cc/200?img=14'),
  ('Martin R. Peters','martin.peters@example.com','(+1) 555-0108','Youngstown, Ohio','https://i.pravatar.cc/200?img=15')
) as sample
where not exists (select 1 from public.contacts);
