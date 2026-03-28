# Todo List - React + Node.js + Supabase

Projeto Todo List com frontend em React + Vite e backend em Express + Supabase (PostgreSQL), preparado para deploy na Vercel.

## Pré-requisitos

- Node.js 18+
- npm
- Conta no Supabase

## Banco de dados

No SQL Editor do Supabase, execute:

```sql
create extension if not exists pgcrypto;

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  created_at timestamptz not null default now()
);
```

## Instalação local

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Variáveis de ambiente

O backend lê as seguintes variáveis:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (recomendado para backend server-side)
- `SUPABASE_ANON_KEY` (opcional, usado como fallback)

Para rodar local:

1. Copie `backend/.env.example` para `backend/.env`.
2. Preencha `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.

Para rodar na Vercel, configure as mesmas variáveis no painel do projeto.

## Rodando localmente

Na raiz do projeto:

```bash
npm run dev
```

Isso sobe:

- Frontend em `http://localhost:5173`
- Backend em `http://localhost:3333/api`

Observação: no desenvolvimento, o Vite faz proxy de `/api` para `http://localhost:3333`.

## Teste rápido local

Com o projeto rodando (`npm run dev`):

```powershell
Invoke-RestMethod -Method Get -Uri "http://localhost:3333/api/health"
Invoke-RestMethod -Method Post -Uri "http://localhost:3333/api/tasks" -ContentType "application/json" -Body '{"title":"Teste local"}'
Invoke-RestMethod -Method Get -Uri "http://localhost:3333/api/tasks"
```

## Deploy na Vercel

Este projeto já está configurado com `vercel.json` para:

- Servir o frontend (Vite build estático)
- Expor a API Express em `/api/*` como função serverless

Passos:

1. Faça push do repositório para GitHub/GitLab/Bitbucket.
2. Importe o projeto na Vercel.
3. Em `Project Settings > Environment Variables`, configure:
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - (opcional) `SUPABASE_ANON_KEY`
4. Faça o deploy.

Depois de publicar, o frontend usa automaticamente a mesma origem e chama a API em `/api/tasks`.
