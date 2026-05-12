# UI Conventions

## Objetivo

Este documento define a convencao atual para construir UI no app sem perder:

- consistencia visual
- branding por tenant
- velocidade de implementacao
- compatibilidade com os artefatos gerados no Stitch

Hoje a base usa uma abordagem hibrida:

- `theme` para tokens semanticos e branding dinamico
- `className` com `NativeWind` para composicao e layout
- componentes base e editoriais do design system para padronizacao

## Regra principal

Use cada camada para o que ela faz melhor:

- `theme`: cor semantica, tipografia, spacing semantico, radius semantico, shadow, branding por tenant
- `className`: `flex`, alinhamento, distribuicao, largura, altura, posicionamento e agrupamento recorrente
- DS base: estrutura padrao de bloco, texto, botao, card e screen
- DS editorial: elementos visuais repetidos entre modulos

## Quando usar `className`

Use `className` principalmente para:

- `flex-row`, `flex-col`, `items-center`, `justify-between`
- `gap-*` quando o valor utilitario fizer sentido e nao quebrar consistencia
- `self-start`, `overflow-hidden`, `absolute`, `relative`
- largura e altura simples
- agrupamentos recorrentes e wrappers visuais

Exemplos bons:

- listas com `flex-row` e `gap`
- headers com `justify-between`
- wrappers de cards e grids simples
- alinhamento interno de tiles e badges

## Quando usar `theme`

Use `theme` sempre que a decisao precisar respeitar tenant ou token semantico:

- `theme.colors.*`
- `theme.spacing.*`
- `theme.radius.*`
- `theme.shadows.*`
- `theme.typography.*`

Use `style` com `theme` para:

- cores de fundo e texto ligadas ao branding
- paddings e margins semanticos
- radius que precisam casar com o DS
- shadows
- tamanhos derivados do sistema
- composicoes com valores dinamicos

## Quando usar componente base

Prefira os componentes base do DS para nao duplicar implementacao estrutural:

- `Box`: container generico com `backgroundColor`, `radius`, `gap`, `padding`, borda e `className`
- `Text`: texto tipado com variantes e cores do tema
- `Button`: CTA principal ou secundaria
- `Card`: superficie principal com shadow e borda coerentes
- `Screen`: shell padrao da tela

Regra pratica:

- se o bloco e apenas um container, comece por `Box`
- se o bloco e uma superficie de destaque, comece por `Card`
- se o texto pede hierarquia padrao, use `Text` antes de `RNText`

## Componentes editoriais atuais

Hoje os componentes editoriais compartilhados sao:

- `StatusBadge`
- `IconDetailRow`
- `EditorialActionCard`
- `ShortcutTile`
- `MetricTile`
- `EditorialPoster`

### `StatusBadge`

Use para:

- status de modulo
- prioridade
- estado de item

Nao use para:

- tags puramente decorativas sem semantica clara

### `IconDetailRow`

Use para:

- pares `label + valor` com apoio de icone
- contexto institucional
- detalhes de eventos e atividades

### `EditorialActionCard`

Use para:

- cards clicaveis de destaque institucional
- entradas de navegacao secundaria com tratamento visual forte

### `ShortcutTile`

Use para:

- atalhos da Home
- acessos rapidos de modulo

### `MetricTile`

Use para:

- indicadores curtos de rotina
- pequenas metricas com icone e destaque

### `EditorialPoster`

Use para:

- hero visual de modulo
- poster/cover de destaque
- placeholders editoriais institucionais ou imageticos

Nao use quando:

- o layout principal for split hero muito especifico
- a tela precisar de estrutura interna muito diferente do poster padrao

## Heuristica de extracao

Antes de criar novo componente editorial, valide:

1. o mesmo padrao apareceu em pelo menos 2 telas
2. a variacao entre elas ainda cabe em props simples
3. extrair reduz ruido real, nao so linhas de codigo
4. o componente nao esconde regras de produto

Se a resposta for "nao" para qualquer ponto, mantenha local por enquanto.

## Como usar os artefatos do Stitch

Os HTMLs do Stitch sao referencia visual, nao template de traducao literal.

Ao adaptar:

- preserve hierarquia visual
- preserve ritmo de espacamento
- preserve intencao dos blocos
- traduza para componentes React Native e DS atual
- remova o que for comportamento web puro

Nao copie literalmente:

- estrutura inteira de wrappers do Tailwind web
- tokens inexistentes no theme atual
- acoes ou elementos nao suportados pela navegacao mobile

## Regras para cores

Nao espalhar classes com cor fixa como regra principal.

Prefira:

- `theme.colors.primary`
- `theme.colors.secondary`
- `theme.colors.background`
- `theme.colors.surface`
- `theme.colors.text`
- `theme.colors.mutedText`
- `theme.colors.border`
- `theme.colors.buttonText`

Se precisar de cor literal para reproduzir um artefato:

- use pontualmente
- documente pelo contexto do componente
- evite transformar isso em dependencia estrutural do layout

## Regra para novas telas

Ao criar ou refinar uma tela:

1. comece por `Screen`, `SectionHeader`, `Card`, `Box`, `Text`
2. use `className` para layout
3. use `theme` para tokens dinamicos
4. procure componentes editoriais ja existentes antes de duplicar
5. so depois crie um novo componente compartilhado

## O que evitar

- componentes editoriais genéricos demais
- classes de cor hardcoded por toda a tela
- usar `RNText` e `View` crus quando `Text` e `Box` resolvem
- misturar sem criterio `style`, `className` e theme na mesma decisao
- extrair componente cedo demais

## Estado atual

Hoje a convencao pratica do projeto e:

- `className` para estrutura
- `theme` para semantica e branding
- DS base para fundacao
- DS editorial para repeticao visual madura

Essa convencao deve ser revisitada sempre que:

- mais telas forem migradas do Stitch
- novos tenants exigirem maior flexibilidade visual
- a camada editorial crescer a ponto de pedir agrupamento adicional
