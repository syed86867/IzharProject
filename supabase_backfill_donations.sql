-- Backfill donations from existing orders
-- Run AFTER supabase_donations_add_columns.sql if you get "customer_name does not exist" error

-- Step 1: Add columns if missing (run once)
ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS customer_name text,
  ADD COLUMN IF NOT EXISTS customer_phone text;

-- Step 2: Insert donations from orders
INSERT INTO public.donations (order_id, amount, customer_name, customer_phone)
SELECT o.id, o.donation, o.customer_name, o.phone
FROM public.orders o
WHERE (o.donation IS NOT NULL AND o.donation > 0)
AND NOT EXISTS (SELECT 1 FROM public.donations d WHERE d.order_id = o.id);
