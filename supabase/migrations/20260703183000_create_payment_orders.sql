create extension if not exists pgcrypto;

create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  guest_id text,
  user_id uuid references auth.users (id) on delete set null,
  customer_key text not null,
  order_name text not null,
  amount integer not null check (amount > 0),
  currency text not null default 'KRW',
  status text not null check (status in ('READY', 'DONE', 'ABORTED')),
  payment_key text unique,
  method text,
  requested_at timestamptz not null default timezone('utc', now()),
  approved_at timestamptz,
  fail_code text,
  fail_message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint payment_orders_user_or_guest check (user_id is not null or guest_id is not null)
);

create index if not exists payment_orders_user_id_idx on public.payment_orders (user_id);
create index if not exists payment_orders_guest_id_idx on public.payment_orders (guest_id);
create index if not exists payment_orders_status_idx on public.payment_orders (status);

alter table public.payment_orders enable row level security;

grant select, insert, update on public.payment_orders to authenticated;
grant insert on public.payment_orders to anon;

create policy "payment_orders_insert"
on public.payment_orders
for insert
to anon, authenticated
with check (
  currency = 'KRW'
  and status in ('READY', 'DONE', 'ABORTED')
  and (
    ((select auth.uid()) = user_id)
    or (user_id is null and guest_id is not null and length(guest_id) >= 10)
  )
);

create policy "payment_orders_select_own"
on public.payment_orders
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "payment_orders_update_own"
on public.payment_orders
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
