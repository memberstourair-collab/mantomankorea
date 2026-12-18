/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-i18n.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* ============================================================================
   MAN TO MAN KOREA — 13개 국어 UI 엔진 (2026-12-08)

   · 한국어 화면을 원문으로 두고, 고른 언어에 맞춰 화면의 한국어 문구를 바꿔 줍니다.
   · 사전: mm-i18n-data.js (window.MM_I18N_DATA)
   · 상품 이름·요약은 기존 사이트 로직이 영어 필드로 보여 주고(ko/en 폴백),
     메뉴·버튼·안내문·폼 라벨은 이 엔진이 13개 국어로 바꿉니다.
   · 아랍어·히브리어는 RTL(dir=rtl), 나머지는 LTR로 복원합니다. (2026-12-17 15개 국어)
   ========================================================================== */
(function () {
  'use strict';
  if (window.MM_I18N && window.MM_I18N.v === '20261218a') return;

  var LANGS = [
    { code: 'ko', label: '한국어', short: 'KO', locale: 'ko-KR' },
    { code: 'en', label: 'English', short: 'EN', locale: 'en-US' },
    { code: 'zh', label: '中文', short: 'ZH', locale: 'zh-CN' },
    { code: 'zh-TW', label: '繁體中文', short: 'TW', locale: 'zh-TW' },
    { code: 'ja', label: '日本語', short: 'JA', locale: 'ja-JP' },
    { code: 'ru', label: 'Русский', short: 'RU', locale: 'ru-RU' },
    { code: 'es', label: 'Español', short: 'ES', locale: 'es-ES' },
    { code: 'vi', label: 'Tiếng Việt', short: 'VI', locale: 'vi-VN' },
    { code: 'th', label: 'ไทย', short: 'TH', locale: 'th-TH' },
    { code: 'id', label: 'Bahasa Indonesia', short: 'ID', locale: 'id-ID' },
    { code: 'fr', label: 'Français', short: 'FR', locale: 'fr-FR' },
    { code: 'ar', label: 'العربية', short: 'AR', locale: 'ar-SA' },
    { code: 'hi', label: 'हिन्दी', short: 'HI', locale: 'hi-IN' },
    /* 2026-12-17 — 15개 국어: 그리스어 · 이스라엘 히브리어 */
    { code: 'el', label: 'Ελληνικά', short: 'EL', locale: 'el-GR' },
    { code: 'he', label: 'עברית', short: 'HE', locale: 'he-IL' }
  ];
  var D = window.MM_I18N_DATA || {};
  var HANGUL = /[가-힣]/;
  var NOSPACE = { ko: 1, ja: 1, zh: 1, 'zh-TW': 1 };   /* 띄어쓰기를 쓰지 않는 언어 */
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var lang = 'ko';
  var applying = false;
  var ORIG_TEXT = new WeakMap();      // text node -> original korean text
  var ORIG_ATTR = new WeakMap();      // element -> {attr: original}
  var timer = null;

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function langOf(code) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i]; return LANGS[0]; }

  /* ---- 링크로 언어 지정 (2026-12-15) -------------------------------------
     위챗 공식계정 메뉴·공유 카드는 ?lang=zh 처럼 언어를 붙여 보냅니다.
     zh-CN · zh_CN · zh-hans · cn · chs 같은 표기도 중국어 간체(zh)로 받습니다. */
  var ALIAS = {
    ko: 'ko', kr: 'ko', 'ko-kr': 'ko', korean: 'ko',
    en: 'en', 'en-us': 'en', 'en-gb': 'en', english: 'en',
    zh: 'zh', 'zh-cn': 'zh', 'zh-hans': 'zh', 'zh-sg': 'zh', 'zh-my': 'zh', cn: 'zh', chs: 'zh',
    'zh-tw': 'zh-TW', 'zh-hant': 'zh-TW', 'zh-hk': 'zh-TW', 'zh-mo': 'zh-TW', tw: 'zh-TW', cht: 'zh-TW',
    ja: 'ja', 'ja-jp': 'ja', jp: 'ja', japanese: 'ja',
    ru: 'ru', 'ru-ru': 'ru', es: 'es', 'es-es': 'es', vi: 'vi', 'vi-vn': 'vi',
    th: 'th', 'th-th': 'th', id: 'id', 'id-id': 'id', fr: 'fr', 'fr-fr': 'fr',
    ar: 'ar', 'ar-sa': 'ar', hi: 'hi', 'hi-in': 'hi',
    el: 'el', 'el-gr': 'el', greek: 'el', gr: 'el',
    he: 'he', 'he-il': 'he', iw: 'he', hebrew: 'he'
  };
  function canonical(code) {
    var s = String(code || '').trim().toLowerCase().replace(/_/g, '-');
    if (!s) return null;
    var hit = ALIAS[s] || ALIAS[s.split('-')[0]];
    return hit || null;
  }
  function langFromQuery() {
    try {
      var q = String(location.search || '').replace(/^\?/, '');
      if (!q) return null;
      var parts = q.split('&');
      for (var i = 0; i < parts.length; i++) {
        var kv = parts[i].split('=');
        if (decodeURIComponent(kv[0] || '') !== 'lang') continue;
        return canonical(decodeURIComponent(String(kv[1] || '').replace(/\+/g, ' ')));
      }
    } catch (e) { }
    return null;
  }

  /* ---- 숫자가 붙는 문구 규칙 ------------------------------------------------
     사전에 담기 어려운 "전체 상품 19개", "최소 4명 출발", "10일 · 8박" 같은 조합 */
  var RULES = [
    { re: /^최소\s*(\d+)\s*명 출발$/, t: {
      en: 'Min {n} pax', zh: '最少 {n} 人成行', 'zh-TW': '最少 {n} 人成行', ja: '最少催行 {n} 名', ru: 'Мин. {n} чел.',
      es: 'Mín. {n} pers.', vi: 'Tối thiểu {n} khách', th: 'ขั้นต่ำ {n} ท่าน', id: 'Min. {n} orang',
      fr: 'Dès {n} pers.', ar: 'الحد الأدنى {n} مسافر' } },
    { re: /^전체 상품\s*([\d,]+)\s*개\s*·\s*실제 확정 요금은 상담에서 안내합니다\.$/, t: {
      en: '{n} products · final price confirmed by our staff', zh: '共 {n} 个产品 · 最终价格由专员确认',
      'zh-TW': '共 {n} 個產品 · 最終價格由專員確認', ja: '全 {n} 商品 · 確定料金は担当者がご案内します',
      ru: 'Всего {n} · окончательную цену подтверждает наш сотрудник', es: '{n} productos · precio final confirmado por nuestro equipo',
      vi: '{n} sản phẩm · giá cuối cùng do nhân viên xác nhận', th: '{n} สินค้า · ยืนยันราคาสุดท้ายโดยเจ้าหน้าที่',
      id: '{n} produk · harga akhir dikonfirmasi staf kami', fr: '{n} produits · prix final confirmé par notre équipe',
      ar: '{n} منتج · يؤكد فريقنا السعر النهائي' } },
    { re: /^(\d+)\s*일\s*·\s*(\d+)\s*박$/, t: {
      en: '{d} days · {n} nights', zh: '{d} 天 · {n} 晚', 'zh-TW': '{d} 天 · {n} 晚', ja: '{d}日 · {n}泊', ru: '{d} дн. · {n} ноч.',
      es: '{d} días · {n} noches', vi: '{d} ngày · {n} đêm', th: '{d} วัน · {n} คืน', id: '{d} hari · {n} malam',
      fr: '{d} jours · {n} nuits', ar: '{d} يوم · {n} ليلة' } },
    { re: /^([\d,]+)개 상품 · 실제 확정 요금은 상담에서 안내합니다\.$/, t: {
      en: '{n} products · final price confirmed by our staff', zh: '{n} 个商品 · 最终价格由专员确认',
      'zh-TW': '{n} 個商品 · 最終價格由專員確認', ja: '{n}商品 · 確定料金は担当者がご案内します',
      ru: '{n} товаров · окончательную цену подтверждает наш сотрудник', es: '{n} productos · precio final confirmado por nuestro equipo',
      vi: '{n} sản phẩm · giá cuối cùng do nhân viên xác nhận', th: '{n} สินค้า · ยืนยันราคาสุดท้ายโดยเจ้าหน้าที่',
      id: '{n} produk · harga akhir dikonfirmasi staf kami', fr: '{n} produits · prix final confirmé par notre équipe',
      ar: '{n} منتج · يؤكد فريقنا السعر النهائي', hi: '{n} उत्पाद · अंतिम मूल्य हमारा स्टाफ़ पुष्टि करता है' } },
    { re: /^(\d+)\s*일$/, t: {
      en: '{n} days', zh: '{n} 天', 'zh-TW': '{n} 天', ja: '{n}日', ru: '{n} дн.', es: '{n} días',
      vi: '{n} ngày', th: '{n} วัน', id: '{n} hari', fr: '{n} jours', ar: '{n} يوم' } },
    { re: /^(\d+)\s*박$/, t: {
      en: '{n} nights', zh: '{n} 晚', 'zh-TW': '{n} 晚', ja: '{n}泊', ru: '{n} ноч.', es: '{n} noches',
      vi: '{n} đêm', th: '{n} คืน', id: '{n} malam', fr: '{n} nuits', ar: '{n} ليلة' } },
    { re: /^(\d+)\s*명$/, t: {
      en: '{n} pax', zh: '{n} 人', 'zh-TW': '{n} 人', ja: '{n}名', ru: '{n} чел.', es: '{n} pers.',
      vi: '{n} khách', th: '{n} ท่าน', id: '{n} orang', fr: '{n} pers.', ar: '{n} مسافر' } },
    { re: /^(\d+)\s*개$/, t: {
      en: '{n}', zh: '{n} 个', 'zh-TW': '{n} 個', ja: '{n}件', ru: '{n}', es: '{n}',
      vi: '{n}', th: '{n} รายการ', id: '{n}', fr: '{n}', ar: '{n}' } },
    { re: /^(\d+)\s*건$/, t: {
      en: '{n}', zh: '{n} 件', 'zh-TW': '{n} 件', ja: '{n}件', ru: '{n}', es: '{n}',
      vi: '{n}', th: '{n} รายการ', id: '{n}', fr: '{n}', ar: '{n}' } },
    { re: /^(\d+)\s*만$/, f: function (m) { return '₩' + (parseInt(m[1], 10) * 10000).toLocaleString('en-US'); } },
    /* 항공 조회 결과: "12편", "2회 경유", "2시간 30분" */
    { re: /^(\d+)\s*편$/, t: {
      en: '{n} flights', zh: '{n} 个航班', 'zh-TW': '{n} 個航班', ja: '{n}便', ru: '{n} рейсов',
      es: '{n} vuelos', vi: '{n} chuyến bay', th: '{n} เที่ยวบิน', id: '{n} penerbangan',
      fr: '{n} vols', ar: '{n} رحلات', hi: '{n} फ्लाइट' } },
    { re: /^(\d+)\s*회 경유$/, t: {
      en: '{n} stops', zh: '经停 {n} 次', 'zh-TW': '轉機 {n} 次', ja: '{n}回乗継', ru: '{n} пересадки',
      es: '{n} escalas', vi: '{n} điểm dừng', th: 'แวะ {n} ครั้ง', id: '{n} transit',
      fr: '{n} escales', ar: '{n} توقف', hi: '{n} स्टॉप' } },
    { re: /^(\d+)\s*시간\s*(\d+)\s*분$/, t: {
      en: '{h}h {m}m', zh: '{h}小时{m}分', 'zh-TW': '{h}小時{m}分', ja: '{h}時間{m}分', ru: '{h} ч {m} мин',
      es: '{h} h {m} min', vi: '{h} giờ {m} phút', th: '{h} ชม. {m} น.', id: '{h} j {m} mnt',
      fr: '{h} h {m} min', ar: '{h} س {m} د', hi: '{h} घं {m} मि' } },
    { re: /^(\d+)\s*시간$/, t: {
      en: '{h}h', zh: '{h}小时', 'zh-TW': '{h}小時', ja: '{h}時間', ru: '{h} ч',
      es: '{h} h', vi: '{h} giờ', th: '{h} ชม.', id: '{h} j', fr: '{h} h', ar: '{h} س', hi: '{h} घं' } }
  ];

  function translate(text) {
    if (lang === 'ko') return null;
    var key = norm(text);
    if (!key) return null;
    var row = D[key];
    /* 2026-12-17 — 사전에 그 언어가 없으면 영어로 (그리스어·히브리어 등) */
    if (row && (row[lang] || row.en)) return row[lang] || row.en;
    // "상품명 · 담당자가 확인 후 연락드립니다."
    var m2 = /^(.+?)\s*·\s*담당자가 확인 후 연락드립니다\.$/.exec(key);
    if (m2) {
      var r2 = D['담당자가 확인 후 연락드립니다.'];
      if (r2 && r2[lang]) return m2[1] + ' · ' + r2[lang];
    }
    // "지역 · MTA-OB-GZ5" 처럼 지역명 + 상품코드
    var m = /^(.+?)\s*·\s*(MTA-[A-Z0-9-]+)$/.exec(key);
    if (m) {
      var r = D[norm(m[1])];
      if (r && r[lang]) return r[lang] + ' · ' + m[2];
    }
    // 실시간 환율 줄: "USD 1,312원 · JPY 8.19원 …" → "USD ₩1,312 · JPY ₩8.19 …"
    if (/^[A-Z]{3} [\d.,]+원( · [A-Z]{3} [\d.,]+원)+$/.test(key)) {
      return key.replace(/([A-Z]{3}) ([\d.,]+)원/g, '$1 ₩$2');
    }
    // "12/08 18:37 기준" → "12/08 18:37 (KST)"
    var md = /^(\d{2}\/\d{2} \d{2}:\d{2}) 기준$/.exec(key);
    if (md) return md[1] + ' (KST)';
    for (var i = 0; i < RULES.length; i++) {
      var rule = RULES[i];
      var mm = rule.re.exec(key);
      if (!mm) continue;
      if (rule.f) return rule.f(mm);
      var tpl = rule.t[lang];
      if (!tpl) return null;
      var out2 = tpl.replace(/\{d\}/g, mm[1] || '').replace(/\{n\}/g, (mm[2] || mm[1]) || '');
      if (/\{[hm]\}/.test(out2)) out2 = out2.replace(/\{h\}/g, mm[1] || '0').replace(/\{m\}/g, mm[2] || '0');
      return out2;
    }
    return null;
  }

  function setText(node, value) {
    var raw = node.nodeValue;
    var lead = (raw.match(/^\s*/) || [''])[0];
    var trail = (raw.match(/\s*$/) || [''])[0];
    /* <b>브랜드</b>에 조사가 붙은 조각("이 항공·호텔…")을 번역하면
       띄어쓰기 언어에서는 앞 단어와 붙어 버린다 — 앞이 요소면 한 칸 띄운다 */
    if (!lead && !NOSPACE[lang] && value && !/^\s/.test(value) &&
        node.previousSibling && node.previousSibling.nodeType === 1) lead = ' ';
    var next = lead + value + trail;
    if (next !== raw) node.nodeValue = next;
  }

  function applyText(node) {
    var raw = node.nodeValue;
    if (raw == null || !raw) return;
    var saved = ORIG_TEXT.get(node);
    if (lang === 'ko') {
      if (saved != null && node.nodeValue !== saved) node.nodeValue = saved;
      return;
    }
    /* 언어를 바꿔도 원문(한국어)을 기준으로 다시 번역한다.
       2026-12-18 — 예전에는 「한국어로 되돌린 뒤 다시 번역」해서 지나갈 때마다
       글자가 두 번 바뀌었고, 그 변경이 MutationObserver 에 잡혀 번역이 무한 반복됐습니다.
       이제는 원문에서 번역문을 만들어 「지금 글자와 다를 때만」 씁니다. */
    var base = (saved != null) ? saved : raw;
    if (!HANGUL.test(base)) {
      if (saved != null && node.nodeValue !== saved && !HANGUL.test(node.nodeValue)) node.nodeValue = saved;
      return;
    }
    var out = translate(base);
    if (out == null) return;
    if (saved == null) ORIG_TEXT.set(node, raw);
    setText(node, out);
  }

  function applyAttrs(el) {
    var saved = ORIG_ATTR.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var v = el.getAttribute && el.getAttribute(a);
      if (v == null || !v) continue;
      var base = (saved && saved[a] != null) ? saved[a] : v;
      if (lang === 'ko') {
        if (saved && saved[a] != null && v !== base) el.setAttribute(a, base);
        continue;
      }
      var out = translate(base);
      if (out == null) {
        if (saved && saved[a] != null && v !== base) el.setAttribute(a, base);
        continue;
      }
      if (!saved) { saved = {}; ORIG_ATTR.set(el, saved); }
      if (saved[a] == null) saved[a] = base;
      /* 같은 값으로 다시 쓰면 DOM 변경 기록만 쌓여 재번역 루프가 됩니다 */
      if (v !== out) el.setAttribute(a, out);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) applyAttrs(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 3) {
        if (n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) continue;
        applyText(n);
      } else if (n.nodeType === 1) {
        applyAttrs(n);
      }
    }
  }

  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      var de = document.documentElement;
      de.lang = langOf(lang).locale;
      /* 아랍어와 히브리어는 오른쪽에서 왼쪽으로 읽습니다 */
      de.dir = (lang === 'ar' || lang === 'he') ? 'rtl' : 'ltr';
      // 제목
      var t = document.title;
      if (lang === 'ko') {
        if (titleOrig && document.title !== titleOrig) document.title = titleOrig;
      } else {
        if (titleOrig == null) titleOrig = document.title;
        var tt = translate(titleOrig);
        if (tt) document.title = tt;
      }
      walk(document.body);
      paintMenu();
      quiet(200);          /* 이 패스가 쓴 글자는 스스로를 다시 부르지 않습니다 */
    } finally {
      applying = false;
    }
  }
  var titleOrig = null;

  /* 2026-12-18 — 무한 재렌더 차단.
     예전에는 DOM 이 바뀔 때마다(80ms) 번역을 다시 하고, 그 끝에 사이트의
     MM_I18N_RERENDER()(여행 폴더·히어로·칩 innerHTML 재작성)까지 불렀습니다.
     그 재작성이 다시 MutationObserver 에 걸려 → 재번역 → 또 재작성 … 초당 12회씩
     첫 화면이 파괴/재생성되었습니다(화면 떨림 + 클릭이 사라짐).
     이제 자동 패스는 「번역 입히기」만 하고, 다시 그리기는 언어를 바꿀 때만 합니다. */
  var quietUntil = 0;
  function quiet(ms) { var t = Date.now() + (ms == null ? 180 : ms); if (t > quietUntil) quietUntil = t; }

  function schedule(ms) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      timer = null;
      applyAll();
    }, ms == null ? 60 : ms);
  }

  /* ---- 헤더 언어 메뉴 ------------------------------------------------------ */
  function paintMenu() {
    var menu = document.getElementById('mmLangMenu');
    var label = document.getElementById('mmLangLabel');
    var cur = langOf(lang);
    if (label && label.textContent !== cur.short) label.textContent = cur.short;
    if (!menu) return;
    if (!menu.children.length) {
      menu.innerHTML = LANGS.map(function (l) {
        return '<button type="button" role="menuitem" data-lang="' + l.code + '">' +
          '<span>' + l.label + '</span><span class="code">' + l.short + '</span></button>';
      }).join('');
    }
    Array.prototype.forEach.call(menu.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
      var ac = on ? 'true' : 'false';
      if (b.getAttribute('aria-checked') !== ac) b.setAttribute('aria-checked', ac);
    });
  }

  function setLang(code, opts) {
    code = canonical(code) || 'ko';
    var changed = (code !== lang);
    lang = code;
    try { localStorage.setItem('mm_lang', code); } catch (e) { /* private mode */ }
    /* 동적으로 그리는 부분(바로가기 칩·지상 서비스·범위 탭)은 언어가 바뀔 때만 다시 그립니다 */
    if (changed) {
      quiet(500);
      try { if (window.MM_I18N_RERENDER) window.MM_I18N_RERENDER(); } catch (e) { }
    }
    applyAll();
    if (!opts || !opts.silent) {
      // 사이트 자체 setLang이 다시 그리는 화면까지 따라가기 위해 한 번 더
      setTimeout(applyAll, 120);
      setTimeout(applyAll, 480);
    }
  }

  function openMenu() {
    var menu = document.getElementById('mmLangMenu');
    var btn = document.getElementById('mmLangBtn');
    if (!menu || !btn) return;
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    paintMenu();
    var r = btn.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = Math.min(vw - 16, 392);
    var left = (lang === 'ar' || lang === 'he') ? Math.min(Math.max(8, r.left), vw - w - 8)
                               : Math.min(Math.max(8, r.right - w), vw - w - 8);
    var h = menu.scrollHeight || 320;
    var top = r.bottom + 8;
    if (top + h > vh - 8) top = Math.max(8, r.top - 8 - Math.min(h, vh - 24));
    menu.style.position = 'fixed';
    menu.style.width = w + 'px';
    menu.style.left = left + 'px';
    menu.style.right = 'auto';
    menu.style.top = top + 'px';
    menu.style.maxHeight = Math.min(vh - top - 8, 480) + 'px';
  }

  function closeMenu() {
    var menu = document.getElementById('mmLangMenu');
    var btn = document.getElementById('mmLangBtn');
    if (menu) menu.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-lang], #mmLangBtn') : null;
    if (el && el.id === 'mmLangBtn') {
      var menu = document.getElementById('mmLangMenu');
      if (!menu) return;
      if (menu.classList.contains('open')) closeMenu(); else openMenu();
      return;
    }
    if (el && el.getAttribute('data-lang')) {
      var code = el.getAttribute('data-lang');
      closeMenu();
      // 사이트의 setLang이 먼저 실행되도록 한 박자 뒤에 적용
      setTimeout(function () { setLang(code); }, 0);
      return;
    }
    if (!e.target.closest || !e.target.closest('#mmLangMenu, #mmLangBtn')) closeMenu();
  }, true);

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', function () {
    var m = document.getElementById('mmLangMenu');
    if (m && m.classList.contains('open')) openMenu();
  });

  /* ---- 처음 열 때 / 동적으로 그려지는 화면 --------------------------------- */
  function boot() {
    var saved = 'ko';
    try { saved = localStorage.getItem('mm_lang') || 'ko'; } catch (e) { }
    /* ?lang=zh 링크로 들어왔으면 그 언어가 저장값보다 우선한다 */
    var q = langFromQuery();
    if (q) {
      saved = q;
      try { localStorage.setItem('mm_lang', q); } catch (e) { }
    }
    lang = saved;
    if (lang !== 'ko') {
      /* ?lang=el 처럼 처음부터 다른 언어면, JS로 그린 칩도 그 언어로 다시 그립니다 */
      quiet(800);
      try { if (window.MM_I18N_RERENDER) window.MM_I18N_RERENDER(); } catch (e) { }
      applyAll();
      schedule(400);
      schedule(1200);
      schedule(2500);
    } else {
      paintMenu();
    }
    try {
      new MutationObserver(function () {
        if (applying) return;
        /* 방금 우리가 쓴 변경이면 바로는 다시 부르지 않고, 조용해진 뒤 한 번만 확인합니다.
           (확인 패스는 이미 번역된 글자를 건드리지 않으므로 거기서 멈춥니다) */
        if (Date.now() < quietUntil) { if (!timer) schedule(quietUntil - Date.now() + 120); return; }
        schedule(120);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MM_I18N = {
    v: '20261218a',
    langs: LANGS,
    lang: function () { return lang; },
    set: setLang,
    apply: applyAll,
    canonical: canonical
  };
})();
