# Adaptadores do Scribber (Jira, Trello, GitHub, Linear e Board Local)

## Mapeamento de Hierarquia

| `sdd-flow` | Jira | Trello | GitHub Issues / Projects | Linear |
| :--- | :--- | :--- | :--- | :--- |
| **Épico (`E01`)** | Issue Type `Epic` | Lista ou Label `E01` | Milestone / Label `epic:E01` | Project / Milestone |
| **História (`H01`)** | Issue Type `Story` (vinculada ao Epic) | Card principal | Issue pai (com tasklist) | Issue pai |
| **Tarefa (`T01`)** | `Task` ou `Sub-task` | Card ou Checklist item | Sub-issue / Item da tasklist | Sub-issue |
| **Subtarefa (`ST01.1`)** | Checklist / descrição da tarefa | Item de Checklist no Card | Checkbox `- [ ]` no corpo | Checkbox no corpo |

## Mapeamento de Status

| `backlog.json` | Coluna / Status Padrão |
| :--- | :--- |
| `pending` | A Fazer / To Do |
| `in_progress` | Em Andamento / In Progress |
| `in_qa` | Em QA / Testing |
| `in_review` | Em Revisão / Code Review |
| `blocked` | Bloqueado / Reprovado |
| `done` | Concluído / Done |

## Atribuição de Dono e Agentes por Plataforma

| Plataforma | Dono (Assignee) | Agentes que trabalham na Task |
| :--- | :--- | :--- |
| **Jira** | `assignee` = usuário autenticado do projeto (`user_name`) | Labels `agent:<persona>` + `specialty:<tipo>` + bloco *"Time de Agentes na Task"* na descrição/comentário |
| **Trello** | `idMembers` = usuário dono do board (`user_name`) | Labels por especialidade/agente + comentário de andamento |
| **GitHub Issues** | `assignees` = usuário dono autenticado | Labels `agent:<persona>`, `specialty:<tipo>` + checklist/comentário |
| **Linear** | `assigneeId` = usuário dono autenticado | Labels `agent:<persona>`, `specialty:<tipo>` + comentário |

## Regras de Segurança e Idempotência

- Antes de criar qualquer item externo, verifique se `external_id` já existe em `backlog.json`. Se existir, **atualize** em vez de duplicar.
- Nunca grave tokens ou senhas em `_sdd/` ou `.sdd-flow/config.toml`.
- Se o usuário quiser conectar um MCP rapidamente, sugira executar `npx sdd-flow mcp add jira` ou `npx sdd-flow mcp add trello`.
