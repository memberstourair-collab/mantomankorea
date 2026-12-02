import json
from playwright.sync_api import sync_playwright

URL = 'https://mantomankorea.com/?v=live20261203'
OUT = '/workspace/downloads'

with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    report = {}

    # ---------- mobile 390 ----------
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    errs, cons = [], []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: cons.append(m.type + ': ' + m.text[:160]))
    pg.goto(URL, wait_until='load')
    pg.wait_for_timeout(3500)
    # 한국어
    pg.click('.lang button[data-lang="ko"]')
    pg.wait_for_timeout(500)
    # 국내 필터
    pg.click('#chips button[data-r="korea"]')
    pg.wait_for_timeout(900)
    pg.evaluate("window.scrollTo(0, document.querySelector('#products').offsetTop-56)")
    pg.wait_for_timeout(900)
    info = {}
    info['products_korea'] = pg.eval_on_selector_all('#grid .card', 'e=>e.length')
    info['codes'] = pg.eval_on_selector_all('#grid .card', 'e=>e.map(x=>x.dataset.code)')
    info['rails'] = pg.eval_on_selector_all('#grid .grid', 'e=>e.map(g=>g.children.length)')
    info['heads'] = pg.eval_on_selector_all('#grid .theme-head b', 'e=>e.map(x=>x.textContent)')
    info['broken_in_grid'] = pg.eval_on_selector_all('#grid img', 'e=>e.filter(i=>i.naturalWidth===0).map(i=>i.getAttribute("src"))')
    info['broken_all'] = pg.eval_on_selector_all('img', 'e=>e.filter(i=>i.naturalWidth===0 && i.getAttribute("src")).map(i=>i.getAttribute("src"))')
    info['overflow_x'] = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
    info['grid_display'] = pg.eval_on_selector('#grid .grid', 'e=>{const s=getComputedStyle(e);return [s.display,s.flexWrap,Math.round(e.scrollWidth),Math.round(e.clientWidth)]}')
    info['channels_display'] = pg.eval_on_selector('.channels', 'e=>{const s=getComputedStyle(e);return [s.display,s.flexWrap,Math.round(e.scrollWidth),Math.round(e.clientWidth)]}')
    info['tabbar'] = pg.eval_on_selector('.tabbar', 'e=>{const s=getComputedStyle(e);return [s.display,Math.round(e.getBoundingClientRect().height),Math.round(e.getBoundingClientRect().width)]}')
    info['page_errors'] = errs
    info['console_errors'] = [c for c in cons if c.startswith('error')]
    report['mobile'] = info
    pg.screenshot(path=OUT + '/mantoman-domestic-mobile.png')
    # 골프/스키 레일까지 확인용으로 한 번 더 (스크롤 아래)
    pg.evaluate("window.scrollTo(0, document.querySelector('#grid .theme-block:nth-child(5)').offsetTop - 70)")
    pg.wait_for_timeout(600)
    pg.screenshot(path=OUT + '/mantoman-domestic-mobile-golf-ski.png')
    pg.close()

    # ---------- desktop 1440 ----------
    pg = b.new_page(viewport={'width': 1440, 'height': 1000})
    errs2 = []
    pg.on('pageerror', lambda e: errs2.append(str(e)))
    pg.goto(URL, wait_until='load')
    pg.wait_for_timeout(3000)
    pg.click('.lang button[data-lang="ko"]')
    pg.wait_for_timeout(400)
    pg.click('#chips button[data-r="korea"]')
    pg.wait_for_timeout(800)
    pg.evaluate("window.scrollTo(0, document.querySelector('#products').offsetTop-40)")
    pg.wait_for_timeout(700)
    d = {}
    d['products_korea'] = pg.eval_on_selector_all('#grid .card', 'e=>e.length')
    d['heads'] = pg.eval_on_selector_all('#grid .theme-head b', 'e=>e.map(x=>x.textContent)')
    d['broken_all'] = pg.eval_on_selector_all('img', 'e=>e.filter(i=>i.naturalWidth===0 && i.getAttribute("src")).map(i=>i.getAttribute("src"))')
    d['overflow_x'] = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
    d['grid_display'] = pg.eval_on_selector('#grid .grid', 'e=>{const s=getComputedStyle(e);return [s.display,getComputedStyle(e).gridTemplateColumns]}')
    d['tabbar'] = pg.eval_on_selector('.tabbar', 'e=>getComputedStyle(e).display')
    d['page_errors'] = errs2
    report['desktop'] = d
    pg.screenshot(path=OUT + '/mantoman-domestic-desktop.png')
    pg.screenshot(path=OUT + '/_desktop_full.png', full_page=True)
    pg.close()
    b.close()

print(json.dumps(report, ensure_ascii=False, indent=1))
