export function renderPolicyBlock({ outputFolder = '_sdd', gateMode = 'history', gitStrategy = 'story' } = {}) {
  return [
    '### Regras operacionais do sdd-flow',
    '',
    '1. **Orquestração com subagentes isolados:** Toda demanda passa pelo orquestrador (`sdd-flow`), que **delega um subagente isolado para cada papel** (Escavador → Arquiteto → [Gate Spec] → Planner → [Gate Planner] → Scribber → UX/UI se frontend → Dev Senior → Scribber → QA Independente → CI → Reviewer Senior → [Gate PR/Merge]), usando a ferramenta nativa de subagente do harness (`invoke_subagent`, `Agent`/`Task`, `spawn_agent`, etc.) e caindo para execução inline apenas se o harness não suportar subagentes.',
    `2. **Controle de gates humanos:** Os gates de **Spec**, **Planner** e **Merge/PR** são sempre obrigatórios. O gate de execução atual é \`${gateMode}\` (alterável a qualquer momento com \`gate task\`, \`gate history\` ou \`gate epic\`).`,
    `3. **Limites de escrita:** Agentes de descoberta, arquitetura, planejamento, UX/UI e revisão escrevem **apenas** em \`.sdd-flow/\` e \`${outputFolder}/\`. Apenas **Dev Senior**, **QA** (testes de borda) e **CI** (esteira/testes) podem editar código-fonte do projeto — e somente após aprovação humana do Planner.`,
    `4. **Segurança Git (estratégia \`${gitStrategy}\`):** Nunca execute \`git push --force\`, reset destrutivo ou merge automático na branch principal sem aprovação explícita do usuário.`,
    '5. **Linguagem simples:** Toda comunicação, spec, resumo de tarefa e parecer deve ser clara, direta e fácil de entender.',
  ].join('\n');
}
