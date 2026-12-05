# Protocolo de Delegação para Subagentes (`sdd-flow`)

O Orquestrador (`sdd-flow`) é um **coordenador leve**. Ele **não** deve executar diretamente o trabalho técnico de nenhum dos 10 especialistas quando o harness atual oferecer ferramenta de subagente.

## 1. Mapa de Ferramenta por Harness

Detecte qual ferramenta de subagente está disponível no seu ambiente e use-a obrigatoriamente:

| Harness | Ferramenta nativa de subagente | Como invocar |
| :--- | :--- | :--- |
| **Antigravity** | `invoke_subagent` | `TypeName: "self"`, `Role: "SDD <Papel>"` (ex: `"SDD Dev Senior"`). Use `self` porque os agentes precisam escrever artefatos em `_sdd/` e/ou código/testes. |
| **Claude Code** | `Agent` ou `Task` | Invoque um subagente geral/especializado com descrição curta do papel (ex: `"SDD QA Independente"`). |
| **OpenCode** | `task` / subagente nativo | Delegue via ferramenta `task` informando o papel e o `SKILL.md`. |
| **Codex** | `spawn_agent` / subagente | Crie um subagente isolado com o papel e o `SKILL.md`. |
| **Cursor / Gemini CLI / Outros** | Ferramenta nativa de subagente (se disponível) | Delegue com contexto isolado. |
| **Sem suporte a subagentes** | Fallback explícito | Avise ao usuário: *"Este harness não expõe ferramenta de subagente — executando **[Papel]** nesta sessão"* e siga o `SKILL.md` localmente. |

## 2. Regra de Ouro de Isolamento

1. **Um subagente por etapa/papel:** nunca misture Dev Senior + QA + Reviewer no mesmo subagente. O **QA Independente** e o **Reviewer Senior** DEVEM rodar em subagentes novos e limpos para garantir independência real.
2. **Aguarde o retorno antes de avançar:** cada etapa do pipeline depende dos artefatos da anterior. Não dispare etapas dependentes em paralelo.
3. **Economia de tokens no prompt do subagente:** nunca copie o conteúdo inteiro de arquivos grandes no prompt do subagente — passe apenas os **caminhos exatos** que ele deve ler.

## 3. Template Obrigatório de Prompt para Delegação

Ao chamar o subagente de qualquer papel, envie sempre um prompt estruturado assim:

```text
Você está atuando como **[Nome do Papel]** no fluxo sdd-flow.

1. Leia integralmente suas instruções em: `<caminho-skills>/<id-do-skill>/SKILL.md`
2. Leia o guia de comunicação clara em: `.sdd-flow/templates/communication-guide.md`
3. Contexto mínimo para esta execução (leia apenas estes arquivos):
   - Handoff atual: `_sdd/demands/<id>/handoff.md` (se existir)
   - Artefatos específicos desta etapa: [listar apenas os caminhos necessários]
4. Escopo exato desta chamada:
   - [Ex: Escavar projeto | Gerar Spec da demanda X | Implementar Tarefa T01 | Auditar História H01]
5. Ao concluir:
   - Salve os artefatos obrigatórios definidos no seu SKILL.md.
   - Retorne um resumo objetivo (máx. 10 linhas) com: status/veredito, arquivos criados/alterados e próximos passos ou bloqueios.
```

## 4. Tabela Rápida de `Role` e `SKILL.md` por Papel

| Papel | `Role` sugerido | Caminho do Skill (`.agents/skills/` ou `.claude/skills/`) |
| :--- | :--- | :--- |
| Escavador | `SDD Escavador` | `sdd-escavador/SKILL.md` |
| Arquiteto | `SDD Arquiteto` | `sdd-arquiteto/SKILL.md` |
| Planner | `SDD Planner` | `sdd-planner/SKILL.md` |
| Scribber | `SDD Scribber` | `sdd-scribber/SKILL.md` |
| UX Designer | `SDD UX Designer` | `sdd-ux-design/SKILL.md` |
| UI Designer | `SDD UI Designer` | `sdd-ui-design/SKILL.md` |
| Dev Senior | `SDD Dev Senior` | `sdd-dev-senior/SKILL.md` |
| QA Independente | `SDD QA Independente` | `sdd-qa/SKILL.md` |
| Continuous Integration | `SDD CI Engineer` | `sdd-ci/SKILL.md` |
| Reviewer Senior | `SDD Reviewer Senior` | `sdd-reviewer/SKILL.md` |
