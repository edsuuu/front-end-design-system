# Skills e referências de skills

As skills usadas junto com este processo, com o repositório de origem e as estrelas no GitHub (contadas em
13/12/2026). Este repositório não copia o conteúdo delas: instale cada uma a partir da origem.

## Skills em uso

| Skill | Repositório | ⭐ | Para que serve aqui |
|---|---|---:|---|
| `front-end-design-system` | [edsuuu/front-end-design-system](https://github.com/edsuuu/front-end-design-system) | — | O processo inteiro: referências → `design-system.html` vivo → página. Fica em [`skills/`](skills/front-end-design-system). |
| `awesome-design-md` | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 140.156 | Mais de 130 DESIGN.md de marcas reais (Apple, Linear, Stripe, Nike, PlayStation, Bugatti…). Fonte de tokens e tipografia para a etapa de referências. |
| `design-motion-principles` | [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) | 1.738 | Movimento com propósito, nos princípios de Emil Kowalski, Jakub Krehel e Jhey Tompkins. Modo construir e modo auditar (pega animação "de IA"). |
| `watch` | [bradautomates/claude-video](https://github.com/bradautomates/claude-video) | 23.554 | Assistir a um vídeo de referência: baixa, tira quadros e transcreve o áudio (WhisperX local ou Gemini). |

## Outras referências de skills e DESIGN.md

| Repositório | ⭐ | O que tem |
|---|---:|---|
| [anthropics/skills](https://github.com/anthropics/skills) | 207.779 | Skills oficiais da Anthropic, inclusive a de frontend design. |
| [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) | 6.942 | Efeito Liquid Glass da Apple em React; bom para estudar vidro e refração. |
| [VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 4.855 | 68 inspirações de design system em DESIGN.md, prontas para gerar uma UI. |
| [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 4.037 | Lista de 67 DESIGN.md e SKILL.md de design para Claude, Stitch, Codex e Cursor. |
| [rohitg00/awesome-claude-design](https://github.com/rohitg00/awesome-claude-design) | 1.282 | Prompts de DESIGN.md por família estética, receitas de mistura e análises de vídeos. |

## Como instalar

```sh
git clone https://github.com/<dono>/<repo>.git
ln -s "$PWD/<repo>/<pasta-da-skill>" ~/.claude/skills/<nome>   # ou copie a pasta
```

Para a skill deste repositório: `ln -s "$PWD/front-end-design-system/skills/front-end-design-system" ~/.claude/skills/`.

## Bloco de notas

Anotações do uso real, num portfolio com várias rodadas de direções visuais.

- **DESIGN.md sozinho não basta.** Dá cor, fonte e componente, mas não movimento. Use o `awesome-design-md` para
  tirar tokens de uma marca e o `design-system.html` para o que se mexe.
- **`design-motion-principles` vale mais no modo auditar.** Rodar em cima de uma página pronta pega easing padrão,
  tudo entrando com o mesmo fade, duração longa demais e hover sem propósito.
- **`watch` com WhisperX local:** precisa de uns 1,5 GB de modelo e 8 GB de RAM; passe
  `WATCH_WHISPERX_LANGUAGE=pt` para vídeo em português, senão a língua detectada pode vir errada.
- **O que foi reprovado nas rodadas:** estilos minimalistas "de produto", metáforas desenhadas só em CSS (museu,
  metrô, teatro), blob iridescente genérico, frase de efeito no "Sobre", texto trocando sozinho, bolinhas
  decorativas. O que foi aprovado: tipografia monumental, clima de cinema, movimento forte com GSAP.
- **Desempenho:** várias cenas WebGL abertas esquentam o Mac. Pixel ratio no máximo 1,25 e pausa fora da tela.
- **Agentes em paralelo:** no máximo uns 6 com Chrome headless ao mesmo tempo, cada um fechando o próprio processo.
