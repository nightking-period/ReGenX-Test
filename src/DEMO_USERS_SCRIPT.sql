-- ============================================================================
-- DEMO USERS CREATION SCRIPT
-- ============================================================================
--
-- This script helps you create demo users and populate them with realistic data.
-- Run this AFTER you've created users via Supabase Auth dashboard.
--
-- ============================================================================

-- ============================================================================
-- STEP 1: Create Demo Users
-- ============================================================================
--
-- Go to Authentication → Users → "Add user" and create these demo accounts:
--
-- User 1: Alex Johnson (Main Demo User)
-- Email: alex@regenx.com
-- Password: Demo123456
-- ✓ Auto Confirm User
--
-- User 2: Sarah Chen (Community Manager)
-- Email: sarah@regenx.com
-- Password: Demo123456
-- ✓ Auto Confirm User
--
-- User 3: Michael Torres (Building Owner)
-- Email: michael@regenx.com
-- Password: Demo123456
-- ✓ Auto Confirm User
--
-- ============================================================================

-- ============================================================================
-- STEP 2: Get User UUIDs
-- ============================================================================
--
-- Run this query to see all user IDs:

SELECT 
  id,
  email,
  created_at
FROM auth.users
ORDER BY created_at DESC;

-- Copy the UUIDs from the results
--
-- ============================================================================

-- ============================================================================
-- STEP 3: Seed Demo Data for Each User
-- ============================================================================
--
-- Replace 'USER_UUID_HERE' with actual UUID from Step 2
-- Run this for EACH demo user:

-- For Alex Johnson:
SELECT seed_demo_data_for_user('USER_UUID_ALEX');

-- For Sarah Chen:
SELECT seed_demo_data_for_user('USER_UUID_SARAH');

-- For Michael Torres:
SELECT seed_demo_data_for_user('USER_UUID_MICHAEL');

-- ============================================================================
-- STEP 4: Create Marketplace Listings
-- ============================================================================
--
-- Create marketplace listings (use Alex's UUID):
SELECT create_demo_marketplace_listings('USER_UUID_ALEX');

-- ============================================================================
-- STEP 5: Verify Data Created
-- ============================================================================
--
-- Check profiles:
SELECT * FROM profiles;

-- Check resource stats:
SELECT user_id, COUNT(*) as stat_count 
FROM resource_stats 
GROUP BY user_id;

-- Check bills:
SELECT user_id, COUNT(*) as bill_count, SUM(amount) as total_amount
FROM bills 
GROUP BY user_id;

-- Check credits:
SELECT p.full_name, rc.balance, rc.total_earned, rc.total_spent
FROM regen_credits rc
JOIN profiles p ON rc.user_id = p.id;

-- Check marketplace:
SELECT COUNT(*) as listing_count FROM marketplace_listings WHERE is_active = TRUE;

-- ============================================================================
-- OPTIONAL: Create Custom Data
-- ============================================================================
--
-- Add a custom bill for a user:
/*
INSERT INTO bills (user_id, amount, due_date, status, description)
VALUES (
  'USER_UUID_HERE',
  125.50,
  CURRENT_DATE + INTERVAL '15 days',
  'pending',
  'Custom Utility Bill - Water'
);
*/

-- Add custom resource stats:
/*
INSERT INTO resource_stats (
  user_id, energy_used, water_used, heat_used, waste_recycled, month
)
VALUES (
  'USER_UUID_HERE',
  200.50,
  1500,
  100.25,
  50.75,
  DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')
);
*/

-- Add ReGen credits to a user:
/*
UPDATE regen_credits
SET 
  balance = balance + 500,
  total_earned = total_earned + 500,
  updated_at = NOW()
WHERE user_id = 'USER_UUID_HERE';
*/

-- ============================================================================
-- CLEANUP (USE WITH CAUTION!)
-- ============================================================================
--
-- To remove all demo data for a user:
/*
DELETE FROM marketplace_transactions WHERE buyer_id = 'USER_UUID_HERE' OR seller_id = 'USER_UUID_HERE';
DELETE FROM marketplace_listings WHERE owner_id = 'USER_UUID_HERE';
DELETE FROM regen_credits WHERE user_id = 'USER_UUID_HERE';
DELETE FROM bills WHERE user_id = 'USER_UUID_HERE';
DELETE FROM resource_stats WHERE user_id = 'USER_UUID_HERE';
DELETE FROM profiles WHERE id = 'USER_UUID_HERE';
*/

-- To remove a specific user (this will cascade delete all their data):
/*
DELETE FROM auth.users WHERE id = 'USER_UUID_HERE';
*/

-- ============================================================================
-- TESTING QUERIES
-- ============================================================================

-- Get all data for a specific user:
/*
-- Replace with actual UUID
WITH user_data AS (
  SELECT 'USER_UUID_HERE' AS uid
)
SELECT 
  'Profile' as data_type,
  json_build_object(
    'name', p.full_name,
    'email', p.email
  ) as data
FROM profiles p, user_data
WHERE p.id = user_data.uid

UNION ALL

SELECT 
  'Stats' as data_type,
  json_agg(
    json_build_object(
      'month', rs.month,
      'energy', rs.energy_used,
      'water', rs.water_used
    )
  ) as data
FROM resource_stats rs, user_data
WHERE rs.user_id = user_data.uid

UNION ALL

SELECT 
  'Credits' as data_type,
  json_build_object(
    'balance', rc.balance,
    'earned', rc.total_earned,
    'spent', rc.total_spent
  ) as data
FROM regen_credits rc, user_data
WHERE rc.user_id = user_data.uid;
*/

-- ============================================================================
-- SUCCESS!
-- ============================================================================
--
-- Your demo users are ready!
-- 
-- Login credentials:
-- - alex@regenx.com / Demo123456
-- - sarah@regenx.com / Demo123456
-- - michael@regenx.com / Demo123456
--
-- Each user has:
-- ✓ Profile with name and email
-- ✓ 6 months of resource usage data
-- ✓ 4 sample bills
-- ✓ ReGen credits balance
-- ✓ Access to marketplace listings
--
-- ============================================================================
