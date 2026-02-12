-- Cast Drawing Database Schema
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor)

-- ============================================================
-- CASTS: physical cast statues/busts available in the room
-- ============================================================
create table public.casts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  image_path text,
  created_at timestamptz default now()
);

-- ============================================================
-- STUDENTS: people enrolled in the class
-- ============================================================
create table public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  active boolean default true,
  created_at timestamptz default now()
);

-- ============================================================
-- SCHEDULE_ENTRIES: who is where, working on what, per month/day
-- ============================================================
create type day_of_week as enum ('monday', 'tuesday');
create type room_position as enum (
  'N1', 'N2', 'N3', 'N4',
  'W1',
  'C1', 'C2', 'C3',
  'T1',
  'S1', 'S2'
);

create table public.schedule_entries (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  cast_id uuid references public.casts(id) on delete set null,
  day day_of_week not null,
  month text not null,
  position room_position not null,
  notes text,
  created_at timestamptz default now()
);

-- ============================================================
-- CAST_GALLERY: student drawings/images associated with casts
-- ============================================================
create table public.cast_gallery (
  id uuid primary key default gen_random_uuid(),
  cast_id uuid not null references public.casts(id) on delete cascade,
  image_path text not null,
  student_name text,
  description text,
  created_at timestamptz default now()
);

-- ============================================================
-- ROOM_POSITION_LAYOUTS: x/y coordinates for room diagram
-- ============================================================
create table public.room_position_layouts (
  position room_position primary key,
  x numeric not null,
  y numeric not null
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.casts enable row level security;
alter table public.students enable row level security;
alter table public.schedule_entries enable row level security;
alter table public.cast_gallery enable row level security;
alter table public.room_position_layouts enable row level security;

-- Public read
create policy "Public read casts" on public.casts for select using (true);
create policy "Public read students" on public.students for select using (true);
create policy "Public read schedule" on public.schedule_entries for select using (true);
create policy "Public read gallery" on public.cast_gallery for select using (true);
create policy "Public read positions" on public.room_position_layouts for select using (true);

-- Authenticated write
create policy "Auth insert casts" on public.casts for insert to authenticated with check (true);
create policy "Auth update casts" on public.casts for update to authenticated using (true);
create policy "Auth delete casts" on public.casts for delete to authenticated using (true);

create policy "Auth insert students" on public.students for insert to authenticated with check (true);
create policy "Auth update students" on public.students for update to authenticated using (true);
create policy "Auth delete students" on public.students for delete to authenticated using (true);

create policy "Auth insert schedule" on public.schedule_entries for insert to authenticated with check (true);
create policy "Auth update schedule" on public.schedule_entries for update to authenticated using (true);
create policy "Auth delete schedule" on public.schedule_entries for delete to authenticated using (true);

create policy "Auth insert gallery" on public.cast_gallery for insert to authenticated with check (true);
create policy "Auth update gallery" on public.cast_gallery for update to authenticated using (true);
create policy "Auth delete gallery" on public.cast_gallery for delete to authenticated using (true);

create policy "Auth insert positions" on public.room_position_layouts for insert to authenticated with check (true);
create policy "Auth update positions" on public.room_position_layouts for update to authenticated using (true);
