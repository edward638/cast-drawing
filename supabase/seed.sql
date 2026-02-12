-- Cast Drawing Sample Data
-- Run this AFTER schema.sql in your Supabase SQL Editor

-- Sample casts
insert into public.casts (id, name, description) values
  ('11111111-1111-1111-1111-111111111101', 'Belvedere Torso', 'A celebrated marble sculpture from ancient Greece, prized for its powerful musculature and dynamic pose. A favorite subject of Michelangelo.'),
  ('11111111-1111-1111-1111-111111111102', 'Venus de Milo Bust', 'Bust reproduction of the famous Aphrodite of Milos, showcasing idealized classical beauty and serene expression.'),
  ('11111111-1111-1111-1111-111111111103', 'Voltaire by Houdon', 'Portrait bust of the philosopher Voltaire by Jean-Antoine Houdon, renowned for its lifelike expression and psychological depth.'),
  ('11111111-1111-1111-1111-111111111104', 'David Head (Michelangelo)', 'Cast of the head of Michelangelo''s David, offering students a masterclass in idealized Renaissance facial anatomy.'),
  ('11111111-1111-1111-1111-111111111105', 'Hermes of Praxiteles', 'Head of Hermes attributed to Praxiteles, exemplifying the soft, sfumato-like modeling of the Late Classical Greek style.'),
  ('11111111-1111-1111-1111-111111111106', 'Apollo Belvedere Head', 'Cast of the head of the Apollo Belvedere, one of the most copied works in Western art history.'),
  ('11111111-1111-1111-1111-111111111107', 'Augustus of Prima Porta', 'Roman imperial portrait bust demonstrating the idealized realism of Augustan-era sculpture.'),
  ('11111111-1111-1111-1111-111111111108', 'Laocoon Head', 'Cast from the Laocoon and His Sons group, conveying intense emotion and dramatic torsion.');

-- Sample students
insert into public.students (id, name, email, active) values
  ('22222222-2222-2222-2222-222222222201', 'Alice Chen', 'alice@example.com', true),
  ('22222222-2222-2222-2222-222222222202', 'Bob Rivera', 'bob@example.com', true),
  ('22222222-2222-2222-2222-222222222203', 'Carol Kim', 'carol@example.com', true),
  ('22222222-2222-2222-2222-222222222204', 'David Okafor', 'david@example.com', true),
  ('22222222-2222-2222-2222-222222222205', 'Eva Mueller', 'eva@example.com', true),
  ('22222222-2222-2222-2222-222222222206', 'Frank Tanaka', null, true),
  ('22222222-2222-2222-2222-222222222207', 'Grace Park', 'grace@example.com', true),
  ('22222222-2222-2222-2222-222222222208', 'Henry Walsh', null, false);

-- Sample schedule for February 2026
insert into public.schedule_entries (student_id, cast_id, day, month, position, notes) values
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111104', 'monday', '2026-02', 'N1', 'Working on shadow mapping of the brow'),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111101', 'monday', '2026-02', 'C1', null),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111106', 'monday', '2026-02', 'S1', 'Beginning new cast'),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111103', 'monday', '2026-02', 'N2', null),
  ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111102', 'monday', '2026-02', 'W1', 'Finishing tonal study'),
  ('22222222-2222-2222-2222-222222222206', '11111111-1111-1111-1111-111111111108', 'monday', '2026-02', 'C2', null),
  ('22222222-2222-2222-2222-222222222207', '11111111-1111-1111-1111-111111111105', 'monday', '2026-02', 'T1', 'Conte crayon on toned paper'),
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111104', 'tuesday', '2026-02', 'N1', 'Continuing from Monday'),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111103', 'tuesday', '2026-02', 'N2', null),
  ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111102', 'tuesday', '2026-02', 'W1', null),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111107', 'tuesday', '2026-02', 'S2', 'Starting Augustus bust'),
  ('22222222-2222-2222-2222-222222222206', '11111111-1111-1111-1111-111111111108', 'tuesday', '2026-02', 'C2', null);
