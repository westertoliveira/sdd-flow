# Controle de Gates Humanos (`task` | `history` | `epic`)

Os gates de **Spec**, **Planner** e **Merge/PR final** são sempre obrigatórios.
O **gate de execução** controla o ritmo do loop de desenvolvimento e pode ser alterado **a qualquer momento** pelo usuário.

## Modos Disponíveis

| Modo | Aliases aceitos | Ritmo | Quando pausa |
| :--- | :--- | :--- | :--- |
| `task` | `tarefa` | Mais lento / controle máximo | Após cada Tarefa (≤30 min), após Dev + QA + CI |
| `history` | `story`, `historia`, `história` | Equilibrado (padrão) | Ao final de cada História, após Reviewer Senior |
| `epic` | `epico`, `épico` | Mais rápido / contínuo | Ao final de cada Épico (pausa antes apenas se houver bloqueio após retentativas) |

## Como alterar em tempo real

O usuário pode alterar o modo de 3 formas:
1. No chat: `/sdd-flow gate task`, `/sdd-flow gate history`, `/sdd-flow gate epic`
2. Durante qualquer menu de gate: digitando `gate task`, `gate history` ou `gate epic`
3. Pelo terminal: `npx sdd-flow gate task|history|epic`

Sempre que alterado no chat:
- Atualize `gate_mode` em `.sdd-flow/state.json`.
- Atualize `execution_level` em `.sdd-flow/config.toml`.
- Registre o evento em `_sdd/demands/<id>/timeline.jsonl`.

## Formato Padrão do Menu de Gate (Linguagem Simples)

Sempre apresente o gate assim:

> **🛑 Gate Humano — [Spec / Planner / Tarefa Txx / História Hxx / Épico Exx]**
>
> **Resumo do que ficou pronto:**
> - [2 a 4 pontos objetivos em linguagem simples]
>
> **Artefatos gerados:** `[caminhos clicáveis]`
> **Gate atual:** `[task | history | epic]`
>
> O que você deseja fazer?
> 1. **APROVAR** — aprovar e seguir para a próxima etapa
> 2. **AJUSTAR** — descreva o que quer mudar antes de avançar
> 3. **MUDAR GATE** — digite `gate task`, `gate history` ou `gate epic` para acelerar ou desacelerar
>
> *(Snapshot salvo em `handoff.md`. Se quiser economizar contexto, rode `/compact` ou `/clear` + `/sdd-flow` agora.)*
