-- Add missing columns to orders table
-- Run in Supabase SQL Editor if you get "Could not find driver_id/updated_at column" errors

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS driver_id bigint,
  ADD COLUMN IF NOT EXISTS driver_name text,
  ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();
