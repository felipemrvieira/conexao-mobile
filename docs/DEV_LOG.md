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

### Sessao 003 — Navegacao inicial de modulos

Data: 2026-05-11
Status: concluida
Resumo:
- transformados os atalhos da Home em entradas navegaveis quando o modulo ja possui tela base
- criadas telas iniciais de `Comunicados`, `Agenda` e `Rotina diaria`
- mantido o consumo via services fake assincronos

Arquivos criados/alterados:
- `src/navigation/AppNavigator.tsx`
- `src/navigation/types.ts`
- `src/screens/HomeScreen.tsx`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `src/design-system/components/Button.tsx`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- usar stack simples em vez de tabs nesta etapa
- expor navegacao apenas para os modulos que ja possuem tela base
- manter os demais atalhos visiveis, mas sem rota ainda

Pendencias:
- criar telas base para galeria, perfil e central da escola
- decidir quando introduzir navegacao por abas
- melhorar formatacao e estados vazios dos modulos

Proximos passos:
- criar telas reais iniciais para `Galeria`, `Perfil da crianca` e `Central da escola`
- avaliar se a Home ja deve evoluir para uma IA de dashboard mais proxima do produto
- preparar uma camada simples de loading/error state reutilizavel

### Sessao 004 — Expansao dos modulos navegaveis

Data: 2026-05-11
Status: concluida
Resumo:
- criadas telas base para `Galeria`, `Perfil da crianca` e `Central da escola`
- adicionada navegacao para esses modulos a partir da Home
- mantido o padrao de consumo via services fake assicronos

Arquivos criados/alterados:
- `src/navigation/AppNavigator.tsx`
- `src/navigation/types.ts`
- `src/screens/HomeScreen.tsx`
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`
- `src/mocks/schoolInfo.mock.ts`
- `src/services/schoolInfo.service.ts`
- `src/types/models.ts`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter a Home como hub unico por enquanto
- manter `Central da escola` consistente com a arquitetura de mocks/services
- seguir com stack simples antes de avaliar tabs

Pendencias:
- preparar uma camada reutilizavel de loading/error state
- decidir se `Atividades pedagogicas` entra na proxima iteracao
- revisar densidade da Home antes de adicionar mais blocos

Proximos passos:
- criar uma camada simples de `loading/error/empty state` compartilhada
- avaliar inclusao da tela base de `Atividades pedagogicas`
- revisar se a navegacao deve migrar para tabs com stack interna

### Sessao 005 — Estados reutilizaveis de tela

Data: 2026-05-11
Status: concluida
Resumo:
- criada uma camada compartilhada de `loading`, `error` e `empty state`
- aplicado o padrao nas telas da Home e dos modulos navegaveis
- preparada a estrutura para futura introducao de chamadas reais com retry basico

Arquivos criados/alterados:
- `src/design-system/components/LoadingState.tsx`
- `src/design-system/components/ErrorState.tsx`
- `src/design-system/components/EmptyState.tsx`
- `src/design-system/components/index.ts`
- `src/screens/HomeScreen.tsx`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter apenas componentes visuais compartilhados, sem criar hook generico ainda
- centralizar retry basico nas proprias telas por enquanto
- tratar estado vazio explicitamente para todos os modulos base

Pendencias:
- avaliar se vale introduzir um hook simples para carga assicrona
- criar tela base de `Atividades pedagogicas`
- revisar se a Home precisa de estados vazios por bloco

Proximos passos:
- avaliar inclusao da tela base de `Atividades pedagogicas`
- revisar se a navegacao deve migrar para tabs com stack interna
- decidir se a camada assicrona deve ganhar hook utilitario

### Sessao 006 — Inclusao do modulo pedagogico base

Data: 2026-05-11
Status: concluida
Resumo:
- criada a tela base de `Atividades pedagogicas`
- conectado o modulo ao stack e aos atalhos da Home
- mantido o mesmo padrao de service fake e estados compartilhados

Arquivos criados/alterados:
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/types.ts`
- `src/screens/HomeScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- aproveitar a `featureFlag` e o `service` ja existentes
- manter a tela em formato de lista simples nesta fase
- nao introduzir tabs ainda antes de consolidar o conjunto minimo de modulos

Pendencias:
- revisar se a navegacao deve migrar para tabs com stack interna
- decidir se a camada assicrona deve ganhar hook utilitario
- refinar formatacao de datas e copy dos modulos

Proximos passos:
- revisar a migracao de navegacao para tabs com stack interna
- decidir se vale introduzir um hook simples para carga assicrona
- comecar refinamento visual e estrutural da Home

### Sessao 007 — Tabs com stacks internas

Data: 2026-05-11
Status: concluida
Resumo:
- migrada a navegacao principal de stack unica para tabs com stacks internas
- separado o fluxo entre `Inicio` e `Escola`
- mantido o mapeamento simples de modulos sem adicionar dependencias visuais extras

Arquivos criados/alterados:
- `package.json`
- `package-lock.json`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/types.ts`
- `src/screens/HomeScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- usar apenas duas tabs principais nesta fase para evitar fragmentacao precoce
- manter a Home como entrada do stack `Inicio`
- nao adicionar icones de tab ainda

Pendencias:
- decidir se vale introduzir um hook simples para carga assicrona
- refinar comportamento de navegacao entre stacks
- revisar o desenho da Home para ficar mais proximo do produto

Proximos passos:
- decidir se a camada assicrona deve ganhar hook utilitario
- comecar refinamento visual e estrutural da Home
- revisar se tabs precisam de icones e estados mais ricos

### Sessao 008 — Hook utilitario de carga assicrona

Data: 2026-05-11
Status: concluida
Resumo:
- criado um hook simples para padronizar `loading`, `error`, `data` e `reload`
- aplicado o hook na Home e nas telas modulares existentes
- reduzida a repeticao de logica assicrona nas telas

Arquivos criados/alterados:
- `src/hooks/useAsyncData.ts`
- `src/screens/HomeScreen.tsx`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter o hook pequeno e focado em leitura assicrona
- nao adicionar cache, invalidacao ou transformacoes nele nesta etapa
- preservar `retry` como `reload` retornado pelo hook

Pendencias:
- refinar a Home visualmente e estruturalmente
- decidir se tabs precisam de icones
- avaliar futuras necessidades de cache local

Proximos passos:
- comecar refinamento visual e estrutural da Home
- revisar se tabs precisam de icones e estados mais ricos
- avaliar se alguma tela ja precisa de composicao mais proxima do produto

### Sessao 009 — Refinamento estrutural da Home

Data: 2026-05-11
Status: concluida
Resumo:
- reorganizada a Home em blocos mais proximos de dashboard de produto
- separados acessos principais, visao do dia, comunicacao, agenda, rotina e contexto pedagogico
- melhorada a leitura dos dados mockados sem introduzir regra de negocio nova

Arquivos criados/alterados:
- `src/screens/HomeScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter a Home ainda como vitrine estrutural, mas com hierarquia de conteudo mais clara
- usar os dados existentes para criar contexto de produto sem adicionar novos contratos
- manter modulos nao navegaveis como itens futuros, nao como elementos quebrados

Pendencias:
- revisar se tabs precisam de icones e estados mais ricos
- decidir se alguma tela modular precisa evoluir visualmente antes da API real
- avaliar refinamento dos componentes base do design system

Proximos passos:
- revisar se tabs precisam de icones e estados mais ricos
- avaliar se alguma tela ja precisa de composicao mais proxima do produto
- decidir se o DS precisa de componentes adicionais de lista e section header

### Sessao 010 — Enriquecimento visual das tabs

Data: 2026-05-11
Status: concluida
Resumo:
- adicionados icones tipograficos simples nas tabs
- adicionados badges estruturais nas tabs principais
- melhorado o estado visual ativo da navegacao sem instalar dependencia extra

Arquivos criados/alterados:
- `src/navigation/AppNavigator.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- evitar dependencia extra de icones nesta etapa
- usar badges apenas como indicador estrutural temporario
- manter a navegacao leve enquanto o produto ainda esta em fundacao

Pendencias:
- avaliar se tabs precisam de icones definitivos
- decidir quando badges devem passar a refletir dados reais
- revisar se o DS precisa de componentes adicionais de lista e section header

Proximos passos:
- avaliar se alguma tela ja precisa de composicao mais proxima do produto
- decidir se o DS precisa de componentes adicionais de lista e section header
- revisar futura estrategia de iconografia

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
- navegacao inicial dos modulos
- modulos institucionais base navegaveis
- estados compartilhados de tela
- modulo pedagogico base navegavel
- tabs com stacks internas
- hook utilitario de carga assicrona
- home refinada estruturalmente
- tabs com estados visuais enriquecidos

### Concluido

- estrutura inicial de tenant local
- configuracao de tema por tenant
- services fake com retorno assicrono
- runbook inicial de execucao e build
- telas base de comunicados, agenda e rotina diaria
- telas base de galeria, perfil da crianca e central da escola
- componentes compartilhados de loading, erro e vazio
- tela base de atividades pedagogicas
- navegacao principal segmentada por tabs
- consolidacao da camada assicrona basica
- dashboard inicial da Home
- tabs com badges e icones tipograficos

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
