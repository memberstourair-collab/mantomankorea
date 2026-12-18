/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-live.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  📺 엠라이브 (M-Live) · 엠튜브 — 라이브쇼핑 · 영상 상품 쇼핑관 (2026-12-19)
  · 멤버스투어(memberstourkorea.com) 상품 올리기에서 사업부 「엠라이브(M-Live)」로 올려
    최고관리자 승인을 받은 상품(products.region = 'live')을 Supabase 실데이터로 보여 줍니다.
    실제 live 상품이 아직 없으면 샘플 1~2종을 백업으로 보여 줍니다.
  · 유튜브 주소를 youtube.com/embed/{영상ID} 로만 바꿔 재생합니다(iframe).
    지원: youtube.com/watch?v= · youtu.be/ · youtube.com/shorts/ · youtube.com/live/ · youtube.com/embed/
  · 영상 바로 아래에 상품명 · 판매가(특가 배지) · 「바로 예약」(bookingForm) · 「장바구니 담기」(mta-book.js) 버튼.
  · 13개 국어: 이 파일이 MM_I18N_DATA 에 문구를 보태고, mm-i18n.js 가 화면 언어에 맞춰 번역합니다.
  · 무한 재렌더 금지: mmHTML(같은 HTML 이면 쓰지 않음)로만 그리고, MutationObserver 로 다시 그리지 않습니다.
*/
(function () {
  'use strict';
  var V = '20261219a';
  if (window.MM_LIVE && window.MM_LIVE.v === V) return;

  var SEC_ID = 'mlive';
  var EMBED = 'https://www.youtube.com/embed/';
  var YT_ID = /^[A-Za-z0-9_-]{11}$/;

  /* ------------------------------------------------------------ i18n 사전 보태기
     mm-i18n.js 는 window.MM_I18N_DATA(한국어 원문 → 언어별 번역)를 그대로 읽습니다. */
  var D = window.MM_I18N_DATA = window.MM_I18N_DATA || {};
  function addI18n(ko, o) { if (!D[ko]) D[ko] = o; }
  addI18n('📺 엠라이브 (M-Live) · 엠튜브', { en: '📺 M-Live · M-Tube', zh: '📺 M-Live · M-Tube', 'zh-TW': '📺 M-Live · M-Tube', ja: '📺 M-Live · M-Tube', ru: '📺 M-Live · M-Tube', es: '📺 M-Live · M-Tube', vi: '📺 M-Live · M-Tube', th: '📺 M-Live · M-Tube', id: '📺 M-Live · M-Tube', fr: '📺 M-Live · M-Tube', ar: '📺 M-Live · M-Tube', hi: '📺 M-Live · M-Tube' });
  addI18n('엠라이브 (M-Live) · 엠튜브', { en: 'M-Live · M-Tube', zh: 'M-Live · M-Tube', 'zh-TW': 'M-Live · M-Tube', ja: 'M-Live · M-Tube', ru: 'M-Live · M-Tube', es: 'M-Live · M-Tube', vi: 'M-Live · M-Tube', th: 'M-Live · M-Tube', id: 'M-Live · M-Tube', fr: 'M-Live · M-Tube', ar: 'M-Live · M-Tube', hi: 'M-Live · M-Tube' });
  addI18n('📺 엠라이브 (M-Live) · 엠튜브 쇼핑관 열기', { en: 'Open the M-Live · M-Tube live shop', zh: '打开 M-Live · M-Tube 直播间', 'zh-TW': '開啟 M-Live · M-Tube 直播館', ja: 'M-Live · M-Tube ライブショップを開く', ru: 'Открыть лайв-магазин M-Live · M-Tube', es: 'Abrir la tienda en directo M-Live · M-Tube', vi: 'Mở gian hàng live M-Live · M-Tube', th: 'เปิดร้านไลฟ์ M-Live · M-Tube', id: 'Buka toko live M-Live · M-Tube', fr: 'Ouvrir la boutique live M-Live · M-Tube', ar: 'افتح متجر البث M-Live · M-Tube', hi: 'M-Live · M-Tube लाइव शॉप खोलें' });
  addI18n('라이브쇼핑 영상 보고 그 자리에서 바로 예약 · 장바구니 담기', {
    en: 'Watch live-shopping videos and book or add to your basket right there',
    zh: '观看直播购物视频，当场预订或加入购物车',
    'zh-TW': '觀看直播購物影片，當場預訂或加入購物車',
    ja: 'ライブショッピング動画を見て、その場で予約・カート追加',
    ru: 'Смотрите видео прямых продаж и сразу бронируйте или добавляйте в корзину',
    es: 'Mira los vídeos de compra en directo y reserva o añade a la cesta al instante',
    vi: 'Xem video livestream mua sắm và đặt ngay hoặc thêm vào giỏ',
    th: 'ดูวิดีโอไลฟ์ช้อปปิ้ง แล้วจองหรือเพิ่มลงตะกร้าได้ทันที',
    id: 'Tonton video live shopping lalu pesan atau tambahkan ke keranjang saat itu juga',
    fr: 'Regardez les vidéos de live shopping et réservez ou ajoutez au panier sur-le-champ',
    ar: 'شاهد فيديوهات البث التسويقي المباشر واحجز أو أضف إلى السلة فوراً',
    hi: 'लाइव शॉपिंग वीडियो देखें और वहीं से बुक करें या बास्केट में जोड़ें'
  });
  addI18n('쇼핑관 열기', { en: 'Open the live shop', zh: '打开直播馆', 'zh-TW': '開啟直播館', ja: 'ライブショップを開く', ru: 'Открыть лайв-магазин', es: 'Abrir la tienda en directo', vi: 'Mở gian hàng live', th: 'เปิดร้านไลฟ์', id: 'Buka toko live', fr: 'Ouvrir la boutique live', ar: 'افتح متجر البث', hi: 'लाइव शॉप खोलें' });
  addI18n('바로 예약', { en: 'Book now', zh: '立即预订', 'zh-TW': '立即預訂', ja: '今すぐ予約', ru: 'Забронировать', es: 'Reservar ya', vi: 'Đặt ngay', th: 'จองเลย', id: 'Pesan sekarang', fr: 'Réserver', ar: 'احجز الآن', hi: 'अभी बुक करें' });
  addI18n('샘플', { en: 'Sample', zh: '示例', 'zh-TW': '範例', ja: 'サンプル', ru: 'Пример', es: 'Ejemplo', vi: 'Mẫu', th: 'ตัวอย่าง', id: 'Contoh', fr: 'Exemple', ar: 'نموذج', hi: 'नमूना' });
  addI18n('라이브 특가', { en: 'Live deal', zh: '直播特价', 'zh-TW': '直播特價', ja: 'ライブ特価', ru: 'Лайв-цена', es: 'Oferta en directo', vi: 'Ưu đãi live', th: 'ดีลไลฟ์', id: 'Promo live', fr: 'Offre live', ar: 'عرض مباشر', hi: 'लाइव डील' });
  addI18n('샘플 상품', { en: 'Sample product', zh: '示例商品', 'zh-TW': '範例商品', ja: 'サンプル商品', ru: 'Пример товара', es: 'Producto de ejemplo', vi: 'Sản phẩm mẫu', th: 'สินค้าตัวอย่าง', id: 'Produk contoh', fr: 'Produit exemple', ar: 'منتج تجريبي', hi: 'नमूना उत्पाद' });
  addI18n('실제 엠라이브 상품이 승인되면 이 자리에 자동으로 올라옵니다.', {
    en: 'Approved M-Live products appear here automatically.',
    zh: '审核通过的 M-Live 商品会自动显示在这里。',
    'zh-TW': '審核通過的 M-Live 商品會自動顯示在這裡。',
    ja: '承認された M-Live 商品がここに自動で表示されます。',
    ru: 'Одобренные товары M-Live появятся здесь автоматически.',
    es: 'Los productos M-Live aprobados aparecen aquí automáticamente.',
    vi: 'Sản phẩm M-Live đã được duyệt sẽ tự động hiển thị tại đây.',
    th: 'สินค้า M-Live ที่ได้รับอนุมัติจะแสดงที่นี่โดยอัตโนมัติ',
    id: 'Produk M-Live yang disetujui akan tampil di sini secara otomatis.',
    fr: 'Les produits M-Live approuvés s’affichent ici automatiquement.',
    ar: 'تظهر منتجات M-Live المعتمدة هنا تلقائياً.',
    hi: 'स्वीकृत M-Live उत्पाद यहाँ अपने-आप दिखाई देंगे।'
  });
  addI18n('라이브쇼핑 영상 · 바로 예약 · 장바구니', {
    en: 'Live shopping videos · Book now · Basket',
    zh: '直播购物视频 · 立即预订 · 购物车',
    'zh-TW': '直播購物影片 · 立即預訂 · 購物車',
    ja: 'ライブショッピング動画・今すぐ予約・カート',
    ru: 'Видео прямых продаж · бронь · корзина',
    es: 'Vídeos de compra en directo · reserva · cesta',
    vi: 'Video livestream · đặt ngay · giỏ hàng',
    th: 'วิดีโอไลฟ์ช้อปปิ้ง · จองเลย · ตะกร้า',
    id: 'Video live shopping · pesan · keranjang',
    fr: 'Vidéos live shopping · réserver · panier',
    ar: 'فيديوهات البث التسويقي · احجز · السلة',
    hi: 'लाइव शॉपिंग वीडियो · बुक · बास्केट'
  });
  addI18n('엠라이브 · 엠튜브 영상 상품', {
    en: 'M-Live · M-Tube video products',
    zh: 'M-Live · M-Tube 视频商品',
    'zh-TW': 'M-Live · M-Tube 影片商品',
    ja: 'M-Live · M-Tube 動画商品',
    ru: 'Видеотовары M-Live · M-Tube',
    es: 'Productos en vídeo M-Live · M-Tube',
    vi: 'Sản phẩm video M-Live · M-Tube',
    th: 'สินค้าวิดีโอ M-Live · M-Tube',
    id: 'Produk video M-Live · M-Tube',
    fr: 'Produits vidéo M-Live · M-Tube',
    ar: 'منتجات فيديو M-Live · M-Tube',
    hi: 'M-Live · M-Tube वीडियो उत्पाद'
  });

  /* --------------------------------------------------------------- CSS */
  var CSS = ''
    + '#mlive{padding:22px 0 10px;background:linear-gradient(180deg,#F2FAF8 0%,#FFFFFF 46%)}'
    + '.mlv-bar-wrap{padding:12px 0 0}'
    + '.mlv-bar{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:18px;text-align:start;text-decoration:none;color:#FFF6DC;border:1px solid rgba(255,255,255,.18);'
    + 'background:radial-gradient(480px 180px at 92% -30%,rgba(230,180,60,.42),transparent 70%),linear-gradient(105deg,#0B1F36 0%,#123D52 48%,#0F5C66 80%,#12808A 100%);'
    + 'box-shadow:0 14px 30px -18px rgba(6,40,60,.85);transition:transform .16s,box-shadow .16s;box-sizing:border-box}'
    + '.mlv-bar:hover{transform:translateY(-1px);box-shadow:0 18px 34px -16px rgba(6,40,60,.9)}'
    + '.mlv-bar:active{transform:scale(.996)}'
    + '.mlv-bar-ic{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:14px;font-size:21px;line-height:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.2)}'
    + '.mlv-bar-tx{display:flex;flex-direction:column;min-width:0;line-height:1.3}'
    + '.mlv-bar-tx b{font-size:14.5px;font-weight:800;letter-spacing:-.02em;color:#fff;word-break:keep-all}'
    + '.mlv-bar-tx small{font-size:11.5px;font-weight:600;color:#F1DCA8;margin-top:3px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:keep-all}'
    + '.mlv-bar-go{margin-inline-start:auto;flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 12px;border-radius:999px;background:#fff;color:#0B4F62;font-size:11.5px;font-weight:800;white-space:nowrap}'
    + '.mlv-bar-go::after{content:\'→\';font-size:12px}'
    + 'html[dir="rtl"] .mlv-bar-go::after{content:\'←\'}'
    + '@media (min-width:900px){.mlv-bar{padding:14px 18px;gap:15px}.mlv-bar-ic{width:48px;height:48px;flex-basis:48px;font-size:24px}.mlv-bar-tx b{font-size:16px}.mlv-bar-tx small{font-size:12.5px;-webkit-line-clamp:1}.mlv-bar-go{height:36px;padding:0 16px;font-size:12.5px}}'
    + '.mlv-head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 14px}'
    + '.mlv-head h2{margin:0;font-size:clamp(19px,4.6vw,26px);line-height:1.25;letter-spacing:-.03em;color:#0D2E2C;font-weight:800;word-break:keep-all}'
    + '.mlv-head p{margin:6px 0 0;font-size:12.5px;line-height:1.5;color:#5D7875;word-break:keep-all}'
    + '.mlv-count{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:800;color:#5C7A77;letter-spacing:.02em}'
    + '.mlv-live{display:inline-flex;align-items:center;gap:5px;background:#E4002B;color:#fff;font-weight:800;font-size:10px;letter-spacing:.08em;padding:4px 8px;border-radius:6px;line-height:1}'
    + '.mlv-live::before{content:\'\';width:6px;height:6px;border-radius:50%;background:#fff;display:inline-block}'
    + '.mlv-grid{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}'
    + '@media (min-width:860px){.mlv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    + '.mlv-card{background:#fff;border:1px solid #D9EEEA;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px -30px rgba(8,54,52,.55);display:flex;flex-direction:column;min-width:0}'
    + '.mlv-video{position:relative;width:100%;aspect-ratio:16/9;background:#0A2422;overflow:hidden}'
    + '.mlv-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}'
    + '.mlv-poster{position:absolute;inset:0}'
    + '.mlv-poster img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92}'
    + '.mlv-play{position:absolute;inset:0;margin:auto;width:58px;height:58px;border-radius:50%;background:rgba(10,36,34,.72);color:#fff;display:grid;place-items:center;font-size:22px;padding-left:4px;box-sizing:border-box;border:2px solid rgba(255,255,255,.7)}'
    + '.mlv-body{padding:14px 15px 16px;display:flex;flex-direction:column;gap:8px;min-width:0}'
    + '.mlv-tags{display:flex;align-items:center;gap:6px;flex-wrap:wrap}'
    + '.mlv-badge{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:-.01em;color:#7A5600;background:#FFF4D2;border:1px solid #F0DA9C;border-radius:999px;padding:3px 9px;line-height:1.3}'
    + '.mlv-badge.sample{color:#0B5B62;background:#E9F7F5;border-color:#B7E3DD}'
    + '.mlv-name{margin:0;font-size:16.5px;line-height:1.32;font-weight:800;letter-spacing:-.025em;color:#0D2E2C;word-break:keep-all}'
    + '.mlv-sum{margin:0;font-size:12.5px;line-height:1.55;color:#59726F;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.mlv-pricerow{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin-top:2px}'
    + '.mlv-pricerow small{font-size:11.5px;font-weight:700;color:#7A9390}'
    + '.mlv-pricerow b{font-size:22px;font-weight:800;letter-spacing:-.03em;color:#0A6F69;line-height:1.1}'
    + '.mlv-pricerow span{font-size:12px;font-weight:700;color:#4C6A67}'
    + '.mlv-pricerow .mlv-tbd{font-size:13px;font-weight:800;color:#7A9390}'
    + '.mlv-cta{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:4px}'
    + '.mlv-cta .btn,.mlv-cta .mbk-add{height:48px;min-height:48px;width:100%;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:14px;font-size:13px;font-weight:800;padding:0 6px;box-sizing:border-box;letter-spacing:-.02em;line-height:1.25;gap:4px;white-space:normal;word-break:keep-all}'
    + '.mlv-cta .btn.btn-primary{border:0;background:linear-gradient(135deg,#12A89B,#0D9488);color:#fff;box-shadow:0 10px 22px -12px rgba(13,148,136,.9)}'
    + '.mlv-cta .mbk-add{background:#F4FBF9;border:1.5px solid #B9E3DC;color:#077C79}'
    + '.mlv-cta .mbk-add.on{background:#E2F5F2;border-color:#8FD5CC}'
    + '.mlv-note{margin:12px 0 0;font-size:11.5px;line-height:1.5;color:#6B8582;word-break:keep-all}'
    + '.mlv-note b{color:#0B5B62}';

  /* ------------------------------------------------ 샘플 (실데이터 없을 때 백업 1~2종)
     영상은 한국관광공사(VISITKOREA) 공식 유튜브 채널의 공개 홍보 영상입니다. */
  var SAMPLES = [
    {
      code: 'MTA-LV-SAMPLE1', region: 'live', days: 1, nights: 0, price: 99000,
      ko: '서울 고궁·북촌·한강 데이투어', en: 'Seoul Palace · Bukchon · Han River Day Tour',
      photo: 'images/dom-seoul-day.webp', badge: '라이브 특가', min: 2,
      sum: '경복궁과 북촌 한옥마을, 남산과 한강 야경까지 하루에 담는 서울 시티 데이투어 — 라이브 영상으로 먼저 만나 보세요.',
      sumEn: 'Gyeongbokgung, Bukchon hanok alleys, Namsan and a Han River night cruise in one day — preview it in the live video.',
      videoUrl: 'https://www.youtube.com/watch?v=3P1CnWI62Ik',
      _liveSample: true
    },
    {
      code: 'MTA-LV-SAMPLE2', region: 'live', days: 1, nights: 0, price: 129000,
      ko: 'K-컬처 입문 — 서울 K-콘텐츠 투어', en: 'Unlock Korea: K-Contents Tour in Seoul',
      photo: 'images/hero-seoul.webp', badge: '라이브 특가', min: 2,
      sum: 'K-POP·K-드라마의 현장을 따라 서울을 도는 K-콘텐츠 입문 코스 — 엠튜브 영상으로 분위기를 먼저 확인하세요.',
      sumEn: 'An introductory K-Contents route across Seoul — follow K-pop and K-drama locations, previewed in the M-Tube video.',
      videoUrl: 'https://www.youtube.com/watch?v=Iql8-hisun0',
      _liveSample: true
    }
  ];

  /* ---------------------------------------------------------- YouTube 도우미 */
  function ytId(url) {
    var s = String(url || '').trim();
    if (!s) return '';
    if (YT_ID.test(s)) return s;
    var m = s.match(/(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
    return m ? m[1] : '';
  }
  function embedUrl(id) {
    return EMBED + encodeURIComponent(id) + '?rel=0&modestbranding=1&playsinline=1';
  }

  /* ---------------------------------------------------------------- 데이터 */
  function ensureSamples() {
    var P = window.PRODUCTS;
    if (!P || !P.push) return;
    for (var i = 0; i < SAMPLES.length; i++) {
      var s = SAMPLES[i], has = false;
      for (var j = 0; j < P.length; j++) { if (P[j] && P[j].code === s.code) { has = true; break; } }
      if (!has) P.push(s);
    }
  }
  function dbLive() {
    var P = window.PRODUCTS || [], out = [];
    for (var i = 0; i < P.length; i++) if (P[i] && P[i].region === 'live' && !P[i]._liveSample) out.push(P[i]);
    return out;
  }
  function items() {
    var d = dbLive();
    return d.length ? d : SAMPLES.slice();
  }

  /* ---------------------------------------------------------------- 그리기 */
  function esc2(s) {
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  function curLang() {
    try { if (window.MM_I18N && window.MM_I18N.lang) { var l = window.MM_I18N.lang(); if (l) return l; } } catch (e) { }
    return (typeof window.lang === 'string' && window.lang) ? window.lang : 'ko';
  }
  function nmOf(p) {
    var l = curLang();
    if (p && p[l]) return p[l];
    if (l !== 'ko' && p && p.en) return p.en;
    try { if (window.pName) return pName(p); } catch (e) { }
    return (p && (p.ko || p.en || p.code)) || '';
  }
  function sumOf(p) {
    var l = curLang();
    if (l !== 'ko' && p && (p.sumEn || p.summary_en)) return p.sumEn || p.summary_en;
    if (p && (p.sum || p.sumEn)) return p.sum || p.sumEn;
    try { if (window.pSum) return pSum(p); } catch (e) { }
    return '';
  }
  function moneyOf(n) { try { return window.money ? money(n) : Number(n || 0).toLocaleString('ko-KR'); } catch (e) { return String(n); } }
  function isOpen() {
    var s = document.getElementById(SEC_ID);
    return !!(s && s.classList.contains('mm-force-show'));
  }

  function videoHTML(it) {
    var id = ytId(it.videoUrl);
    var nm = nmOf(it);
    if (id && isOpen()) {
      return '<iframe src="' + embedUrl(id) + '" title="' + esc2(nm) + '" loading="eager"'
        + ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"'
        + ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    }
    var photo = it.photo || 'images/hero-seoul.webp';
    return '<div class="mlv-poster"><img src="' + esc2(photo) + '" alt="" loading="lazy">' + (id ? '<span class="mlv-play" aria-hidden="true">▶</span>' : '') + '</div>';
  }

  function cartBtn(it, nm) {
    var price = Number(it.price) > 0 ? Number(it.price) : null;
    var payload = { cat: 'tour', code: it.code, title: nm, sub: 'M-Live', price: price, pax: 1, qty: 1 };
    if (window.MTA_BOOK && typeof window.MTA_BOOK.addBtn === 'function') {
      try { return window.MTA_BOOK.addBtn(payload); } catch (e) { /* fallthrough */ }
    }
    return '<button type="button" class="mbk-add" data-mbk-add="' + encodeURIComponent(JSON.stringify(payload)) + '">🛒 내 예약에 담기</button>';
  }

  function cardHTML(it) {
    var nm = nmOf(it);
    var sm = sumOf(it);
    var price = Number(it.price) || 0;
    var tags = '<span class="mlv-live">LIVE</span>';
    if (it.badge) tags += '<span class="mlv-badge">' + esc2(it.badge) + '</span>';
    if (it._liveSample) tags += '<span class="mlv-badge sample">샘플</span>';
    var priceHtml = price > 0
      ? '<small>1인 기준</small><b>' + moneyOf(price) + '</b><span>원~</span>'
      : '<b class="mlv-tbd">' + esc2(typeof window.priceTbdText === 'function' ? window.priceTbdText() : '가격 미정 · 상담 안내') + '</b>';
    return '<article class="mlv-card" data-code="' + esc2(it.code) + '">'
      + '<div class="mlv-video">' + videoHTML(it) + '</div>'
      + '<div class="mlv-body">'
      + '<div class="mlv-tags">' + tags + '</div>'
      + '<h3 class="mlv-name">' + esc2(nm) + '</h3>'
      + (sm ? '<p class="mlv-sum">' + esc2(sm) + '</p>' : '')
      + '<div class="mlv-pricerow">' + priceHtml + '</div>'
      + '<div class="mlv-cta">'
      + '<button type="button" class="btn btn-primary mlv-book" data-act="book" data-code="' + esc2(it.code) + '">바로 예약</button>'
      + cartBtn(it, nm)
      + '</div></div></article>';
  }

  var lastHtml = '';
  function render() {
    var host = document.getElementById('mliveWrap');
    if (!host) return false;
    ensureSamples();
    var list = items();
    var isSample = !dbLive().length;
    var html = '<div class="mlv-head"><div><h2 id="mliveTitle">📺 엠라이브 (M-Live) · 엠튜브</h2>'
      + '<p>라이브쇼핑 영상 보고 그 자리에서 바로 예약 · 장바구니 담기</p></div>'
      + '<span class="mlv-count"><span class="mlv-live">LIVE</span>' + list.length + '</span></div>'
      + '<div class="mlv-grid" id="mliveGrid">' + list.map(cardHTML).join('') + '</div>'
      + (isSample ? '<p class="mlv-note"><b>샘플 상품</b> <span>실제 엠라이브 상품이 승인되면 이 자리에 자동으로 올라옵니다.</span></p>' : '');
    if (html === lastHtml && host.innerHTML === html) return false;
    if (typeof window.mmHTML === 'function') {
      var changed = window.mmHTML(host, html);
      lastHtml = html;
      if (!changed) return false;
    } else {
      host.innerHTML = html;
      lastHtml = html;
    }
    /* 화면 언어가 한국어가 아니면 mm-i18n.js 번역을 바로 한 번 입혀 둡니다 */
    try {
      if (window.MM_I18N && window.MM_I18N.lang && window.MM_I18N.lang() !== 'ko' && window.MM_I18N.apply) {
        setTimeout(function () { try { window.MM_I18N.apply(); } catch (e) { } }, 40);
      }
    } catch (e) { }
    return true;
  }

  function open() {
    var s = document.getElementById(SEC_ID);
    if (!s) return;
    s.classList.add('mm-force-show');
    render();
    try { if (history.replaceState) history.replaceState(null, '', '#' + SEC_ID); } catch (e) { }
    setTimeout(function () { try { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { s.scrollIntoView(); } }, 40);
  }

  /* ---------------------------------------------------------------- 연결 */
  function boot() {
    if (!document.getElementById('mlvCss')) {
      var st = document.createElement('style'); st.id = 'mlvCss'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    ensureSamples();
    render();

    /* 홈 배너 · 어디서든 [data-mlive-open] */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-mlive-open]') : null;
      if (!t) return;
      e.preventDefault();
      open();
    });

    /* #mlive 해시로 들어오면 열어 줍니다 */
    window.addEventListener('hashchange', function () {
      if (String(location.hash || '') === '#' + SEC_ID) {
        var s = document.getElementById(SEC_ID);
        if (s) { s.classList.add('mm-force-show'); render(); }
        setTimeout(function () { var s2 = document.getElementById(SEC_ID); if (s2) { try { s2.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } } }, 60);
      }
    });

    /* ☰ 메뉴의 data-mmmn-go="#mlive" 는 window.MM_REVEAL 을 거칩니다 → 감싸서 영상(iframe)을 붙입니다 */
    try {
      var prevReveal = window.MM_REVEAL;
      if (typeof prevReveal === 'function') {
        window.MM_REVEAL = function (hash) {
          var el = prevReveal(hash);
          if (String(hash || '') === '#' + SEC_ID && el) setTimeout(function () { try { render(); } catch (e) { } }, 30);
          return el;
        };
      }
    } catch (e) { }

    /* 언어가 바뀌면(mm-i18n → MM_I18N_RERENDER) 이 영역도 다시 그립니다 */
    try {
      var prevRe = window.MM_I18N_RERENDER;
      window.MM_I18N_RERENDER = function () {
        try { if (typeof prevRe === 'function') prevRe(); } catch (e) { }
        try { render(); } catch (e) { }
      };
    } catch (e) { }

    if (String(location.hash || '') === '#' + SEC_ID) setTimeout(open, 160);
  }

  window.MM_LIVE = {
    v: V,
    render: render,
    open: open,
    items: items,
    ytId: ytId,
    embedUrl: embedUrl,
    samples: SAMPLES
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
