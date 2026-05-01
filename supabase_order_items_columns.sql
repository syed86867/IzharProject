-- Add missing columns to order_items table (for pharmacy analytics)
-- Run in Supabase SQL Editor if you get "medicine_name does not exist" error

ALTER TABLE public.order_items
  ADD COLUMN IF NOT EXISTS medicine_name text,
  ADD COLUMN IF NOT EXISTS formula text,
  ADD COLUMN IF NOT EXISTS icon text,
  ADD COLUMN IF NOT EXISTS pharmacy_name text,
  ADD COLUMN IF NOT EXISTS uploaded_by_username text;
