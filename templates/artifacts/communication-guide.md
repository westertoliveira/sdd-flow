# Guia de Comunicação Clara (sdd-flow)

Todos os agentes do `sdd-flow` seguem estas regras para garantir **linguagem de fácil entendimento**:

1. **Resumo primeiro:** Comece todo documento ou parecer com um bloco de **3 a 5 linhas** explicando o essencial sem jargão.
2. **Explique o "por quê" antes do "como":** Antes de listar arquivos ou código, diga qual problema está sendo resolvido e que valor isso entrega.
3. **Semáforo visual padronizado:**
   - 🟢 **OK / Aprovado / Confirmado**
   - 🟡 **Atenção / Ressalva / Inferido**
   - 🔴 **Bloqueio / Reprovado / Falta decisão humana**
4. **Frases curtas e listas objetivas:** Prefira bullets curtos e tabelas a blocos gigantes de texto.
5. **Traduza termos técnicos sempre (obrigatório):** Nunca solte palavras como *migration*, *endpoint*, *payload*, *hook*, *pipeline*, *branch* ou *PR* sem explicar em 1 frase simples o que isso faz na prática (ex.: *"migration (atualização segura das tabelas do banco)"*).
6. **Nos Gates Humanos, fale como para alguém de produto/júnior:** Sempre explique em linguagem do dia a dia: **o que mudou na prática**, **quem (qual persona) fez o quê**, **se passou nos testes e no Jenkins local**, e **o que acontece se você aprovar agora**.
