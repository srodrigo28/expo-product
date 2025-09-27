-- Inserção das categorias iniciais

INSERT INTO categories (name, slug, description) VALUES
('Shorts Jeans', 'shorts_jeans', 'Shorts jeans femininos em diversos modelos e lavagens'),
('Bermudas Jeans', 'bermudas_jeans', 'Bermudas jeans confortáveis e estilosas'),
('Calça Mom', 'calca_mom', 'Calças mom jeans com cintura alta e corte reto'),
('Calça Flair', 'calca_flair', 'Calças com boca de sino, estilo retrô'),
('Bermuda Lycra', 'bermuda_lycra', 'Bermudas com lycra para maior conforto e elasticidade'),
('Shorts 100% Linho', 'shorts_linho', 'Shorts de linho natural, ideais para o verão'),
('Shorts 100% Algodão', 'shorts_algodao', 'Shorts de algodão puro, macios e respiráveis'),
('Calça Wide Leg', 'calca_wide_leg', 'Calças com pernas largas, modernas e elegantes')
ON CONFLICT (slug) DO NOTHING;
