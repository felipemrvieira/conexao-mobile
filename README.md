# Conexao Mobile

Base Expo/React Native com TypeScript para um app mobile white-label de escolas.

O foco atual e fundacao:

- tenant local de desenvolvimento
- design system base
- Home mockada
- services fake assincronos
- configuracao pronta para evoluir depois para API real

## Estado atual

Implementado:

- resolucao de tenant por `EXPO_PUBLIC_TENANT`
- fallback automatico para `default`
- tema derivado do tenant atual
- assets locais por tenant
- Home demonstravel com comunicados, eventos e rotina diaria mockados
- services retornando `Promise`

Ainda nao implementado:

- autenticacao
- backend real
- push notifications
- navegacao completa por modulos
- persistencia local
- testes automatizados

## Inicio rapido

```bash
npm install
npm run start:default
```

Para abrir com o tenant de demo `escola-conexao`:

```bash
npm run start:conexao
```

## Documentacao

- [docs/RUNBOOK.md](./docs/RUNBOOK.md): execucao, build, validacao e operacao local
- [docs/WHITE_LABEL.md](./docs/WHITE_LABEL.md): tenants, assets e customizacao
- [docs/DEV_LOG.md](./docs/DEV_LOG.md): status do projeto e historico das sessoes
