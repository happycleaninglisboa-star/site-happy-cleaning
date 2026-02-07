-- Core content tables for Happy Cleaning website
create table site_settings (
  id uuid primary key default gen_random_uuid(),
  brand_name text default 'Happy Cleaning',
  hero_headline text,
  hero_subheadline text,
  service_area text, -- 'Lisboa, Setúbal, Évora e Algarve'
  whatsapp_number text, -- '+3519xxxxxxxx'
  whatsapp_prefill text, -- default message
  updated_at timestamptz default now()
);

insert into site_settings (hero_headline, hero_subheadline, service_area, whatsapp_number, whatsapp_prefill)
values (
  'Cuidamos do seu espaço como se fosse nosso',
  'Limpeza profissional com tranquilidade e confiança em Lisboa, Évora, Setúbal e Algarve.',
  'Lisboa, Setúbal, Évora e Algarve',
  '+351912345678',
  'Olá! Quero orçamento para limpeza.'
);

create table services (
  id bigserial primary key,
  title text not null,
  description text,
  icon_name text, -- e.g. 'home', 'office', 'sparkles'
  sort_order int default 0,
  published boolean default true
);

-- Sample services data
insert into services (title, description, icon_name, sort_order) values
('Limpeza Residencial', 'Limpeza completa da sua casa com produtos profissionais e equipamentos modernos.', 'home', 1),
('Limpeza de Escritórios', 'Mantenha o seu ambiente de trabalho sempre limpo e organizado.', 'building', 2),
('Limpeza Pós-Obra', 'Remoção de resíduos e limpeza profunda após construção ou renovação.', 'hard-hat', 3);

create table process_steps (
  id bigserial primary key,
  step_number int not null,
  title text not null,
  description text,
  icon_name text,
  published boolean default true
);

-- Sample process steps
insert into process_steps (step_number, title, description, icon_name) values
(1, 'Contacto', 'Entre em contacto connosco através do formulário ou WhatsApp', 'phone'),
(2, 'Orçamento', 'Fazemos uma avaliação e enviamos um orçamento personalizado', 'calculator'),
(3, 'Agendamento', 'Marcamos o dia e hora mais conveniente para si', 'calendar'),
(4, 'Limpeza', 'A nossa equipa realiza o serviço com qualidade e profissionalismo', 'sparkles');

create table differentiators (
  id bigserial primary key,
  title text not null,
  description text,
  icon_name text,
  sort_order int default 0,
  published boolean default true
);

-- Sample differentiators
insert into differentiators (title, description, icon_name, sort_order) values
('Produtos Ecológicos', 'Utilizamos produtos de limpeza ecológicos e seguros', 'leaf', 1),
('Equipa Qualificada', 'Profissionais treinados e com experiência comprovada', 'users', 2),
('Seguro Incluído', 'Todos os nossos serviços incluem seguro de responsabilidade civil', 'shield-check', 3),
('Satisfação Garantida', 'Se não ficar satisfeito, voltamos sem custo adicional', 'heart', 4);

create table testimonials (
  id bigserial primary key,
  author_name text,
  author_city text,
  quote text,
  avatar_url text,
  published boolean default true,
  sort_order int default 0
);

-- Sample testimonials
insert into testimonials (author_name, author_city, quote, sort_order) values
('Maria Silva', 'Lisboa', 'Excelente serviço! A minha casa ficou impecável e a equipa foi muito profissional.', 1),
('João Santos', 'Setúbal', 'Recomendo vivamente. Pontuais, eficientes e com preços justos.', 2),
('Ana Costa', 'Évora', 'Já uso os serviços há mais de um ano. Sempre com a mesma qualidade!', 3);

create table gallery_images (
  id bigserial primary key,
  label text,            -- 'Antes' or 'Depois'
  image_url text not null,
  pair_group text,       -- to group before/after pairs
  sort_order int default 0,
  published boolean default true
);

-- Sample gallery data with placeholder images
insert into gallery_images (label, image_url, pair_group, sort_order) values
('Antes', '/placeholder.svg?height=300&width=400', 'kitchen-1', 1),
('Depois', '/placeholder.svg?height=300&width=400', 'kitchen-1', 2),
('Antes', '/placeholder.svg?height=300&width=400', 'bathroom-1', 3),
('Depois', '/placeholder.svg?height=300&width=400', 'bathroom-1', 4);

create table faqs (
  id bigserial primary key,
  question text not null,
  answer text not null,
  sort_order int default 0,
  published boolean default true
);

-- Sample FAQs
insert into faqs (question, answer, sort_order) values
('Que tipos de limpeza fazem?', 'Fazemos limpeza residencial, comercial, pós-obra e limpezas especializadas. Contacte-nos para mais informações sobre o seu caso específico.', 1),
('Têm os vossos produtos e equipamentos?', 'Sim, levamos todos os produtos de limpeza profissionais e equipamentos necessários. Utilizamos produtos ecológicos sempre que possível.', 2),
('Como é calculado o preço?', 'O preço é calculado com base na área a limpar, tipo de limpeza e frequência. Fazemos sempre um orçamento gratuito e personalizado.', 3),
('Fazem limpezas regulares?', 'Sim, oferecemos serviços de limpeza regular (semanal, quinzenal ou mensal) com descontos especiais para clientes regulares.', 4);

create table contact_leads (
  id bigserial primary key,
  name text,
  email text,
  phone text,
  city text,
  service_type text,
  message text,
  created_at timestamptz default now()
);

-- Simple profile/role flag for admin functionality
create table user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean default false
);
