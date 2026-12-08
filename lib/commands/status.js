import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import { checkExistingInstallation } from '../installer/validator.js';
import { readJsonSafe } from '../utils/json-safe.js';

function renderProgressBar(done, total, width = 20) {
  if (!total) return '[' + '-'.repeat(width) + '] 0%';
  const ratio = Math.min(1, done / total);
  const filled = Math.round(ratio * width);
  const pct = Math.round(ratio * 100);
  return '[' + '#'.repeat(filled) + '-'.repeat(width - filled) + `] ${pct}% (${done}/${total})`;
}

function summarizeBacklog(backlogPath) {
  if (!existsSync(backlogPath)) return null;
  try {
    const data = readJsonSafe(backlogPath);
    let epics = 0;
    let stories = 0;
    let tasks = 0;
    let tasksDone = 0;

    for (const epic of data.epics ?? []) {
      epics++;
      for (const story of epic.stories ?? []) {
        stories++;
        for (const task of story.tasks ?? []) {
          tasks++;
          if (task.status === 'done' || task.status === 'completed') tasksDone++;
        }
      }
    }
    return { epics, stories, tasks, tasksDone };
  } catch {
    return null;
  }
}

function readRecentTimeline(timelinePath, limit = 5) {
  if (!existsSync(timelinePath)) return [];
  try {
    const lines = readFileSync(timelinePath, 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    return lines.slice(-limit).map((l) => JSON.parse(l));
  } catch {
    return [];
  }
}

export default async function status() {
  const { default: chalk } = await import('chalk');
  const projectRoot = resolve(process.cwd());
  const existing = checkExistingInstallation(projectRoot);

  console.log(chalk.bold('\n  sdd-flow: Status do Projeto\n'));

  if (!existing.installed) {
    console.log(chalk.yellow('  O sdd-flow não está instalado neste projeto.'));
    console.log('  Execute ' + chalk.bold('npx sdd-flow install') + ' para começar.\n');
    return;
  }

  const s = existing.state;
  const outputFolder = s.output_folder || '_sdd';
  const gateLabels = {
    task: 'task (controle máximo — pausa a cada tarefa <=30min)',
    wave: 'wave (paralelo controlado — pausa ao fim de cada onda)',
    history: 'history (equilibrado — pausa ao fim de cada história)',
    epic: 'epic (mais rápido — pausa ao fim de cada épico)',
  };

  console.log(`  ${chalk.cyan('Projeto:')}       ${s.project || '(sem nome)'}`);
  console.log(`  ${chalk.cyan('Versão:')}        v${existing.version}`);
  console.log(`  ${chalk.cyan('Harnesses:')}     ${(s.engines ?? []).join(', ') || 'nenhum'}`);
  console.log(`  ${chalk.cyan('Gate ativo:')}    ${chalk.bold(gateLabels[s.gate_mode] ?? s.gate_mode)}`);
  console.log(`  ${chalk.cyan('Git:')}           ${s.git_strategy ?? 'story'}`);
  console.log(`  ${chalk.cyan('Scribber:')}      ${s.tracker?.provider ?? 'auto'} + Board local`);
  console.log(`  ${chalk.cyan('Escavação:')}     ${s.project_excavated ? chalk.green('concluída') : chalk.yellow('pendente (será executada na primeira demanda)')}`);

  if (s.active_demand) {
    const demandDir = join(projectRoot, outputFolder, 'demands', s.active_demand);
    console.log('');
    console.log(chalk.bold(`  Demanda ativa: ${s.active_demand}`));
    const summary = summarizeBacklog(join(demandDir, 'backlog.json'));
    if (summary) {
      console.log(`  ${chalk.cyan('Estrutura:')}     ${summary.epics} épico(s) · ${summary.stories} história(s) · ${summary.tasks} tarefa(s)`);
      console.log(`  ${chalk.cyan('Progresso:')}     ${renderProgressBar(summary.tasksDone, summary.tasks)}`);
    } else {
      console.log(chalk.gray('  Backlog ainda não fatiado pelo Planner.'));
    }

    const recent = readRecentTimeline(join(demandDir, 'timeline.jsonl'));
    if (recent.length > 0) {
      console.log('');
      console.log(chalk.bold('  Últimos eventos:'));
      for (const ev of recent) {
        console.log(chalk.gray(`    • [${ev.timestamp ?? '-'}] ${ev.agent ?? 'sdd-flow'}: ${ev.summary ?? ev.event ?? ''}`));
      }
    }
  } else {
    console.log('');
    console.log(chalk.gray('  Nenhuma demanda ativa no momento. Abra seu harness e digite "/sdd-flow" para iniciar.'));
  }

  const paused = s.paused_demands ?? [];
  if (paused.length > 0) {
    console.log('');
    console.log(chalk.yellow(`  Demandas pausadas (${paused.length}): ${paused.join(', ')}`));
  }

  console.log('');
}
