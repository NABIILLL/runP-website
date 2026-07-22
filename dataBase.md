-- ============================================
-- SCHEMA: Running Tracker (Supabase / PostgreSQL)
-- ============================================
-- Catatan:
-- 1. Tabel "users" TIDAK perlu dibuat manual, karena Supabase
--    sudah menyediakan auth.users bawaan (id, email, dll).
-- 2. Kita hanya perlu tabel tambahan: profiles, runs, goals
--    yang terhubung ke auth.users lewat user_id.
-- 3. Jalankan script ini di Supabase Dashboard > SQL Editor.

-- Extension untuk generate UUID (biasanya sudah aktif di Supabase)
create extension if not exists "uuid-ossp";

-- ============================================
-- 1. TABEL PROFILES
-- Data tambahan user di luar yang disediakan auth.users
-- ============================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null,
  berat_kg numeric(5,2),
  tinggi_cm numeric(5,2),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- 2. TABEL RUNS (data lari)
-- ============================================
create table public.runs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tanggal date not null,
  jarak_km numeric(6,2) not null check (jarak_km > 0),
  durasi_detik integer not null check (durasi_detik > 0),
  pace_detik_per_km numeric(8,2) generated always as (
    durasi_detik / jarak_km
  ) stored,
  catatan text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index untuk mempercepat query riwayat & filter tanggal
create index idx_runs_user_id on public.runs(user_id);
create index idx_runs_tanggal on public.runs(tanggal);

-- ============================================
-- 3. TABEL GOALS (target bulanan)
-- ============================================
create table public.goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_km numeric(6,2) not null check (target_km > 0),
  periode date not null, -- simpan sebagai tanggal 1 di bulan tsb, misal '2026-07-01'
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, periode) -- satu target per user per bulan
);

create index idx_goals_user_id on public.goals(user_id);

-- ============================================
-- 4. TRIGGER: auto-update kolom updated_at
-- ============================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger trg_runs_updated_at
  before update on public.runs
  for each row execute function public.set_updated_at();

create trigger trg_goals_updated_at
  before update on public.goals
  for each row execute function public.set_updated_at();

-- ============================================
-- 5. TRIGGER: auto-buat profile saat user baru daftar
-- ============================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nama)
  values (new.id, coalesce(new.raw_user_meta_data->>'nama', 'Runner'));
  return new;
end;
$$ language plpgsql security definer;

create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================
-- 6. ROW LEVEL SECURITY (RLS)
-- Supaya tiap user hanya bisa akses datanya sendiri
-- ============================================

-- Aktifkan RLS di semua tabel
alter table public.profiles enable row level security;
alter table public.runs enable row level security;
alter table public.goals enable row level security;

-- --- Policy: PROFILES ---
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- --- Policy: RUNS ---
create policy "Users can view own runs"
  on public.runs for select
  using (auth.uid() = user_id);

create policy "Users can insert own runs"
  on public.runs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own runs"
  on public.runs for update
  using (auth.uid() = user_id);

create policy "Users can delete own runs"
  on public.runs for delete
  using (auth.uid() = user_id);

-- --- Policy: GOALS ---
create policy "Users can view own goals"
  on public.goals for select
  using (auth.uid() = user_id);

create policy "Users can insert own goals"
  on public.goals for insert
  with check (auth.uid() = user_id);

create policy "Users can update own goals"
  on public.goals for update
  using (auth.uid() = user_id);

create policy "Users can delete own goals"
  on public.goals for delete
  using (auth.uid() = user_id);

-- ============================================
-- 7. VIEW (opsional): Ringkasan statistik per user
-- Berguna untuk dashboard tanpa perlu query rumit di frontend
-- ============================================
create view public.run_stats as
select
  user_id,
  count(*) as total_sesi,
  sum(jarak_km) as total_jarak_km,
  avg(pace_detik_per_km) as rata_rata_pace_detik_per_km,
  max(jarak_km) as jarak_terjauh_km,
  min(pace_detik_per_km) as pace_tercepat_detik_per_km
from public.runs
group by user_id;