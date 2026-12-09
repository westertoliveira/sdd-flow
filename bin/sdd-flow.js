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

  sdd-dev-flow v${pkg.version}

  Uso: npx sdd-dev-flow <comando>

  Comandos:
    install             Instala o sdd-flow e todos os agentes no projeto atual
                        Opções: --yes (instalação rápida com padrões detectados)
    status              Mostra demanda ativa, progresso e modo de gate atual
    gate [modo]         Consulta ou altera o gate de execução: task | wave | history | epic
    validate            Valida backlog.json, dependências e limites de tokens
    doctor              Verifica saúde da instalação, harnesses, Git e Scribber
    mcp [list|add]      Conecta MCPs úteis (Jira, Trello, Figma, Pencil.dev, IntelliJ, Playwright...)
    update              Atualiza agentes e templates intactos (preserva suas edições)
    add-engine          Adiciona suporte a mais harnesses (Claude, Codex, Gemini, etc.)
    uninstall           Remove o sdd-flow do projeto com segurança

  Comandos principais no chat da IA (após instalar):
    /sdd-flow                     Inicia ou retoma o fluxo guiado por specs
    /sdd-flow status              Linus responde em que pé está, o que foi feito e o que falta
    /sdd-flow gate task           Mais controle (pausa a cada tarefa de até 30 min)
    /sdd-flow gate wave           Paralelo controlado (pausa ao final de cada onda)
    /sdd-flow gate history        Equilibrado (pausa ao final de cada história)
    /sdd-flow gate epic           Mais rápido (pausa ao final de cada épico)
    /sdd-flow design-system       Catálogo de componentes e showroom dev-only
    /sdd-flow hotfix <bug>        Correção rápida com teste de regressão, QA e PR
    /sdd-flow rollback <Txx>      Reverte com segurança commits de uma tarefa/onda
    /sdd-flow pause | resume      Pausa a demanda atual ou retoma uma pausada
    /sdd-flow sync                Atualiza a alma e o mapa do projeto após entregas
    /sdd-flow-help                Explica todos os 14 agentes e personas em linguagem simples
  `);
  process.exit(0);
}

if (command === '--version' || command === '-v') {
  console.log(pkg.version);
  process.exit(0);
}

if (!commands[command]) {
  console.error(`\n  Comando desconhecido: "${command}"`);
  console.error('  Execute "npx sdd-flow --help" para ver os comandos disponíveis.\n');
  process.exit(1);
}

const mod = await commands[command]();
await mod.default(args);
