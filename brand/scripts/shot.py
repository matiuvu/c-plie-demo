import sys, os
from playwright.sync_api import sync_playwright

# usage: shot.py file.html out.png width height [scale]
src, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
sc = float(sys.argv[5]) if len(sys.argv) > 5 else 1
with sync_playwright() as p:
    exe = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=sc)
    pg.goto('file://' + os.path.abspath(src))
    pg.wait_for_timeout(600)
    pg.screenshot(path=out, full_page=False)
    b.close()
