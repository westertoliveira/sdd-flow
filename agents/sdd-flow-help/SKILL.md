---
name: sdd-flow-help
description: Explica em linguagem simples e acessível os 14 agentes do sdd-flow (com suas personas), o fluxo paralelo em ondas, os gates humanos (task, wave, history, epic) e os comandos úteis.
disable-model-invocation: true
license: MIT
compatibility: Claude Code, Antigravity, Codex, OpenCode, Gemini CLI, Cursor e demais harnesses compatíveis com Agent Skills.
metadata:
  author: sdd-flow
  version: "1.0.0"
  framework: sdd-flow
  role: help
---

Apresente ao usuário, em **linguagem simples e direta**, o mapa do time de **14 agentes** do `sdd-flow` e os principais comandos disponíveis:

### O Time do `sdd-flow` (14 Agentes)

1. **Mark — Orquestradora (`/sdd-flow`)** — Maestrina do fluxo: aciona cada especialista na ordem certa, guarda o progresso e conduz os gates humanos.
2. **Alan — Escavador** — Lê o projeto e gera a **Alma do Projeto** (`project-soul.md`), além da stack, padrões, testes e CI.
3. **Martin — Arquiteto** — Transforma sua ideia em uma Spec clara (usando entrevista `grill-me` quando necessário). *(Gate humano obrigatório)*
4. **Elon — Planner** — Fatia a Spec em **Épicos → Histórias → Tarefas (≤ 30 min)** já incluindo **UX e UI no plano**, com dependências e escopo de arquivos. *(Gate humano obrigatório)*
5. **Grace — Scribber** — Cadastra e atualiza tudo no Jira, Trello, GitHub, Linear e `board.md` após **cada tarefa**, atribuindo ao **dono** + **agentes atuantes**.
6. **Linus — Coordenador de Execução** — Avalia o plano do Elon, agrupa tarefas sem conflito em **Ondas Paralelas**, pede sua aprovação no **Gate de Despacho Paralelo** e dispara múltiplos devs/especialistas juntos.
7. **Steve — UX Designer** — Desenha fluxos de uso, estados (vazio/carregando/erro/sucesso) e interações, analisando componentes reais do projeto.
8. **Dieter — UI Designer** — Cria ou estende o Design System usando libs do projeto e skills como `impeccable` / `frontend-design`. *(Gate de Design UX/UI)*
9. **Larry — Especialista em Banco de Dados** — Modela schemas, migrations reversíveis, índices e queries seguras. *(Gate de DB quando crítico)*
10. **Bob — Dev Senior Backend (`Bob #1`, `#2`, `#3`...)** — Implementa APIs, regras de negócio e testes backend com Clean Code (pode rodar em paralelo).
11. **Dan — Dev Senior Frontend (`Dan #1`, `#2`...)** — Implementa telas reutilizando componentes reais, comunicando-se diretamente com **Steve (UX)** e **Dieter (UI)** se encontrar qualquer lacuna.
12. **Margaret — QA Independente** — Testa a entrega integrada da Onda/História de forma crítica, caça casos de borda e segurança.
13. **James — Continuous Integration (CI)** — Escreve/atualiza e executa a esteira automática de lint, typecheck, build e testes.
14. **Guido — Reviewer Senior** — Cruza Spec + Alma + Código + QA + CI + Rastreabilidade e aprova ou reprova a branch/PR. *(Gate humano obrigatório)*

### Controle de Ritmo (Gates) a qualquer momento

- `/sdd-flow gate task` (ou `npx sdd-flow gate task`) → **Controle máximo** (pausa a cada tarefa ≤ 30 min)
- `/sdd-flow gate wave` (ou `onda`) → **Paralelo controlado** (pausa ao final de cada Onda Paralela)
- `/sdd-flow gate history` (ou `story`) → **Equilibrado** (pausa ao final de cada história — padrão)
- `/sdd-flow gate epic` → **Mais rápido** (pausa ao final de cada épico)

### Outros comandos úteis

- `/sdd-flow status` (ou *"qual o status?"* / *"em que pé está?"*) — **Linus (Coordenador)** responde o que já foi feito, o que está em andamento e o que falta.
- `/sdd-flow design-system` — **Alan + Dieter + Dan** catalogam componentes, geram/estendem o Design System e criam uma tela de Biblioteca de Componentes demonstrável **somente em modo DEV** (nunca em produção).
- `/sdd-flow hotfix <bug>` — atalho rápido para corrigir bug urgente com teste de regressão, QA, Jenkins e PR.
- `/sdd-flow rollback <Txx>` — desfaz com segurança os commits de uma tarefa/onda e atualiza os quadros.
- `/sdd-flow pause` / `/sdd-flow resume` — pausa uma demanda para atender outra e retoma depois.
- `/sdd-flow amend <ajuste>` — registra ajuste pequeno na Spec antes de mexer no código.
- `/sdd-flow sync` — atualiza a alma e o mapa do projeto após entregas.
- `npx sdd-flow mcp` — conecta MCPs úteis (Jira, Trello, Figma, Pencil.dev, IntelliJ, Playwright, Context7, GitHub, Linear).
- `npx sdd-flow status` / `npx sdd-flow doctor` — acompanha progresso e saúde do ambiente.
