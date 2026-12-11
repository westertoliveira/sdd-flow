# Passo 2 — Retomada Direta Orientada por Disco

Inspecione `_sdd/specs/<active_demand>/` (ou `_sdd/demands/<active_demand>/` em demandas legadas):

| Condição física no disco | Estágio real | Próxima ação de Mark (Orquestrador) |
| :--- | :--- | :--- |
| Sem `_sdd/steering/` ou `project-soul.md` | Fase 0 (Descoberta) | Rodar **Alan (`sdd-escavador`)** + **James (CI)** + **Margaret (QA)** |
| Sem `requirements.md` | Fase 1 (`requirements`) | Rodar **Martin** (SÓ `requirements.md`) → `validate --phase requirements` → **🛑 Gate 1** |
| `requirements.md` aprovado, sem `design.md` | Fase 2 (`design`) | Rodar **Martin** (SÓ `design.md`) → `validate --phase design` → **🛑 Gate 2** |
| `design.md` aprovado, sem `tasks.md` | Fase 3 (`tasks`) | Rodar **Elon** (`tasks.md` + `backlog.json`) → `validate --phase tasks` → **🛑 Gate 3** |
| `tasks.md` com tasks `pending` ou `in_progress` | Fase 4 (Execução) | Retomar com **Linus (`sdd-coordinator`)** (carregando steering do módulo) |
| Todas as tasks `done`, sem CI/QA `🟢 PASS` | Verificação | Rodar **James (CI)** → **Margaret (QA)** |
| CI + QA `🟢 PASS`, sem PR aberto | Review / PR | Rodar **Guido (`sdd-reviewer`)** → **🛑 Gate 4 (PR/Merge)** |

Ao retomar:
- Mostre em **2 linhas**: onde parou, quantas tasks faltam e o gate atual (`task` | `autopilot`) + links `file://` de `requirements.md`, `design.md` e `tasks.md`.
- Pergunte em 1 linha: *"Continuamos daqui?"*
