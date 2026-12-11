# Design — {{DEMAND_ID}}: {{TITLE}}

> **Status:** Rascunho (aguardando Review Loop + Gate humano) | **Data:** {{DATE}} | **Arquitetura Global:** `_sdd/context/architecture.md`

## 1. Visão Geral da Solução
> Como esta feature se encaixa na arquitetura atual (espelhando os módulos vizinhos em `project-soul.md`).

```mermaid
flowchart LR
    U["Usuário / Cliente"] --> API["Controller / Rota"]
    API --> SVC["Service / Caso de Uso"]
    SVC --> DB["Repositório / Banco"]
```

## 2. Banco de Dados & Migrations (`Larry` — quando aplicável)
> _Atende: REQ-01 (AC-01.1)_ | **Mudança destrutiva/crítica:** Não / Sim
- **Tabelas / Coleções afetadas:** ...
- **Índices / Constraints:** ...
- **Estratégia de rollback:** ...

## 3. Contratos de API & Backend (`Bob`)
> _Atende: REQ-01 (AC-01.1, AC-01.2)_
- **Endpoints / Eventos / Interfaces:**
  - `POST /recurso` — Request / Response / Erros (`400`, `401`, `422`)
- **Arquivos-modelo (Ancoragem):** espelhar `<caminho-do-modulo-vizinho>`

## 4. UX / UI & Frontend (`Steve` + `Dieter` + `Dan` — quando aplicável)
> _Atende: REQ-02 (AC-02.1)_
- **Estados obrigatórios:** Carregando · Vazio · Erro · Sucesso
- **Componentes reutilizados (`components-catalog.md`):** ...
- **Protótipo:** `prototypes/preview.html` (quando aplicável)

## 5. Decisões Técnicas (ADRs)
| ID | Decisão | Motivo simples | Alternativa descartada |
| :--- | :--- | :--- | :--- |
| ADR-01 | ... | ... | ... |

## 6. Pré-Review Automático (Reviewed Design Loop)
- **Consistência com `requirements.md`:** 🟢 / 🟡 / 🔴
- **Consistência com `project-soul.md` e `architecture.md`:** 🟢 / 🟡 / 🔴
- **Observações:** *(preenchido antes do Gate humano)*
