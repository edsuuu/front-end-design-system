# Prompt 1: extrair o design system

Cole no agente, ajustando os caminhos:

```
Leia as referências em referencias/ (HTML, CSS, prints, quadros de vídeo) e extraia delas um DESIGN SYSTEM EM HTML,
em design-system.html, partindo de modelo/design-system.html. Não é markdown: tudo tem que aparecer funcionando.

A página deve ter, nesta ordem:
1. Tokens como variáveis CSS em :root, com tema claro e escuro (prefers-color-scheme e [data-theme]): cores (fundo,
   painel, borda, texto, texto suave, destaque, perigo, aviso, sucesso), tipografia (famílias, tamanhos, pesos,
   altura de linha, espaçamento entre letras), espaços, raios, sombras, durações e curvas de movimento.
2. Componentes, cada um com os estados (normal, hover, foco, ativo, desabilitado): botões, chips, abas, campos,
   cartões, bloco de código com Copiar, o que mais a referência tiver.
3. Fundos e efeitos: texturas, ruído, vidro, gradientes, parallax, divisores.
4. Movimento como demos ao vivo, cada uma com botão Repetir: loader/entrada, texto revelado por linha ou letra,
   surgir com a rolagem, hover magnético, cursor próprio, transição entre páginas.
5. Se houver 3D: a cena em miniatura com controles e os shaders reais em blocos de código.
6. Para cada item, o trecho de HTML, CSS e JS para reutilizar, num bloco copiável.

Regras:
- Valores tirados das referências, não inventados. Se precisar inventar, diga onde.
- CSS e JS puros por padrão. Quando o movimento pedir: GSAP + ScrollTrigger, Lenis e Three.js por CDN (importmap),
  sem build. Texto dividido em letras à mão.
- prefers-reduced-motion desliga o movimento; sem JS ou sem WebGL, nada fica escondido (fundo estático no lugar).
- WebGL: pixel ratio no máximo 1.25, pausa fora da tela e em aba oculta.
- Funciona em 375 px sem rolagem horizontal.
- Nada dos vícios de IA: a serifada itálica de sempre, o gradiente roxo, cartões genéricos, frase de efeito.

No fim, escreva referencias/README.md com o link de cada referência, o que tirou dela e o que foi inventado.
```
