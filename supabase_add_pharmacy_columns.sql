-- Run this in Supabase SQL Editor if you want pharmacy name and location stored in DB.
-- After running, pharmacy signups will save pharmacy_name and location to profiles.

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS pharmacy_name text,
  ADD COLUMN IF NOT EXISTS location text;
