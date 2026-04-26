-- Volunteer submissions table (run in Supabase SQL editor)
create table if not exists volunteer_submissions (
  id                  uuid primary key default gen_random_uuid(),
  university_name     text not null,
  room_name           text not null,
  city                text not null,
  country             text not null,
  capacity            integer,
  projector_make      text,
  projector_model     text,
  ambient_light_level text check (ambient_light_level in ('dim', 'moderate', 'bright')),
  screen_width_m      numeric(5,2),
  screen_height_m     numeric(5,2),
  photo_urls          text[],
  status              text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_at        timestamptz default now(),
  notes               text
);
