# Notas de feedback

Para revisar várias direções de design: cada página ganha um botão "Notas" no canto de baixo, onde a pessoa anota o
que gostou e o que não gostou, com a seção que estava na tela. Uma página reúne todas as notas.

1. Copie `serve.py`, `notas.js` e `notas.html` para a raiz da pasta dos protótipos.
2. Em cada página, antes de `</body>`: `<script src="/notas.js" defer></script>`
3. Rode `python3 serve.py 8100` e abra http://localhost:8100. As notas ficam em `notas.json`.
4. Antes de uma rodada nova, o agente lê `GET /api/notas` (ou o `notas.json`).

API: `GET /api/notas`, `POST /api/notas` `{pagina, texto, secao?}`, `PATCH /api/notas/<id>` `{texto}`,
`DELETE /api/notas/<id>`. Teste: `sh teste_notas.sh`.
