# Social Media Intelligence Frontend

Frontend SaaS em `Next.js + TypeScript + TailwindCSS` para uma plataforma de análise social com IA preditiva.

## Estrutura

- `src/app`: rotas com App Router
- `src/components`: UI, layout e blocos de domínio
- `src/lib/api`: cliente HTTP para o backend NestJS
- `src/lib/mocks`: dados temporários para interface e navegação
- `src/types`: contratos tipados de domínio

## Páginas iniciais

- `/login`
- `/register`
- `/dashboard`
- `/integrations`
- `/post-simulator`

## Rodando localmente

```bash
npm install
npm run dev
```

## Variáveis

Copie `.env.example` para `.env.local` e ajuste a URL da API.

## Docker

```bash
docker compose up --build
```

## Próximos passos recomendados

1. Conectar autenticação JWT com NestJS.
2. Substituir mocks por chamadas em `src/lib/api`.
3. Adicionar guards de tenant, billing e onboarding.
4. Implementar estados de loading, erro e skeletons.
