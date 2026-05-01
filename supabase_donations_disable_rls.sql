-- Disable RLS on donations table so Admin can fetch donations
-- Run in Supabase SQL Editor

ALTER TABLE public.donations DISABLE ROW LEVEL SECURITY;
