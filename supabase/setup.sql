create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('provisions','bags','bottles')),
  description text not null default '',
  sizes jsonb not null default '[]',
  in_stock boolean not null default true,
  images text[] not null default '{}',
  added_at timestamptz not null default now()
);

-- Only people listed here can change anything
create table public.admins (user_id uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;
alter table public.products enable row level security;

create function public.is_admin() returns boolean
language sql security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

create policy "anyone can view" on public.products for select using (true);
create policy "admins manage" on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
create policy "admins upload images" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());
