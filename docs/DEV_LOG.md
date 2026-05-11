# Dev Log

## Objetivo do projeto

Breve descricao do app:

- app white-label para escolas
- comunicacao + acompanhamento pedagogico
- dados mockados por enquanto
- futura API/CDN para tenants reais

## Decisoes arquiteturais

- tenants locais sao apenas demo/dev
- tenants reais futuramente devem vir de API/CDN ou pipeline remoto de configuracao
- services fake retornam `Promise` para simular integracao futura
- feature flags controlam modulos visiveis na UI
- design system consome tema derivado do tenant atual
- `EXPO_PUBLIC_TENANT` e a variavel principal para trocar o tenant local

## Sessoes de desenvolvimento

### Sessao 001 — Fundacao white-label e DS

Data: 2026-05-11
Status: concluida
Resumo:
- consolidada a estrutura de tenant local em `src/config/tenant`
- criada base do design system com provider, theme e componentes iniciais
- criada `HomeScreen` demonstravel com dados mockados e services fake
- configurado o app para trocar tenant por variavel de ambiente

Arquivos criados/alterados:
- `app.config.ts`
- `package.json`
- `src/config/tenant/*`
- `src/design-system/*`
- `src/navigation/AppNavigator.tsx`
- `src/screens/HomeScreen.tsx`
- `src/mocks/*`
- `src/services/*`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter apenas `default` e `escola-conexao` como tenants locais de desenvolvimento
- separar assets locais de tenant em `clients/` e definicoes em `src/config/tenant`
- evitar navegacao complexa ate existirem modulos reais

Pendencias:
- criar navegacao por modulos
- modelar melhor contratos de dominio
- evoluir a camada de estados assicronos

Proximos passos:
- transformar os atalhos em entradas navegaveis
- criar telas reais de comunicados, agenda e rotina
- preparar a camada de API real e tratamento de erros

### Sessao 002 — Consolidacao da documentacao operacional

Data: 2026-05-11
Status: concluida
Resumo:
- ampliada a documentacao de entrada do projeto
- criado runbook com execucao, build, validacao e troubleshooting
- consolidado o status operacional atual da base

Arquivos criados/alterados:
- `README.md`
- `docs/RUNBOOK.md`
- `docs/WHITE_LABEL.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- separar documentacao de operacao e documentacao de white-label
- usar o `README.md` apenas como ponto de entrada rapido
- manter `DEV_LOG.md` como fonte de status evolutivo por sessao

Pendencias:
- documentar `eas.json` quando ele existir
- documentar testes automatizados quando forem introduzidos

Proximos passos:
- atualizar o runbook quando surgirem modulos reais
- registrar novas validacoes quando houver API real

## Backlog tecnico

### A fazer

- criar telas reais dos modulos
- criar navegacao por abas ou stack mais completa
- criar camada real de API
- criar autenticacao
- criar cache local
- criar estrategia de assets remotos por tenant
- criar testes basicos

### Em andamento

- fundacao white-label
- design system base
- home mockada
- documentacao operacional base

### Concluido

- estrutura inicial de tenant local
- configuracao de tema por tenant
- services fake com retorno assicrono
- runbook inicial de execucao e build

## Notas para proximas sessoes

Toda nova sessao deve consultar primeiro este arquivo para entender:

- objetivo da ultima iteracao
- decisoes arquiteturais abertas
- pendencias e proximos passos

Ao final de cada sessao, atualizar:

- data
- objetivo
- mudancas realizadas
- decisoes
- pendencias
- proximos passos
