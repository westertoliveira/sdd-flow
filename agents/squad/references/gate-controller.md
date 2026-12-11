# Controle de Gates Humanos (`task` | `autopilot`)

Os gates obrigatórios do `sdd-squad` são:
1. **🛑 Gate 1 — `requirements.md` + `design.md`** (após **Martin**)
2. **🛑 Gate 2 — `tasks.md`** (após **Elon**, onde você escolhe o ritmo: `task` padrão ou `autopilot`)
3. **🛑 Gate 3 — PR / Merge** (após **James CI** → **Margaret QA** → **Guido Reviewer**)

Trava automática de segurança: **🛑 DB Migration (`db_migration = true`)** pausa se **Larry** sinalizar `critical_schema_change: true`.

## Modos de Ritmo Disponíveis

| Modo | Aliases aceitos | Ritmo | Quando pausa |
| :--- | :--- | :--- | :--- |
| `task` *(padrão)* | `tasks`, `tarefa` | Controle por funcionalidade | Após cada Task concluída |
| `autopilot` | `task-autopilot`, `auto`, `autopilot`, `piloto` | Contínuo | Executa todas as Ondas, CI, QA e Review e só para no Gate 3 (PR/Merge) |

## Como alterar o ritmo em tempo real

1. No chat: `/squad gate task` ou `/squad gate autopilot` (ou `task-autopilot`)
2. Durante qualquer menu de gate: digitando `gate task` ou `gate autopilot`
3. Pelo terminal: `npx sdd-squad gate task` ou `npx sdd-squad gate autopilot`

Sempre que alterado no chat, atualize `gate_mode` em `.sdd-flow/state.json`, `execution_level` em `.sdd-flow/config.toml` e registre em `timeline.jsonl`.

## Formato Padrão do Menu de Gate (Linguagem Humana + Preview + Diff Transparente)

Todo gate humano **deve** apresentar um resumo claro, sem jargão de processo:

> **ᗣ 🛑 Gate Humano — [Gate 1: Requirements + Design | Gate 2: Tasks | Gate Task | DB Migration | Gate 3: PR/Merge]**
>
> **Artefatos:** `[requirements.md](file:///...)` · `[design.md](file:///...)` · `[tasks.md](file:///...)`
>
> **Preview / O que foi feito (na prática):**
> - No **Gate 1:** mostrar Problema, Requisitos Consolidados (MVP vs Fora do MVP), Fluxo Mermaid e Estrutura de Pastas.
> - No **Gate 2:** mostrar Épico/História → lista das Tasks (`Objetivo` + `Demo`) + Resumo final.
> - No **Gate Task / Gate 3:** mostrar o resumo **`✅ O que foi construído`** agrupado por blocos (entregas funcionais, interações/comportamentos, regras de negócio atendidas), seguido do **Diff Transparente recolhível (`<details><summary>📄 Ver diff alterado (...)</summary>...</details>`)**, quem entregou e resultado do CI (`James`) / QA (`Margaret`).
>
> **Testes, segurança e pontos de atenção:**
> - [🟢/🟡/🔴 Parecer resumido de CI (`James`), QA (`Margaret`) ou impacto de schema]
>
> **Gate ativo:** `[task | autopilot]`
>
> Este plano/entrega está bom ou quer ajustar alguma coisa?
> 1. **APROVAR** — aprovar e seguir para a próxima etapa
> 2. **AJUSTAR** — solicitar alteração pontual antes de avançar
> 3. **DESFAZER** — reverter com segurança os arquivos/commit desta task (`/squad rollback <Txx>`)
> 4. **MUDAR GATE** — digite `gate task` ou `gate autopilot`
>
> *(Snapshot salvo em `handoff.md`. Para economizar contexto, rode `/compact` ou `/clear` + `/squad` agora.)*
