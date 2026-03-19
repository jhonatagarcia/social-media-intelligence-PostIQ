# Social Media Intelligence Frontend

Frontend do projeto **Social Media Intelligence**, construído com `Next.js`, `React`, `TypeScript` e `TailwindCSS`.

## Stack

- `Next.js 15` (App Router)
- `React 19`
- `TypeScript 5`
- `TailwindCSS 3`
- `ESLint`

## Requisitos

- `Node.js` 20+ (recomendado)
- `npm` 10+

## Como rodar localmente

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente:

```bash
cp .env.example .env.local
```

3. Suba o ambiente de desenvolvimento:

```bash
npm run dev
```

Aplicação disponível em `http://localhost:3000`.

## Variáveis de ambiente

Arquivo `.env.example`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
NEXT_PUBLIC_APP_NAME=Social Media Intelligence
```

## Scripts úteis

- `npm run dev`: inicia o app em modo desenvolvimento
- `npm run build`: gera build de produção
- `npm run start`: sobe o build de produção
- `npm run lint`: valida padrão de código
- `npm run typecheck`: valida tipos TypeScript

## Rotas atuais

- `/` (redirecionamento/entrada)
- `/login`
- `/register`
- `/dashboard`
- `/integrations`
- `/post-simulator`

## Estrutura do projeto

- `src/app`: rotas e layouts do App Router
- `src/components`: componentes de UI e domínio
- `src/lib/api`: cliente para integração com backend
- `src/lib/mocks`: dados mockados para desenvolvimento
- `src/types`: tipos e contratos da aplicação
- `src/styles`: estilos globais

## Docker

```bash
docker compose up --build
```

## Próximos passos

1. Integrar autenticação real com backend (JWT/session).
2. Substituir mocks por chamadas reais em `src/lib/api`.
3. Adicionar estado de loading/erro/skeleton nas telas principais.
