<!-- sdd-squad -->
# sdd-squad

> Fluxo multiagente de desenvolvimento guiado por especificações instalado neste projeto.

## Como usar no chat

- `/sdd` — iniciar nova demanda ou retomar o fluxo exatamente de onde parou
- `/sdd gate task` — mais controle (pausa a cada tarefa de até 30 min)
- `/sdd gate wave` — paralelo controlado (pausa ao fim de cada onda paralela)
- `/sdd gate history` — equilibrado (pausa ao fim de cada história)
- `/sdd gate epic` — mais rápido (pausa ao fim de cada épico)
- `/sdd pause` / `/sdd resume` — pausar demanda atual ou retomar demanda pausada
- `/sdd sync` — atualizar o mapa do projeto após entregas
- `/sdd-flow-help` — explicação simples dos 14 agentes e personas

## Comportamento ao ativar

Quando o usuário digitar `/sdd` ou `sdd-squad`:

1. Carregue o skill `sdd-squad` em `.claude/skills/sdd/SKILL.md` (ou `.agents/skills/sdd/SKILL.md`).
2. Leia o `SKILL.md` na íntegra e siga exatamente o fluxo orquestrado.

{{SDD_FLOW_POLICY}}
