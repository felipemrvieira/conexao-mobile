# White-Label Mobile

## Visao geral

Esta base foi criada para evoluir um app Expo/React Native multi-cliente sem hardcode de produto.

Estrutura principal:

```txt
clients/
  default/
    app.config.ts
    theme.ts
    assets/
  escola-conexao/
    app.config.ts
    theme.ts
    assets/

src/
  config/
  design-system/
  navigation/
  screens/
```

## Como executar

```bash
npm install
npm run start:default
npm run start:conexao
```

Builds:

```bash
npm run build:android:conexao
npm run build:ios:conexao
```

Os scripts usam variaveis Unix inline. Em Windows, prefira `cross-env` no futuro.

## Como o cliente atual e resolvido

- `APP_CLIENT` define o cliente desejado.
- O `app.config.ts` raiz resolve esse cliente antes do Expo iniciar.
- `src/config/client.ts` le a configuracao exposta em `extra.appClient`.
- Se `APP_CLIENT` nao existir ou for invalido, o fallback vai para `default`.

## Como adicionar um novo cliente

1. Crie `clients/novo-cliente/`.
2. Adicione `clients/novo-cliente/app.config.ts`.
3. Adicione `clients/novo-cliente/theme.ts`.
4. Coloque assets em `clients/novo-cliente/assets/`.
5. Registre o cliente em `clients/index.ts`.
6. Crie scripts no `package.json` se quiser atalhos de execucao/build.

Exemplo:

```txt
clients/
  minha-marca/
    app.config.ts
    theme.ts
    assets/
      logo.png
      icon.png
      splash.png
```

## O que cada arquivo customiza

`clients/<cliente>/app.config.ts`

- nome do app
- slug/clientId
- scheme
- bundle identifier
- package name
- asset path de icon e splash
- api base url futura
- flags futuras

`clients/<cliente>/theme.ts`

- cores da marca
- assets consumidos em runtime
- tipografia da marca
- textos leves de apresentacao

## Convencoes de assets

- `logo.png`: usado dentro do app
- `icon.png`: usado pelo Expo para icone/adaptive icon
- `splash.png`: usado pelo splash do Expo
- novos assets de cliente devem ficar dentro do proprio diretório do cliente
- evite colocar assets especificos de cliente dentro de `src/`

## Convencoes de tema

- tokens globais ficam em `src/design-system/tokens/`
- tokens semanticos do app sao compostos em `src/design-system/theme/`
- overrides de cliente entram em `clients/<cliente>/theme.ts`
- dark mode ainda nao foi implementado, mas a estrutura usa `colorModes` para facilitar extensao futura

## Arquivos que nao devem ser alterados para customizacao por cliente

- `src/design-system/components/*`
- `src/navigation/*`
- `src/config/client.ts`
- `src/config/env.ts`

Customizacoes especificas devem entrar em:

- `clients/<cliente>/app.config.ts`
- `clients/<cliente>/theme.ts`
- `clients/<cliente>/assets/*`

## Proximos passos recomendados

- adicionar fontes de marca por cliente quando houver necessidade real
- conectar configuracao de ambientes a `eas.json`
- introduzir modulos de features somente quando as primeiras telas reais existirem
- adicionar testes de smoke para garantir que todo cliente registrado resolve tema e assets
