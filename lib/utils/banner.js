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
    accent('  ███████╗██████╗ ██████╗       ███████╗██╗      ██████╗ ██╗    ██╗'),
    accent('  ██╔════╝██╔══██╗██╔══██╗      ██╔════╝██║     ██╔═══██╗██║    ██║'),
    accent('  ███████╗██║  ██║██║  ██║█████╗█████╗  ██║     ██║   ██║██║ █╗ ██║'),
    accent('  ╚════██║██║  ██║██║  ██║╚════╝██╔══╝  ██║     ██║   ██║██║███╗██║'),
    accent('  ███████║██████╔╝██████╔╝      ██║     ███████╗╚██████╔╝╚███╔███╔╝'),
    accent('  ╚══════╝╚═════╝ ╚═════╝       ╚═╝     ╚══════╝ ╚═════╝  ╚══╝╚══╝ '),
    muted('  Fluxo multiagente guiado por especificações para qualquer harness e stack'),
  ].join('\n');
}
