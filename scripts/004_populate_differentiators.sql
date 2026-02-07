-- Insert initial differentiators data to populate the table
INSERT INTO differentiators (title, description, icon_name, sort_order, published) VALUES
('Pontualidade Garantida', 'Chegamos sempre na hora marcada, respeitando o seu tempo e agenda.', 'Award', 1, true),
('Equipa Certificada', 'Profissionais treinados, verificados e com experiência comprovada em limpeza residencial e comercial.', 'Users', 2, true),
('Produtos Ecológicos', 'Utilizamos produtos de limpeza seguros para a sua família, animais de estimação e meio ambiente.', 'Sparkles', 3, true),
('Satisfação 100%', 'Garantimos a qualidade do nosso trabalho. Se não ficar satisfeito, voltamos sem custo adicional.', 'Shield', 4, true)
ON CONFLICT (id) DO NOTHING;
