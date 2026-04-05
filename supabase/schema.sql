-- ============================================================
-- ScrapHaul Database Schema
-- Run this in: Supabase Dashboard > SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES TABLE (one per user)
-- ============================================================
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text not null,
  phone text,
  role text not null check (role in ('customer', 'driver', 'admin')) default 'customer',
  avatar_url text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, full_name, phone, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'role', 'customer')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ============================================================
-- DRIVERS TABLE
-- ============================================================
create table drivers (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null unique,
  license_number text,
  vehicle_type text,
  vehicle_plate text,
  is_approved boolean default false,
  is_available boolean default false,
  current_lat decimal(10, 8),
  current_lng decimal(11, 8),
  rating decimal(3, 2) default 0,
  total_jobs integer default 0,
  stripe_account_id text,
  created_at timestamptz default now()
);

-- ============================================================
-- JOBS TABLE
-- ============================================================
create table jobs (
  id uuid default uuid_generate_v4() primary key,
  customer_id uuid references profiles(id) on delete cascade not null,
  driver_id uuid references drivers(id) on delete set null,
  title text not null,
  description text not null,
  scrap_type text not null check (scrap_type in ('metal','electronics','appliances','construction','furniture','mixed','other')),
  pickup_address text not null,
  pickup_lat decimal(10, 8) not null default 51.0447,
  pickup_lng decimal(11, 8) not null default -114.0719,
  estimated_weight text,
  photos text[] default '{}',
  status text not null check (status in ('pending','accepted','in_progress','completed','cancelled')) default 'pending',
  price decimal(10, 2),
  scheduled_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- ============================================================
-- PAYMENTS TABLE
-- ============================================================
create table payments (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references jobs(id) on delete cascade not null,
  customer_id uuid references profiles(id) not null,
  driver_id uuid references drivers(id),
  amount decimal(10, 2) not null,
  platform_fee decimal(10, 2) not null,
  driver_payout decimal(10, 2) not null,
  stripe_payment_intent_id text not null,
  status text not null check (status in ('pending','completed','refunded')) default 'pending',
  created_at timestamptz default now()
);

-- ============================================================
-- RATINGS TABLE
-- ============================================================
create table ratings (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references jobs(id) on delete cascade not null,
  from_user_id uuid references profiles(id) not null,
  to_user_id uuid references profiles(id) not null,
  score integer not null check (score between 1 and 5),
  comment text,
  created_at timestamptz default now(),
  unique(job_id, from_user_id)
);

-- ============================================================
-- HELPER FUNCTION: increment driver job count
-- ============================================================
create or replace function increment_driver_jobs(driver_id uuid)
returns void as $$
begin
  update drivers
  set total_jobs = total_jobs + 1
  where id = driver_id;
end;
$$ language plpgsql security definer;

-- ============================================================
-- ROW LEVEL SECURITY (RLS) — controls who can read/write what
-- ============================================================
alter table profiles enable row level security;
alter table drivers enable row level security;
alter table jobs enable row level security;
alter table payments enable row level security;
alter table ratings enable row level security;

-- Profiles: users can read all, but only update their own
create policy "Public profiles are viewable by everyone" on profiles
  for select using (true);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

-- Drivers: anyone can view, only self can update
create policy "Drivers are viewable by everyone" on drivers
  for select using (true);

create policy "Drivers can update own record" on drivers
  for update using (auth.uid() = user_id);

create policy "Users can insert their own driver record" on drivers
  for insert with check (auth.uid() = user_id);

-- Jobs: customers see their own, drivers see pending + their own
create policy "Customers can see their own jobs" on jobs
  for select using (auth.uid() = customer_id);

create policy "Drivers can see pending jobs" on jobs
  for select using (status = 'pending');

create policy "Drivers can see their own accepted jobs" on jobs
  for select using (
    driver_id in (select id from drivers where user_id = auth.uid())
  );

create policy "Customers can insert jobs" on jobs
  for insert with check (auth.uid() = customer_id);

create policy "Customers and drivers can update jobs" on jobs
  for update using (
    auth.uid() = customer_id or
    driver_id in (select id from drivers where user_id = auth.uid())
  );

-- Payments: customers and drivers can see their own
create policy "Users can see their own payments" on payments
  for select using (
    auth.uid() = customer_id or
    driver_id in (select id from drivers where user_id = auth.uid())
  );

-- ============================================================
-- INDEXES for performance
-- ============================================================
create index jobs_customer_id_idx on jobs(customer_id);
create index jobs_driver_id_idx on jobs(driver_id);
create index jobs_status_idx on jobs(status);
create index drivers_user_id_idx on drivers(user_id);
