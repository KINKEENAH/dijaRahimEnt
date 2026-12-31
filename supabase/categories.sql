create table public.categories (
  id text primary key,
  name text not null,
  note text not null default '',
  image text,
  created_at timestamptz not null default now()
);

insert into public.categories (id, name, note, image) values
  ('provisions', 'Provisions', 'Everyday essentials', '/images/provisions.jpg'),
  ('bags', 'Packaging bags', 'All sizes', '/images/bags.jpg'),
  ('bottles', 'Packaging bottles', 'All sizes', '/images/bottles.jpg');

alter table public.categories enable row level security;
grant select on public.categories to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
create policy "anyone can view" on public.categories for select using (true);
create policy "admins manage" on public.categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

alter table public.products drop constraint if exists products_category_check;
alter table public.products add constraint products_category_fkey
  foreign key (category) references public.categories (id);
