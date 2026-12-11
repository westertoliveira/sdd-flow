# Passo 2 — Retomada Direta Orientada por Disco

Inspecione `_sdd/specs/<active_demand>/` (ou `_sdd/demands/<active_demand>/` em demandas legadas):

| Condição física no disco | Estágio real | Próxima ação de Mark (Orquestrador) |
| :--- | :--- | :--- |
| Sem `_sdd/steering/` ou `project-soul.md` | Sem contexto | Rodar **Alan (`sdd-escavador`)** |
| Sem `requirements.md` ou `design.md` | Definição | Rodar **Martin (`sdd-arquiteto`)** |
| `requirements.md` + `design.md` sem aprovação | Gate 1 | Abrir **🛑 Gate 1** |
| Sem `tasks.md` ou `backlog.json` | Planejamento | Rodar **Elon (`sdd-planner`)** → **🛑 Gate 2** |
| `tasks.md` com tasks `pending` ou `in_progress` | Execução | Retomar com **Linus (`sdd-coordinator`)** (carregando steering do módulo) |
| Todas as tasks `done`, sem CI/QA `🟢 PASS` | Verificação | Rodar **James (CI)** → **Margaret (QA)** |
| CI + QA `🟢 PASS`, sem PR aberto | Review / PR | Rodar **Guido (`sdd-reviewer`)** → **🛑 Gate 3 (PR/Merge)** |

Ao retomar:
- Mostre em **2 linhas**: onde parou, quantas tasks faltam e o gate atual (`task` | `autopilot`) + links `file://` de `requirements.md`, `design.md` e `tasks.md`.
- Pergunte em 1 linha: *"Continuamos daqui?"*
