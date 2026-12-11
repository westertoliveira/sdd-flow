# sdd-squad

**Fluxo completo de desenvolvimento multiagente guiado por especificações (SDD) — instalável via `npx`, padrão `requirements → design → tasks` com `subtasks`, execução paralela em ondas, rastreabilidade ponta a ponta e compatível com qualquer harness de IA.**

> Arquitetura de instalação multi-harness e conceito de **Alma do Projeto** inspirados no [`sandeco/reversa`](https://github.com/sandeco/reversa). O `sdd-squad` **não pede nem armazena chaves de API de LLMs** — toda a inteligência roda diretamente no seu harness de IA.

---

## Instalação Rápida

Na raiz de qualquer projeto (existente ou novo):

```bash
# Direto do GitHub
npx github:westertoliveira/sdd-squad install

# Ou via npm
npx sdd-squad install
```

Para instalação rápida com padrões detectados automaticamente:

```bash
npx sdd-squad install --yes
```

### Harnesses Suportados (14)
- **Claude Code** (`CLAUDE.md`, `.claude/skills/` + `.agents/skills/`)
- **Antigravity** (`AGENTS.md`, `.agents/skills/`)
- **Codex** (`AGENTS.md`, `.agents/skills/` + `agents/openai.yaml`)
- **OpenCode** (`AGENTS.md`, `.agents/skills/`)
- **Gemini CLI** (`GEMINI.md`, `.agents/skills/`)
- **Cursor**, **Windsurf**, **GitHub Copilot**, **Cline**, **Roo Code**, **Kiro**, **Aider**, **Amazon Q Developer** e **Hermes**

---

## Desenho Completo do Fluxo (14 Agentes com Personas & Paralelismo)

```mermaid
flowchart TD
    M["1. Mark (Orquestrador)"] --> A["2. Alan (Escavador + Alma + Steering)"]
    A --> MA["3. Martin (requirements.md + design.md + Review Loop)"]
    MA --> G1{"🛑 Gate 1: Requirements + Design"}
    G1 --> E["4. Elon (tasks.md + subtasks + backlog.json)"]
    E --> G2{"🛑 Gate 2: Tasks + Ritmo (task | autopilot)"}
    G2 --> GR["5. Grace (Trello/Jira/GH/Linear + tasks.md)"]
    GR --> L["6. Linus (Ondas Paralelas — 1 task limpa por vez)"]

    subgraph Onda ["Execução Paralela em Ondas (Ancoragem Local)"]
        direction LR
        UX["7. Steve (UX)"] --> UI["8. Dieter (UI)"]
        DB["9. Larry (DB)"]
        BE["10. Bob #1..N (Backend)"]
        FE["11. Dan #1..N (Frontend ↔ Steve/Dieter)"]
    end

    L --> Onda
    DB -.->|"se crítico"| GDB{"🛑 Trava DB Migration"}
    Onda -->|"após CADA task"| GR2["Grace atualiza tasks.md em tempo real<br/>(Jira/Trello nos checkpoints)"]
    GR2 -->|"se gate=task"| GT{"🛑 GATE TASK<br/>Diff transparente + links"}
    GT -->|Próxima Task| L
    GR2 -->|"autopilot / fim"| CI["12. James (CI / Jenkins local)<br/>Lint + typecheck + build + testes"]
    GT -->|Fim das tasks| CI
    CI -->|"🟢 PASS"| QA["13. Margaret (QA)<br/>Valida AC-xx.y + borda + segurança"]
    CI -->|"🔴 Reprovado (2x → Dono/Martin)"| L
    QA -->|"🔴 Reprovado (2x → Dono/Martin)"| L
    QA -->|"🟢 PASS"| GUI["14. Guido (Reviewer + Diff/Auditoria)"]
    GUI --> G3{"🛑 Gate 3: PR / Merge"}
    G3 -->|Aprovado| PR["Abre PR no GitHub + release-notes.md"]
```

---

## O Time de 14 Agentes (Personas & Papéis)

| # | Avatar | Agente (Skill) | Persona | O que faz na prática |
| :---: | :---: | :--- | :--- | :--- |
| **1** | <img src="assets/ghosts/mark.svg" width="20" /> | `squad` (`/squad`) | **Mark** *(Mark Zuckerberg)* | Orquestrador central: conduz gates descritivos em linguagem fácil (`task` \| `autopilot`) e salva `handoff.md`. |
| **2** | <img src="assets/ghosts/alan.svg" width="20" /> | `sdd-escavador` | **Alan** *(Alan Turing)* | Extrai a **Alma do Projeto** (`project-soul.md`), **Steering** (`product/tech/structure` + módulos) e catálogo UI. |
| **3** | <img src="assets/ghosts/martin.svg" width="20" /> | `sdd-arquiteto` | **Martin** *(Martin Fowler)* | Gera `requirements.md` (`RF` + `RN` + EARS) e `design.md` (com *Reviewed Design Loop* antes do Gate). |
| **4** | <img src="assets/ghosts/elon.svg" width="20" /> | `sdd-planner` | **Elon** *(Elon Musk)* | Fatia em `tasks.md` (`Épico → História → Task → Subtask`) com Objetivo, Implementação, Testes, Demo e Resumo. |
| **5** | <img src="assets/ghosts/grace.svg" width="20" /> | `sdd-scribber` | **Grace** *(Grace Hopper)* | Atualiza `tasks.md` em tempo real e sincroniza Jira/Trello/GitHub/Linear nos checkpoints maiores. |
| **6** | <img src="assets/ghosts/linus.svg" width="20" /> | `sdd-coordinator` | **Linus** *(Linus Torvalds)* | Agrupa tarefas sem conflito em Ondas (carregando steering do módulo), dispara devs em paralelo e responde `status`. |
| **7** | <img src="assets/ghosts/steve.svg" width="20" /> | `sdd-ux-design` | **Steve** *(Steve Jobs)* | Desenha fluxos, estados (carregando, vazio, erro, sucesso) e interações analisando libs e componentes reais. |
| **8** | <img src="assets/ghosts/dieter.svg" width="20" /> | `sdd-ui-design` | **Dieter** *(Dieter Rams)* | Cria/estende o Design System (ou gera do zero) usando `impeccable`/`frontend-design` e especifica Showroom dev-only. |
| **9** | <img src="assets/ghosts/larry.svg" width="20" /> | `sdd-db-specialist` | **Larry** *(Larry Ellison)* | Modela schemas, migrations reversíveis, índices e queries seguras (aciona trava quando há mudança destrutiva). |
| **10** | <img src="assets/ghosts/bob.svg" width="20" /> | `sdd-dev-senior-backend` | **Bob** *(Uncle Bob)* | Implementa APIs e regras espelhando o módulo vizinho (Camadas/Hexagonal, DTO/`record`) em paralelo (`Bob #1..N`). |
| **11** | <img src="assets/ghosts/dan.svg" width="20" /> | `sdd-dev-senior-frontend` | **Dan** *(Dan Abramov)* | Implementa telas reutilizando componentes do catálogo e comunicando lacunas direto a **Steve** e **Dieter**. |
| **12** | <img src="assets/ghosts/margaret.svg" width="20" /> | `sdd-qa` | **Margaret** *(Margaret Hamilton)* | Testa a entrega integrada contra cada `AC-xx.y`, casos de borda, segurança e emite parecer formal. |
| **13** | <img src="assets/ghosts/james.svg" width="20" /> | `sdd-ci` | **James** *(James Gosling)* | Executa lint, typecheck, build, testes e a **esteira do Jenkins local** (`Jenkinsfile`) antes do QA. |
| **14** | <img src="assets/ghosts/guido.svg" width="20" /> | `sdd-reviewer` | **Guido** *(Guido van Rossum)* | Audita **`requirements.md` + `design.md` + `tasks.md` + Diff + CI + QA** e libera o **PR no GitHub**. |

*(Além do skill auxiliar `squad-help` (`/squad help`) que explica o time e os comandos em linguagem simples.)*

---

## Como Funciona na Prática

### 1. Paralelismo Sem Conflitos (`Linus`)
- **Elon (Planner)** gera todas as tarefas (incluindo `ux` e `ui`) com `depends_on` e `files_scope` explícitos.
- **Linus (Coordenador)** só coloca na mesma Onda tarefas sem dependências entre si e sem colisão de arquivos (ou usa worktree/branch isolada quando disponível no harness).
- Quando **Dan (Frontend)** encontra qualquer lacuna visual ou de estado, envia um `DESIGN_FEEDBACK_REQUEST` para **Steve (UX)** e **Dieter (UI)** ajustarem a especificação antes de concluir a tela.
- Ao final da entrega de cada tarefa, **Linus** confere `git diff --name-only` contra o `files_scope` combinado.

### 2. Economia de Tokens & Assertividade (Ancoragem Local)
- **Alma + Steering (`_sdd/context/project-soul.md` + `_sdd/steering/`):** **Alan** gera `product.md`, `tech.md` e `structure.md` (≤ 45 linhas cada) no nível do projeto e cria `modules/<modulo>.md` (≤ 50 linhas) **sob demanda** para módulos mapeados — **Linus** carrega automaticamente o steering do módulo quando `files_scope` toca seus `paths`.
- **Ancoragem no Módulo Vizinho:** antes de codar, **Bob** e **Dan** leem apenas **1 ou 2 arquivos-modelo** do mesmo módulo (ou irmão mais próximo) para espelhar exatamente a arquitetura real do projeto (Camadas vs. Hexagonal, `DTO`/`record` vs. Entidade, padrão de testes) sem varrer o repositório.
- **Context Slice:** cada subagente recebe só `project-soul.md`, `handoff.md` (≤ 45 linhas), `lessons-learned.md` (≤ 25 linhas, se existir) e os trechos da sua tarefa `Txx`.
- **Validação Mecânica (`npx sdd-squad validate`):** checa `backlog.json`, `description`, `acceptance_criteria`, `subtasks`, ciclos de dependência e limites de linhas antes de gastar tokens com subagentes.
- **Delegação Otimizada por Harness (Codex):** no **Codex**, descoberta, spec, plano e quadro (`Alan`, `Martin`, `Elon`, `Grace`, `Linus`) rodam direto na sessão principal; `spawn_agent` é usado apenas para execução paralela e QA/Review com o nome explícito da persona.

### 3. Documentação Padrão Kiro & Rastreabilidade (`tasks.md` + Trello/Jira)
- **3 arquivos legíveis por feature (`_sdd/specs/<id>/`):** `requirements.md` (requisitos + EARS) → `design.md` (arquitetura + pré-review) → `tasks.md` (checklist vivo único com **tasks**, **subtasks `STxx.y`**, vínculo direto com `REQ-xx`/`AC-xx.y` e evidências inline).
- **Status Oficiais nos Quadros (Jira, Trello, GitHub, Linear e `board.md`):**
  `Backlog` → `Especificação` → `Em Progresso` → `Pronto para Testes` → `QA` → `Review` → `PR Aberto` → `Concluído` *(+ `Bloqueado`)*.
- **Grace (`sdd-scribber`) em tempo real + checkpoints:** atualiza `tasks.md` e links clicáveis em **tempo real** após cada task/subtask, e sincroniza Jira/Trello nos **checkpoints maiores** (backlog inicial, início da História/Épico, fim de Onda, QA e PR/Concluído).
- **Diff transparente + Linguagem humana entre agentes:** nos gates e entregas, exibe `git diff --stat` com 1 frase simples por arquivo, e os handoffs entre agentes são escritos em português direto.

### 4. Prototipagem Editável, Google Stitch & Showroom Dev-Only
- **Protótipo Visual antes do Código (`prototypes/<Hxx>-preview.html` ou Stitch):** **Steve (UX)** e **Dieter (UI)** captam fontes, estilo, paleta, biblioteca e responsividade (a partir do código, print, URL ou **Google Stitch MCP**: `npx sdd-squad mcp add stitch`) e geram um **protótipo editável interativo** (com alternância de *Sucesso / Carregando / Vazio / Erro* e *Desktop / Tablet / Mobile*). Você itera no protótipo **antes** do **Dan** escrever código de produção — e qualquer melhoria sugerida respeita a identidade visual sem descaracterizar o sistema.
- `/squad design-system` aciona **Alan** (cataloga componentes reais em `_sdd/design-system/components-catalog.md`) → **Dieter** (segue o padrão atual ou gera um Design System novo) → **Dan** (cria uma rota visual interativa demonstrando tokens, variantes e *"quando usar"*).
- **Proteção estrita de produção:** a tela de biblioteca só funciona em desenvolvimento (`NODE_ENV === 'development'` / `import.meta.env.DEV`), ficando bloqueada em build de produção.

### 5. Jenkins Local & PR Automático no GitHub
- Configure `[ci]` em `.sdd-flow/config.toml` (`jenkins_local = true`, `jenkins_url`, `jenkins_job`, `jenkins_file = "Jenkinsfile"`, `auto_create_pr = true`).
- **Margaret (QA)** e **James (CI / Jenkins local)** rodam **depois** que os devs terminam a Onda (e **em paralelo entre si**).
- Com **QA + Jenkins local (`🟢 PASS`) + Guido (Reviewer)** aprovados e sua confirmação no Gate 3 (PR/Merge), o fluxo abre o **Pull Request no GitHub** (`gh pr create` / MCP) e **Grace** anexa o link do PR nos quadros, gerando também `release-notes.md`.

---

## Gates Humanos & Controle de Ritmo

Os gates de **Requirements + Design**, **Tasks** e **Merge/PR** são sempre obrigatórios (além da trava de segurança de **DB Migration** quando aplicável). Logo após aprovar `tasks.md`, **Mark** pergunta se você quer manter o padrão (**`task`**) ou rodar em **`autopilot`**:

| Modo | Ritmo | Comando no chat | Comando no terminal |
| :--- | :--- | :--- | :--- |
| **`task`** *(padrão)* | Controle por tarefa (pausa após cada Task ≤30 min) | `/squad gate task` | `npx sdd-squad gate task` |
| **`autopilot`** | Contínuo (executa ondas, QA, CI e Review, parando só no PR final) | `/squad gate autopilot` | `npx sdd-squad gate autopilot` |

Todo gate apresenta um resumo descritivo sem jargão: **o que foi feito na prática**, **quem entregou cada parte**, **testes/riscos (`🟢/🟡/🔴`)** e **o que acontece se você aprovar agora**.

---

## Comandos no Chat da IA e no Terminal

### No Chat (`/squad ...`)
- `/squad` — inicia nova demanda ou retoma do estágio físico no disco
- `/squad status` *(ou "qual o status?" / "em que pé está?")* — **Linus** mostra o que já foi feito, o que está rodando e o que falta
- `/squad design-system` — cataloga componentes, gera/estende Design System e cria showroom dev-only
- `/squad hotfix <bug>` — atalho rápido com teste de regressão, QA, Jenkins e PR
- `/squad investigate <fluxo>` — analisa um fluxo em **modo somente leitura** (gera mapa, regras implícitas e riscos em `_sdd/investigations/`)
- `/squad refactor <alvo>` — melhora estrutura/legibilidade **mantendo a mesma funcionalidade** (ancorado em `project-soul.md`, com baseline + CI + QA)
- `/squad pr-status` — checa status do GitHub Actions e comentários de review no PR aberto
- `/squad rollback <Txx|Onda>` — desfaz com segurança os commits atômicos e atualiza os quadros
- `/squad amend <ajuste>` — registra ajuste em `requirements.md` antes de alterar código
- `/squad pause` / `/squad resume` — pausa e retoma demandas
- `/squad sync` — atualiza Alma, arquitetura, mapa e catálogo de componentes
- `/squad help` — explicação simples dos 14 agentes

### No Terminal (`npx sdd-squad ...`)
```bash
npx sdd-squad install              # Instala no projeto atual
npx sdd-squad status               # Progresso da demanda ativa (tasks e subtasks)
npx sdd-squad <agente> status      # Report do agente (ex: arquiteto, bob, dan): andamento, % e o que falta
npx sdd-squad status --agent bob   # Tarefas e % individual de um agente (bob, dan, larry...)
npx sdd-squad validate [--diff]    # Valida backlog, cobertura REQ/AC, subtasks e files_scope (--diff)
npx sdd-squad gate [modo]          # Consulta ou muda gate: task | autopilot (auto)
npx sdd-squad mcp [list|add]       # Conecta MCPs (Jira, Trello, Figma, Stitch, IntelliJ, Playwright...)
npx sdd-squad doctor               # Diagnostica instalação, harnesses, Git e conectores
npx sdd-squad add-engine           # Adiciona novos harnesses depois da instalação
npx sdd-squad update               # Atualiza arquivos intactos e migra v1 → v2
npx sdd-squad uninstall            # Remove o sdd-squad preservando customizações
```

---

## Desenvolvimento e Verificação

```bash
npm install
npm test
```
