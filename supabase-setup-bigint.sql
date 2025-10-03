-- Restaurant Reservations Database Schema (BIGINT version)
-- Run this in your Supabase SQL Editor

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create tables table
CREATE TABLE IF NOT EXISTS tables (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id BIGINT REFERENCES rooms(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  -- Floor plan positioning (for desktop/tablet drag & drop)
  position_x NUMERIC DEFAULT 0,
  position_y NUMERIC DEFAULT 0,
  width NUMERIC DEFAULT 150,
  height NUMERIC DEFAULT 100,
  shape TEXT DEFAULT 'rectangle', -- rectangle, circle, square
  rotation NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  table_id BIGINT REFERENCES tables(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT,
  people_count INTEGER CHECK (people_count > 0),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(date);
CREATE INDEX IF NOT EXISTS idx_reservations_table_id ON reservations(table_id);
CREATE INDEX IF NOT EXISTS idx_reservations_date_time ON reservations(date, start_time);
CREATE INDEX IF NOT EXISTS idx_tables_room_id ON tables(room_id);

-- Enable Row Level Security (optional - uncomment if needed)
-- ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for testing)
-- DROP POLICY IF EXISTS "Allow public read" ON rooms;
-- CREATE POLICY "Allow public read" ON rooms FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert" ON rooms FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update" ON rooms FOR UPDATE USING (true);
-- CREATE POLICY "Allow public delete" ON rooms FOR DELETE USING (true);

-- DROP POLICY IF EXISTS "Allow public read" ON tables;
-- CREATE POLICY "Allow public read" ON tables FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert" ON tables FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update" ON tables FOR UPDATE USING (true);
-- CREATE POLICY "Allow public delete" ON tables FOR DELETE USING (true);

-- DROP POLICY IF EXISTS "Allow public read" ON reservations;
-- CREATE POLICY "Allow public read" ON reservations FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert" ON reservations FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update" ON reservations FOR UPDATE USING (true);
-- CREATE POLICY "Allow public delete" ON reservations FOR DELETE USING (true);

-- Insert sample data (optional)
INSERT INTO rooms (name) VALUES 
  ('Main Hall'),
  ('Terrace'),
  ('Private Room'),
  ('Garden Area')
ON CONFLICT DO NOTHING;

-- Insert sample tables
DO $$
DECLARE
  main_hall_id BIGINT;
  terrace_id BIGINT;
  private_room_id BIGINT;
  garden_id BIGINT;
BEGIN
  SELECT id INTO main_hall_id FROM rooms WHERE name = 'Main Hall' LIMIT 1;
  SELECT id INTO terrace_id FROM rooms WHERE name = 'Terrace' LIMIT 1;
  SELECT id INTO private_room_id FROM rooms WHERE name = 'Private Room' LIMIT 1;
  SELECT id INTO garden_id FROM rooms WHERE name = 'Garden Area' LIMIT 1;

  INSERT INTO tables (room_id, name, capacity) VALUES 
    (main_hall_id, 'Table 1', 4),
    (main_hall_id, 'Table 2', 2),
    (main_hall_id, 'Table 3', 6),
    (main_hall_id, 'Table 4', 4),
    (terrace_id, 'Table 5', 4),
    (terrace_id, 'Table 6', 8),
    (terrace_id, 'Table 7', 2),
    (private_room_id, 'Table 8', 10),
    (private_room_id, 'Table 9', 12),
    (garden_id, 'Table 10', 6),
    (garden_id, 'Table 11', 4)
  ON CONFLICT DO NOTHING;
END $$;

-- Insert sample reservations for today (optional)
DO $$
DECLARE
  table1_id BIGINT;
  table2_id BIGINT;
  table5_id BIGINT;
  table8_id BIGINT;
BEGIN
  SELECT id INTO table1_id FROM tables WHERE name = 'Table 1' LIMIT 1;
  SELECT id INTO table2_id FROM tables WHERE name = 'Table 2' LIMIT 1;
  SELECT id INTO table5_id FROM tables WHERE name = 'Table 5' LIMIT 1;
  SELECT id INTO table8_id FROM tables WHERE name = 'Table 8' LIMIT 1;

  INSERT INTO reservations (table_id, date, start_time, end_time, customer_name, phone, people_count, comment) VALUES 
    (table1_id, CURRENT_DATE, '12:00:00', '14:00:00', 'John Smith', '+1234567890', 4, 'Window seat please'),
    (table2_id, CURRENT_DATE, '13:00:00', '14:30:00', 'Sarah Johnson', '+1234567891', 2, 'Anniversary dinner'),
    (table5_id, CURRENT_DATE, '18:00:00', '20:00:00', 'Michael Brown', '+1234567892', 6, 'Birthday celebration'),
    (table8_id, CURRENT_DATE, '19:00:00', '22:00:00', 'Emily Davis', '+1234567893', 10, 'Corporate dinner')
  ON CONFLICT DO NOTHING;
END $$;

-- Verify data
SELECT 'Rooms:' as info, COUNT(*) as count FROM rooms
UNION ALL
SELECT 'Tables:', COUNT(*) FROM tables
UNION ALL
SELECT 'Reservations:', COUNT(*) FROM reservations;
