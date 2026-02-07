-- Add content management tables for all website sections

-- Hero section content
CREATE TABLE IF NOT EXISTS hero_content (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'Cuidamos do seu espaço como se fosse nosso',
  subtitle TEXT NOT NULL DEFAULT 'Limpeza profissional com tranquilidade, confiança e bem-estar no seu ambiente. Atendemos Lisboa, Setúbal, Évora e Algarve.',
  background_image TEXT DEFAULT '/hero-cleaning-team.jpg',
  cta_primary_text TEXT DEFAULT 'Pedir Orçamento',
  cta_secondary_text TEXT DEFAULT 'Falar no WhatsApp',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Process steps content
CREATE TABLE IF NOT EXISTS process_steps (
  id SERIAL PRIMARY KEY,
  step_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  published BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Differentiators content
CREATE TABLE IF NOT EXISTS differentiators_content (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'Porquê escolher a Happy Cleaning?',
  subtitle TEXT NOT NULL DEFAULT 'Cuidamos de cada espaço como se fosse nosso. Com atenção aos detalhes, respeito pelo seu tempo e compromisso com a confiança que deposita em nós.',
  background_image TEXT DEFAULT '/professional-woman-in-cleaning-uniform-working-in-.jpg',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- About section (Quem Somos) content
CREATE TABLE IF NOT EXISTS about_content (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'Quem Somos',
  content TEXT NOT NULL,
  happy_living_link TEXT DEFAULT 'https://happyliving.pt/',
  background_color TEXT DEFAULT '#35D0C4',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact section content
CREATE TABLE IF NOT EXISTS contact_content (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'Entre em Contato',
  subtitle TEXT,
  background_image TEXT,
  phone TEXT,
  email TEXT,
  whatsapp TEXT,
  address TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default data
INSERT INTO hero_content (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO process_steps (step_number, title, description, order_index) VALUES
(1, 'Primeiro contacto', 'Você entra em contacto connosco através de telefone, mensagem ou e-mail.', 1),
(2, 'Visita gratuita', 'Agendamos uma visita ao local, sem compromisso, para entender as suas necessidades específicas.', 2),
(3, 'Proposta personalizada', 'Após a visita, enviamos uma proposta detalhada com valores, periodicidade e descrição dos serviços.', 3),
(4, 'Confirmação', 'Com a sua aprovação, agendamos o início dos serviços conforme a sua conveniência.', 4),
(5, 'Limpeza profissional e feedback contínuo', 'Executamos o serviço com qualidade e pontualidade. E mais: acompanhamos de perto o seu grau de satisfação para garantir excelência constante.', 5)
ON CONFLICT DO NOTHING;

INSERT INTO differentiators_content (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO about_content (id, content) VALUES (1, 
'A Happy Cleaning nasceu dentro de uma empresa de gestão de propriedades (Happy Living) que atua há mais de 10 anos em Lisboa, Sesimbra, Évora e Algarve, gerindo centenas de quartos e alojamentos locais.

Percebemos, na prática, como é difícil encontrar empresas de limpeza realmente comprometidas, organizadas e pontuais. Por isso, decidimos criar a nossa própria – para atender aos nossos altos padrões.

Agora, levamos essa mesma qualidade até si. Ao longo do tempo, afinámos processos, escolhemos cuidadosamente a nossa equipa e elevámos os nossos padrões. Acreditamos que são as pessoas e a forma como trabalham que fazem a verdadeira diferença.'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO contact_content (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
