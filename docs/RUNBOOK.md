# Runbook

## Objetivo

Este documento cobre o necessario para:

- instalar o projeto
- executar localmente
- trocar tenant
- validar a base atual
- gerar builds
- entender o status operacional da implementacao

## Pre-requisitos

- Node.js LTS instalado
- npm disponivel
- Expo CLI via `npx expo`
- para build com EAS no futuro: conta e CLI autenticada

## Estrutura operacional relevante

```txt
app.config.ts
clients/
  default/assets/
  escola-conexao/assets/
src/
  config/tenant/
  design-system/
  mocks/
  services/
  navigation/
  screens/
docs/
```

Documentacao complementar:

- `docs/WHITE_LABEL.md`
- `docs/DEV_LOG.md`
- `docs/UI_CONVENTIONS.md`

## Instalacao

```bash
npm install
```

## Execucao local

Tenant default:

```bash
npm run start:default
```

Tenant `escola-conexao`:

```bash
npm run start:conexao
```

Execucao manual com outra variavel:

```bash
EXPO_PUBLIC_TENANT=default npx expo start
EXPO_PUBLIC_TENANT=escola-conexao npx expo start
```

Compatibilidade:

- os scripts ainda exportam `APP_CLIENT` por compatibilidade local
- a variavel principal do projeto agora e `EXPO_PUBLIC_TENANT`
- em Windows, o ideal e usar `cross-env` se esses scripts precisarem rodar sem shell Unix

## Tenants disponiveis

- `default`
- `escola-conexao`

Fallback:

- se `EXPO_PUBLIC_TENANT` nao for informado, o app cai em `default`
- se `EXPO_PUBLIC_TENANT` for invalido, o app cai em `default`

## Build

Android:

```bash
npm run build:android:default
npm run build:android:conexao
```

iOS:

```bash
npm run build:ios:default
npm run build:ios:conexao
```

Observacoes:

- esses scripts usam `eas build`
- eles nao foram conectados ainda a perfis de `eas.json`
- a configuracao dinamica de nome, slug, icon, splash, bundle identifier e package ja sai do tenant atual

## Validacao recomendada antes de commit

Checagem de tipos:

```bash
npm run typecheck
```

Inspecao da config resolvida pelo Expo:

```bash
EXPO_PUBLIC_TENANT=default npx expo config --json
EXPO_PUBLIC_TENANT=escola-conexao npx expo config --json
EXPO_PUBLIC_TENANT=tenant-invalido npx expo config --json
```

Se quiser validar o bundle JS sem rodar emulador:

```bash
EXPO_PUBLIC_TENANT=default npx expo export --platform android --output-dir dist/default
EXPO_PUBLIC_TENANT=escola-conexao npx expo export --platform android --output-dir dist/escola-conexao
rm -rf dist
```

## O que a app faz hoje

Na versao atual, a app inicia em uma `HomeScreen` demonstravel e exibe:

- logo do tenant atual
- nome da escola
- slogan
- resumo visual do dia
- atalhos baseados em `featureFlags`
- comunicados mockados
- eventos mockados
- rotina diaria mockada
- bloco pedagogico resumido
- indicadores simples da fundacao atual

Modulos com tela base navegavel hoje:

- `Comunicados`
- `Agenda`
- `Rotina diaria`
- `Atividades pedagogicas`
- `Galeria`
- `Perfil da crianca`
- `Central da escola`

Estrutura de navegacao atual:

- tab `Inicio`: Home e atalhos destacados
- tab `Avisos`: Comunicados
- tab `Agenda`: Agenda
- tab `Rotina`: Rotina diaria
- tab `Escola`: Atividades pedagogicas, Galeria, Perfil da crianca e Central da escola
- top bar compartilhada com shell flutuante inspirada na landing page
- tabs com `Ionicons` reais e barra fixa no bottom

## O que nao faz hoje

- login real
- chamadas HTTP reais
- refresh de token
- modulos reais navegaveis
- upload de assets
- configuracao remota de tenant

## Fluxo de tenant

1. `app.config.ts` resolve o tenant atual via `EXPO_PUBLIC_TENANT`
2. `src/config/tenant/tenant.registry.expo.js` fornece os metadados necessarios ao Expo
3. `src/config/tenant/currentTenant.ts` resolve o tenant em runtime
4. `ThemeProvider` cria o tema a partir do tenant atual
5. telas e componentes consomem esse tema sem hardcode de marca

## Fluxo de dados mockados

1. arquivos em `src/mocks/` guardam os dados locais
2. arquivos em `src/services/` expõem contratos assíncronos
3. telas consomem os services, não os mocks diretamente
4. isso permite trocar mocks por HTTP depois sem quebrar a interface da tela
5. os contratos locais ja incluem campos institucionais e pedagogicos mais ricos para reduzir retrabalho na futura API

## Convenções de mudança

Quando a alteracao for especifica de tenant:

- usar `src/config/tenant/tenants/*.tenant.ts`
- usar `clients/<tenant>/assets/*`
- atualizar `src/config/tenant/tenant.registry.ts`
- atualizar `src/config/tenant/tenant.registry.expo.js`

Quando a alteracao for compartilhada:

- preferir `src/design-system/`
- preferir `src/services/`
- preferir `src/navigation/`

Para UI e composicao:

- consultar `docs/UI_CONVENTIONS.md`
- usar `theme` para branding e tokens semanticos
- usar `className` para layout e estrutura
- preferir componentes editoriais do DS antes de duplicar blocos visuais

## Status operacional

Status atual: funcional como fundacao local

Validado nesta base:

- typecheck passando
- `expo config` resolvendo `default`
- `expo config` resolvendo `escola-conexao`
- fallback de tenant invalido para `default`
- `expo export` gerando bundle para os dois tenants locais
- `NativeWind` configurado e reconhecido pelo Expo/Metro

Riscos conhecidos:

- ainda nao existe `eas.json`
- ainda nao existe estrategia de fontes por tenant
- ainda nao existe estrategia de assets remotos
- a Home ainda e apenas uma tela demonstrativa
- `NativeWind` ainda esta apenas configurado; nenhuma tela foi migrada totalmente para `className` nesta etapa
- os componentes base `Box`, `Text`, `Button`, `Card` e `Screen` ja aceitam `className` para suportar a abordagem hibrida
- estados de loading/error/empty agora usam componentes compartilhados simples
- a tab bar usa `Ionicons`, mas a estrategia visual definitiva de iconografia ainda pode evoluir
- a top bar compartilhada ainda prioriza contexto visual e navegacao, sem acoes reais por tela
- cargas assicronas agora compartilham um hook utilitario simples
- a Home ja foi refinada visualmente, mas ainda nao representa layout final de produto
- `Comunicados` e `Agenda` ja usam composicao mais proxima de produto, mas ainda com mocks locais
- `Rotina diaria` tambem ja foi evoluida para uma composicao de produto inicial
- `Galeria` e `Perfil da crianca` agora seguem a mesma linha de composicao de produto inicial
- `Central da escola` e `Atividades pedagogicas` agora tambem seguem a mesma linha de composicao inicial
- contratos e mocks dos modulos ja incluem metadados de publico, prioridade, status, contexto pedagogico e contato institucional
- `Comunicados`, `Agenda` e `Rotina diaria` agora possuem filtros ou selecao local para validar interacoes sem backend
- `Galeria`, `Perfil da crianca` e `Atividades pedagogicas` agora seguem o mesmo padrao de interacao local
- a navegacao agora combina top bar compartilhada e tabs orientadas aos principais recursos
- `Central da escola` foi evoluida para uma composicao institucional mais editorial, com blocos de hero, missao, canais e localizacao
- `Perfil da crianca` agora possui hero de perfil, saude, responsaveis, autorizados e blocos institucionais
- `Galeria` agora segue uma linguagem mais imagetica/editorial, com posters de album e atmosfera de scrapbook
- `Atividades pedagogicas` agora reforca objetivo, turma, campo de experiencia e status em uma composicao mais formativa
- `Rotina diaria` agora usa destaque principal, indicadores de bem-estar e linha do tempo editorial
- `Agenda` agora usa calendario horizontal, destaque de proximo evento e lista diaria mais forte
- `Inicio` agora esta mais proximo do artefato editorial, com greeting, atalhos e cards centrais reorganizados
- `Avisos` agora segue melhor a estrutura do Stitch, com destaque principal e cards regulares por categoria
- a base agora tem uma convencao documentada para a abordagem hibrida `theme + className + componentes editoriais`

## Troubleshooting rapido

Se o app subir com branding errado:

- confirme `EXPO_PUBLIC_TENANT`
- rode `npx expo config --json`
- verifique `src/config/tenant/tenant.registry.ts`
- verifique `src/config/tenant/tenant.registry.expo.js`

Se o Expo nao encontrar icon ou splash:

- confirme os paths em `clients/<tenant>/assets/`
- confirme os paths em `tenant.registry.expo.js`

Se a tela quebrar por dados:

- cheque os contracts em `src/types/models.ts`
- cheque o shape do mock correspondente
- cheque o service que expoe esse mock
