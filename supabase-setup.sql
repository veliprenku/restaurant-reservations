-- Restaurant Reservations Database Schema
-- Run this in your Supabase SQL Editor

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create tables table
CREATE TABLE IF NOT EXISTS tables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_id UUID REFERENCES tables(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  people_count INTEGER NOT NULL CHECK (people_count > 0),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(date);
CREATE INDEX IF NOT EXISTS idx_reservations_table_id ON reservations(table_id);
CREATE INDEX IF NOT EXISTS idx_reservations_date_time ON reservations(date, start_time);
CREATE INDEX IF NOT EXISTS idx_tables_room_id ON tables(room_id);

-- Insert sample data (optional - comment out if not needed)
INSERT INTO rooms (name) VALUES 
  ('Main Hall'),
  ('Terrace'),
  ('Private Room'),
  ('Garden Area')
ON CONFLICT DO NOTHING;

-- Insert sample tables
INSERT INTO tables (room_id, name, capacity) 
SELECT 
  r.id,
  v.name,
  v.capacity
FROM (
  VALUES 
    ('Main Hall', 'Table 1', 4),
    ('Main Hall', 'Table 2', 2),
    ('Main Hall', 'Table 3', 6),
    ('Main Hall', 'Table 4', 4),
    ('Terrace', 'Table 5', 4),
    ('Terrace', 'Table 6', 8),
    ('Terrace', 'Table 7', 2),
    ('Private Room', 'Table 8', 10),
    ('Private Room', 'Table 9', 12),
    ('Garden Area', 'Table 10', 6),
    ('Garden Area', 'Table 11', 4)
) AS v(room_name, name, capacity)
JOIN rooms r ON r.name = v.room_name
ON CONFLICT DO NOTHING;

-- Insert some sample reservations for today (optional)
INSERT INTO reservations (table_id, date, start_time, end_time, customer_name, phone, people_count, comment)
SELECT 
  t.id,
  CURRENT_DATE,
  v.start_time,
  v.end_time,
  v.customer_name,
  v.phone,
  v.people_count,
  v.comment
FROM (
  VALUES 
    ('Table 1', '12:00:00', '14:00:00', 'John Smith', '+1234567890', 4, 'Window seat please'),
    ('Table 2', '13:00:00', '14:30:00', 'Sarah Johnson', '+1234567891', 2, 'Anniversary dinner'),
    ('Table 5', '18:00:00', '20:00:00', 'Michael Brown', '+1234567892', 6, 'Birthday celebration'),
    ('Table 8', '19:00:00', '22:00:00', 'Emily Davis', '+1234567893', 10, 'Corporate dinner')
) AS v(table_name, start_time, end_time, customer_name, phone, people_count, comment)
JOIN tables t ON t.name = v.table_name
ON CONFLICT DO NOTHING;

-- Create a view for easy querying (optional)
CREATE OR REPLACE VIEW reservation_details AS
SELECT 
  r.id,
  r.date,
  r.start_time,
  r.end_time,
  r.customer_name,
  r.phone,
  r.people_count,
  r.comment,
  r.created_at,
  t.name AS table_name,
  t.capacity AS table_capacity,
  rm.name AS room_name
FROM reservations r
JOIN tables t ON r.table_id = t.id
JOIN rooms rm ON t.room_id = rm.id
ORDER BY r.date DESC, r.start_time;

-- Grant permissions (if needed for Row Level Security)
-- Uncomment and modify based on your security requirements

-- ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- CREATE POLICY "Allow all operations for authenticated users" ON rooms
--   FOR ALL USING (true);

-- CREATE POLICY "Allow all operations for authenticated users" ON tables
--   FOR ALL USING (true);

-- CREATE POLICY "Allow all operations for authenticated users" ON reservations
--   FOR ALL USING (true);

-- If you want public access (for testing), use these instead:
-- CREATE POLICY "Allow all operations" ON rooms FOR ALL USING (true);
-- CREATE POLICY "Allow all operations" ON tables FOR ALL USING (true);
-- CREATE POLICY "Allow all operations" ON reservations FOR ALL USING (true);
