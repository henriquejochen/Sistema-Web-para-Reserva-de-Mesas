# Front-end — Pizzaria Di Napoli

Interface web responsiva construída com **React 19, TypeScript, Tailwind CSS v4 e Vite**, integrada à API Django conforme [docs/contrato-api-frontend.md](../docs/contrato-api-frontend.md).

## Modos de execução

- **Integrado à API (`VITE_API_BASE_URL` definido):** realiza chamadas HTTP reais ao backend Django com cookies de sessão, proteção `X-CSRFToken`, `Idempotency-Key` na criação de reservas e validação das respostas do servidor. Em produção (Docker/Render), `VITE_API_BASE_URL=/api` serve site e API na mesma origem.
- **Demonstração local (`VITE_API_BASE_URL` vazio):** exibe aviso de simulação na interface e armazena mesas e reservas localmente no navegador (`localStorage`/`sessionStorage`), com login demonstrativo (`equipe` / `napoli-demo`).

## Comandos principais

```bash
npm ci               # Instala dependências
npm run dev          # Inicia ambiente de desenvolvimento (http://localhost:5173)
npm run lint         # Verifica código com Oxlint
npm run build        # Checa tipos (tsc -b) e gera build de produção em dist/
npm run test:browser # Executa suíte E2E com Playwright
```

Para conectar ao Django local (`http://localhost:8000`), crie `frontend/.env.local`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Principais fluxos da interface

### Reserva por dia, sem conta (`/`, `/reservar`, `/reserva`)

1. O cliente acessa o site sem login e escolhe **Reservar mesa**.
2. Seleciona data, número de pessoas, área preferida e previsão de chegada (respeitando o horário configurado pelo servidor; após o encerramento do dia atual, a data inicial já avança automaticamente para o dia seguinte).
3. Informa nome, telefone com DDD (10 ou 11 dígitos) e observação opcional, revisando o resumo antes de confirmar.
4. Recebe o código da reserva, mesa(s) alocada(s) e o **link exclusivo** (`#reserva=...`), com botão para copiar.
5. Em **Consultar reserva**, acessa ou cancela reservas futuras usando exclusivamente esse link.

### Área da equipe (`/equipe`, `/equipe/reservas`, `/equipe/mesas`)

- Acesso restrito a usuários autenticados da equipe (`is_staff` no Django).
- **Painel:** resumo rápido das reservas de hoje, grupos aguardando chegada e grupos presentes.
- **Reservas do dia:** filtro por data, busca por nome/telefone/código, filtro por status e previsão de chegada, alerta visual de atraso (15 min) e ações autorizadas pelo servidor (*Confirmar chegada*, *Concluir atendimento*, *Cancelar reserva* e *Liberar por ausência* após 30 min).
- **Gerenciamento de mesas:** cadastro de novas mesas, edição de número/capacidade/área/situação operacional e ativação/inativação validada pelo servidor.
