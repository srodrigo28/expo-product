-- Configuração do bucket de storage para imagens

-- Criar bucket 'box' se não existir
INSERT INTO storage.buckets (id, name, public)
VALUES ('box', 'box', true)
ON CONFLICT (id) DO NOTHING;

-- Política para permitir upload de imagens
CREATE POLICY "Permitir upload de imagens para usuários autenticados" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'box' 
        AND auth.role() = 'authenticated'
        AND (storage.foldername(name))[1] = 'produtos'
    );

-- Política para permitir leitura de imagens para todos
CREATE POLICY "Permitir leitura de imagens para todos" ON storage.objects
    FOR SELECT USING (bucket_id = 'box');

-- Política para permitir atualização de imagens para usuários autenticados
CREATE POLICY "Permitir atualização de imagens para usuários autenticados" ON storage.objects
    FOR UPDATE USING (
        bucket_id = 'box' 
        AND auth.role() = 'authenticated'
        AND (storage.foldername(name))[1] = 'produtos'
    );

-- Política para permitir exclusão de imagens para usuários autenticados
CREATE POLICY "Permitir exclusão de imagens para usuários autenticados" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'box' 
        AND auth.role() = 'authenticated'
        AND (storage.foldername(name))[1] = 'produtos'
    );
