# sdd-flow

**Fluxo completo de desenvolvimento multiagente guiado por especificações (SDD) — instalável via `npx`, compatível com qualquer harness de IA e adaptável a qualquer stack ou tecnologia.**

> Arquitetura de instalação multi-harness inspirada no [`sandeco/reversa`](https://github.com/sandeco/reversa). O `sdd-flow` **não pede nem armazena chaves de API de LLMs** — toda a inteligência roda diretamente no seu harness de IA.

---

## Instalação Rápida

Na raiz de qualquer projeto (existente ou novo):

```bash
# Direto do GitHub (sem precisar publicar no npm)
npx github:westertoliveira/sdd-flow install

# Ou via npm (quando publicado)
npx sdd-dev-flow install
```

Para instalação rápida com padrões detectados automaticamente:

```bash
npx sdd-dev-flow install --yes
```

### Harnesses Suportados
- **Claude Code** (`CLAUDE.md`, `.claude/skills/` + `.agents/skills/`)
- **Antigravity** (`AGENTS.md`, `.agents/skills/`)
- **Codex** (`AGENTS.md`, `.agents/skills/` + `agents/openai.yaml`)
- **OpenCode** (`AGENTS.md`, `.agents/skills/`)
- **Gemini CLI** (`GEMINI.md`, `.agents/skills/`)
- **Cursor**, **Windsurf**, **GitHub Copilot**, **Cline**, **Roo Code**, **Kiro**, **Aider**, **Amazon Q Developer** e **Hermes**

---

## Como Funciona o Fluxo (11 Agentes)

```mermaid
flowchart LR
    O["Orquestrador"] --> E["Escavador"] --> A["Arquiteto"] --> GS{"Gate Spec"}
    GS --> P["Planner (<=30m)"] --> GP{"Gate Planner"} --> SC["Scribber"]
    SC --> FE{"Frontend?"}
    FE -- "Sim" --> UX["UX Designer"] --> UI["UI Designer"] --> DEV["Dev Senior"]
    FE -- "Não" --> DEV
    DEV --> QA["QA Independente"] --> CI["CI"] --> REV["Reviewer Senior"] --> GM{"Gate PR/Merge"}
```

| Agente | O que faz em linguagem simples |
| :--- | :--- |
| **1. Orquestrador (`/sdd-flow`)** | Coordena o time, controla os gates humanos, salva `handoff.md` compacto e retoma sessões sem perder contexto. |
| **2. Escavador** | Analisa o projeto (existente ou greenfield): stack, frameworks, padrões de projeto, arquitetura, testes e CI. |
| **3. Arquiteto** | Recebe sua demanda e transforma em uma **Spec clara e testável** alinhada aos padrões do projeto. |
| **4. Planner** | Fatia a Spec em **Épicos → Histórias → Tarefas (máx. 30 min, verticais e incrementais) → Subtarefas** por dependência. |
| **5. Scribber** | Cadastra e atualiza o backlog no **Jira, Trello, GitHub, Linear** (MCP/CLI/API) e no **Board local** (`board.md` + CSV/JSON). |
| **6. UX Designer** *(Frontend)* | Desenha fluxos de navegação, estados (carregando, vazio, erro, sucesso), micro-interações, acessibilidade e analisa **prints de referência** (`_sdd/references/`). |
| **7. UI Designer** *(Frontend)* | Cria ou estende o **Design System** (tokens, cores, tipografia, componentes) adaptado à stack visual — inclusive extraindo tokens direto de **prints/screenshots**. |
| **8. Dev Senior** | Implementa com Clean Code, padrões de mercado, testes unitários + integração, commit atômico e resumo ao final de cada tarefa. |
| **9. QA Independente** | Testa a entrega de forma independente, ataca **casos de borda** e segurança básica, e emite parecer formal. |
| **10. Continuous Integration** | Escreve/atualiza e executa a esteira automática de lint, build e testes. |
| **11. Reviewer Senior** | Cruza **Spec + Código + Parecer QA + Relatório CI** e aprova ou reprova branches, PRs e merges. |

---

## Controle de Gates Humanos (em tempo real)

Os gates de **Spec**, **Planner** e **Merge/PR** são sempre obrigatórios. O ritmo dos gates durante a execução pode ser alterado **a qualquer momento** no chat ou no terminal:

| Modo | Ritmo | Comando no chat | Comando no terminal |
| :--- | :--- | :--- | :--- |
| **`task`** | Mais lento / controle máximo (pausa a cada tarefa ≤30 min) | `/sdd-flow gate task` | `npx sdd-dev-flow gate task` |
| **`history`** *(padrão)* | Equilibrado (pausa ao final de cada História/PR) | `/sdd-flow gate history` | `npx sdd-dev-flow gate history` |
| **`epic`** | Mais rápido / contínuo (pausa ao final de cada Épico) | `/sdd-flow gate epic` | `npx sdd-dev-flow gate epic` |

---

## Facilitador de MCPs (`npx sdd-dev-flow mcp`)

Conecte rapidamente MCPs úteis para o seu time (com merge seguro na configuração dos seus harnesses e variáveis de ambiente sem expor tokens no Git):

```bash
npx sdd-dev-flow mcp list
npx sdd-dev-flow mcp                          # menu interativo
npx sdd-dev-flow mcp add jira,figma,intellij  # seleção direta
```

Catálogo incluído: **Jira/Atlassian, Trello, GitHub, Linear, Figma, Pencil.dev (`pendev`), IntelliJ/JetBrains, Context7, Playwright e Chrome DevTools**.

---

## Comandos do CLI

```bash
npx sdd-dev-flow install              # Instala no projeto atual
npx sdd-dev-flow status               # Progresso da demanda ativa, gate e timeline
npx sdd-dev-flow gate [modo]          # Consulta ou muda gate: task | history | epic
npx sdd-dev-flow mcp [list|add]       # Conecta MCPs de desenvolvimento
npx sdd-dev-flow doctor               # Diagnostica instalação, harnesses, Git e conectores
npx sdd-dev-flow add-engine           # Adiciona novos harnesses depois da instalação
npx sdd-dev-flow update               # Atualiza arquivos intactos (preserva suas edições)
npx sdd-dev-flow uninstall            # Remove o sdd-flow preservando customizações
```

---

## Desenvolvimento e Verificação

```bash
npm install
npm run verify
```
