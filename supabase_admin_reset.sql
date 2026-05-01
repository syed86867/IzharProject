-- Delete existing admin and add new admin
-- New admin credentials:
-- username: izhar shah
-- email: izhar@gmail.com
-- password: izhar123
-- Run in Supabase SQL Editor

-- 1. Delete existing admin(s)
DELETE FROM public.users WHERE role = 'admin' OR username = 'izhar shah';

-- 2. Add email column if missing
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS email text;

-- 3. Enable pgcrypto (for password hashing) - usually already enabled in Supabase
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 4. Insert new admin
INSERT INTO public.users (username, email, password_hash, name, phone, role, approved)
VALUES (
  'izhar shah',
  'izhar@gmail.com',
  crypt('izhar123', gen_salt('bf')),
  'Izhar Shah',
  NULL,
  'admin',
  true
);
