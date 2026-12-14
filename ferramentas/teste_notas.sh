#!/bin/sh
# Teste do CRUD de notas: sobe o serve.py numa porta de teste com um notas.json temporário.
set -e
cd "$(dirname "$0")"; P=8199; B=http://localhost:$P/api/notas
[ -f notas.json ] && cp notas.json /tmp/notas.bak.$$
python3 serve.py $P >/dev/null 2>&1 & PID=$!; trap 'kill $PID; [ -f /tmp/notas.bak.$$ ] && mv /tmp/notas.bak.$$ notas.json || rm -f notas.json' EXIT
sleep 1
ID=$(curl -sf -XPOST $B -d '{"pagina":"/t/","texto":"oi"}' | python3 -c 'import sys,json;print(json.load(sys.stdin)["id"])')
curl -sf -XPATCH $B/$ID -d '{"texto":"editada"}' | grep -q editada
curl -sf $B | grep -q editada
[ "$(curl -s -o /dev/null -w '%{http_code}' -XPOST $B -d '{"pagina":"/t/"}')" = 400 ]
[ "$(curl -s -o /dev/null -w '%{http_code}' -XDELETE $B/$ID)" = 204 ]
[ "$(curl -s -o /dev/null -w '%{http_code}' -XDELETE $B/$ID)" = 404 ]
curl -sf http://localhost:$P/notas.js >/dev/null
echo ok
