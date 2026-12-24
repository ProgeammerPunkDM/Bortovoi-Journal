#!/usr/bin/env python3
"""Открыть страницу, выполнить JS, вывести результат, снять скриншот.
look.py <путь или url> <ширина> '<js>' [файл.png] [--full]"""
import sys, os, json, subprocess
from urllib.parse import quote
from playwright.sync_api import sync_playwright
full = '--full' in sys.argv
a = [x for x in sys.argv[1:] if x != '--full']
if len(a) < 3: sys.exit(__doc__)
url, w, js = a[0], int(a[1]), a[2]
if not url.startswith('http'):
    subprocess.run(['sh', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'srv.sh')])
    url = 'http://localhost:8765/' + quote(url)
with sync_playwright() as p:
    args = ['--proxy-bypass-list=localhost;127.0.0.1']
    if os.environ.get('HTTPS_PROXY'): args.append('--proxy-server=' + os.environ['HTTPS_PROXY'])
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=args)
    m = w < 600
    g = b.new_context(viewport={'width': w, 'height': 844 if m else 800}, is_mobile=m, has_touch=m).new_page()
    g.on('pageerror', lambda e: print('JS ERROR', e))
    g.goto(url, wait_until='load'); g.wait_for_timeout(1500)
    print(json.dumps(g.evaluate(js), ensure_ascii=False))
    if len(a) > 3:
        g.wait_for_timeout(500); g.screenshot(path=a[3], full_page=full)
    b.close()
