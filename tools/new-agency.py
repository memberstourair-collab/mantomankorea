#!/usr/bin/env python3
"""
화이트라벨 여행사 홈페이지 1곳 추가 도우미 (2026-12-18)

  python3 tools/new-agency.py <슬러그> <로고파일> --code AGT-XXXX --name "회사명" [--name-en "EN NAME"]
  (기업 전용 B2E 2026-12-20 — 코드를 CORP-XXXX 로 주면 기업 임직원 전용관으로 등록: kind=corp · 예약·문의에 「[기업: CORP-XXXX · 회사명]」 태그)
        [--email a@b.com] [--tel 070-0000-0000] [--legal "주식회사 ..."] [--ceo 대표]
        [--biz-no 000-00-00000] [--license "..."] [--address "..."]

하는 일
  1) /agencies.json 의 agencies 배열에 설정 한 줄 추가 (화이트라벨 브랜드·판매사 코드)
  2) /<슬러그>/ 폴더 생성 — index.html(amen/index.html 공용 부트스트랩 복사) · logo.png ·
     icon-192.png · icon-512.png · apple-touch-icon.png · manifest.json
  3) 끝나면 git add·commit·push 후 https://mantomankorea.com/<슬러그>/ 에서 확인

원리는 mm/amen/index.html 머리 주석 참고 (본체 /index.html 을 그대로 불러와 브랜드만 교체).
"""
import argparse, json, os, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # mm 저장소 루트
REG = ROOT / 'agencies.json'
TEMPLATE = ROOT / 'amen' / 'index.html'
LOGO_SRC = ROOT / 'amen' / 'logo.png'


def make_icons(src: Path, out_dir: Path):
    try:
        from PIL import Image
    except Exception:
        shutil.copyfile(src, out_dir / 'logo.png'); return
    im = Image.open(src).convert('RGB')
    w, h = im.size
    def save(name, width, square=False):
        size = (width, width) if square else (width, round(width * h / w))
        im.resize(size, Image.LANCZOS).save(out_dir / name, optimize=True)
    save('logo.png', 512); save('icon-192.png', 192); save('icon-512.png', 512, square=True); save('apple-touch-icon.png', 180)
    if LOGO_SRC.exists() and not (out_dir / 'logo.png').exists():
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slug')
    ap.add_argument('logo')
    ap.add_argument('--code', required=True, help='판매사 코드 AGT-XXXX')
    ap.add_argument('--name', required=True, help='회사명 (예: 에이맨컴퍼니)')
    ap.add_argument('--name-en', default='')
    ap.add_argument('--legal', default='')
    ap.add_argument('--ceo', default='')
    ap.add_argument('--biz-no', default='')
    ap.add_argument('--license', default='')
    ap.add_argument('--address', default='')
    ap.add_argument('--tel', default='')
    ap.add_argument('--tel-href', default='')
    ap.add_argument('--email', default='')
    ap.add_argument('--title', default='')
    a = ap.parse_args()

    slug = a.slug.strip().lower()
    code = a.code.strip().upper()
    if not slug.isalnum() or slug != a.slug.lower():
        print('슬러그는 영문 소문자·숫자만 (예: amen)'); sys.exit(1)
    is_corp = code.startswith('CORP-')
    if not ((code.startswith('AGT-') or is_corp) and 4 <= len(code) <= 14):
        print('코드는 AGT-XXXX(판매사) 또는 CORP-XXXX(기업 전용) 형식'); sys.exit(1)
    if not REG.exists():
        print('agencies.json 이 없습니다:', REG); sys.exit(1)
    reg = json.loads(REG.read_text(encoding='utf-8'))
    list_ = reg.get('agencies') or []
    if any(x.get('slug') == slug for x in list_):
        print('이미 있는 슬러그입니다:', slug); sys.exit(1)
    if any(x.get('code') == code for x in list_):
        print('이미 쓰는 판매사 코드입니다:', code); sys.exit(1)

    logo = Path(a.logo)
    if not logo.is_absolute():
        logo = (Path.cwd() / logo).resolve()
    if not logo.exists():
        print('로고 파일이 없습니다:', logo); sys.exit(1)

    d = ROOT / slug
    d.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(TEMPLATE, d / 'index.html')
    make_icons(logo, d)

    title = a.title or f'{a.name} {a.name_en} | 여행·항공·호텔 예약'.replace('  ', ' ')
    obj = {
        'slug': slug, 'code': code, 'name': a.name, 'nameEn': a.name_en,
        'legal': a.legal or a.name, 'ceo': a.ceo, 'bizNo': a.biz_no, 'license': a.license,
        'address': a.address, 'tel': a.tel, 'telHref': a.tel_href or ('+' + ''.join(ch for ch in a.tel if ch.isdigit())),
        'email': a.email, 'logo': f'/{slug}/logo.png', 'home': f'/{slug}/', 'title': title,
        'kicker': ('임직원 출장·복지 여행을 한 곳에서' if is_corp else '사람과 사람을 이어주는 매칭 여행'), 'active': True,
    }
    if is_corp:
        obj['kind'] = 'corp'
        obj['corp'] = {'demo': True, 'adminUrl': 'https://memberstourkorea.com/#settle', 'sos': '010-6321-5945'}
    list_.append(obj)
    reg['agencies'] = list_

    doc = reg.get('_doc', '')
    body = ',\n'.join('    ' + json.dumps(x, ensure_ascii=False) for x in list_)
    out = '{\n  "_doc": ' + json.dumps(doc, ensure_ascii=False) + ',\n  "agencies": [\n' + body + '\n  ]\n}\n'
    REG.write_text(out, encoding='utf-8')

    man = {
        'name': f"{a.name} — 여행은 여기 다 있다", 'short_name': a.name,
        'description': f"{a.name}({a.name_en or a.legal}) 공식 여행 예약 — 항공·호텔·투어·단체 맞춤.",
        'start_url': './', 'scope': './', 'id': './', 'display': 'standalone',
        'orientation': 'portrait-primary', 'background_color': '#FFFCF5', 'theme_color': '#0F5B5A',
        'lang': 'ko', 'dir': 'ltr', 'categories': ['travel', 'lifestyle'],
        'icons': [
            {'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
            {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
            {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
        ],
    }
    (d / 'manifest.json').write_text(json.dumps(man, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('완료:', f'/{slug}/', '·', code, '·', a.name)
    print('  -', REG.relative_to(ROOT), 'agencies 배열에 1줄 추가')
    print('  -', (d / 'index.html').relative_to(ROOT), '· logo.png · icons · manifest.json')
    print('다음: git add', slug, 'agencies.json', '&& git commit && git push → https://mantomankorea.com/' + slug + '/')


if __name__ == '__main__':
    main()
