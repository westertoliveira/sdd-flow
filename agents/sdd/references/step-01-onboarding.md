# Passo 1 — Onboarding e Início de Nova Demanda

1. Cumprimente `user_name` em linguagem simples e informe o modo de gate atual (`gate_mode`).
2. Verifique se `_sdd/context/project-profile.json` existe:
   - **Se NÃO existir:** informe que vai delegar o subagente **SDD Escavador** para analisar o projeto primeiro (stack, padrões, testes e CI) — funciona tanto em projeto existente quanto em projeto novo (greenfield). Siga `references/subagent-delegation.md` apontando para `sdd-escavador/SKILL.md`.
   - **Se JÁ existir:** informe brevemente a stack detectada e pergunte se deseja usar o mapa atual ou rodar `sync` para atualizar.
3. Se o usuário ainda não descreveu a demanda, pergunte em uma frase simples:
   > "Qual funcionalidade, melhoria ou correção você quer construir agora? Pode descrever com suas próprias palavras."
4. Gere o identificador da demanda:
   - Conte as pastas existentes em `_sdd/demands/` e crie o próximo ID sequencial: `D001-<slug-curto>` (ex: `D001-login-social`).
   - Crie `_sdd/demands/<id>/` e registre `active_demand = "<id>"` em `.sdd-flow/state.json`.
   - Registre o início em `_sdd/demands/<id>/timeline.jsonl`.
5. Delegue um subagente isolado **SDD Arquiteto** (seguindo `references/subagent-delegation.md`, apontando para `sdd-arquiteto/SKILL.md`) passando a demanda e o caminho de `_sdd/context/project-profile.json` + `_sdd/context/project-map.md`.
