# Passo 2 — Retomada Orientada por Artefatos Físicos

Nunca confie apenas em memória de conversa. Inspecione a pasta `_sdd/demands/<active_demand>/` no disco:

| Condição física no disco | Estágio real | Próxima ação do Orquestrador |
| :--- | :--- | :--- |
| Sem `_sdd/context/project-profile.json` | Sem contexto | Rodar **Escavador** |
| Sem `spec.md` | Início | Rodar **Arquiteto** |
| `spec.md` existe, sem marcador `APROVADA` ou sem `plan.md` | Gate de Spec / Planner | Se Spec não aprovada → apresentar **Gate de Spec**; se aprovada → rodar **Planner** |
| `plan.md` e `backlog.json` existem, mas `board.md` não existe | Gate do Planner / Scribber | Se Plano não aprovado → apresentar **Gate do Planner**; se aprovado → rodar **Scribber** |
| `backlog.json` tem tarefas `pending` ou `in_progress` | Execução | Ler `handoff.md` (se existir), identificar próxima tarefa desbloqueada por `depends_on` e retomar (UX/UI se frontend → Dev Senior → Scribber → QA → CI) |
| Todas as tarefas da História atual estão `done`, sem `reviews/<Hxx>-review.md` aprovado | Revisão da História | Rodar **Reviewer Senior** e apresentar Gate de História/PR |
| Todas as Histórias do Épico aprovadas | Fechamento do Épico | Apresentar **Gate Final do Épico** e oferecer `sync` |

Ao retomar:
1. Leia `handoff.md` primeiro (contexto enxuto).
2. Mostre em 3 linhas onde a demanda parou, quantas tarefas faltam e qual é o gate atual (`task` | `history` | `epic`).
3. Pergunte se deseja continuar dali, alterar o gate ou pausar.
