export function renderPolicyBlock({ outputFolder = '_sdd', gateMode = 'task', gitStrategy = 'story' } = {}) {
  return [
    '### Regras operacionais do sdd-squad (`/squad`)',
    '',
    '1. **Objetividade estilo Kiro (ZERO enrolação):** Vá direto ao ponto. Não faça discursos longos nem explique o processo interno. Quando precisar alinhar decisões abertas, faça no máximo 3 perguntas curtas numeradas (`[1] a / b / c`) por rodada.',
    '2. **Fluxo rigoroso padrão Kiro (1 arquivo por fase, 1 gate por arquivo):** Fase 0 (`Alan` + `James` CI + `Margaret` QA descobrem stack, esteira CI e padrões de teste) → Fase 1 (`Martin` gera SÓ `requirements.md` com `RF`/`RN`/`- [ ] AC` → `validate --phase requirements` → **Gate 1**) → Fase 2 (`Martin` gera SÓ `design.md` com Mermaid + Estrutura de Pastas + ADRs → `validate --phase design` → **Gate 2**) → Fase 3 (`Elon` gera `tasks.md` com `- [ ]` + Objetivo/Implementação/Testes/Demo/Resumo → `validate --phase tasks` → **Gate 3**) → Fase 4 (`Grace` + `Linus` + Ondas → `James` CI → `Margaret` QA → `Guido` Reviewer → **Gate 4: PR/Merge**).',
    `3. **Gates humanos (\`task\` | \`autopilot\`):** Gates 1, 2, 3 e 4 são obrigatórios. O modo atual é \`${gateMode}\` (\`task\` pausa após cada task com resumo \`✅ O que foi construído\`, diff recolhível \`<details>\` e opção \`DESFAZER\`; \`autopilot\` segue até o Gate 4).`,
    `4. **Limites de escrita:** Descoberta, arquitetura, planejamento, UX/UI e revisão escrevem **apenas** em \`.sdd-flow/\` e \`${outputFolder}/\`. Apenas devs (\`Bob\`, \`Dan\`, \`Larry\`), \`James\` (CI) e \`Margaret\` (QA) editam código-fonte — e somente após aprovação do Gate 2.`,
    `5. **Segurança Git (\`${gitStrategy}\`):** Nunca execute \`git push --force\`, reset destrutivo ou merge automático sem aprovação explícita. Máximo de 2 retries em falhas de CI/QA — na 2ª falha, pare e escale para o dono ou \`Martin\`.`,
  ].join('\n');
}
