-- Create an admin user if none exists
-- This script will help debug the admin login issue

-- First, let's check if we have any admin users
DO $$
DECLARE
    admin_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO admin_count 
    FROM user_profiles 
    WHERE is_admin = true;
    
    RAISE NOTICE 'Current admin users count: %', admin_count;
    
    -- If no admin users exist, we need to create one manually
    -- Note: This requires the user to sign up first through the setup page
    IF admin_count = 0 THEN
        RAISE NOTICE 'No admin users found. Please visit /admin/setup to create the first admin user.';
    ELSE
        RAISE NOTICE 'Admin users exist. Login should work at /admin/login';
    END IF;
END $$;

-- Let's also check if the user_profiles table has the correct structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'user_profiles' 
AND table_schema = 'public'
ORDER BY ordinal_position;
