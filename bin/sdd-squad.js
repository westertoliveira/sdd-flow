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

  Uso: npx sdd-squad <comando>   (ou "squad <comando>")

  Comandos:
    install                       Instala o sdd-squad e os 14 agentes no projeto atual
                                  Opções: --yes (instalação rápida com padrões detectados)
    status [agente]               Mostra progresso (tasks/subtasks), retomada ou report de um agente
    <agente> status               Atalho: report direto do agente (ex: squad arquiteto status)
    gate [modo]                   Consulta ou altera o gate: task (padrão) | autopilot
    validate [--phase p] [--diff] Valida fases Kiro (requirements|design|tasks), cobertura e files_scope
    doctor                        Verifica saúde da instalação, harnesses, Git e Scribber
    mcp [list|add]                Conecta MCPs (Jira, Trello, Figma, Stitch, IntelliJ, Playwright...)
    update [--clean]              Atualiza agentes/templates, migra v1→v2 e limpa arquivos obsoletos
    add-engine                    Adiciona suporte a mais harnesses (Claude, Codex, Gemini, etc.)
    uninstall                     Remove o sdd-squad do projeto com segurança

  Comandos principais no chat da IA (após instalar):
    /squad                        Inicia ou retoma o fluxo (requirements → design → tasks)
    /squad status                 Mostra em que pé está, o que foi feito e o que falta
    /squad <agente> [status]      Report ou ação direta de um agente (ex: /squad arquiteto status)
    /squad gate task              Padrão: pausa após cada Task (resumo ✅, diff recolhível e DESFAZER)
    /squad gate autopilot         Contínuo: executa ondas, CI, QA e Review até o Gate 4 (PR/Merge)
    /squad investigate <fluxo>    Analisa fluxo em modo somente leitura (gera mapa e invariantes)
    /squad refactor <alvo>        Melhora código mantendo comportamento (baseline + CI + QA)
    /squad pr-status              Verifica checks do CI remoto e comentários de review no PR
    /squad design-system          Catálogo de componentes e showroom dev-only
    /squad hotfix <bug>           Correção rápida com teste de regressão, CI, QA e PR
    /squad rollback <Txx>         Reverte com segurança commits de uma tarefa/onda
    /squad pause | resume         Pausa a demanda atual ou retoma uma pausada
    /squad sync                   Atualiza Alma e Steering (product, tech, structure e módulos)
    /squad help                   Explica todos os 14 agentes e personas em linguagem simples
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
