/* Notas de feedback: botão flutuante + painel para criar, editar e apagar notas da página.
   Fala com /api/notas do serve.py. Fica num shadow DOM para não herdar nem vazar estilo. */
(() => {
  if (window.__notas) return; window.__notas = true;
  const pagina = location.pathname.replace(/index\.html$/, '');
  const api = '/api/notas';
  const host = document.createElement('div');
  host.setAttribute('data-notas', '');
  const raiz = host.attachShadow({ mode: 'open' });
  raiz.innerHTML = `
<style>
  :host { all: initial; }
  * { box-sizing: border-box; font: 14px/1.4 ui-sans-serif, system-ui, -apple-system, sans-serif; }
  .botao { position: fixed; left: 16px; bottom: 16px; z-index: 2147483646; border: 1px solid #fff3; border-radius: 999px;
    background: #111d; color: #fff; padding: 10px 14px; cursor: pointer; backdrop-filter: blur(8px);
    box-shadow: 0 6px 24px #0005; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
  .botao:hover { transform: translateY(-2px); } .botao:active { transform: scale(.97); }
  .botao:focus-visible, button:focus-visible, textarea:focus-visible { outline: 2px solid #ffcf3f; outline-offset: 2px; }
  .painel { position: fixed; left: 16px; bottom: 64px; z-index: 2147483647; width: min(380px, calc(100vw - 32px));
    max-height: min(70vh, 560px); display: flex; flex-direction: column; gap: 10px; padding: 14px;
    background: #141414f2; color: #f2f2f2; border: 1px solid #fff2; border-radius: 12px; box-shadow: 0 20px 60px #0008;
    backdrop-filter: blur(12px); }
  .painel[hidden] { display: none; }
  h2 { margin: 0; font-weight: 600; font-size: 15px; } h2 small { color: #aaa; font-weight: 400; }
  textarea { width: 100%; min-height: 72px; resize: vertical; padding: 8px 10px; border-radius: 8px;
    border: 1px solid #fff3; background: #0008; color: inherit; }
  .acoes { display: flex; gap: 8px; align-items: center; justify-content: space-between; }
  button { cursor: pointer; border-radius: 8px; border: 1px solid #fff3; background: #fff1; color: inherit; padding: 6px 10px; }
  button.principal { background: #ffcf3f; color: #111; border-color: #ffcf3f; font-weight: 600; }
  ul { list-style: none; margin: 0; padding: 0; overflow: auto; display: grid; gap: 8px; }
  li { padding: 8px 10px; border-radius: 8px; background: #ffffff0d; display: grid; gap: 6px; }
  li .meta { color: #999; font-size: 12px; } li p { margin: 0; white-space: pre-wrap; }
  li .acoes { justify-content: flex-start; } li button { padding: 3px 8px; font-size: 12px; }
  .vazio, .erro { color: #aaa; margin: 0; } .erro { color: #ff8a7a; }
  a { color: #ffcf3f; font-size: 12px; }
</style>
<button class="botao" type="button" aria-expanded="false" aria-controls="painel">Notas <span class="n"></span></button>
<section class="painel" id="painel" hidden aria-label="Notas sobre esta página">
  <h2>Notas <small>— o que gostou e o que não gostou aqui</small></h2>
  <form>
    <textarea name="texto" placeholder="Ex.: gostei do hero; a fonte do rodapé não; anima menos aqui" aria-label="Nova nota"></textarea>
    <div class="acoes"><a href="/notas.html" target="_blank">ver todas</a><button class="principal" type="submit">Salvar nota</button></div>
  </form>
  <p class="erro" hidden></p>
  <ul></ul>
</section>`;
  const $ = (s) => raiz.querySelector(s);
  const botao = $('.botao'), painel = $('.painel'), form = $('form'), lista = $('ul'), erro = $('.erro'), campo = $('textarea');
  let notas = [];

  const falhou = (e) => { erro.hidden = false; erro.textContent = 'Não salvou: rode o servidor com "python3 serve.py" (' + e.message + ').'; };
  const pedir = async (url, opcoes) => {
    const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opcoes });
    if (!r.ok) throw new Error(r.status + ' ' + r.statusText);
    return r.status === 204 ? null : r.json();
  };
  // Seção visível no centro da tela, para a nota dizer "onde" foi escrita.
  const secaoAtual = () => {
    host.style.display = 'none';
    let el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    host.style.display = '';
    while (el && el !== document.body && !(el.matches && el.matches('section,header,footer,[id]'))) el = el.parentElement;
    if (!el || el === document.body) return '';
    const titulo = el.querySelector && el.querySelector('h1,h2,h3');
    return (el.id ? '#' + el.id + ' ' : '') + (titulo ? titulo.textContent.trim().replace(/\s+/g, ' ').slice(0, 80) : el.tagName.toLowerCase());
  };

  const desenhar = () => {
    $('.n').textContent = notas.length ? '(' + notas.length + ')' : '';
    lista.replaceChildren(...notas.map((n) => {
      const li = document.createElement('li');
      const meta = document.createElement('span'); meta.className = 'meta';
      meta.textContent = n.criado + (n.secao ? ' · ' + n.secao : '') + (n.editado ? ' · editada' : '');
      const p = document.createElement('p'); p.textContent = n.texto;
      const acoes = document.createElement('div'); acoes.className = 'acoes';
      const editar = document.createElement('button'); editar.type = 'button'; editar.textContent = 'Editar';
      const apagar = document.createElement('button'); apagar.type = 'button'; apagar.textContent = 'Apagar';
      editar.onclick = () => {
        const t = document.createElement('textarea'); t.value = n.texto; t.setAttribute('aria-label', 'Editar nota');
        const salvar = document.createElement('button'); salvar.type = 'button'; salvar.className = 'principal'; salvar.textContent = 'Salvar';
        const cancelar = document.createElement('button'); cancelar.type = 'button'; cancelar.textContent = 'Cancelar';
        salvar.onclick = async () => {
          if (!t.value.trim()) return;
          try { Object.assign(n, await pedir(api + '/' + n.id, { method: 'PATCH', body: JSON.stringify({ texto: t.value }) })); erro.hidden = true; desenhar(); } catch (e) { falhou(e); }
        };
        cancelar.onclick = desenhar;
        acoes.replaceChildren(salvar, cancelar); p.replaceWith(t); t.focus();
      };
      apagar.onclick = async () => {
        if (!confirm('Apagar esta nota?')) return;
        try { await pedir(api + '/' + n.id, { method: 'DELETE' }); notas = notas.filter((x) => x !== n); erro.hidden = true; desenhar(); } catch (e) { falhou(e); }
      };
      acoes.append(editar, apagar); li.append(meta, p, acoes);
      return li;
    }).reverse());
    if (!notas.length) { const v = document.createElement('p'); v.className = 'vazio'; v.textContent = 'Nenhuma nota nesta página ainda.'; lista.replaceChildren(v); }
  };

  const carregar = async () => {
    try { notas = (await pedir(api)).filter((n) => n.pagina === pagina); erro.hidden = true; } catch (e) { falhou(e); }
    desenhar();
  };

  botao.onclick = () => {
    const abrir = painel.hidden;
    if (abrir) host.dataset.secao = secaoAtual();
    painel.hidden = !abrir; botao.setAttribute('aria-expanded', String(abrir));
    if (abrir) { carregar(); campo.focus(); }
  };
  raiz.addEventListener('keydown', (e) => {
    e.stopPropagation(); // atalhos de teclado da página não disparam enquanto digita
    if (e.key === 'Escape') { painel.hidden = true; botao.setAttribute('aria-expanded', 'false'); botao.focus(); }
  });
  form.onsubmit = async (e) => {
    e.preventDefault();
    const texto = campo.value.trim(); if (!texto) return;
    try {
      notas.push(await pedir(api, { method: 'POST', body: JSON.stringify({ pagina, texto, secao: host.dataset.secao || '' }) }));
      campo.value = ''; erro.hidden = true; desenhar();
    } catch (e2) { falhou(e2); }
  };

  const montar = () => { document.body.append(host); carregar(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', montar) : montar();
})();
