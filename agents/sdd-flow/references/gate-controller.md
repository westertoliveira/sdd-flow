# Controle de Gates Humanos (`task` | `wave` | `history` | `epic`)

Os gates de **Spec**, **Planner** e **Merge/PR final** são sempre obrigatórios.
Os gates de **Despacho Paralelo**, **Design UX/UI** e **Banco de Dados (DB Migration)** são configuráveis em `.sdd-flow/config.toml` (`true` por padrão para máxima rastreabilidade).
O **gate de execução** (`task` | `wave` | `history` | `epic`) controla o ritmo do loop e tem **`history` como padrão**. Logo após a aprovação do Planner (antes de iniciar o desenvolvimento), **Mark** pergunta se o usuário quer:
1. **Manter o padrão (`history`)** ou acompanhar por **`task`**, **`wave`** ou **`epic`**;
2. **Aprovar antes de disparar tasks em paralelo** (`parallel_dispatch = true` para controle manual por Onda) ou deixar **Linus** rodar em paralelo direto conforme o plano (`false`).
E ambos podem ser alterados **a qualquer momento** depois.

## Modos de Ritmo Disponíveis

| Modo | Aliases aceitos | Ritmo | Quando pausa |
| :--- | :--- | :--- | :--- |
| `task` | `tarefa` | Controle máximo | Após cada Tarefa individual (≤30 min) |
| `wave` | `onda` | Paralelo controlado | Ao final de cada Onda Paralela do **Linus**, após QA + CI |
| `history` | `story`, `historia`, `história` | Equilibrado (padrão) | Ao final de cada História, após Reviewer Senior (**Guido**) |
| `epic` | `epico`, `épico` | Mais rápido / contínuo | Ao final de cada Épico (pausa antes apenas se houver bloqueio) |

## Gates Temáticos de Rastreabilidade

- **🛑 Gate de Despacho Paralelo (`parallel_dispatch = false` por padrão):** Opcional. Se ativado (`true`), antes de **Linus** disparar 2+ agentes em paralelo, lista as tarefas sem dependência nem conflito de arquivo e pergunta se pode executar em paralelo, sequencial ou limitar.
- **🛑 Gate de Design UX/UI (`design = true`):** Pausa após **Steve (UX)** e **Dieter (UI)** entregarem os fluxos, a UI Spec e o **protótipo editável** (`prototypes/<Hxx>-preview.html` ou link **Stitch/Pencil**) com alternância de estados e responsividade (`Desktop/Tablet/Mobile`), **antes** de **Dan (Frontend)** escrever código. Também lista eventuais `💡 Sugestões opcionais` que preservam a identidade do sistema.
- **🛑 Gate de Banco de Dados (`db_migration = true`):** Pausa quando **Larry (DB)** sinaliza `critical_schema_change: true` (ex.: `DROP`, `ALTER` destrutivo ou impacto em dados existentes).

## Como alterar o ritmo em tempo real

1. No chat: `/sdd-flow gate task`, `/sdd-flow gate wave`, `/sdd-flow gate history`, `/sdd-flow gate epic`
2. Durante qualquer menu de gate: digitando `gate task|wave|history|epic`
3. Pelo terminal: `npx sdd-flow gate task|wave|history|epic`

Sempre que alterado no chat, atualize `gate_mode` em `.sdd-flow/state.json`, `execution_level` em `.sdd-flow/config.toml` e registre em `timeline.jsonl`.

## Formato Padrão do Menu de Gate (Resumo Descritivo e Linguagem Fácil)

Todo gate humano **deve** apresentar um resumo claro, sem jargão técnico solto, neste formato:

> **🛑 Gate Humano — [Spec / Planner / Despacho Paralelo / Design UX-UI / DB Migration / Onda W / História Hxx / Épico Exx]**
>
> **O que foi feito (na prática):**
> - [2 a 4 frases simples explicando o que mudou para o usuário ou para o sistema e o valor entregue]
>
> **Quem trabalhou e o que entregou:**
> - **[Persona (Papel)]:** [entrega objetiva em 1 linha]
>
> **Testes, segurança e pontos de atenção:**
> - [🟢/🟡/🔴 Parecer resumido de QA (Margaret), CI (James) ou impacto real de schema/design, traduzindo termos técnicos]
>
> **O que acontece se você aprovar agora:**
> - [Próximo passo imediato do fluxo em 1 linha]
>
> **Artefatos gerados:** `[caminhos clicáveis]` | **Rastreabilidade:** `_sdd/demands/<id>/traceability.md`
> **Gate ativo:** `[task | wave | history | epic]`
>
> O que você deseja fazer?
> 1. **APROVAR** — aprovar e seguir para a próxima etapa
> 2. **AJUSTAR** — descreva o que quer mudar antes de avançar
> 3. **MUDAR GATE** — digite `gate task`, `gate wave`, `gate history` ou `gate epic`
>
> *(Snapshot salvo em `handoff.md`. Para economizar contexto, rode `/compact` ou `/clear` + `/sdd-flow` agora.)*

## Registro Obrigatório (`gates-log.jsonl`)

Ao receber qualquer decisão humana em um gate, registre uma linha JSON em `_sdd/demands/<id>/gates-log.jsonl`:
`{"timestamp":"...","gate":"...","decision":"APPROVED|ADJUST|LIMITED","user":"...","summary":"...","artifacts":["..."]}`
