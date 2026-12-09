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

## Como Funciona o Fluxo (14 Agentes com Personas & Paralelismo)

```mermaid
flowchart LR
    ADA["Mark (Orquestradora)"] --> ALAN["Alan (Escavador + Alma)"] --> MAR["Martin (Arquiteto + grill-me)"] --> GS{"Gate Spec"}
    GS --> KENT["Elon (Planner + UX/UI)"] --> GP{"Gate Planner"} --> GRACE["Grace (Scribber)"]
    GRACE --> LINUS["Linus (Coordenador)"] --> GD{"Gate Despacho Paralelo"}
    GD --> W1["Onda Paralela: Steve (UX) -> Dieter (UI) | Larry (DB) | Bob #1..N (Backend) | Dan #1..N (Frontend)"]
    W1 --> QACI["Margaret (QA) + James (CI)"] --> GUIDO["Guido (Reviewer)"] --> GM{"Gate PR/Merge"}
```

| Agente | Persona | O que faz em linguagem simples |
| :--- | :--- | :--- |
| **1. Orquestradora (`/sdd-flow`)** | **Mark** | Coordena o time, conduz gates humanos descritivos, salva `handoff.md` compacto e retoma sessões. |
| **2. Escavador** | **Alan** | Extrai a **Alma do Projeto** (`project-soul.md`), stack, libs/componentes UI, padrões, testes e CI. |
| **3. Arquiteto** | **Martin** | Transforma sua demanda em uma **Spec clara e testável** (com entrevista `grill-me` quando necessário). |
| **4. Planner** | **Elon** | Fatia a Spec em tarefas ≤ 30 min **incluindo UX e UI no plano**, com `specialty`, `files_scope` e `spec_refs`. |
| **5. Scribber** | **Grace** | Cadastra e atualiza o backlog no **Jira, Trello, GitHub, Linear** (dono + agentes) e `board.md` **após cada task**. |
| **6. Coordenador** | **Linus** | Analisa dependências e `files_scope`, pede confirmação no **Gate de Despacho Paralelo** e dispara múltiplos devs juntos. |
| **7. UX Designer** | **Steve** | Desenha fluxos, estados (vazio/loading/erro/sucesso) e interações analisando libs e componentes reais. |
| **8. UI Designer** | **Dieter** | Cria/estende o Design System com libs do projeto e skills como `impeccable` / `frontend-design`. |
| **9. DB Specialist** | **Larry** | Modela schemas, migrations reversíveis, índices e queries seguras (com gate quando crítico). |
| **10. Dev Senior Backend** | **Bob** | Implementa APIs, regras de negócio e testes backend com Clean Code (`Bob #1`, `#2`, `#3`... em paralelo). |
| **11. Dev Senior Frontend** | **Dan** | Implementa telas reutilizando componentes reais e se comunicando diretamente com **Steve (UX)** e **Dieter (UI)**. |
| **12. QA Independente** | **Margaret** | Testa a entrega integrada da Onda/História, ataca **casos de borda** e segurança, e emite parecer formal. |
| **13. Continuous Integration** | **James** | Escreve/atualiza e executa a esteira automática de lint, build e testes. |
| **14. Reviewer Senior** | **Guido** | Cruza **Spec + Alma + Código + QA + CI + Rastreabilidade** (`traceability.md`) e aprova/reprova PRs. |

---

## Controle de Gates Humanos (em tempo real)

Os gates de **Spec**, **Planner** e **Merge/PR** são sempre obrigatórios (além dos gates configuráveis de **Despacho Paralelo**, **Design UX/UI** e **DB Migration**). O ritmo durante a execução pode ser alterado **a qualquer momento**:

| Modo | Ritmo | Comando no chat | Comando no terminal |
| :--- | :--- | :--- | :--- |
| **`task`** | Controle máximo (pausa a cada tarefa ≤30 min) | `/sdd-flow gate task` | `npx sdd-dev-flow gate task` |
| **`wave`** | Paralelo controlado (pausa ao final de cada Onda Paralela) | `/sdd-flow gate wave` | `npx sdd-dev-flow gate wave` |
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
