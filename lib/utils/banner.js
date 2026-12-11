export const AGENT_GHOSTS = {
  sdd:                       { persona: 'Mark',     role: 'Orquestrador',  color: '#00b4d8' },
  'sdd-escavador':           { persona: 'Alan',     role: 'Escavador',     color: '#38bdf8' },
  'sdd-arquiteto':           { persona: 'Martin',   role: 'Arquiteto',     color: '#a855f7' },
  'sdd-planner':             { persona: 'Elon',     role: 'Planner',       color: '#f59e0b' },
  'sdd-scribber':            { persona: 'Grace',    role: 'Scribber',      color: '#ec4899' },
  'sdd-coordinator':         { persona: 'Linus',    role: 'Coordenador',   color: '#ef4444' },
  'sdd-ux-design':           { persona: 'Steve',    role: 'UX Design',     color: '#14b8a6' },
  'sdd-ui-design':           { persona: 'Dieter',   role: 'UI Design',     color: '#f43f5e' },
  'sdd-db-specialist':       { persona: 'Larry',    role: 'DB Specialist', color: '#eab308' },
  'sdd-dev-senior-backend':  { persona: 'Bob',      role: 'Backend',       color: '#22c55e' },
  'sdd-dev-senior-frontend': { persona: 'Dan',      role: 'Frontend',      color: '#3b82f6' },
  'sdd-qa':                  { persona: 'Margaret', role: 'QA',            color: '#fb923c' },
  'sdd-ci':                  { persona: 'James',    role: 'CI / Jenkins',  color: '#84cc16' },
  'sdd-reviewer':            { persona: 'Guido',    role: 'Reviewer',      color: '#c084fc' },
  'sdd-flow-help':           { persona: 'Help',     role: 'Guia',          color: '#94a3b8' },
};

export function renderGhost(chalk, agentId) {
  const cfg = AGENT_GHOSTS[agentId];
  const color = cfg?.color ?? '#00b4d8';
  return chalk.hex(color).bold('ᗣ');
}

export function renderGhostSquadLine(chalk) {
  const pacman = chalk.hex('#facc15').bold('ᗧ');
  const dots = chalk.gray('• •');
  const ghosts = Object.keys(AGENT_GHOSTS)
    .filter((id) => id !== 'sdd-flow-help')
    .map((id) => renderGhost(chalk, id))
    .join(' ');
  return `  ${pacman} ${dots} ${ghosts}  ${chalk.gray('(14 agentes · 14 cores)')}`;
}

export function clearTerminalForLogo() {
  if (process.stdout.isTTY) {
    process.stdout.write('\x1Bc');
  }
}

export function renderLogo(chalk) {
  const accent = chalk.hex('#00b4d8').bold;
  const muted = chalk.gray;
  return [
    '',
    accent('  ███████╗██████╗ ██████╗       ███████╗ ██████╗ ██╗   ██╗ █████╗ ██████╗ '),
    accent('  ██╔════╝██╔══██╗██╔══██╗      ██╔════╝██╔═══██╗██║   ██║██╔══██╗██╔══██╗'),
    accent('  ███████╗██║  ██║██║  ██║█████╗███████╗██║   ██║██║   ██║███████║██║  ██║'),
    accent('  ╚════██║██║  ██║██║  ██║╚════╝╚════██║██║▄▄ ██║██║   ██║██╔══██║██║  ██║'),
    accent('  ███████║██████╔╝██████╔╝      ███████║╚██████╔╝╚██████╔╝██║  ██║██████╔╝'),
    accent('  ╚══════╝╚═════╝ ╚═════╝       ╚══════╝ ╚══▀▀═╝  ╚═════╝ ╚═╝  ╚═╝╚═════╝ '),
    renderGhostSquadLine(chalk),
    muted('  Fluxo multiagente guiado por especificações (requirements → design → tasks)'),
  ].join('\n');
}
