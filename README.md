# Dashboard de Produtos

<img src="./preview/dashboard-screen.png" alt="">

Um sistema completo de gerenciamento de produtos e categorias construído com Next.js 15, Supabase e TypeScript.

## Funcionalidades

- ✅ **Dashboard com estatísticas** - Visualize métricas importantes dos seus produtos
- ✅ **Gerenciamento de Categorias** - CRUD completo de categorias
- ✅ **Gerenciamento de Produtos** - CRUD completo de produtos com validação
- ✅ **Upload de Imagens** - Sistema de upload para Supabase Storage
- ✅ **Preview de Imagens** - Visualização prévia antes do upload
- ✅ **Validação com Zod** - Validação robusta de formulários
- ✅ **Interface Responsiva** - Design adaptável para todos os dispositivos
- ✅ **Filtros e Busca** - Sistema de filtros avançado para produtos
- ✅ **Produtos em Destaque** - Sistema de destaque para produtos
- ✅ **Row Level Security** - Segurança avançada no banco de dados

## Tecnologias Utilizadas

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL + Storage + Auth)
- **Validação**: Zod + React Hook Form
- **Upload**: React Dropzone
- **Icons**: Lucide React

## Pré-requisitos

- Node.js 18+ 
- Conta no Supabase
- Git

## Configuração do Projeto

### 1. Clone o repositório

\`\`\`bash
git clone <url-do-repositorio>
cd dashboard-produtos
\`\`\`

### 2. Instale as dependências

\`\`\`bash
npm install
# ou
yarn install
# ou
pnpm install
\`\`\`

### 3. Configure o Supabase

1. Crie um novo projeto no [Supabase](https://supabase.com)
2. Vá para **Settings > API** e copie:
   - Project URL
   - Anon public key

### 4. Configure as variáveis de ambiente

1. Copie o arquivo de exemplo:
\`\`\`bash
cp .env.example .env.local
\`\`\`

2. Preencha as variáveis no arquivo \`.env.local\`:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### 5. Configure o banco de dados

Execute os scripts SQL na seguinte ordem no **SQL Editor** do Supabase:

#### 5.1. Criar tabelas e índices
\`\`\`sql
-- Execute o conteúdo do arquivo: scripts/01-create-tables.sql
\`\`\`

#### 5.2. Inserir categorias iniciais
\`\`\`sql
-- Execute o conteúdo do arquivo: scripts/02-seed-categories.sql
\`\`\`

#### 5.3. Configurar Row Level Security
\`\`\`sql
-- Execute o conteúdo do arquivo: scripts/03-setup-rls.sql
\`\`\`

#### 5.4. Configurar Storage
\`\`\`sql
-- Execute o conteúdo do arquivo: scripts/04-create-storage-bucket.sql
\`\`\`

### 6. Execute o projeto

\`\`\`bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
\`\`\`

Acesse [http://localhost:3000](http://localhost:3000) para ver o resultado.

## Estrutura do Projeto

\`\`\`
├── app/                          # App Router do Next.js
│   ├── categories/              # Páginas de categorias
│   ├── products/                # Páginas de produtos
│   ├── globals.css              # Estilos globais
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Dashboard principal
├── components/                   # Componentes React
│   ├── dashboard/               # Componentes do dashboard
│   ├── categories/              # Componentes de categorias
│   ├── products/                # Componentes de produtos
│   └── ui/                      # Componentes base (shadcn/ui)
├── lib/                         # Utilitários e configurações
│   ├── services/                # Serviços de API
│   ├── supabase/                # Configuração do Supabase
│   ├── types/                   # Tipos TypeScript
│   ├── validations/             # Schemas de validação
│   └── utils.ts                 # Funções utilitárias
├── scripts/                     # Scripts SQL
└── hooks/                       # Custom hooks
\`\`\`

## Esquema do Banco de Dados

### Tabela: categories
- \`id\` (UUID, PK)
- \`name\` (VARCHAR, UNIQUE)
- \`slug\` (VARCHAR, UNIQUE)
- \`description\` (TEXT)
- \`created_at\` (TIMESTAMP)
- \`updated_at\` (TIMESTAMP)

### Tabela: products
- \`id\` (UUID, PK)
- \`name\` (VARCHAR)
- \`description\` (TEXT)
- \`price\` (DECIMAL)
- \`category_id\` (UUID, FK)
- \`sizes\` (TEXT[])
- \`main_image\` (TEXT)
- \`additional_images\` (TEXT[])
- \`featured\` (BOOLEAN)
- \`brand\` (VARCHAR)
- \`material\` (VARCHAR)
- \`active\` (BOOLEAN)
- \`created_at\` (TIMESTAMP)
- \`updated_at\` (TIMESTAMP)

### Storage: bucket 'box'
- Pasta: \`produtos/\` - Para armazenar imagens dos produtos

## Funcionalidades Detalhadas

### Dashboard Principal
- Contador de produtos cadastrados
- Contador de categorias cadastradas
- Produtos em destaque
- Produtos recentes
- Ações rápidas

### Gerenciamento de Categorias
- Listar todas as categorias
- Criar nova categoria
- Editar categoria existente
- Excluir categoria
- Validação de slug único
- Contador de produtos por categoria

### Gerenciamento de Produtos
- Listar todos os produtos com filtros
- Criar novo produto
- Editar produto existente
- Excluir produto (soft delete)
- Upload de imagem principal (obrigatória)
- Upload de imagens adicionais (até 5)
- Preview de imagens antes do upload
- Validação completa de formulários
- Sistema de produtos em destaque
- Filtros por categoria, destaque e busca
- Suporte a múltiplos tamanhos

### Sistema de Upload
- Drag & drop de imagens
- Preview em tempo real
- Validação de tipo e tamanho (máx 5MB)
- Upload para Supabase Storage
- Organização em pastas por produto

## Scripts Disponíveis

- \`npm run dev\` - Inicia o servidor de desenvolvimento
- \`npm run build\` - Cria build de produção
- \`npm run start\` - Inicia servidor de produção
- \`npm run lint\` - Executa o linter

## Validações Implementadas

### Produtos
- Nome obrigatório (máx 255 caracteres)
- Preço obrigatório (maior que 0)
- Imagem principal obrigatória
- URLs de imagem válidas
- Categoria válida (UUID)

### Categorias
- Nome obrigatório (máx 255 caracteres)
- Slug obrigatório e único
- Slug deve conter apenas letras minúsculas, números e hífens

## Segurança

- **Row Level Security (RLS)** habilitado em todas as tabelas
- Políticas de acesso configuradas
- Validação de uploads no Storage
- Sanitização de dados de entrada
- Validação de tipos com TypeScript

## Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### Outras plataformas
Certifique-se de configurar as variáveis de ambiente corretamente.

## Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit suas mudanças (\`git commit -m 'Add some AmazingFeature'\`)
4. Push para a branch (\`git push origin feature/AmazingFeature\`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique se todas as variáveis de ambiente estão configuradas
2. Confirme se os scripts SQL foram executados corretamente
3. Verifique se o bucket 'box' foi criado no Supabase Storage
4. Consulte os logs do console para erros específicos

## Roadmap

- [ ] Sistema de autenticação
- [ ] Relatórios avançados
- [ ] Export/Import de produtos
- [ ] Sistema de tags
- [ ] Histórico de alterações
- [ ] API REST pública
- [ ] Integração com e-commerce
\`\`\`

```json file="" isHidden
