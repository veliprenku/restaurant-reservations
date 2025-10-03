-- Migration: Add floor plan positioning fields to tables
-- Run this if you already have an existing tables table

ALTER TABLE tables 
ADD COLUMN IF NOT EXISTS position_x NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS position_y NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS width NUMERIC DEFAULT 150,
ADD COLUMN IF NOT EXISTS height NUMERIC DEFAULT 100,
ADD COLUMN IF NOT EXISTS shape TEXT DEFAULT 'rectangle',
ADD COLUMN IF NOT EXISTS rotation NUMERIC DEFAULT 0;

-- Update existing tables with default positions (arranged in a grid)
DO $$
DECLARE
  table_record RECORD;
  counter INT := 0;
  row_num INT;
  col_num INT;
BEGIN
  FOR table_record IN SELECT id FROM tables ORDER BY id LOOP
    row_num := counter / 4; -- 4 tables per row
    col_num := counter % 4;
    
    UPDATE tables
    SET 
      position_x = 100 + (col_num * 200),
      position_y = 100 + (row_num * 150),
      width = 150,
      height = 100
    WHERE id = table_record.id;
    
    counter := counter + 1;
  END LOOP;
END $$;
