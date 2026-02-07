-- This script creates the first admin user
-- You need to replace 'admin@happycleaning.com' with your actual admin email
-- The user must first sign up through Supabase Auth, then run this script

-- First, you need to sign up the user through Supabase Auth Dashboard or create a signup page
-- Then run this script with the actual user_id from auth.users table

-- Example: Replace 'your-user-id-here' with the actual UUID from auth.users
-- INSERT INTO user_profiles (user_id, is_admin) 
-- VALUES ('your-user-id-here', true);

-- To find your user_id after signing up, you can run:
-- SELECT id, email FROM auth.users WHERE email = 'admin@happycleaning.com';

-- Then use that id in the insert statement above
