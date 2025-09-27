-- Configuração de Row Level Security (RLS)

-- Habilitar RLS nas tabelas
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Políticas para categorias (permitir leitura para todos, escrita apenas para usuários autenticados)
CREATE POLICY "Permitir leitura de categorias para todos" ON categories
    FOR SELECT USING (true);

CREATE POLICY "Permitir inserção de categorias para usuários autenticados" ON categories
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Permitir atualização de categorias para usuários autenticados" ON categories
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Permitir exclusão de categorias para usuários autenticados" ON categories
    FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas para produtos (permitir leitura para todos, escrita apenas para usuários autenticados)
CREATE POLICY "Permitir leitura de produtos para todos" ON products
    FOR SELECT USING (true);

CREATE POLICY "Permitir inserção de produtos para usuários autenticados" ON products
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Permitir atualização de produtos para usuários autenticados" ON products
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Permitir exclusão de produtos para usuários autenticados" ON products
    FOR DELETE USING (auth.role() = 'authenticated');
