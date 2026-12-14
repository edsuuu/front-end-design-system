---
name: design-system-html
description: Fazer sites, landings, portfolios, telas e redesigns com um design system em HTML vivo (tokens, componentes, fundos, efeitos e animações funcionando, inclusive GSAP, parallax e WebGL), extraído de boas referências, em vez de pedir o design direto ou guiá-lo por markdown. Use quando pedirem um site, uma landing, uma tela, um redesign, várias direções visuais, ou "um design impressionante / com animação".
---

# Design system em HTML

Não comece pelo site. O markdown descreve cor e tipografia, mas não uma animação, um parallax entre dobras, um hover
ou um fundo vivo. O design system aqui é um `design-system.html` onde tudo aparece funcionando, com o trecho para
reutilizar. A página nasce dele.

## 1. Referências (o passo que mais pesa)

- Peça ou ache de **2 a 4 referências em HTML** de verdade: sites que a pessoa admira, o app dela, o site atual, um
  vídeo que ela mandou (assista e tire quadros). Sem referência, procure antes de inventar: veja `REFERENCIAS.md`
  no repositório `front-end-design-system` (https://github.com/edsuuu/front-end-design-system) (Codrops, exemplos do three.js, estúdios premiados) e a skill
  `awesome-design-md`, se existir, para a linguagem de marcas conhecidas.
- Para cada uma, anote em `referencias/README.md`: o link, **o que foi tirado** (valores exatos: cores, fontes,
  curvas, durações) e **o que foi inventado**. Nada de copiar código, imagens ou textos da referência.
- Conteúdo real da pessoa primeiro: o GitHub dela (`gh repo list`, `gh api users/<login>`), os projetos, as
  estatísticas. Nunca invente cargo, empresa, número, depoimento ou cliente.

## 2. Extrair o `design-system.html`

Na ordem, cada item **funcionando** e com o bloco copiável:

1. Tokens em variáveis CSS, claro e escuro (`prefers-color-scheme` e `[data-theme]`): cores, tipografia, espaços,
   raios, sombras, **durações e curvas**.
2. Componentes com estados (normal, hover, foco, ativo, desabilitado).
3. Fundos e efeitos: texturas, vidro, gradientes, ruído, parallax, divisores.
4. Movimento como demos ao vivo com botão "Repetir": entrada da página (loader), texto revelado por linha ou letra,
   surgir com a rolagem, hover magnético, cursor, transição entre páginas.
5. Se a direção pede 3D: a cena em miniatura com controles, e os **shaders reais** mostrados como código.

Base: CSS e JS puros. Quando o movimento pedir, use por CDN, sem build: **GSAP + ScrollTrigger** (coreografia e
rolagem), **Lenis** (rolagem suave), **Three.js** por importmap (WebGL e shaders próprios), View Transitions
(`@view-transition`) para trocar de página. Divida texto em letras/linhas à mão; não use plugins pagos.

## 3. Mostrar e ajustar

Abra o design system para a pessoa antes da página. Corrigir aqui é barato; na página pronta, caro.

Quando a pessoa ainda não sabe o que quer, faça **várias direções** (cada uma com design system e página), uma
galeria `index.html` listando todas, e um jeito de ela comentar cada página: o widget de notas de
`ferramentas/` (`serve.py` + `notas.js`, ver o README de lá). Antes de cada rodada nova, leia as notas e um
`FEEDBACK.md` com o que ela aprovou e reprovou; mova as reprovadas para `_arquivo/` em vez de apagar.

## 4. Construir

A página usa **só** o design system, pelo mesmo CSS e JS. O que faltar entra primeiro no design system, com demo.

## 5. Conferir (no navegador, não de cabeça)

- 1440 px e 375 px, sem rolagem horizontal; claro e escuro; console sem erros.
- `prefers-reduced-motion`: sem movimento e todo conteúdo legível. Sem JS e sem WebGL: nada escondido, com um
  fundo estático no lugar da cena.
- Links locais existem; o conteúdo bate com as regras da pessoa.
- Prints de cada seção, olhados de verdade; descreva o que viu e o que ficou sem ver.

## Desempenho (o computador da pessoa esquenta)

- WebGL: `setPixelRatio(Math.min(devicePixelRatio, 1.25))`; pause o loop fora da tela (IntersectionObserver), em
  aba oculta (`visibilitychange`) e quando nada se mexe; baixe a qualidade se o quadro passar de ~24 ms.
- Uma cena por página. Partículas e simulações com o tamanho da grade proporcional à tela.
- Ao testar com Chrome headless, cada agente usa porta e perfil próprios e **fecha o próprio processo pelo PID**;
  nunca mais que ~6 rodando juntos. Servidor local com fila maior que a padrão (`request_queue_size`).

## Vícios de IA a evitar

- A serifada itálica de sempre, o gradiente roxo, o blob genérico, cartões iguais em grade, emoji em título.
- Frase de efeito no "sobre" ("construo sistemas que aguentam carga"); prefira genérico e curto, ou nada.
- Texto que troca sozinho, bolinhas decorativas, "FIM" no rodapé, nome repetido em vários lugares.
- Pouca animação quando pediram impacto: se a pessoa disse "impressionante", a primeira dobra precisa prender.
- Dados pessoais que ela não pediu (e-mail, telefone, LinkedIn).

Os prompts completos estão em `prompts/`, o modelo em `modelo/design-system.html` e o catálogo em `REFERENCIAS.md`,
no repositório `front-end-design-system` (https://github.com/edsuuu/front-end-design-system).
