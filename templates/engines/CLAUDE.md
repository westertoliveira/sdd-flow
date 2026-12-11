<!-- sdd-squad -->
# sdd-squad

> Fluxo multiagente guiado por especificações (`requirements → design → tasks` + `subtasks`).

## Comandos Rápidos
- `/squad` — iniciar nova demanda ou retomar de onde parou
- `/squad gate task` — padrão: pausa após cada Task (resumo `✅`, diff recolhível e `DESFAZER`)
- `/squad gate autopilot` — contínuo: executa ondas, CI, QA e Review até o PR final
- `/squad investigate <fluxo>` — analisa fluxo em modo somente leitura
- `/squad refactor <alvo>` — melhora código mantendo comportamento
- `/squad pr-status` — checa CI remoto e comentários no PR
- `/squad sync` — atualiza Alma e Steering (`product`, `tech`, `structure` e módulos)
- `/squad help` — explicação simples dos 14 agentes

## Instrução de Execução
Quando o usuário digitar `/squad`, `/squad` ou `/squad`:
1. Carregue `.claude/skills/squad/SKILL.md` (ou `.agents/skills/squad/SKILL.md`).
2. Seja objetivo no padrão Kiro: sem conversa fiada, perguntas curtas `[1] a/b/c` apenas quando houver decisão aberta, e avance direto para os gates.

{{SDD_FLOW_POLICY}}
