#!/bin/sh
# Локальный сервер на :8765 (запускает, если не работает)
R=$(cd "$(dirname "$0")/.." && pwd)
curl -s -o /dev/null localhost:8765/ || { (setsid nohup python3 -m http.server 8765 --directory "$R" >/tmp/srv.log 2>&1 </dev/null &); sleep 1.5; }
