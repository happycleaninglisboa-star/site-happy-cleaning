-- Enable RLS on all tables
alter table site_settings enable row level security;
alter table services enable row level security;
alter table process_steps enable row level security;
alter table differentiators enable row level security;
alter table testimonials enable row level security;
alter table gallery_images enable row level security;
alter table faqs enable row level security;
alter table contact_leads enable row level security;
alter table user_profiles enable row level security;

-- Public can read only published content (except settings which is 1 row)
create policy "read_settings_public" on site_settings
for select using (true);

create policy "read_services_public" on services
for select using (published = true);

create policy "read_steps_public" on process_steps
for select using (published = true);

create policy "read_diff_public" on differentiators
for select using (published = true);

create policy "read_testimonials_public" on testimonials
for select using (published = true);

create policy "read_gallery_public" on gallery_images
for select using (published = true);

create policy "read_faqs_public" on faqs
for select using (published = true);

-- Admins (user_profiles.is_admin) can do everything
create policy "admin_all_settings" on site_settings
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_services" on services
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_steps" on process_steps
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_diff" on differentiators
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_testimonials" on testimonials
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_gallery" on gallery_images
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

create policy "admin_all_faqs" on faqs
for all using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin))
with check (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));

-- Leads: anyone can insert, admins can read
create policy "insert_leads_public" on contact_leads
for insert with check (true);

create policy "read_leads_admin" on contact_leads
for select using (exists (select 1 from user_profiles up where up.user_id = auth.uid() and up.is_admin));
