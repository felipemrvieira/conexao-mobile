# White-Label Mobile

## Visao geral

Esta base foi criada para evoluir um app Expo/React Native white-label sem hardcode de produto.

Estrutura principal:

```txt
src/
  config/
    tenant/
  design-system/
  mocks/
  services/
  navigation/
  screens/

clients/
  default/assets/
  escola-conexao/assets/
```

## Como executar

```bash
npm install
npm run start:default
npm run start:conexao
```

Tambem e possivel rodar manualmente:

```bash
EXPO_PUBLIC_TENANT=default npx expo start
EXPO_PUBLIC_TENANT=escola-conexao npx expo start
```

Builds:

```bash
npm run build:android:conexao
npm run build:ios:conexao
```

Os scripts usam variaveis Unix inline. Em Windows, prefira `cross-env` no futuro.

## Como o tenant atual e resolvido

- `EXPO_PUBLIC_TENANT` define o tenant desejado.
- `APP_CLIENT` foi mantido como fallback de compatibilidade para scripts locais.
- O `app.config.ts` raiz resolve esse tenant antes do Expo iniciar.
- `src/config/tenant/currentTenant.ts` le a configuracao exposta em `extra.appTenant`.
- Se a variavel nao existir ou for invalida, o fallback vai para `default`.

## Como adicionar um novo tenant local de demo

1. Crie `clients/novo-tenant/assets/`.
2. Adicione `src/config/tenant/tenants/novoTenant.tenant.ts`.
3. Registre o tenant em `src/config/tenant/tenant.registry.ts`.
4. Registre a versao Expo em `src/config/tenant/tenant.registry.expo.js`.
5. Crie scripts no `package.json` se quiser atalhos locais.

Exemplo:

```txt
src/config/tenant/tenants/
  minhaEscola.tenant.ts

clients/
  minha-escola/
    assets/
      logo.png
      icon.png
      splash.png
```

## O que cada arquivo customiza no modo demo/dev

`src/config/tenant/tenants/<tenant>.tenant.ts`

- metadados do tenant
- school name e slogan
- cores
- assets de runtime
- feature flags
- module config
- api base url futura

`src/config/tenant/tenant.registry.expo.js`

- metadados minimos usados pelo Expo config
- paths de icon e splash
- bundle/package/scheme

## Convencoes de assets

- `logo.png`: usado dentro do app
- `icon.png`: usado pelo Expo para icone/adaptive icon
- `splash.png`: usado pelo splash do Expo
- assets locais de demo devem ficar em `clients/<tenant>/assets`
- tenants reais nao devem ser versionados em massa dentro do app

## Convencoes de tema

- tokens globais ficam em `src/design-system/tokens/`
- tokens semanticos do app sao compostos em `src/design-system/theme/`
- overrides de tenant entram em `src/config/tenant/tenants/*.tenant.ts`
- dark mode ainda nao foi implementado, mas a estrutura usa `colorModes` para facilitar extensao futura

## Arquivos que nao devem ser alterados para customizacao especifica

- `src/design-system/components/*`
- `src/navigation/*`
- `src/config/tenant/currentTenant.ts`
- `src/config/env.ts`

Customizacoes especificas devem entrar em:

- `src/config/tenant/tenants/*.tenant.ts`
- `src/config/tenant/tenant.registry.expo.js`
- `clients/<tenant>/assets/*`

## Proximos passos recomendados

- adicionar fontes de marca por cliente quando houver necessidade real
- conectar configuracao de ambientes a `eas.json`
- introduzir modulos de features somente quando as primeiras telas reais existirem
- adicionar testes de smoke para garantir que todo cliente registrado resolve tema e assets
- mover tenants reais para fonte remota quando a estrategia de distribuicao estiver definida
