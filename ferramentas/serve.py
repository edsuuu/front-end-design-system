"""Servidor dos protótipos + API de notas de feedback.

python3 serve.py [porta]   (padrão 8100, serve a pasta onde está)

GET    /api/notas          -> lista
POST   /api/notas          {pagina, texto, secao?} -> nota criada
PATCH  /api/notas/<id>     {texto}
DELETE /api/notas/<id>
As notas ficam em notas.json, na mesma pasta.
"""
import json, os, sys, threading, time, uuid
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

RAIZ = os.path.dirname(os.path.abspath(__file__))
ARQUIVO = os.path.join(RAIZ, 'notas.json')
trava = threading.Lock()  # ponytail: arquivo JSON + lock global, troca por SQLite se virar multiusuário


def ler():
    try:
        with open(ARQUIVO, encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return []


def gravar(notas):
    tmp = ARQUIVO + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(notas, f, ensure_ascii=False, indent=2)
    os.replace(tmp, ARQUIVO)  # escrita atômica: não perde notas se cair no meio


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RAIZ, **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def _json(self, status, dado):
        corpo = json.dumps(dado, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def _corpo(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 20000:
            raise ValueError('grande demais')
        dado = json.loads(self.rfile.read(n) or b'{}')
        if not isinstance(dado, dict):
            raise ValueError('esperava objeto')
        return dado

    def _id(self):
        partes = self.path.split('?')[0].rstrip('/').split('/')
        return partes[3] if len(partes) == 4 and partes[1:3] == ['api', 'notas'] else None

    def do_GET(self):
        if self.path.split('?')[0].rstrip('/') == '/api/notas':
            with trava:
                return self._json(200, ler())
        super().do_GET()

    def do_POST(self):
        if self.path.split('?')[0].rstrip('/') != '/api/notas':
            return self._json(404, {'erro': 'rota'})
        try:
            d = self._corpo()
            texto = str(d.get('texto', '')).strip()[:4000]
            pagina = str(d.get('pagina', '')).strip()[:300]
            if not texto or not pagina:
                return self._json(400, {'erro': 'texto e pagina são obrigatórios'})
            nota = {'id': uuid.uuid4().hex[:10], 'pagina': pagina, 'secao': str(d.get('secao', ''))[:200],
                    'texto': texto, 'criado': time.strftime('%Y-%m-%d %H:%M')}
        except (ValueError, json.JSONDecodeError):
            return self._json(400, {'erro': 'json inválido'})
        with trava:
            notas = ler(); notas.append(nota); gravar(notas)
        self._json(201, nota)

    def do_PATCH(self):
        nid = self._id()
        try:
            texto = str(self._corpo().get('texto', '')).strip()[:4000]
        except (ValueError, json.JSONDecodeError):
            return self._json(400, {'erro': 'json inválido'})
        if not nid or not texto:
            return self._json(400, {'erro': 'id e texto são obrigatórios'})
        with trava:
            notas = ler()
            for n in notas:
                if n['id'] == nid:
                    n['texto'] = texto; n['editado'] = time.strftime('%Y-%m-%d %H:%M'); gravar(notas)
                    return self._json(200, n)
        self._json(404, {'erro': 'nota não existe'})

    def do_DELETE(self):
        nid = self._id()
        with trava:
            notas = ler(); resto = [n for n in notas if n['id'] != nid]
            if len(resto) == len(notas):
                return self._json(404, {'erro': 'nota não existe'})
            gravar(resto)
        self.send_response(204); self.end_headers()


if __name__ == '__main__':
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8100
    print(f'http://localhost:{porta}/')
    ThreadingHTTPServer.request_queue_size = 128  # padrão 5 derruba conexões quando a página pede muitos arquivos juntos
    ThreadingHTTPServer(('', porta), Handler).serve_forever()
