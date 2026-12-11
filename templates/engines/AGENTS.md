<!-- sdd-squad -->
# sdd-squad

> Fluxo multiagente guiado por especificações (`requirements → design → tasks` + `subtasks`).

## Comandos no chat
- `/sdd` — iniciar nova demanda ou retomar de onde parou
- `/sdd gate task` — padrão: pausa após cada Task (com resumo `✅`, diff recolhível e opção `DESFAZER`)
- `/sdd gate autopilot` — contínuo: executa ondas, CI, QA e Review até o Gate 3 (PR/Merge)
- `/sdd investigate <fluxo>` — analisa fluxo em modo somente leitura
- `/sdd refactor <alvo>` — melhora código mantendo comportamento (baseline + CI + QA)
- `/sdd pr-status` — verifica checks do CI remoto e comentários de review no PR
- `/sdd sync` — atualiza Alma e Steering (`product`, `tech`, `structure` e módulos)
- `/sdd-flow-help` — explica os 14 agentes em linguagem simples

## Comportamento ao ativar
Quando o usuário digitar `/sdd` ou `sdd-squad`:
1. Carregue `.agents/skills/sdd/SKILL.md`.
2. Seja objetivo no padrão Kiro: sem rodeios, sem perguntar se quer usar o mapa atual — vá direto para o alinhamento (`[1] a/b/c` se faltar decisão) ou para o Gate 1.

{{SDD_FLOW_POLICY}}
