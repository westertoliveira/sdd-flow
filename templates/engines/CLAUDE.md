<!-- sdd-flow -->
# sdd-flow

> Fluxo multiagente de desenvolvimento guiado por especificações instalado neste projeto.

## Como usar no chat

- `/sdd-flow` — iniciar nova demanda ou retomar o fluxo exatamente de onde parou
- `/sdd-flow gate task` — mais controle (pausa a cada tarefa de até 30 min)
- `/sdd-flow gate wave` — paralelo controlado (pausa ao fim de cada onda paralela)
- `/sdd-flow gate history` — equilibrado (pausa ao fim de cada história)
- `/sdd-flow gate epic` — mais rápido (pausa ao fim de cada épico)
- `/sdd-flow pause` / `/sdd-flow resume` — pausar demanda atual ou retomar demanda pausada
- `/sdd-flow sync` — atualizar o mapa do projeto após entregas
- `/sdd-flow-help` — explicação simples dos 14 agentes e personas

## Comportamento ao ativar

Quando o usuário digitar `/sdd-flow` ou `sdd-flow`:

1. Carregue o skill `sdd-flow` em `.claude/skills/sdd-flow/SKILL.md` (ou `.agents/skills/sdd-flow/SKILL.md`).
2. Leia o `SKILL.md` na íntegra e siga exatamente o fluxo orquestrado.

{{SDD_FLOW_POLICY}}
