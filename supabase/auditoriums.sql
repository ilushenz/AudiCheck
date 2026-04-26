-- Auditoriums table (run in Supabase SQL editor)
create table if not exists auditoriums (
  id                     uuid primary key default gen_random_uuid(),
  university_name        text not null,
  university_city        text not null,
  university_country     text not null,
  room_name              text not null,
  room_capacity          integer,
  projector_make         text,
  projector_model        text,
  ambient_light_level    text check (ambient_light_level in ('dim', 'moderate', 'bright')),
  color_transform_matrix jsonb,
  calibration_date       date,
  room_photos            text[],
  status                 text default 'active' check (status in ('active', 'inactive', 'pending')),
  created_at             timestamptz default now()
);
