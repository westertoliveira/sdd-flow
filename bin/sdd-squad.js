#!/usr/bin/env node

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import chalk from 'chalk';
import { clearTerminalForLogo, renderLogo } from '../lib/utils/banner.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf8'));

const [, , command, ...args] = process.argv;

const commands = {
  install:      () => import('../lib/commands/install.js'),
  update:       () => import('../lib/commands/update.js'),
  status:       () => import('../lib/commands/status.js'),
  gate:         () => import('../lib/commands/gate.js'),
  validate:     () => import('../lib/commands/validate.js'),
  doctor:       () => import('../lib/commands/doctor.js'),
  mcp:          () => import('../lib/commands/mcp.js'),
  'add-engine': () => import('../lib/commands/add-engine.js'),
  uninstall:    () => import('../lib/commands/uninstall.js'),
};

if (!command || command === '--help' || command === '-h') {
  clearTerminalForLogo();
  console.log(renderLogo(chalk) + `

  sdd-squad v${pkg.version}

  Uso: npx sdd-squad <comando>

  Comandos:
    install             Instala o sdd-squad e os 14 agentes no projeto atual
                        Opções: --yes (instalação rápida com padrões detectados)
    status              Mostra demanda ativa, progresso (tasks/subtasks) e gate atual
    gate [modo]         Consulta ou altera o gate: task (padrão) | autopilot
    validate            Valida backlog.json, dependências, subtasks e limites de linhas
    doctor              Verifica saúde da instalação, harnesses, Git e Scribber
    mcp [list|add]      Conecta MCPs úteis (Jira, Trello, Figma, Stitch, IntelliJ, Playwright...)
    update              Atualiza agentes/templates e migra projetos v1 para v2
    add-engine          Adiciona suporte a mais harnesses (Claude, Codex, Gemini, etc.)
    uninstall           Remove o sdd-squad do projeto com segurança

  Comandos principais no chat da IA (após instalar):
    /sdd                          Inicia ou retoma o fluxo (requirements → design → tasks)
    /sdd status                   Linus responde em que pé está, o que foi feito e o que falta
    /sdd gate task                Padrão: pausa para aprovação após cada Task (<=30 min)
    /sdd gate autopilot   Contínuo: executa ondas, QA, CI e Review até o PR final
    /sdd design-system            Catálogo de componentes e showroom dev-only
    /sdd hotfix <bug>             Correção rápida com teste de regressão, QA e PR
    /sdd investigate <fluxo>      Analisa fluxo em modo somente leitura (gera mapa e invariantes)
    /sdd refactor <alvo>          Melhora código mantendo comportamento (com baseline + QA/CI)
    /sdd pr-status                Verifica checks do CI remoto e comentários de review no PR
    /sdd rollback <Txx>           Reverte com segurança commits de uma tarefa/onda
    /sdd pause | resume           Pausa a demanda atual ou retoma uma pausada
    /sdd sync                     Atualiza a alma, arquitetura e mapa do projeto
    /sdd-flow-help                Explica todos os 14 agentes e personas em linguagem simples
  `);
  process.exit(0);
}

if (command === '--version' || command === '-v') {
  console.log(pkg.version);
  process.exit(0);
}

if (!commands[command]) {
  if (args[0] === 'status') {
    const mod = await commands.status();
    await mod.default([command, ...args.slice(1)]);
    process.exit(0);
  }
  console.error(`\n  Comando desconhecido: "${command}"`);
  console.error('  Execute "npx sdd-squad --help" para ver os comandos disponíveis.\n');
  process.exit(1);
}

const mod = await commands[command]();
await mod.default(args);
