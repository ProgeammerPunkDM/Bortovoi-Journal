#!/bin/sh
# Коммит, пуш и ожидание живого сайта. Сначала самому: git add <только свои файлы>
# pub.sh "<страница>: <что сделано>" "<путь страницы/>" "<новый маркер в HTML>"
[ $# -eq 3 ] || { sed -n 2,3p "$0"; exit 1; }
cd "$(dirname "$0")/.." || exit 1
git diff --cached --quiet && { echo "нечего публиковать: сначала git add"; exit 1; }
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1" || exit 1
git pull -q --rebase --autostash || { echo "конфликт при pull"; exit 1; }
git -c push.negotiate=true push -q origin main 2>&1 | grep -E "rejected|error|fatal"
git fetch -q origin main; [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "НЕ ЗАПУШЕНО"; exit 1; }
u=$(python3 -c 'import sys;from urllib.parse import quote;print(quote(sys.argv[1]))' "$2"); c=0
for i in $(seq 1 30); do c=$(curl -s "https://progeammerpunkdm.github.io/Bortovoi-Journal/$u?v=$(date +%s)" | grep -cF -- "$3"); [ "$c" -gt 0 ] && break; sleep 10; done
[ "$c" -gt 0 ] && echo "live" || { echo "на сайте пока не видно"; exit 1; }
