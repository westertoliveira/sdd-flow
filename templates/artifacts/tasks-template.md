# Tasks — {{DEMAND_ID}}: {{TITLE}}

> **Modo de Gate:** `{{GATE_MODE}}` (`task` = pausa por tarefa | `piloto-automatico` = só para no PR final)
> **Legenda:** `[ ]` Pendente · `[-]` Em Progresso · `[x]` Concluído · `[!]` Bloqueado
> **Sincronizado por Grace (Scribber):** Trello / Jira / GitHub / Linear (`{{PROVIDER}}`)

## Progresso Geral
- **Requisitos cobertos:** `REQ-01`, `REQ-02`
- **Status:** `0 / N tasks` · `0 / M subtasks`

---

## Onda 1 (Execução Paralela sem Conflito)

- [ ] **T01 — [Título vertical da task]** · `Bob (Backend)` · `~20 min` · `Card: -`
  - **Requirements:** `REQ-01` (`AC-01.1`, `AC-01.2`)
  - **Design:** `design.md#3-contratos-de-api--backend`
  - **Escopo de arquivos:** `src/...`
  - **Subtasks:**
    - [ ] `ST01.1` [Implementar camada principal espelhando arquivo-modelo]
    - [ ] `ST01.2` [Cobrir validações e casos de borda]
    - [ ] `ST01.3` [Escrever/rodar testes unitários]
  - **Entrega:** *(commit / resumo / evidência preenchidos ao concluir)*

- [ ] **T02 — [Título vertical da task]** · `Dan (Frontend)` · `~25 min` · `depends_on: [T01]` · `Card: -`
  - **Requirements:** `REQ-02` (`AC-02.1`)
  - **Design:** `design.md#4-ux--ui--frontend`
  - **Escopo de arquivos:** `src/ui/...`
  - **Subtasks:**
    - [ ] `ST02.1` [Criar componente/tela reutilizando catálogo]
    - [ ] `ST02.2` [Implementar estados loading, vazio, erro e sucesso]
    - [ ] `ST02.3` [Integrar com API e validar testes]
  - **Entrega:** *(commit / resumo / evidência preenchidos ao concluir)*

---

## Verificação & Entrega (Pós-Ondas)
- [ ] **QA (`Margaret`):** Todos os `AC-xx.y` verificados + casos de borda + segurança
- [ ] **CI / Jenkins (`James`):** Lint + Typecheck + Build + Testes + Jenkinsfile (`🟢 PASS` / `🔴 FAIL`)
- [ ] **Review (`Guido`):** Auditoria (`requirements` + `design` + `tasks` + código) e abertura do PR
- [ ] **PR / Merge:** Link do PR + `release-notes.md`
