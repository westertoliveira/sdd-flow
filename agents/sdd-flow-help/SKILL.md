---
name: sdd-flow-help
description: Explica em linguagem simples e acessível os 11 agentes do sdd-flow, o fluxo de desenvolvimento, os gates humanos (task, history, epic) e os comandos úteis do CLI e do chat.
disable-model-invocation: true
license: MIT
compatibility: Claude Code, Antigravity, Codex, OpenCode, Gemini CLI, Cursor e demais harnesses compatíveis com Agent Skills.
metadata:
  author: sdd-flow
  version: "1.0.0"
  framework: sdd-flow
  role: help
---

Apresente ao usuário, em **linguagem simples e direta**, o mapa do time de 11 agentes do `sdd-flow` e os principais comandos disponíveis:

### O Time do `sdd-flow` (11 Agentes)

1. **Orquestrador (`/sdd-flow`)** — Maestro do fluxo: aciona cada especialista na ordem certa, guarda o progresso e respeita seus gates.
2. **Escavador** — Lê o projeto e descobre stack, arquitetura, padrões, testes e CI (funciona em projeto existente ou novo).
3. **Arquiteto** — Transforma sua ideia em uma Spec clara, com regras de negócio e critérios de aceite testáveis. *(Gate humano obrigatório)*
4. **Planner** — Fatia a Spec em **Épicos → Histórias → Tarefas (máx. 30 min, verticais e incrementais) → Subtarefas** por dependência. *(Gate humano obrigatório)*
5. **Scribber** — Cadastra e atualiza tudo no Jira, Trello, GitHub, Linear e no Board local (`board.md`).
6. **UX Designer** *(só Frontend)* — Desenha fluxos de uso, telas vazias/carregando/erro e micro-interações.
7. **UI Designer** *(só Frontend)* — Cria ou estende o Design System (cores, tipografia, componentes) adaptado à stack visual.
8. **Dev Senior** — Implementa com Clean Code, padrões do projeto, testes unitários + integração, commit atômico e resumo ao fim de cada tarefa.
9. **QA Independente** — Testa a entrega de forma crítica, caça casos de borda e emite parecer formal.
10. **Continuous Integration (CI)** — Escreve/atualiza e executa a esteira automática de lint, build e testes.
11. **Reviewer Senior** — Cruza Spec + Código + QA + CI e aprova ou reprova a branch/PR para merge. *(Gate humano obrigatório)*

### Controle de Ritmo (Gates) a qualquer momento

- `/sdd-flow gate task` (ou `npx sdd-flow gate task`) → **Mais lento / controle máximo** (pausa a cada tarefa ≤30 min)
- `/sdd-flow gate history` (ou `story`) → **Equilibrado** (pausa ao final de cada história)
- `/sdd-flow gate epic` → **Mais rápido** (pausa ao final de cada épico)

### Outros comandos úteis

- `/sdd-flow pause` / `/sdd-flow resume` — pausa uma demanda para atender outra e retoma depois.
- `/sdd-flow amend <ajuste>` — registra ajuste pequeno na Spec antes de mexer no código.
- `/sdd-flow sync` — atualiza o mapa do projeto após entregas.
- `npx sdd-flow mcp` — conecta MCPs úteis (Jira, Trello, Figma, Pencil.dev, IntelliJ, Playwright, Context7, GitHub, Linear).
- `npx sdd-flow status` / `npx sdd-flow doctor` — acompanha progresso e saúde do ambiente.
