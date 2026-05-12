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

### Sessao 011 — Evolucao modular de Comunicados e Agenda

Data: 2026-05-11
Status: concluida
Resumo:
- evoluidas as telas de `Comunicados` e `Agenda` para uma composicao mais proxima de produto
- adicionados componentes leves de DS para cabecalhos de secao e linhas informativas
- mantido o mesmo contrato de dados mockados

Arquivos criados/alterados:
- `src/design-system/components/SectionHeader.tsx`
- `src/design-system/components/InfoRow.tsx`
- `src/design-system/components/index.ts`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- criar componentes pequenos e reaproveitaveis em vez de um kit de lista maior
- escolher `Comunicados` e `Agenda` como primeiras telas a se aproximarem do produto
- manter toda a evolucao em cima dos mocks e services existentes

Pendencias:
- decidir se o DS precisa de componentes adicionais de lista
- avaliar evolucao semelhante para `Rotina diaria`
- revisar futura estrategia de iconografia

Proximos passos:
- decidir se o DS precisa de componentes adicionais de lista e section header
- avaliar evolucao semelhante para `Rotina diaria`
- revisar futura estrategia de iconografia

### Sessao 012 — Evolucao modular de Rotina diaria

Data: 2026-05-11
Status: concluida
Resumo:
- evoluida a tela de `Rotina diaria` para uma composicao mais proxima de produto
- reaproveitados `SectionHeader` e `InfoRow` sem necessidade de novos componentes de lista
- consolidada a decisao de manter o DS enxuto nesta etapa

Arquivos criados/alterados:
- `src/screens/DailyReportsScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- o DS atual ainda nao precisa de novos componentes de lista alem dos ja extraidos
- `SectionHeader` e `InfoRow` cobrem o nivel atual de repeticao com boa clareza
- a evolucao das proximas telas deve priorizar reaproveitar a base existente antes de ampliar o DS

Pendencias:
- revisar futura estrategia de iconografia
- decidir quando algum modulo exige componente de lista mais especializado
- avaliar refinamento visual das telas restantes

Proximos passos:
- revisar futura estrategia de iconografia
- avaliar refinamento visual das telas restantes
- decidir quando o DS realmente precisa de novos componentes especializados

### Sessao 013 — Evolucao modular de Galeria e Perfil

Data: 2026-05-11
Status: concluida
Resumo:
- evoluidas as telas de `Galeria` e `Perfil da crianca` para uma composicao mais proxima do produto
- mantido o reuso de `SectionHeader` e `InfoRow`
- reforcada a decisao de expandir o DS apenas quando houver repeticao clara

Arquivos criados/alterados:
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter a mesma linguagem visual entre modulos para consolidar a fundacao
- evitar novos componentes especializados enquanto o nivel atual de reuso ainda e bem atendido
- tratar `Galeria` e `Perfil` como linhas de informacao prontas para evoluir depois

Pendencias:
- revisar futura estrategia de iconografia
- avaliar refinamento visual de `Central da escola` e `Atividades pedagogicas`
- decidir quando os componentes de lista precisam sair do nivel utilitario

Proximos passos:
- revisar futura estrategia de iconografia
- avaliar refinamento visual de `Central da escola` e `Atividades pedagogicas`
- decidir quando os componentes de lista precisam sair do nivel utilitario

### Sessao 014 — Evolucao modular de Central e Pedagogia

Data: 2026-05-11
Status: concluida
Resumo:
- evoluidas as telas de `Central da escola` e `Atividades pedagogicas`
- consolidada uma linguagem visual comum entre os modulos principais
- mantido o reuso do DS existente sem ampliar a superficie de componentes

Arquivos criados/alterados:
- `src/screens/SchoolInfoScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- fechar primeiro um ciclo visual coerente dos modulos principais antes de abrir novas frentes
- manter o DS atual sem novos componentes especializados
- usar copy estrutural para preparar a evolucao futura de cada modulo

Pendencias:
- revisar futura estrategia de iconografia
- decidir quando os componentes de lista precisam sair do nivel utilitario
- avaliar se a proxima iteracao deve focar em interacoes ou em dados

Proximos passos:
- revisar futura estrategia de iconografia
- decidir quando os componentes de lista precisam sair do nivel utilitario
- avaliar se a proxima iteracao deve focar em interacoes ou em dados

### Sessao 015 — Enriquecimento de contratos e mocks

Data: 2026-05-11
Status: concluida
Resumo:
- enriquecidos os contratos de dominio com sinais mais proximos do produto real
- ampliados os mocks locais para representar cenarios mais criveis por modulo
- adaptadas as telas para consumir os novos campos sem acoplar tela a regra de negocio real

Arquivos criados/alterados:
- `src/types/models.ts`
- `src/mocks/announcements.mock.ts`
- `src/mocks/calendar.mock.ts`
- `src/mocks/dailyReports.mock.ts`
- `src/mocks/pedagogicalActivities.mock.ts`
- `src/mocks/gallery.mock.ts`
- `src/mocks/students.mock.ts`
- `src/mocks/schoolInfo.mock.ts`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter os services fake intactos e concentrar a evolucao nos contratos, mocks e telas
- enriquecer os dados com contexto institucional e pedagogico sem introduzir regra definitiva de produto
- usar campos adicionais para aproximar o shape futuro de API sem aumentar a complexidade da arquitetura

Pendencias:
- revisar futura estrategia de iconografia
- decidir quando os componentes de lista precisam sair do nivel utilitario
- avaliar a proxima rodada de interacoes sobre os dados enriquecidos

Proximos passos:
- adicionar interacoes simples sobre os dados enriquecidos
- avaliar filtros locais, selecao e acoes por item nos modulos mais maduros
- revisar quando vale introduzir contratos de erro e estados mais proximos da API real

### Sessao 016 — Interacoes locais sobre dados mockados

Data: 2026-05-11
Status: concluida
Resumo:
- adicionados filtros e selecao local em `Comunicados`, `Agenda` e `Rotina diaria`
- adaptado o `Card` para suportar selecao visual sem criar um componente novo
- mantida toda a interacao no escopo local da tela, sem estado global nem backend

Arquivos criados/alterados:
- `src/design-system/components/Card.tsx`
- `src/screens/AnnouncementsScreen.tsx`
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- priorizar interacoes locais nos modulos mais maduros antes de espalhar estados interativos por toda a app
- evoluir o `Card` existente em vez de introduzir mais uma abstracao de item selecionavel
- manter os filtros simples e declarativos, alinhados ao nivel atual de mock e demonstracao

Pendencias:
- decidir se outras telas ja precisam de filtros ou acoes locais
- revisar futura estrategia de iconografia
- avaliar quando faz sentido introduzir contratos de erro mais proximos da API real

Proximos passos:
- expandir interacoes para `Galeria`, `Perfil da crianca` ou `Atividades pedagogicas` se houver ganho real
- avaliar componentes leves de filtro quando a repeticao justificar
- revisar a transicao futura de estado local para dados remotos

### Sessao 017 — Expansao das interacoes locais

Data: 2026-05-11
Status: concluida
Resumo:
- expandidas as interacoes locais para `Galeria`, `Perfil da crianca` e `Atividades pedagogicas`
- mantido o mesmo padrao de filtro simples e selecao do item destacado
- consolidado o uso do `Card` como superficie selecionavel nos modulos mockados

Arquivos criados/alterados:
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- manter filtros locais declarativos e curtos, sem extrair componente compartilhado ainda
- usar os valores reais dos mocks como fonte dos filtros desta etapa
- preservar a navegacao simples e concentrar a evolucao nas telas modulares

Pendencias:
- avaliar se `Central da escola` tambem precisa de interacoes locais
- revisar futura estrategia de iconografia
- decidir quando vale extrair um componente leve de filtros

Proximos passos:
- revisar se os filtros locais ja justificam um componente compartilhado
- avaliar a proxima camada de interacao por acao de item
- preparar a transicao futura desses estados para dados remotos

### Sessao 018 — Top bar e tabs de recursos principais

Data: 2026-05-11
Status: concluida
Resumo:
- criada uma `AppTopBar` compartilhada inspirada na linguagem da landing page
- aplicada a nova barra superior em todas as stacks principais
- reorganizada a tab bar para expor `Inicio`, `Avisos`, `Agenda`, `Rotina` e `Escola`

Arquivos criados/alterados:
- `src/design-system/components/AppTopBar.tsx`
- `src/design-system/components/index.ts`
- `src/navigation/AppNavigator.tsx`
- `src/navigation/types.ts`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- adaptar a referencia visual da landing para um top app bar nativo, e nao copiar o header web literalmente
- manter a `Home` como hub, mas expor os recursos mais importantes diretamente nas tabs
- agrupar recursos complementares dentro da tab `Escola`

Pendencias:
- avaliar se a `Home` ainda precisa exibir todos os atalhos agora que as tabs ficaram mais completas
- revisar futura estrategia de iconografia real para substituir os glifos tipograficos
- decidir quando `Escola` precisa de subdivisao interna mais forte

Proximos passos:
- refinar os atalhos da `Home` em funcao da nova tab bar
- revisar se a top bar deve ganhar acao contextual real
- avaliar a evolucao visual da stack `Escola`

## Backlog tecnico

### Sessao 019 — Evolucao editorial da Central da escola

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a tela `Central da escola` com base na direcao visual editorial criada para o modulo
- incorporados blocos de hero institucional, coordenacao, canais, missao, social e localizacao
- mantida a implementacao dentro do design system atual, sem depender do HTML/Tailwind de referencia

Arquivos criados/alterados:
- `src/screens/SchoolInfoScreen.tsx`
- `docs/RUNBOOK.md`
- `docs/DEV_LOG.md`

Decisoes tomadas:
- adaptar a referencia visual para React Native sem copiar a estrutura web literalmente
- usar placeholders visuais e composicao de superficie em vez de depender de imagens remotas reais da escola
- tratar a `Central da escola` como tela institucional premium dentro da base white-label

Pendencias:
- avaliar se esse mesmo nivel editorial deve subir para `Galeria` e `Atividades pedagogicas`
- revisar se vale criar um componente compartilhado para hero editorial
- decidir quando introduzir imagens reais por tenant

Proximos passos:
- consolidar os padroes visuais que surgiram nesta tela
- avaliar extração de componentes reutilizáveis para hero, tile de acao e placeholders imageticos
- revisar alinhamento visual entre `Escola`, `Home` e `Galeria`

### Sessao 020 — Evolucao editorial do Perfil da crianca

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a tela `Perfil da crianca` com composicao mais emocional e segura, inspirada na referencia visual mobile
- enriquecido o contrato de `StudentProfile` com responsaveis, autorizados de saida e resumos institucionais
- mantida a estrategia de dados mockados com shape mais proximo do produto futuro

Arquivos criados/alterados:
- `src/types/models.ts`
- `src/mocks/students.mock.ts`
- `src/screens/StudentProfileScreen.tsx`

Decisoes tomadas:
- usar um hero de perfil com avatar, badges e blocos de contexto em vez de uma tela puramente cadastral
- modelar contatos e autorizacoes como listas tipadas para facilitar futura troca por API
- tratar saude, documentacao e historico como secoes importantes, mas ainda demonstrativas

Pendencias:
- avaliar extracao de um componente compartilhado para cards de pessoa e autorizacao
- decidir quando o modulo deve ganhar edicao real ou acoes por item
- revisar se as fotos de perfil passarao a vir por tenant, aluno ou API

Proximos passos:
- alinhar visualmente `Perfil da crianca` com `Galeria` e `Atividades pedagogicas`
- revisar reuso entre chips de status, badges e blocos de metadata
- continuar refinando os modulos da stack `Escola`

### Sessao 021 — Evolucao editorial da Galeria

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a `Galeria` com composicao mais imagetica e atmosfera de scrapbook premium
- mantido o uso de filtros locais e selecao de album, agora com cards mais fortes e narrativa visual melhor definida
- adicionados placeholders e tratamento visual que valorizam memoria afetiva sem depender de feed social generico

Arquivos criados/alterados:
- `src/screens/GalleryScreen.tsx`

Decisoes tomadas:
- adaptar a referencia HTML para uma grade editorial mobile, sem replicar layout web literalmente
- usar placeholders visuais e cards com variacao de composicao para sugerir albuns reais
- manter a interacao local simples, priorizando linguagem visual e estrutura de produto

Pendencias:
- avaliar se vale extrair um componente compartilhado para posters/cover cards
- decidir quando a galeria deve ganhar visualizacao detalhada de album
- revisar futura estrategia de imagens reais, cache e carregamento progressivo

Proximos passos:
- consolidar a linguagem imagetica do modulo `Galeria`
- alinhar FAB e filtros com a futura estrategia de interacoes reais
- manter consistencia visual com os demais modulos editoriais

### Sessao 022 — Evolucao editorial das Atividades pedagogicas

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a tela `Atividades pedagogicas` com hero suave, destaque semanal e lista de registros mais rica
- reforcada a leitura de objetivo, turma, campo de experiencia e status pedagogico
- mantida a estrutura compatível com mocks e services assicronos ja existentes

Arquivos criados/alterados:
- `src/screens/PedagogicalActivitiesScreen.tsx`

Decisoes tomadas:
- posicionar o modulo como um espaco de credibilidade pedagogica, e nao apenas de tarefas
- usar cores de apoio e metadata estruturada para reforcar intencionalidade educativa
- manter a CTA como demonstrativa, sem acoplar regra de negocio real

Pendencias:
- revisar se o modulo precisa de detalhe de atividade em uma tela propria
- avaliar extracao de componentes compartilhados para hero editorial e status pill
- decidir quando incluir evidencias, materiais e objetivos com mais profundidade

Proximos passos:
- revisar se `Home` deve refletir melhor esse novo nivel de densidade visual dos modulos
- consolidar os padroes editoriais que surgiram na stack `Escola`
- preparar a proxima iteracao focada em aprofundar interacoes ou detalhamento de dados

### Sessao 023 — Evolucao editorial da Rotina diaria

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a tela `Rotina diaria` com destaque principal, indicadores de bem-estar e linha do tempo
- preservados os filtros locais de visualizacao e a selecao de registro, agora com composicao mais acolhedora
- mantida a integracao com os mesmos mocks e services assicronos

Arquivos criados/alterados:
- `src/screens/DailyReportsScreen.tsx`

Decisoes tomadas:
- adaptar a referencia visual para uma leitura mobile mais emocional, sem replicar a estrutura web
- usar destaque pedagogico, stats e timeline para melhorar a escaneabilidade da rotina
- manter as interacoes locais simples, apenas elevando o nivel editorial da tela

Pendencias:
- revisar se a timeline deve ganhar mais tipos de evento no contrato futuro
- avaliar extracao de tiles de estatistica e item de timeline para o design system
- decidir quando a rotina deve suportar multiplas criancas e mais granularidade diaria

Proximos passos:
- alinhar `Rotina diaria` visualmente com a nova fase editorial dos demais modulos
- revisar se a `Home` deve refletir melhor esse nivel de profundidade visual
- continuar refinando os modulos centrais fora da stack `Escola`

### Sessao 024 — Evolucao editorial da Agenda

Data: 2026-05-12
Status: concluida
Resumo:
- reformulada a tela `Agenda` com calendario horizontal, destaque do proximo evento e lista diaria mais rica
- preservados filtros por status e selecao local do evento ativo
- mantida a base mockada atual, mas com leitura visual mais proxima de um calendario escolar real

Arquivos criados/alterados:
- `src/screens/CalendarScreen.tsx`

Decisoes tomadas:
- adaptar a referencia para React Native com foco em escaneabilidade e orientacao rapida do dia
- usar chips de dia, card de evento em destaque e lista de agenda para reforcar o fluxo do modulo
- manter as acoes como demonstrativas, sem acoplamento a confirmacoes reais ou backend

Pendencias:
- avaliar se a agenda deve ganhar agrupamento por data ou mes no contrato futuro
- decidir quando o modulo precisa de estado de confirmacao real por familia
- revisar se o calendario horizontal deve virar componente compartilhado

Proximos passos:
- alinhar o modulo `Agenda` com a `Home` para reforcar a descoberta dos eventos
- consolidar os componentes visuais que estao surgindo em mais de uma tela
- preparar a proxima iteracao de refinamento dos modulos centrais

### Sessao 025 — Fundacao do NativeWind

Data: 2026-05-12
Status: concluida
Resumo:
- instalada a base do `NativeWind` para Expo, sem migrar telas ainda
- configurados `babel`, `metro`, `tailwind.config`, `global.css` e tipagem de `className`
- mantida a arquitetura atual de tema/tenant como fonte de verdade para branding dinamico

Arquivos criados/alterados:
- `package.json`
- `package-lock.json`
- `babel.config.js`
- `metro.config.js`
- `tailwind.config.js`
- `global.css`
- `nativewind-env.d.ts`
- `App.tsx`
- `tsconfig.json`

Decisoes tomadas:
- usar `NativeWind` como camada de ergonomia para layout e composicao, e nao como substituto do sistema de tema
- manter cores, branding e estados dinamicos acoplados ao `ThemeProvider`
- preparar primeiro a infraestrutura, antes de iniciar migracao de telas reais

Pendencias:
- definir a convencao hibrida de quando usar `className` e quando usar `style` baseado no theme
- criar uma primeira tela piloto em `NativeWind`
- revisar a estrategia de mapeamento entre tokens do design system e utilitarios Tailwind

Proximos passos:
- migrar uma ou duas telas piloto para validar a abordagem hibrida
- documentar a convencao de uso do `NativeWind` no projeto
- avaliar se alguns componentes base do DS devem aceitar `className`

### Sessao 026 — Adaptacao de Inicio e Avisos com artefatos da pasta UI

Data: 2026-05-12
Status: concluida
Resumo:
- usadas as referencias de `ui/inicio` e `ui/avisos` para aproximar as telas reais do app do material gerado no Stitch
- aplicada uma abordagem hibrida com `NativeWind` para layout/composicao e `theme` para branding dinamico
- reorganizada a `Home` como hub mais editorial e reestruturada a tela de `Comunicados` com destaque e cards mais fiéis ao artefato

Arquivos criados/alterados:
- `src/screens/HomeScreen.tsx`
- `src/screens/AnnouncementsScreen.tsx`

Decisoes tomadas:
- usar `className` principalmente em layout e estrutura, sem abandonar `style` dinamico ligado ao tenant
- manter a navegacao atual e a base mockada, alterando apenas composicao e hierarquia visual
- tratar `Inicio` e `Avisos` como primeiras telas centrais a validar a ergonomia do `NativeWind` no projeto

Pendencias:
- revisar se vale extrair alguns blocos recorrentes agora que surgiram padroes mais claros de hero, shortcut e card editorial
- avaliar se a `Home` deve ganhar mais aprofundamento de conteudo institucional ou continuar como hub enxuto
- decidir se `Card`, `Box` e outros componentes base devem aceitar `className` nativamente

Proximos passos:
- revisar as demais telas com foco em consistencia fina, e nao mais em estrutura macro
- documentar a convencao hibrida de `NativeWind` no repositório
- decidir quais componentes do design system merecem uma camada nativa de suporte a utilitarios

### Sessao 027 — Consistencia do design system para NativeWind

Data: 2026-05-12
Status: concluida
Resumo:
- adicionada uma camada basica de suporte a `className` nos componentes fundamentais do design system
- reduzido o atrito para seguir os artefatos da pasta `ui/` sem abandonar o theme dinamico do app
- preservada a compatibilidade das telas existentes com a abordagem anterior baseada em `style`

Arquivos criados/alterados:
- `src/design-system/components/Box.tsx`
- `src/design-system/components/Text.tsx`
- `src/design-system/components/Button.tsx`
- `src/design-system/components/Card.tsx`
- `src/design-system/components/Screen.tsx`

Decisoes tomadas:
- expor `className` apenas nos componentes base mais usados, em vez de espalhar `View` e `Text` crus pelas telas
- manter `style` e `className` convivendo, para que o app continue usando tokens e cores dinâmicas por tenant
- evitar uma migração ampla do DS antes de validar a ergonomia com telas reais

Pendencias:
- avaliar se `Logo`, `SectionHeader` e `AppTopBar` tambem devem aceitar `className`
- documentar a convencao de composicao hibrida para o time
- revisar se vale criar componentes editoriais compartilhados sobre essa nova base

Proximos passos:
- fazer um passe fino de consistencia nos modulos ja adaptados
- documentar o uso combinado de `className` e `theme`
- decidir quais componentes editoriais devem ser promovidos ao DS

### Sessao 028 — Passe fino de consistencia em Agenda e Rotina

Data: 2026-05-12
Status: concluida
Resumo:
- ajustadas `Agenda` e `Rotina` para usar melhor a nova base hibrida de `NativeWind`
- reduzida parte da verbosidade de layout com `className` sem alterar dados, fluxos ou interacoes
- preservada a mesma direcao editorial ja aplicada nas duas telas

Arquivos criados/alterados:
- `src/screens/CalendarScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`

Decisoes tomadas:
- usar `className` sobretudo em alinhamento, distribuicao e agrupamento visual
- manter estilos dinamicos e superficies dependentes do tenant em `style`
- tratar esta etapa como limpeza de consistencia, e nao como nova rodada de redesign

Pendencias:
- documentar a convencao de uso hibrido em um guia curto para o projeto
- avaliar se heros, stat tiles e metadata rows merecem extração para componentes compartilhados
- revisar `Escola`, `Perfil` e `Galeria` sob o mesmo criterio de limpeza de composicao

Proximos passos:
- fazer o mesmo passe fino nos modulos da stack `Escola`
- consolidar os blocos editoriais que se repetem
- decidir o ponto certo para formalizar novos componentes no design system

### Sessao 029 — Passe fino de consistencia na stack Escola

Data: 2026-05-12
Status: concluida
Resumo:
- aplicado o mesmo criterio de limpeza de composicao em `Galeria`, `Perfil da crianca`, `Central da escola` e `Atividades pedagogicas`
- ampliado o uso hibrido de `className` para agrupamentos, alinhamentos e wrappers recorrentes
- preservadas estrutura visual, interacoes locais e contratos atuais dos modulos

Arquivos criados/alterados:
- `src/screens/GalleryScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`

Decisoes tomadas:
- manter a stack `Escola` coerente com a base editorial ja aplicada aos modulos centrais
- usar `className` como simplificador de composicao, sem transformar cores/branding em utilitarios fixos
- tratar esta etapa como refinamento de implementacao e nao como nova traducao de artefatos

Pendencias:
- revisar se alguns blocos recorrentes da stack `Escola` ja justificam extracao para o design system
- documentar a convencao hibrida em um guia objetivo para o projeto
- avaliar um proximo passe exclusivamente de polimento visual e espacamento global

Proximos passos:
- consolidar componentes editoriais compartilhados quando a repeticao estiver mais clara
- revisar `AppTopBar` e `BottomTabs` com o mesmo criterio de consistencia fina
- decidir a proxima etapa entre documentacao de convencoes ou extracao de componentes

### Sessao 030 — Extracao inicial de componentes editoriais compartilhados

Data: 2026-05-12
Status: concluida
Resumo:
- promovidos para o design system tres blocos editoriais que ja estavam repetindo entre modulos
- reduzida duplicacao em `Agenda`, `Atividades pedagogicas` e `Perfil da crianca`
- mantida a abordagem hibrida entre `className`, `style` e `theme` sem endurecer o branding

Arquivos criados/alterados:
- `src/design-system/components/StatusBadge.tsx`
- `src/design-system/components/IconDetailRow.tsx`
- `src/design-system/components/EditorialActionCard.tsx`
- `src/design-system/components/index.ts`
- `src/screens/CalendarScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`
- `src/screens/StudentProfileScreen.tsx`

Decisoes tomadas:
- extrair apenas os blocos cuja repeticao ja ficou objetiva no codigo
- evitar uma biblioteca editorial grande demais antes de observar mais estabilidade visual
- usar o DS para concentrar componentes de interface e manter as telas mais leves

Pendencias:
- avaliar se posters/hero cards tambem devem virar componentes compartilhados
- documentar oficialmente a convencao entre componentes editoriais e componentes base
- revisar se a stack `Escola` ainda tem mais pontos de duplicacao relevantes

Proximos passos:
- revisar `Home`, `Avisos`, `Agenda` e `Rotina` para identificar a proxima leva de extracoes
- decidir quando `AppTopBar` e `BottomTabs` entram no mesmo movimento de consolidacao
- preparar uma documentacao curta de uso dos novos componentes do DS

### Sessao 031 — Segunda leva de componentes compartilhados para modulos centrais

Data: 2026-05-12
Status: concluida
Resumo:
- extraidos componentes de atalho e metrica para reduzir repeticao entre `Home` e `Rotina`
- aplicado `StatusBadge` em `Avisos` para eliminar implementacao manual duplicada
- reforcado o movimento de consolidacao do DS sem alterar a estrutura funcional das telas

Arquivos criados/alterados:
- `src/design-system/components/ShortcutTile.tsx`
- `src/design-system/components/MetricTile.tsx`
- `src/design-system/components/index.ts`
- `src/screens/HomeScreen.tsx`
- `src/screens/DailyReportsScreen.tsx`
- `src/screens/AnnouncementsScreen.tsx`

Decisoes tomadas:
- extrair primeiro os componentes que aparecem nos modulos centrais, por serem mais reutilizados e mais sensiveis visualmente
- manter `MetricTile` simples e flexivel o suficiente para Home e Rotina
- usar `StatusBadge` como padrao unico para sinalizacao de status e prioridade

Pendencias:
- avaliar se `TimelineItem` e hero editorial ja estao maduros para extracao
- revisar se `ShortcutTile` deve suportar mais variacoes de densidade e layout
- documentar a intencao de cada componente editorial novo

Proximos passos:
- decidir se a proxima extracao sera hero/poster ou timeline
- revisar `AppTopBar` e `BottomTabs` como candidatos a refinamento/extração
- preparar um pequeno guia interno de uso dos componentes editoriais

### Sessao 032 — Extracao do poster editorial compartilhado

Data: 2026-05-12
Status: concluida
Resumo:
- extraido um poster editorial reutilizavel para consolidar o hero visual de modulos com destaque principal
- aplicado o novo componente em `Agenda` e `Atividades pedagogicas`
- reduzida duplicacao de blobs decorativos, selo superior e composicao visual de destaque

Arquivos criados/alterados:
- `src/design-system/components/EditorialPoster.tsx`
- `src/design-system/components/index.ts`
- `src/screens/CalendarScreen.tsx`
- `src/screens/PedagogicalActivitiesScreen.tsx`

Decisoes tomadas:
- tratar o poster editorial como bloco visual independente, e nao como card completo, para preservar flexibilidade entre modulos
- manter layout e espacamento em `className`/`style`, com branding e contraste ainda controlados pelo theme
- começar a consolidacao pelos modulos onde o hero visual ja estava mais estavel

Pendencias:
- avaliar se `Galeria`, `Escola` e `Rotina` tambem devem migrar para o mesmo poster compartilhado
- decidir se `TimelineItem` merece extracao na proxima rodada
- documentar a convencao de uso entre componentes editoriais e componentes base

Proximos passos:
- aplicar o poster editorial onde a composicao visual equivalente ja existe
- revisar a repeticao restante de cards de lista e timeline
- preparar uma documentacao curta de uso dos componentes editoriais do DS

### Sessao 033 — Expansao do poster editorial para modulos visuais e institucionais

Data: 2026-05-12
Status: concluida
Resumo:
- aplicado o `EditorialPoster` tambem em `Galeria` e `Central da escola`
- reduzida nova duplicacao de placeholders/hero cards com blobs decorativos e fechamento editorial
- mantida `Rotina diaria` fora desta extracao por usar um split layout mais especifico

Arquivos criados/alterados:
- `src/screens/GalleryScreen.tsx`
- `src/screens/SchoolInfoScreen.tsx`

Decisoes tomadas:
- usar o poster compartilhado apenas onde a composicao visual ja era equivalente, evitando forcar abstracao em layouts diferentes
- preservar helpers locais quando ainda agregam sem criar nova duplicacao significativa
- consolidar primeiro os modulos com hero visual puro antes de decidir sobre timeline ou cards compostos

Pendencias:
- avaliar se `Rotina diaria` merece um componente proprio para split hero
- revisar se `Avisos` e `Home` tem cards editoriais maduros o suficiente para nova extracao
- documentar a diferenca entre `EditorialPoster` e `EditorialActionCard`

Proximos passos:
- decidir entre extrair `TimelineItem` ou formalizar o guia de uso dos componentes editoriais
- revisar a repeticao restante em cards de destaque e listas interativas
- consolidar a documentacao da convencao `theme + className + componentes editoriais`

### Sessao 034 — Guia de convencoes de UI

Data: 2026-05-12
Status: concluida
Resumo:
- criado um guia objetivo para a convencao hibrida de UI do projeto
- documentado quando usar `theme`, `className`, componentes base e componentes editoriais
- ligado o novo guia ao `RUNBOOK` para facilitar consulta nas proximas iteracoes

Arquivos criados/alterados:
- `docs/UI_CONVENTIONS.md`
- `docs/RUNBOOK.md`

Decisoes tomadas:
- manter a convencao como documento curto, operacional e centrado na implementacao real do app
- tratar os HTMLs do Stitch como referencia visual, nao como template de traducao literal
- registrar a heuristica de extracao para evitar componentes editoriais cedo demais

Pendencias:
- decidir se `TimelineItem` sera o proximo componente editorial compartilhado
- revisar se `Home` e `Avisos` ainda escondem padroes repetidos suficientes para nova extracao
- avaliar se o guia precisa de exemplos de codigo em uma proxima rodada

Proximos passos:
- decidir entre extrair `TimelineItem` ou revisar repeticao restante de cards de destaque
- seguir refinando a biblioteca editorial conforme repeticao real aparecer
- manter `docs/UI_CONVENTIONS.md` atualizado a cada nova camada compartilhada do DS

### Sessao 035 — Extracao de TimelineItem

Data: 2026-05-12
Status: concluida
Resumo:
- extraido `TimelineItem` para o design system editorial
- simplificada a implementacao local de `Rotina diaria`
- preparado um bloco reutilizavel para futuras timelines em outros modulos

Arquivos criados/alterados:
- `src/design-system/components/TimelineItem.tsx`
- `src/design-system/components/index.ts`
- `src/screens/DailyReportsScreen.tsx`

Decisoes tomadas:
- promover o componente mesmo com repeticao concentrada em uma unica tela, porque o padrao visual ja esta estavel e recorrente no proprio modulo
- manter `hideConnector` como escape simples para o ultimo item da linha do tempo
- tratar timeline como componente editorial, nao como item generico de lista

Pendencias:
- revisar se `Home` e `Avisos` ainda escondem padroes de destaque suficientes para nova extracao
- avaliar se `Rotina diaria` pede um hero split compartilhado proprio
- decidir quando fazer novo commit da rodada atual

Proximos passos:
- revisar repeticao restante em cards de destaque e listas interativas
- avaliar se vale extrair um hero split para `Rotina diaria`
- continuar consolidando o DS editorial com base em repeticao real

### Sessao 036 — Refinamento visual da Home

Data: 2026-05-12
Status: concluida
Resumo:
- aproximada a `Home` do artefato visual de `ui/inicio`
- refinados hero, atalhos, cards de destaque e resumo da rotina
- adicionada uma acao flutuante de suporte para acompanhar a direcao visual da referencia

Arquivos criados/alterados:
- `src/screens/HomeScreen.tsx`

Decisoes tomadas:
- tratar esta rodada como ajuste de fidelidade visual, sem alterar a navegacao global
- usar atalhos editoriais mais proximos do Stitch, mesmo quando a rota real ainda aponta para modulos existentes
- manter os metric cards da Home implementados localmente por enquanto, porque o layout difere do `MetricTile` generico

Pendencias:
- revisar o top spacing e o comportamento da top bar no device apos essa aproximacao
- avaliar se os atalhos da Home devem ganhar um componente editorial proprio com icone circular maior
- decidir qual sera a proxima tela a receber o mesmo nivel de fidelidade visual

Proximos passos:
- seguir para `Avisos` ou `Agenda` com o mesmo criterio de comparacao entre app e artefato
- revisar se alguns ajustes da Home merecem subir para o design system
- consolidar o refinamento visual tela a tela com validacao no device

### Sessao 037 — Ajuste da bottom navigation ao padrao visual

Data: 2026-05-12
Status: concluida
Resumo:
- aproximada a bottom navigation do padrao mostrado nos artefatos do Stitch
- reforcado o item ativo em formato de capsula
- ajustados altura, arredondamento superior, sombra e ritmo interno da barra

Arquivos criados/alterados:
- `src/navigation/AppNavigator.tsx`

Decisoes tomadas:
- manter o `BottomTabNavigator` nativo nesta etapa, explorando ao maximo as opcoes visuais antes de partir para barra totalmente customizada
- usar fundo ativo em tom lavanda para reproduzir melhor a capsula do item selecionado
- manter a barra fixa e integral na largura para seguir a referencia atual do projeto

Pendencias:
- validar no device se a altura final da barra esta ideal em telas menores
- avaliar se o estado inativo ainda precisa de feedback visual de pressed mais evidente
- decidir se a proxima rodada exigira tab bar custom completa ou se a base atual ja e suficiente

Proximos passos:
- revisar `Avisos` com o mesmo criterio de fidelidade visual da Home
- fazer ajuste fino de top bar e espacamento entre conteudo e bottom nav no device
- consolidar o refinamento visual tela a tela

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
- telas modulares com composicao mais proxima do produto
- rotina diaria com composicao mais proxima do produto
- galeria e perfil com composicao mais proxima do produto
- central e pedagogia com composicao mais proxima do produto
- contratos e mocks mais proximos do produto real
- interacoes locais nos modulos mais maduros
- interacoes locais expandidas para galeria, perfil e pedagogia
- top bar compartilhada e tabs orientadas aos recursos principais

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
- componentes DS de section header e info row
- decisao de manter o DS enxuto nesta etapa
- reuso consistente de section header e info row
- linguagem visual coerente entre os modulos principais
- enriquecimento inicial dos contratos e mocks dos modulos
- filtros e selecao local em comunicados, agenda e rotina diaria
- filtros e selecao local em galeria, perfil da crianca e atividades pedagogicas
- navegacao superior inspirada na landing e nova distribuicao da tab bar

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
