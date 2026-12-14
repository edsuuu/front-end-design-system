# Front-end design system (em HTML)

Um processo para fazer uma IA (Claude Code, Codex ou outra) criar design de alto nível de forma previsível, em vez de
pedir "cria esse site" e torcer.

## O problema

Pedir direto ("cria um site", "põe uma animação assim") dá um resultado aleatório: às vezes fica bom, mas não há
controle, gasta muito token em tentativa e erro e a IA cai nos vícios de sempre (a mesma fonte serifada, o mesmo
gradiente, o mesmo layout).

Muita gente já usa um design system para guiar a IA, mas escrito em **markdown**. O markdown só descreve uma parte do
design: cores, tipografia, espaçamento. Ele não representa uma animação, um efeito de parallax entre dobras, um hover,
um fundo vivo.

## A ideia

O design system é um **arquivo HTML vivo**. Cada token, componente, fundo, efeito e animação aparece funcionando, com o
trecho de HTML e CSS para reutilizar. O HTML representa tudo o que um bom design system precisa, inclusive o que se
move.

## O processo

1. **Referências.** Junte de 2 a 4 boas referências em HTML: páginas que você admira, o seu app, um protótipo, um
   vídeo (tire quadros dele). Salve o HTML (ou a URL) em `referencias/`. Sem ideia por onde começar? Veja
   [`REFERENCIAS.md`](skills/front-end-design-system/REFERENCIAS.md): estúdios premiados, Codrops, exemplos do three.js, shaders.
2. **Extrair.** Peça para a IA extrair delas o design system, em `design-system.html`, a partir do
   [`modelo/design-system.html`](skills/front-end-design-system/modelo/design-system.html). Use o prompt
   [`prompts/1-extrair.md`](skills/front-end-design-system/prompts/1-extrair.md). Saem:
   - tokens: cores (claro e escuro), tipografia, espaços, raios, sombras;
   - componentes: botões, chips, abas, cartões, campos, blocos de código;
   - fundos e efeitos: texturas, vidro, gradientes, parallax;
   - animações, como demos ao vivo: entradas, hovers, surgir com a rolagem, a mascote;
   - se a direção pedir, GSAP + ScrollTrigger, Lenis e Three.js por CDN, com os shaders à mostra;
   - para cada item, o trecho a reutilizar.
3. **Revisar.** Abra o `design-system.html` no navegador. Ajuste o que não ficou fiel antes de seguir: é muito mais
   barato corrigir aqui do que na página pronta.
4. **Construir.** Peça a página nova usando **só** o design system, pelo prompt
   [`prompts/2-construir.md`](skills/front-end-design-system/prompts/2-construir.md). Regra: nada de estilo solto fora dele; se faltar algo, ele entra
   primeiro no design system.
5. **Conferir.** Desktop e celular (375 px), tema claro e escuro, `prefers-reduced-motion`, sem WebGL, sem rolagem
   horizontal, sem erros no console. Com 3D, pixel ratio no máximo 1.25 e pausa fora da tela: o computador esquenta.

Ainda sem direção definida? Faça várias, cada uma com o seu design system, e anote o que a pessoa aprovou e
reprovou antes da próxima rodada.

## Usar como skill do Claude Code

Copie (ou faça um link de) [`skills/front-end-design-system`](skills/front-end-design-system) para
`~/.claude/skills/` (ou para `.claude/skills/` do projeto). A pasta é autocontida: o `SKILL.md`, o modelo, os
prompts e as referências. Depois é só pedir "faz o site usando o processo do design system em HTML".

## Exemplos

Cada exemplo tem a sua pasta com o `design-system.html` (abra no navegador) e o `estilo.css` compartilhado; os que têm
página pronta trazem também o `index.html`, feito só com esse CSS, e a referência em `referencias/README.md`.

- [`exemplos/magoagent/`](exemplos/magoagent): o design system do site do MagoAgent, extraído do próprio app.
- [`exemplos/vitrine-tenis/`](exemplos/vitrine-tenis): uma loja de tênis numa parede com prateleiras que acendem e uma
  câmera que aproxima o par escolhido, a partir da LAST DEPT. da Ascenta Studio.

Os arquivos usam caminhos relativos e fontes do Google Fonts. Abrir direto do disco funciona; um servidor local
(`python -m http.server` dentro de `exemplos/`) evita bloqueios do navegador.

## Skills

As skills usadas junto com este processo (`awesome-design-md`, `design-motion-principles`, `watch`), outras
referências de skills com as estrelas de cada uma e um bloco de notas do uso real estão em [`SKILLS.md`](SKILLS.md).
