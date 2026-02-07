-- Check if user exists and add as admin
-- Replace with your actual user ID: 49cfc5dd-9b9d-4b53-b1c5-05f2b591b2bd

-- First, let's see what's currently in the user_profiles table
SELECT * FROM user_profiles;

-- Insert or update your user as admin
INSERT INTO user_profiles (user_id, is_admin)
VALUES ('49cfc5dd-9b9d-4b53-b1c5-05f2b591b2bd', true)
ON CONFLICT (user_id) 
DO UPDATE SET is_admin = true;

-- Verify the user was added
SELECT * FROM user_profiles WHERE user_id = '49cfc5dd-9b9d-4b53-b1c5-05f2b591b2bd';
