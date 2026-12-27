create table if not exists public.expenses (
  id bigint primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  amount numeric not null,
  category text not null,
  date text,
  payment_type text check (payment_type in ('cash', 'shop')),
  paid boolean default false,
  paid_date text
);

create table if not exists public.income (
  id bigint primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  amount numeric not null,
  note text,
  date text
);

alter table public.expenses enable row level security;
alter table public.income enable row level security;

drop policy if exists "Users can select their expenses" on public.expenses;
create policy "Users can select their expenses"
on public.expenses for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their expenses" on public.expenses;
create policy "Users can insert their expenses"
on public.expenses for insert to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their expenses" on public.expenses;
create policy "Users can update their expenses"
on public.expenses for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their expenses" on public.expenses;
create policy "Users can delete their expenses"
on public.expenses for delete to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can select their income" on public.income;
create policy "Users can select their income"
on public.income for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their income" on public.income;
create policy "Users can insert their income"
on public.income for insert to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their income" on public.income;
create policy "Users can update their income"
on public.income for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their income" on public.income;
create policy "Users can delete their income"
on public.income for delete to authenticated
using ((select auth.uid()) = user_id);
