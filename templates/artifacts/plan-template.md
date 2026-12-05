# Plano de Execução — {{DEMAND_ID}}: {{TITLE}}

> **Status:** Aguardando Gate do Planner | **Regra:** Tarefas de no máximo **30 minutos**, **verticais e incrementais**, ordenadas por dependência.

## 1. Resumo do Fatiamento
- **Total:** X Épico(s) · Y História(s) · Z Tarefa(s)
- **Inclui tarefas de Frontend (aciona UX + UI):** Sim / Não

## 2. Grafo de Dependências
```mermaid
flowchart LR
    T01["T01 (20m)"] --> T02["T02 (25m)"]
```

## 3. Hierarquia (Épicos → Histórias → Tarefas → Subtarefas)

### Épico E01 — [Nome do Épico]
> Valor entregue pelo épico em 1 frase.

#### História H01 — [Nome da História] (`frontend: true|false`)
> Critério de pronto da história em linguagem simples.

- [ ] **T01** — [Título vertical da tarefa] (`~20 min`, `depends_on: []`, `frontend: false`)
  - **Valor incremental:** O que passa a funcionar ao final desta tarefa.
  - **Subtarefas:**
    - [ ] **ST01.1** — ...
    - [ ] **ST01.2** — Escrever testes unitários e de integração.
  - **Critério de Pronto (DoD):** ...
