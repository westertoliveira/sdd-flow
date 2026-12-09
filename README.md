# sdd-flow

**Fluxo completo de desenvolvimento multiagente guiado por especificações (SDD) — instalável via `npx`, com execução paralela em ondas, rastreabilidade ponta a ponta, compatível com qualquer harness de IA e adaptável a qualquer stack.**

> Arquitetura de instalação multi-harness e conceito de **Alma do Projeto** inspirados no [`sandeco/reversa`](https://github.com/sandeco/reversa). O `sdd-flow` **não pede nem armazena chaves de API de LLMs** — toda a inteligência roda diretamente no seu harness de IA.

---

## Instalação Rápida

Na raiz de qualquer projeto (existente ou novo):

```bash
# Direto do GitHub
npx github:westertoliveira/sdd-flow install

# Ou via npm
npx sdd-dev-flow install
```

Para instalação rápida com padrões detectados automaticamente:

```bash
npx sdd-dev-flow install --yes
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
    M["1. Mark (Orquestrador)"] --> A["2. Alan (Escavador + Alma + Catálogo UI)"]
    A --> MA["3. Martin (Arquiteto + grill-me)"]
    MA --> GS{"🛑 Gate Spec"}
    GS --> E["4. Elon (Planner: UX/UI, DB, Back, Front)"]
    E --> GP{"🛑 Gate Planner"}
    GP --> Q["Escolha rápida: ritmo (history/wave/task/epic) + aprovar paralelo?"]
    Q --> GR["5. Grace (Scribber: Jira/Trello/GH/Linear/Board)"]
    GR --> L["6. Linus (Coordenador de Ondas)"]

    subgraph Onda ["Execução Paralela em Ondas (com ancoragem no módulo vizinho)"]
        direction LR
        UX["7. Steve (UX)"] --> UI["8. Dieter (UI)"]
        DB["9. Larry (DB)"]
        BE["10. Bob #1..N (Backend)"]
        FE["11. Dan #1..N (Frontend ↔ Steve/Dieter)"]
    end

    L --> Onda
    UI -.->|"se design=true"| GD{"🛑 Gate Design UX/UI"}
    DB -.->|"se crítico"| GDB{"🛑 Gate DB Migration"}
    Onda -->|"após CADA task"| GR2["Grace atualiza Quadro + Painel Vivo + Rastreabilidade"]
    Onda --> QACI["12. Margaret (QA) + 13. James (CI / Jenkins local) em paralelo"]
    QACI --> GUI["14. Guido (Reviewer + Segurança/Rastreabilidade)"]
    GUI --> GPR{"🛑 Gate PR/Merge"}
    GPR -->|Aprovado| PR["Abre PR no GitHub + release-notes.md"]
```

---

## O Time de 14 Agentes (Personas & Papéis)

| # | Agente (Skill) | Persona | O que faz na prática |
| :---: | :--- | :--- | :--- |
| **1** | `sdd-flow` (`/sdd-flow`) | **Mark** *(Mark Zuckerberg)* | Orquestrador central: conduz gates descritivos em linguagem fácil, pergunta ritmo/paralelismo e salva `handoff.md`. |
| **2** | `sdd-escavador` | **Alan** *(Alan Turing)* | Extrai a **Alma do Projeto** (`project-soul.md`), arquivos-modelo, libs e catálogo de componentes (`components-catalog.md`). |
| **3** | `sdd-arquiteto` | **Martin** *(Martin Fowler)* | Transforma a demanda em **Spec clara e testável** (com entrevista `grill-me` quando houver ambiguidade). |
| **4** | `sdd-planner` | **Elon** *(Elon Musk)* | Fatia a Spec em tarefas ≤ 30 min com `description`, `acceptance_criteria`, UX/UI, `files_scope` e `spec_refs`. |
| **5** | `sdd-scribber` | **Grace** *(Grace Hopper)* | Cadastra e atualiza **após cada task** no Jira, Trello, GitHub, Linear e `board.md` (dono + agentes + evidências). |
| **6** | `sdd-coordinator` | **Linus** *(Linus Torvalds)* | Analisa dependências e `files_scope`, agrupa em Ondas, dispara devs em paralelo, gera Painel Vivo e responde `status`. |
| **7** | `sdd-ux-design` | **Steve** *(Steve Jobs)* | Desenha fluxos, estados (carregando, vazio, erro, sucesso) e interações analisando libs e componentes reais. |
| **8** | `sdd-ui-design` | **Dieter** *(Dieter Rams)* | Cria/estende o Design System (ou gera do zero) usando `impeccable`/`frontend-design` e especifica Showroom dev-only. |
| **9** | `sdd-db-specialist` | **Larry** *(Larry Ellison)* | Modela schemas, migrations reversíveis, índices e queries seguras (aciona gate quando há mudança destrutiva). |
| **10** | `sdd-dev-senior-backend` | **Bob** *(Uncle Bob)* | Implementa APIs e regras espelhando o módulo vizinho (Camadas/Hexagonal, DTO/`record`) em paralelo (`Bob #1..N`). |
| **11** | `sdd-dev-senior-frontend` | **Dan** *(Dan Abramov)* | Implementa telas reutilizando componentes do catálogo e comunicando lacunas direto a **Steve** e **Dieter**. |
| **12** | `sdd-qa` | **Margaret** *(Margaret Hamilton)* | Testa a Onda/História integrada com casos de borda, checklist de segurança/performance e parecer formal. |
| **13** | `sdd-ci` | **James** *(James Gosling)* | Executa lint, typecheck, build, testes e a **esteira do Jenkins local** (`Jenkinsfile`) antes do PR. |
| **14** | `sdd-reviewer` | **Guido** *(Guido van Rossum)* | Audita **Spec + Alma + Código + QA + Jenkins + `traceability.md`** e libera a abertura do **PR no GitHub**. |

*(Além do skill auxiliar `sdd-flow-help` que explica o time e os comandos em linguagem simples.)*

---

## Como Funciona na Prática

### 1. Paralelismo Sem Conflitos (`Linus`)
- **Elon (Planner)** gera todas as tarefas (incluindo `ux` e `ui`) com `depends_on` e `files_scope` explícitos.
- **Linus (Coordenador)** só coloca na mesma Onda tarefas sem dependências entre si e sem colisão de arquivos (ou usa worktree/branch isolada quando disponível no harness).
- Quando **Dan (Frontend)** encontra qualquer lacuna visual ou de estado, envia um `DESIGN_FEEDBACK_REQUEST` para **Steve (UX)** e **Dieter (UI)** ajustarem a especificação antes de concluir a tela.
- Ao final da entrega de cada tarefa, **Linus** confere `git diff --name-only` contra o `files_scope` combinado.

### 2. Economia de Tokens & Assertividade (Ancoragem Local)
- **Alma do Projeto (`_sdd/context/project-soul.md` ≤ 60 linhas):** gerada por **Alan** (reaproveitando `.reversa/soul.md` se existir) com propósito, entidades centrais, invariantes e **arquivos-modelo (*Golden Examples*)**.
- **Ancoragem no Módulo Vizinho:** antes de codar, **Bob** e **Dan** leem apenas **1 ou 2 arquivos-modelo** do mesmo módulo (ou irmão mais próximo) para espelhar exatamente a arquitetura real do projeto (Camadas vs. Hexagonal, `DTO`/`record` vs. Entidade, padrão de testes) sem varrer o repositório.
- **Context Slice:** cada subagente recebe só `project-soul.md`, `handoff.md` (≤ 45 linhas), `lessons-learned.md` (≤ 25 linhas, se existir) e os trechos da sua tarefa `Txx`.
- **Validação Mecânica (`npx sdd-dev-flow validate`):** checa `backlog.json`, `description`, `acceptance_criteria`, ciclos de dependência e limites de linhas antes de gastar tokens com subagentes.

### 3. Rastreabilidade, 8 Status Oficiais e Painel Vivo
- **Status Oficiais nos Quadros (Jira, Trello, GitHub, Linear e `board.md`):**
  `Backlog` → `Especificação` → `Em Progresso` → `Pronto para Testes` → `QA` → `Review` → `PR Aberto` → `Concluído` *(+ `Bloqueado`)*.
- **Grace (`sdd-scribber`) após CADA task:** atribui o card ao **dono (`user_name`)**, registra os **agentes atuantes** (labels + descrição/comentário), inclui **descrição clara + critérios de aceite** e anexa evidências clicáveis (commit, resumo, Jenkins local e PR).
- **Resumo de 3 Partes por Tarefa (`tasks/<Txx>-summary.md`):** *O que foi entregue*, *O que deu certo (`🟢`)* e *O que deu errado / atenção (`🔴`/`🟡`)*.
- **Painel Vivo (`live-status.md`) + Painel Individual Automático:** **Bob**, **Dan** e **Larry** imprimem automaticamente na própria saída `🟢 Concluídas | 🟡 Atual (%) | ⏳ Na fila`, e **Linus** mantém o painel da Onda atualizado em tempo real.
- **Matriz de Rastreabilidade (`traceability.md`) + `gates-log.jsonl`:** liga cada `CA-xx` da Spec até tarefa, commit, QA, Jenkins e aprovação humana.

### 4. Prototipagem Editável, Google Stitch & Showroom Dev-Only
- **Protótipo Visual antes do Código (`prototypes/<Hxx>-preview.html` ou Stitch):** **Steve (UX)** e **Dieter (UI)** captam fontes, estilo, paleta, biblioteca e responsividade (a partir do código, print, URL ou **Google Stitch MCP**: `npx sdd-dev-flow mcp add stitch`) e geram um **protótipo editável interativo** (com alternância de *Sucesso / Carregando / Vazio / Erro* e *Desktop / Tablet / Mobile*). Você itera no protótipo **antes** do **Dan** escrever código de produção — e qualquer melhoria sugerida respeita a identidade visual sem descaracterizar o sistema.
- `/sdd-flow design-system` aciona **Alan** (cataloga componentes reais em `_sdd/design-system/components-catalog.md`) → **Dieter** (segue o padrão atual ou gera um Design System novo) → **Dan** (cria uma rota visual interativa demonstrando tokens, variantes e *"quando usar"*).
- **Proteção estrita de produção:** a tela de biblioteca só funciona em desenvolvimento (`NODE_ENV === 'development'` / `import.meta.env.DEV`), ficando bloqueada em build de produção.

### 5. Jenkins Local & PR Automático no GitHub
- Configure `[ci]` em `.sdd-flow/config.toml` (`jenkins_local = true`, `jenkins_url`, `jenkins_job`, `jenkins_file = "Jenkinsfile"`, `auto_create_pr = true`).
- **Margaret (QA)** e **James (CI / Jenkins local)** rodam **depois** que os devs terminam a Onda (e **em paralelo entre si**).
- Com **QA + Jenkins local (`🟢 PASS`) + Guido (Reviewer)** aprovados e sua confirmação no Gate de PR/Merge, o fluxo abre o **Pull Request no GitHub** (`gh pr create` / MCP) e **Grace** anexa o link do PR nos quadros, gerando também `_sdd/demands/<id>/release-notes.md`.

---

## Gates Humanos & Controle de Ritmo

Os gates de **Spec**, **Planner** e **Merge/PR** são sempre obrigatórios (além dos gates temáticos de **Design UX/UI** e **DB Migration** quando aplicável). Logo após aprovar o Planner, **Mark** pergunta se você quer manter o padrão (`history`) ou mudar o ritmo e se deseja aprovar manualmente antes de cada Onda paralela:

| Modo | Ritmo | Comando no chat | Comando no terminal |
| :--- | :--- | :--- | :--- |
| **`task`** | Controle máximo (pausa a cada tarefa ≤30 min) | `/sdd-flow gate task` | `npx sdd-dev-flow gate task` |
| **`wave`** | Paralelo controlado (pausa ao final de cada Onda Paralela) | `/sdd-flow gate wave` | `npx sdd-dev-flow gate wave` |
| **`history`** *(padrão)* | Equilibrado (pausa ao final de cada História/PR) | `/sdd-flow gate history` | `npx sdd-dev-flow gate history` |
| **`epic`** | Mais rápido / contínuo (pausa ao final de cada Épico) | `/sdd-flow gate epic` | `npx sdd-dev-flow gate epic` |

Todo gate apresenta um resumo descritivo sem jargão: **o que foi feito na prática**, **quem entregou cada parte**, **testes/riscos (`🟢/🟡/🔴`)** e **o que acontece se você aprovar agora**.

---

## Comandos no Chat da IA e no Terminal

### No Chat (`/sdd-flow ...`)
- `/sdd-flow` — inicia nova demanda ou retoma do estágio físico no disco
- `/sdd-flow status` *(ou "qual o status?" / "em que pé está?")* — **Linus** mostra o que já foi feito, o que está rodando e o que falta
- `/sdd-flow design-system` — cataloga componentes, gera/estende Design System e cria showroom dev-only
- `/sdd-flow hotfix <bug>` — atalho rápido com teste de regressão, QA, Jenkins e PR
- `/sdd-flow rollback <Txx|Onda>` — desfaz com segurança os commits atômicos e atualiza os quadros
- `/sdd-flow amend <ajuste>` — registra ajuste na Spec antes de alterar código
- `/sdd-flow pause` / `/sdd-flow resume` — pausa e retoma demandas
- `/sdd-flow sync` — atualiza Alma, mapa e catálogo de componentes
- `/sdd-flow-help` — explicação simples dos 14 agentes

### No Terminal (`npx sdd-dev-flow ...`)
```bash
npx sdd-dev-flow install              # Instala no projeto atual
npx sdd-dev-flow status               # Progresso da demanda ativa, por status e gate
npx sdd-dev-flow status --agent bob   # Tarefas e % individual de um agente (bob, dan, larry...)
npx sdd-dev-flow validate             # Valida backlog.json, ciclos e tetos de linhas
npx sdd-dev-flow gate [modo]          # Consulta ou muda gate: task | wave | history | epic
npx sdd-dev-flow mcp [list|add]       # Conecta MCPs (Jira, Trello, Figma, Pencil, IntelliJ, Playwright...)
npx sdd-dev-flow doctor               # Diagnostica instalação, harnesses, Git e conectores
npx sdd-dev-flow add-engine           # Adiciona novos harnesses depois da instalação
npx sdd-dev-flow update               # Atualiza arquivos intactos (preserva suas edições)
npx sdd-dev-flow uninstall            # Remove o sdd-flow preservando customizações
```

---

## Desenvolvimento e Verificação

```bash
npm install
npm test
```
