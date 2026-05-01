-- Fix: Pending drivers not showing in Admin Dashboard
-- Run in Supabase SQL Editor

-- 1. Ensure RLS allows reading users (admin needs to see pending drivers)
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- 2. Verify: Run this to check if pending drivers exist
-- SELECT id, username, name, role, approved, created_at FROM public.users WHERE role = 'driver';

-- 3. If drivers show in step 2 but not in app, check browser console for fetchPendingDrivers errors
