#!/usr/bin/env python3
"""Показать свои блоки (bj-*) и секции страницы.
inspect_page.py <папка страницы>"""
import re, sys, os
if len(sys.argv) < 2: sys.exit(__doc__)
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(R, sys.argv[1], 'index.html'), encoding='utf-8').read(); b = s.find('<body')
for m in re.finditer(r'<style id="bj[^>]*>.*?</style>|<script id="bj[^>]*>.*?</script>', s, re.S): print(m.group()[:3000], '\n')
for m in re.finditer(r'<section id="([^"]*)"(?: class="([^"]*)")?', s[b:]):
    x = b + m.start()
    print(m.group(1), m.group(2) or '', re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s[x:s.find('</section>', x)]))[:110])
