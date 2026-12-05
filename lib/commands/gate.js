import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import { checkExistingInstallation, normalizeGateMode } from '../installer/validator.js';
import { readJsonSafe, writeJsonAtomic, writeFileAtomic } from '../utils/json-safe.js';

const GATE_DESCRIPTIONS = {
  task:    'Mais controle / mais lento — pausa para aprovação humana a cada Tarefa (<=30 min).',
  history: 'Equilibrado (padrão) — executa as tarefas da História e pausa ao final de cada História/PR.',
  epic:    'Mais rápido / contínuo — executa as Histórias em sequência e pausa ao final do Épico.',
};

export default async function gate(args = []) {
  const { default: chalk } = await import('chalk');
  const projectRoot = resolve(process.cwd());
  const existing = checkExistingInstallation(projectRoot);

  if (!existing.installed) {
    console.log(chalk.yellow('\n  O sdd-flow não está instalado neste diretório.'));
    console.log('  Execute ' + chalk.bold('npx sdd-flow install') + ' primeiro.\n');
    return;
  }

  const statePath = join(projectRoot, '.sdd-flow', 'state.json');
  const configPath = join(projectRoot, '.sdd-flow', 'config.toml');
  const state = readJsonSafe(statePath);
  const rawMode = args[0];

  if (!rawMode) {
    const current = state.gate_mode ?? 'history';
    console.log(chalk.bold('\n  sdd-flow: Controle de Gate Humano\n'));
    console.log(`  Modo atual: ${chalk.cyan.bold(current)}`);
    console.log(`  ${chalk.gray(GATE_DESCRIPTIONS[current] ?? '')}\n`);
    console.log('  Para alterar a qualquer momento:');
    console.log('    npx sdd-flow gate task      ' + chalk.gray('(mais controle / mais lento)'));
    console.log('    npx sdd-flow gate history   ' + chalk.gray('(equilibrado — alias: story)'));
    console.log('    npx sdd-flow gate epic      ' + chalk.gray('(mais rápido / contínuo)\n'));
    return;
  }

  const normalized = normalizeGateMode(rawMode);
  if (!normalized) {
    console.error(chalk.red(`\n  Modo de gate inválido: "${rawMode}".`));
    console.error('  Use um dos valores: task | history (ou story) | epic.\n');
    process.exitCode = 1;
    return;
  }

  state.gate_mode = normalized;
  writeJsonAtomic(statePath, state);

  if (existsSync(configPath)) {
    const rawConfig = readFileSync(configPath, 'utf8');
    const updatedConfig = rawConfig.replace(
      /^execution_level\s*=\s*"[^"]*"/m,
      `execution_level = "${normalized}"`
    );
    writeFileAtomic(configPath, updatedConfig);
  }

  console.log(chalk.cyan(`\n  ✓ Gate de execução alterado para: ${chalk.bold(normalized)}`));
  console.log(chalk.gray(`    ${GATE_DESCRIPTIONS[normalized]}`));
  console.log(chalk.gray('    (Gates de Spec, Planner e Merge/PR continuam sempre ativos.)\n'));
}
