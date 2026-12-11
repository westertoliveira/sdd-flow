export function renderPolicyBlock({ outputFolder = '_sdd', gateMode = 'task', gitStrategy = 'story' } = {}) {
  return [
    '### Regras operacionais do sdd-squad',
    '',
    '1. **Objetividade estilo Kiro (ZERO enrolação):** Vá direto ao ponto. Não faça discursos longos nem explique o processo interno. Quando precisar alinhar decisões abertas, faça no máximo 3 perguntas curtas numeradas (`[1] a / b / c`) por rodada.',
    '2. **Fluxo padrão `requirements → design → tasks`:** `Alan` (Contexto/Steering) → `Martin` (`requirements.md` com `RF`/`RN`/EARS + `design.md` com Arquitetura/Fluxo) → **[Gate 1]** → `Elon` (`tasks.md` com `Épico → História → Task → Subtask`, Objetivo, Implementação, Testes, Demo e Resumo) → **[Gate 2]** → `Grace` (`tasks.md` em tempo real; Jira/Trello nos checkpoints) → `Linus` (Ondas paralelas + steering do módulo) → `James` (CI) → `Margaret` (QA) → `Guido` (Reviewer) → **[Gate 3: PR/Merge]**.',
    `3. **Gates humanos (\`task\` | \`autopilot\`):** Gate 1 (Requirements+Design), Gate 2 (Tasks) e Gate 3 (PR/Merge) são obrigatórios. O modo atual é \`${gateMode}\` (\`task\` pausa após cada task com resumo \`✅ O que foi construído\`, diff recolhível \`<details>\` e opção \`DESFAZER\`; \`autopilot\` segue até o Gate 3).`,
    `4. **Limites de escrita:** Descoberta, arquitetura, planejamento, UX/UI e revisão escrevem **apenas** em \`.sdd-flow/\` e \`${outputFolder}/\`. Apenas devs (\`Bob\`, \`Dan\`, \`Larry\`), \`James\` (CI) e \`Margaret\` (QA) editam código-fonte — e somente após aprovação do Gate 2.`,
    `5. **Segurança Git (\`${gitStrategy}\`):** Nunca execute \`git push --force\`, reset destrutivo ou merge automático sem aprovação explícita. Máximo de 2 retries em falhas de CI/QA — na 2ª falha, pare e escale para o dono ou \`Martin\`.`,
  ].join('\n');
}
