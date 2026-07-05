create extension if not exists "uuid-ossp";

create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid null references auth.users(id) on delete set null,
  full_name text not null,
  phone_number text not null,
  delivery_address text not null,
  geo_location text null,
  notes text null,
  allergy_notes text null,
  status text not null default 'pending',
  total_amount integer not null default 0,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text null,
  phone_number text null,
  favorite_items jsonb not null default '[]'::jsonb,
  saved_addresses jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.user_profiles enable row level security;

create policy if not exists "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id or user_id is null);

create policy if not exists "Users can insert their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id or user_id is null);

create policy if not exists "Users can update their own orders"
  on public.orders for update
  using (auth.uid() = user_id or user_id is null);

create policy if not exists "Users can manage their own profile"
  on public.user_profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);
