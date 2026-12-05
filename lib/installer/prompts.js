import { basename } from 'path';

export const ALL_AGENTS = [
  { id: 'sdd-flow',        name: 'Orquestrador (sdd-flow)',     role: 'Ponto de entrada, gates e coordenação' },
  { id: 'sdd-escavador',   name: 'Escavador',                   role: 'Analisa stack, arquitetura, padrões, testes e CI' },
  { id: 'sdd-arquiteto',   name: 'Arquiteto',                   role: 'Transforma demanda em Spec executável e clara' },
  { id: 'sdd-planner',     name: 'Planner',                     role: 'Fatia Spec em tarefas <=30min, verticais e por dependência' },
  { id: 'sdd-scribber',    name: 'Scribber',                    role: 'Sincroniza backlog no Jira/Trello/GitHub/Linear + Board local' },
  { id: 'sdd-ux-design',   name: 'UX Designer (Frontend)',      role: 'Fluxos, jornadas, estados de tela e interações' },
  { id: 'sdd-ui-design',   name: 'UI Designer (Frontend)',      role: 'Design System, tokens visuais e componentes' },
  { id: 'sdd-dev-senior',  name: 'Dev Senior',                  role: 'Implementa com Clean Code + testes unit/integração + resumo' },
  { id: 'sdd-qa',          name: 'QA Independente',             role: 'Testa entrega, casos de borda e emite parecer' },
  { id: 'sdd-ci',          name: 'Continuous Integration (CI)', role: 'Escreve e executa esteira de testes automáticos' },
  { id: 'sdd-reviewer',    name: 'Reviewer Senior',             role: 'Revisa Spec + Código + QA + CI e aprova/reprova PR/Merge' },
  { id: 'sdd-flow-help',   name: 'Guia de Ajuda',               role: 'Explica os 11 agentes e comandos em linguagem simples' },
];

export function listAllAgentIds() {
  return ALL_AGENTS.map((a) => a.id);
}

export function buildDefaultAnswers(projectRoot, detectedEngines) {
  const detectedIds = detectedEngines.filter((e) => e.detected).map((e) => e.id);
  const engines = detectedIds.length > 0 ? detectedIds : ['claude-code', 'antigravity', 'codex'];
  return {
    engines,
    agents: listAllAgentIds(),
    project_name: basename(projectRoot) || 'meu-projeto',
    user_name: process.env.USER || process.env.USERNAME || 'Dev',
    chat_language: 'pt-br',
    doc_language: 'pt-br',
    output_folder: '_sdd',
    gate_mode: 'history',
    git_strategy: 'story',
    tracker_provider: 'auto',
    git_artifacts: 'commit',
  };
}

export async function runInstallPrompts(projectRoot, detectedEngines) {
  const { default: inquirer } = await import('inquirer');
  const defaults = buildDefaultAnswers(projectRoot, detectedEngines);

  const engineChoices = detectedEngines.map((e) => ({
    name: `${e.name}${e.detected ? ' (detectado)' : ''}`,
    value: e.id,
    checked: defaults.engines.includes(e.id),
  }));

  const answers = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'engines',
      message: 'Quais harnesses de IA você usa neste projeto?',
      choices: engineChoices,
      validate: (list) => list.length > 0 || 'Selecione pelo menos um harness.',
    },
    {
      type: 'input',
      name: 'project_name',
      message: 'Nome do projeto:',
      default: defaults.project_name,
      validate: (v) => v.trim().length > 0 || 'Informe o nome do projeto.',
    },
    {
      type: 'input',
      name: 'user_name',
      message: 'Como o orquestrador deve te chamar?',
      default: defaults.user_name,
    },
    {
      type: 'list',
      name: 'chat_language',
      message: 'Idioma principal de comunicação e documentos:',
      default: 'pt-br',
      choices: [
        { name: 'Português (pt-BR) — padrão', value: 'pt-br' },
        { name: 'English (en)', value: 'en' },
        { name: 'Español (es)', value: 'es' },
      ],
    },
    {
      type: 'list',
      name: 'gate_mode',
      message: 'Ritmo padrão dos gates humanos (alterável a qualquer momento com "gate"):',
      default: 'history',
      choices: [
        { name: 'history — Equilibrado: pausa ao final de cada História (recomendado)', value: 'history' },
        { name: 'task    — Mais controle / mais lento: pausa a cada Tarefa (<=30 min)', value: 'task' },
        { name: 'epic    — Mais rápido / contínuo: pausa ao final de cada Épico', value: 'epic' },
      ],
    },
    {
      type: 'list',
      name: 'git_strategy',
      message: 'Como o fluxo deve organizar branches Git?',
      default: 'story',
      choices: [
        { name: '1 branch por História (ex: feat/H01-slug) — recomendado', value: 'story' },
        { name: '1 branch por Épico (ex: feat/E01-slug)', value: 'epic' },
        { name: 'Usar a branch atual (sem criar branches automaticamente)', value: 'current' },
      ],
    },
    {
      type: 'list',
      name: 'tracker_provider',
      message: 'Onde o Scribber deve sincronizar o backlog (além do Board local)?',
      default: 'auto',
      choices: [
        { name: 'Automático (detecta MCP/CLI de Jira, Trello, GitHub, Linear + Board local)', value: 'auto' },
        { name: 'Jira + Board local', value: 'jira' },
        { name: 'Trello + Board local', value: 'trello' },
        { name: 'GitHub Issues/Projects + Board local', value: 'github' },
        { name: 'Linear + Board local', value: 'linear' },
        { name: 'Apenas Board local (_sdd/demands/.../board.md + exports CSV/JSON)', value: 'local' },
      ],
    },
    {
      type: 'list',
      name: 'git_artifacts',
      message: 'Como tratar a pasta de specs e planos (_sdd/) no Git?',
      default: 'commit',
      choices: [
        { name: 'Versionar no Git (recomendado para histórico da equipe)', value: 'commit' },
        { name: 'Ignorar no .gitignore (manter apenas local)', value: 'gitignore' },
      ],
    },
  ]);

  return {
    ...defaults,
    ...answers,
    doc_language: answers.chat_language,
    agents: listAllAgentIds(),
  };
}

export async function askMergeStrategy(entryFile) {
  const { default: inquirer } = await import('inquirer');
  const { strategy } = await inquirer.prompt([
    {
      type: 'list',
      name: 'strategy',
      message: `O arquivo "${entryFile}" já existe neste projeto. O que deseja fazer?`,
      choices: [
        { name: 'Anexar instruções do sdd-flow ao final (preserva seu conteúdo)', value: 'merge' },
        { name: 'Pular (não alterar o arquivo existente)', value: 'skip' },
      ],
      default: 'merge',
    },
  ]);
  return strategy;
}
