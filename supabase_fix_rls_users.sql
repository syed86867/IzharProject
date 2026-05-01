-- Fix: "new row violates row-level security policy for table 'users'"
-- Run this in Supabase SQL Editor

-- Option 1: Disable RLS completely (simplest - signup will work)
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- Option 2: If you want to keep RLS enabled, run this instead (comment out Option 1 first):
-- DROP POLICY IF EXISTS "Allow anonymous insert for signup" ON public.users;
-- DROP POLICY IF EXISTS "Allow anonymous select for login" ON public.users;
-- DROP POLICY IF EXISTS "Allow anonymous update for approve" ON public.users;
-- DROP POLICY IF EXISTS "Allow anonymous delete for reject" ON public.users;
--
-- CREATE POLICY "users_insert" ON public.users FOR INSERT TO anon WITH CHECK (true);
-- CREATE POLICY "users_select" ON public.users FOR SELECT TO anon USING (true);
-- CREATE POLICY "users_update" ON public.users FOR UPDATE TO anon USING (true) WITH CHECK (true);
-- CREATE POLICY "users_delete" ON public.users FOR DELETE TO anon USING (true);
