<!-- sdd-squad -->
# sdd-squad

> Fluxo multiagente guiado por especificações (`requirements → design → tasks` + `subtasks`).

## Comandos Rápidos
- `/sdd` — iniciar nova demanda ou retomar de onde parou
- `/sdd gate task` — padrão: pausa após cada Task (resumo `✅`, diff recolhível e `DESFAZER`)
- `/sdd gate autopilot` — contínuo: executa ondas, CI, QA e Review até o PR final
- `/sdd investigate <fluxo>` — analisa fluxo em modo somente leitura
- `/sdd refactor <alvo>` — melhora código mantendo comportamento
- `/sdd pr-status` — checa CI remoto e comentários no PR
- `/sdd sync` — atualiza Alma e Steering (`product`, `tech`, `structure` e módulos)
- `/sdd-flow-help` — explicação simples dos 14 agentes

## Instrução de Execução
Quando o usuário digitar `/sdd`, `/sdd-squad` ou `/sdd-flow`:
1. Carregue `.claude/skills/sdd/SKILL.md` (ou `.agents/skills/sdd/SKILL.md`).
2. Seja objetivo no padrão Kiro: sem conversa fiada, perguntas curtas `[1] a/b/c` apenas quando houver decisão aberta, e avance direto para os gates.

{{SDD_FLOW_POLICY}}
