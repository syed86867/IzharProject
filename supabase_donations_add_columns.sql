-- Add missing columns to donations table
-- Run in Supabase SQL Editor first, then run the backfill

ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS customer_name text,
  ADD COLUMN IF NOT EXISTS customer_phone text;
