# Passo 2 — Retomada Orientada por Artefatos Físicos

Nunca confie apenas em memória de conversa. Inspecione a pasta `_sdd/demands/<active_demand>/` no disco:

| Condição física no disco | Estágio real | Próxima ação de Mark (Orquestradora) |
| :--- | :--- | :--- |
| Sem `_sdd/context/project-profile.json` ou `project-soul.md` | Sem contexto | Rodar **Alan (`sdd-escavador`)** |
| Sem `spec.md` | Início | Rodar **Martin (`sdd-arquiteto`)** |
| `spec.md` existe, sem marcador `APROVADA` ou sem `plan.md` | Gate de Spec / Planner | Se Spec não aprovada → **Gate de Spec**; se aprovada → rodar **Elon (`sdd-planner`)** |
| `plan.md` e `backlog.json` existem, mas `board.md` não existe | Gate do Planner / Scribber | Se Plano não aprovado → **Gate do Planner**; se aprovado → rodar **Grace (`sdd-scribber`)** |
| `backlog.json` tem tarefas `ux`/`ui` concluídas sem aprovação em `gates-log.jsonl` (com `gates.design = true`) | Gate de Design | Apresentar **Gate Humano de Design UX/UI** antes de liberar `frontend` |
| `backlog.json` tem tarefas `pending` ou `in_progress` | Execução em Ondas | Ler `project-soul.md` + `handoff.md` e acionar **Linus (`sdd-coordinator`)** para retomar a Onda |
| Todas as tarefas da História atual estão `done`, sem `reviews/<Hxx>-review.md` aprovado | Revisão da História | Rodar **Guido (`sdd-reviewer`)** e apresentar **Gate de História/PR** |
| Todas as Histórias do Épico aprovadas | Fechamento do Épico | Apresentar **Gate Final do Épico** e oferecer `sync` |

Ao retomar:
1. Leia `project-soul.md` e `handoff.md` primeiro (contexto enxuto).
2. Mostre em 3 linhas onde a demanda parou, quantas tarefas faltam e qual é o gate atual (`task` | `wave` | `history` | `epic`).
3. Pergunte se deseja continuar dali, alterar o gate ou pausar.
