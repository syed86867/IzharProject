-- Run in Supabase SQL Editor: add pharmacy_name, current_stock, uploaded_by (username) to medicines table.

ALTER TABLE medicines
  ADD COLUMN IF NOT EXISTS pharmacy_name text,
  ADD COLUMN IF NOT EXISTS current_stock int4 DEFAULT 0,
  ADD COLUMN IF NOT EXISTS uploaded_by_username text;

-- Optional: ensure existing rows have default stock
-- UPDATE medicines SET current_stock = COALESCE(current_stock, 0) WHERE current_stock IS NULL;
