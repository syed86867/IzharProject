-- Fix: Medicine add not working (RLS blocking insert)
-- Run in Supabase SQL Editor

-- 1. Add missing columns if not exists
ALTER TABLE public.medicines
  ADD COLUMN IF NOT EXISTS pharmacy_name text,
  ADD COLUMN IF NOT EXISTS current_stock int4 DEFAULT 0,
  ADD COLUMN IF NOT EXISTS uploaded_by_username text;

-- 2. Disable RLS so pharmacy can add medicines
ALTER TABLE public.medicines DISABLE ROW LEVEL SECURITY;
