-- Seed data: 5 realistic fictional auditoriums (run after auditoriums.sql)
insert into auditoriums
  (university_name, university_city, university_country, room_name, room_capacity,
   projector_make, projector_model, ambient_light_level, color_transform_matrix,
   calibration_date, status)
values
  ('University of Western States',  'Portland',     'USA',     'Kresge Auditorium',  847,  'NEC',       'PA803U',          'bright',   null, '2024-09-12', 'active'),
  ('Northfield Science Institute',  'Minneapolis',  'USA',     'Sciences Hall 101',  240,  'BenQ',      'LU951ST',         'moderate', null, '2024-11-03', 'active'),
  ('Lakeside University',           'Chicago',      'USA',     'Whitman Forum',      1380, 'Barco',     'DP2K-15C',        'dim',      null, '2025-01-20', 'active'),
  ('Thornton College of Engineering','Ann Arbor',   'USA',     'Engineering LH-B',   378,  'Epson',     'Pro G7500U',      'moderate', null, '2024-10-08', 'active'),
  ('Maywood University',            'Seattle',      'USA',     'Harmon Hall Aud.',   520,  'Panasonic', 'PT-DZ870',        'dim',      null, '2025-02-14', 'active');
