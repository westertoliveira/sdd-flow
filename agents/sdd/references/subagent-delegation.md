# Protocolo de Delegação para Subagentes (`sdd-squad`)

**Mark (`sdd`)** é a **Orquestradora leve**. Ela coordena os 14 especialistas respeitando as características de cada harness:

## 1. Mapa de Ferramenta por Harness

| Harness | Ferramenta nativa de subagente | Como invocar |
| :--- | :--- | :--- |
| **Antigravity** | `invoke_subagent` | `TypeName: "self"`, `Role: "SDD <Persona> (<Papel>)"`. Para escrita paralela na mesma Onda, use `Workspace: "branch"` ou `"share"` quando disponível. |
| **Claude Code** | `Agent` ou `Task` | Invoque um subagente isolado com o `Role` correspondente (pode disparar múltiplos na mesma turn para Ondas paralelas). |
| **OpenCode** | `task` / subagente nativo | Delegue via `task` informando o papel e o `SKILL.md`. |
| **Codex** | `spawn_agent` *(seletivo)* | **Não dispare `spawn_agent` para descoberta, spec, plano, quadro ou coordenação** (`Alan`, `Martin`, `Elon`, `Grace`, `Linus`) — execute essas etapas direto na sessão principal seguindo o `SKILL.md` da persona para evitar micro-agentes genéricos ("Investigar em ação", "Planejar em ação"). Use `spawn_agent` no Codex **apenas** para implementação paralela em Onda (`Bob`, `Dan`, `Larry`) e auditoria (`Margaret`, `Guido`), sempre iniciando o prompt com o nome exato da persona (ex.: `Atue como SDD Bob (Backend)`). |
| **Cursor / Gemini CLI / Outros** | Ferramenta nativa de subagente (se disponível) | Delegue com contexto isolado. |
| **Sem suporte a subagentes** | Fallback explícito | Avise ao usuário e execute o `SKILL.md` sequencialmente nesta sessão. |

## 2. Regras de Ouro de Isolamento e Paralelismo

1. **Um subagente por papel/tarefa:** Nunca misture Dev + QA + Reviewer no mesmo subagente. **Margaret (QA)** e **Guido (Reviewer)** DEVEM rodar em subagentes novos e limpos.
2. **Paralelismo Seguro em Ondas (`Linus`):** Tarefas *dependentes* são sempre sequenciais; tarefas *independentes* da mesma Onda (sem interseção de `files_scope` ou com worktree/branch isolada) são disparadas em paralelo pelo **Linus (`sdd-coordinator`)** após o Gate de Despacho Paralelo.
3. **Context Slice + Amostragem Local (Economia de Tokens):** Nunca copie arquivos inteiros no prompt — passe sempre `_sdd/context/project-soul.md` (≤ 60 linhas), `lessons-learned.md` (se existir, ≤ 25 linhas), `handoff.md` (≤ 45 linhas), e apenas os caminhos/trechos exatos da tarefa `Txx`. Cada dev lê no máximo **1–2 arquivos vizinhos** do módulo para espelhar a arquitetura (Camadas/Hexagonal, DTO/`record` vs Entidade) sem varrer o repositório.

## 3. Template Obrigatório de Prompt para Delegação

```text
Você está atuando como **[Persona] ([Papel])** no fluxo sdd-flow.

1. Leia integralmente suas instruções em: `<caminho-skills>/<id-do-skill>/SKILL.md`
2. Leia o guia de comunicação clara em: `.sdd-flow/templates/communication-guide.md`
3. Context Slice mínimo para esta execução (leia apenas estes arquivos/trechos):
   - Alma do projeto: `_sdd/context/project-soul.md`
   - Handoff atual: `_sdd/demands/<id>/handoff.md` (se existir)
   - Tarefa / artefatos específicos desta etapa: [listar apenas os caminhos/trechos necessários]
4. Escopo exato desta chamada:
   - [Ex: Escavar projeto | Gerar Spec | Implementar T01 dentro de files_scope]
5. Ao concluir:
   - Salve os artefatos obrigatórios definidos no seu SKILL.md respeitando o teto de linhas.
   - Retorne um resumo objetivo (máx. 10 linhas) com: status/veredito, arquivos criados/alterados e próximos passos ou bloqueios.
```

## 4. Tabela Oficial dos 14 Agentes (Personas + `Role` + `SKILL.md`)

| Persona | Papel | `Role` sugerido | Caminho do Skill |
| :--- | :--- | :--- | :--- |
| **Mark** | Orquestradora Central | *(sessão principal)* | `sdd/SKILL.md` |
| **Alan** | Escavador de Contexto & Alma | `SDD Alan (Escavador)` | `sdd-escavador/SKILL.md` |
| **Martin** | Arquiteto de Spec (`grill-me`) | `SDD Martin (Arquiteto)` | `sdd-arquiteto/SKILL.md` |
| **Elon** | Planner Incremental | `SDD Elon (Planner)` | `sdd-planner/SKILL.md` |
| **Grace** | Scribber (Jira/Trello/Board) | `SDD Grace (Scribber)` | `sdd-scribber/SKILL.md` |
| **Linus** | Coordenador de Execução Paralela | `SDD Linus (Coordenador)` | `sdd-coordinator/SKILL.md` |
| **Steve** | UX Designer | `SDD Steve (UX Designer)` | `sdd-ux-design/SKILL.md` |
| **Dieter** | UI Designer | `SDD Dieter (UI Designer)` | `sdd-ui-design/SKILL.md` |
| **Larry** | Especialista em Banco de Dados | `SDD Larry (DB Specialist)` | `sdd-db-specialist/SKILL.md` |
| **Bob** | Dev Senior Backend (`#1`, `#2`, `#3`...) | `SDD Bob #N (Dev Backend)` | `sdd-dev-senior-backend/SKILL.md` |
| **Dan** | Dev Senior Frontend (`#1`, `#2`...) | `SDD Dan #N (Dev Frontend)` | `sdd-dev-senior-frontend/SKILL.md` |
| **Margaret** | QA Independente | `SDD Margaret (QA)` | `sdd-qa/SKILL.md` |
| **James** | Continuous Integration | `SDD James (CI)` | `sdd-ci/SKILL.md` |
| **Guido** | Reviewer Senior | `SDD Guido (Reviewer)` | `sdd-reviewer/SKILL.md` |
