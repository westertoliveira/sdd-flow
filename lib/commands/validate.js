import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import { checkExistingInstallation } from '../installer/validator.js';
import { readJsonSafe } from '../utils/json-safe.js';

function detectCycle(tasks) {
  const map = new Map(tasks.map((t) => [t.id, t.depends_on ?? []]));
  const state = new Map();
  function dfs(id) {
    if (state.get(id) === 1) return true;
    if (state.get(id) === 2) return false;
    state.set(id, 1);
    for (const dep of map.get(id) ?? []) {
      if (map.has(dep) && dfs(dep)) return true;
    }
    state.set(id, 2);
    return false;
  }
  for (const id of map.keys()) {
    if (dfs(id)) return id;
  }
  return null;
}

export default async function validate() {
  const { default: chalk } = await import('chalk');
  const projectRoot = resolve(process.cwd());
  const existing = checkExistingInstallation(projectRoot);

  console.log(chalk.bold('\n  sdd-flow: Validação Determinística\n'));

  if (!existing.installed) {
    console.log(chalk.yellow('  O sdd-flow não está instalado neste projeto.\n'));
    process.exitCode = 1;
    return;
  }

  const outputFolder = existing.state.output_folder || '_sdd';
  const errors = [];
  const warnings = [];

  const soulPath = join(projectRoot, outputFolder, 'context', 'project-soul.md');
  if (existsSync(soulPath)) {
    const lines = readFileSync(soulPath, 'utf8').split('\n').length;
    if (lines > 60) warnings.push(`project-soul.md tem ${lines} linhas (teto recomendado: 60)`);
  }

  const demandId = existing.state.active_demand;
  if (demandId) {
    const specDir = join(projectRoot, outputFolder, 'specs', demandId);
    const demandDir = existsSync(specDir) ? specDir : join(projectRoot, outputFolder, 'demands', demandId);
    const handoffPath = join(demandDir, 'handoff.md');
    if (existsSync(handoffPath)) {
      const lines = readFileSync(handoffPath, 'utf8').split('\n').length;
      if (lines > 45) warnings.push(`handoff.md tem ${lines} linhas (teto recomendado: 45)`);
    }

    const backlogPath = join(demandDir, 'backlog.json');
    if (existsSync(backlogPath)) {
      const data = readJsonSafe(backlogPath);
      const allTasks = [];
      for (const epic of data.epics ?? []) {
        if (!epic.description) warnings.push(`Épico ${epic.id} sem description`);
        if (!Array.isArray(epic.acceptance_criteria) || epic.acceptance_criteria.length === 0) {
          warnings.push(`Épico ${epic.id} sem acceptance_criteria`);
        }
        for (const story of epic.stories ?? []) {
          if (!story.description) warnings.push(`História ${story.id} sem description`);
          if (!Array.isArray(story.acceptance_criteria) || story.acceptance_criteria.length === 0) {
            warnings.push(`História ${story.id} sem acceptance_criteria`);
          }
          for (const task of story.tasks ?? []) {
            allTasks.push(task);
            if (!task.description) errors.push(`Tarefa ${task.id} sem description`);
            if (!Array.isArray(task.acceptance_criteria) || task.acceptance_criteria.length === 0) {
              errors.push(`Tarefa ${task.id} sem acceptance_criteria`);
            }
            if (Array.isArray(task.subtasks)) {
              for (const sub of task.subtasks) {
                if (!sub.id || !sub.title) {
                  warnings.push(`Subtask inválida na tarefa ${task.id} (esperado id e title)`);
                }
              }
            }
          }
        }
      }
      const cycleAt = detectCycle(allTasks);
      if (cycleAt) errors.push(`Ciclo detectado em depends_on envolvendo a tarefa ${cycleAt}`);
    }
  } else {
    console.log(chalk.gray('  Nenhuma demanda ativa; validando apenas contexto global.'));
  }

  for (const w of warnings) console.log(chalk.yellow(`  ! ${w}`));
  for (const e of errors) console.log(chalk.red(`  ✗ ${e}`));

  if (errors.length === 0) {
    console.log(chalk.green(`\n  ✓ Validação concluída (${warnings.length} aviso(s), 0 erro(s))\n`));
  } else {
    console.log(chalk.red(`\n  ✗ Validação falhou com ${errors.length} erro(s)\n`));
    process.exitCode = 1;
  }
}
