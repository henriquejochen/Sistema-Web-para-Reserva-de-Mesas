# Pizzaria Di Napoli — Sistema Web para Reserva de Mesas

Aplicação web completa para consulta de disponibilidade, reserva de mesas sem exigência de cadastro e gerenciamento operacional de salão para uma pizzaria.

## Objetivo

Centralizar e facilitar o agendamento de mesas pelos clientes — sem necessidade de criar conta ou senha — e oferecer à equipe do estabelecimento um painel seguro e organizado para recepção, controle de atrasos e gestão das mesas.

## Situação atual do projeto

**Concluído e integrado (pronto para produção/apresentação).**

Todas as etapas previstas — levantamento de requisitos, prototipação, modelagem de banco relacional, interface responsiva (mobile-first), API REST no Django, integração ponta a ponta, testes automatizados e empacotamento Docker para nuvem (Render + Neon PostgreSQL) — encontram-se implementadas:

- **Front-end e Back-end integrados:** fluxo completo de reserva sem conta, acesso/cancelamento por link exclusivo (`#reserva=...`) e área administrativa autenticada (`/equipe`).
- **Regras de negócio e consistência no banco:** alocação automática da menor mesa (ou junção de mesas da mesma área), proteção transacional contra reservas simultâneas (`UNIQUE` condicional por mesa/dia), `Idempotency-Key` contra duplicidades, proteção CSRF e *rate limiting*.
- **Infraestrutura pronta para nuvem:** imagem única via `Dockerfile` (servindo SPA + API + Admin na mesma origem com WhiteNoise e Gunicorn) configurada em `render.yaml`.

## Funcionalidades implementadas

### Cliente (acesso público, sem conta)

- Consultar disponibilidade por data, tamanho do grupo e preferência de área (interna, externa ou sem preferência), com sugestão automática de datas/áreas alternativas quando lotado;
- Realizar reserva em duas etapas informando previsão de chegada, nome, telefone com DDD e observações opcionais;
- Receber confirmação imediata com código identificador, mesa(s) alocada(s) pelo servidor e link exclusivo (`#reserva=...`);
- Consultar e cancelar reservas futuras pelo link exclusivo, com proteção contra cliques duplicados (`Idempotency-Key`).

### Equipe / Administrador (área autenticada em `/equipe`)

- Autenticação por sessão com proteção CSRF e controle de permissão (`is_staff`);
- Painel diário com indicadores em tempo real (reservas do dia, aguardando chegada e grupos presentes);
- Lista de reservas do dia com busca por cliente/telefone/código, filtros por status e horário de chegada, e atualização automática;
- Confirmação de chegada, conclusão de atendimento, cancelamento e liberação por ausência após tolerância configurável (calculada no servidor);
- Cadastro, edição de capacidade/área/situação operacional e ativação/inativação segura de mesas (preservando histórico e protegendo reservas futuras).

## Tecnologias utilizadas

- **Front-end:** React 19, TypeScript, Tailwind CSS v4 e Vite;
- **Back-end:** Python 3, Django 5, Django REST Framework, Gunicorn e WhiteNoise;
- **Banco de dados:** PostgreSQL (produção via Neon) e SQLite (desenvolvimento local);
- **Testes e qualidade:** Playwright (testes E2E multi-navegador), `django.test` (testes de API/regras de negócio) e Oxlint;
- **Infraestrutura e deploy:** Docker (multi-stage build) e Render;
- **Prototipação, versionamento e gestão:** Figma, Git/GitHub e Jira.

## Estrutura do repositório

```text
.
├── backend/        # API REST em Django, regras de negócio, alocação e testes
├── database/       # Scripts SQL de referência (schema e carga inicial de mesas)
├── docs/           # Requisitos, fluxo, contrato de API e guia de deploy
├── frontend/       # Aplicação SPA em React + TypeScript + Tailwind e testes E2E
├── Dockerfile      # Build unificado (Front-end + Django na mesma origem)
├── render.yaml     # Blueprint de deploy para o Render
└── README.md
```

## Como executar localmente

### 1. Back-end (Django)

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py criar_mesas
python manage.py createsuperuser
python manage.py runserver
```

Mais detalhes dos endpoints e variáveis em [backend/README.md](backend/README.md).

### 2. Front-end (React + Vite)

Em outro terminal:

```powershell
cd frontend
npm ci
```

Para conectar ao Django rodando em `http://localhost:8000`, crie o arquivo `frontend/.env.local` com:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Em seguida, inicie o servidor de desenvolvimento:

```powershell
npm run dev
```

> Sem `VITE_API_BASE_URL`, a interface opera em **modo demonstração local** (identificado visualmente na tela), útil para testes rápidos de interface sem servidor.

## Testes automatizados

- **Back-end (regras de negócio, concorrência, permissões e CSRF):**
  ```powershell
  cd backend
  python manage.py test reservas
  ```
- **Front-end (lint, tipagem, build e testes E2E com Playwright):**
  ```powershell
  cd frontend
  npm run lint
  npm run build
  npm run test:browser
  ```

## Documentação

- [Escopo, requisitos e regras de negócio](docs/requisitos.md)
- [Fluxo de reserva](docs/fluxo-reserva.md)
- [Contrato da API Front-end / Back-end](docs/contrato-api-frontend.md)
- [Guia de publicação no Render + Neon](docs/deploy-render.md)
- [Planejamento da prototipação](docs/prototipo.md)
- [Modelo relacional do banco (SQL)](database/schema.sql) e [carga inicial de mesas](database/seed.sql)

## Equipe

- **Kauã Fernandes Ghizzo** — Líder, Scrum Master e QA
- **Henrique Jochen de Oliveira** — UX/UI Front-End
- **Thiago de Souza Devilla** — Back-end
- **Vinicius Nunes Westrup** — Adm. Banco de Dados (DBA)
