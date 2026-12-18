/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-live.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  📺 엠라이브 (M-Live) · 엠튜브 — 라이브쇼핑 · 영상 상품 쇼핑관 (2026-12-19)
  · 멤버스투어(memberstourkorea.com) 상품 올리기에서 사업부 「엠라이브(M-Live)」로 올려
    최고관리자 승인을 받은 상품(products.region = 'live')을 Supabase 실데이터로 보여 줍니다.
    실제 live 상품이 아직 없으면 샘플 1~2종을 백업으로 보여 줍니다.
  · 영상 주소를 플랫폼별 embed 로 바꿔 재생합니다(iframe) — 유튜브 · 인스타그램 · 틱톡 (2026-12-19).
    - 유튜브: youtube.com/embed/{영상ID} (16:9) · watch?v= · youtu.be/ · shorts/ · live/ · embed/
    - 인스타그램: instagram.com/{reel|p|tv}/{CODE}/embed/ (9:16 세로) + 카드 안에 「인스타에서 보기」 새 탭 링크
    - 틱톡: tiktok.com/embed/v2/{영상ID} (9:16 세로) + 카드 안에 「틱톡에서 보기」 새 탭 링크
      단축 주소(vt.tiktok.com · vm.tiktok.com)는 숫자 ID 가 없어 상품 사진 + 재생 배지 + 「틱톡에서 영상 보기」 버튼으로 폴백
    - 일반 영상 파일(.mp4 · .mov · .webm) · Supabase Storage 공개 버킷(mlive-videos):
      HTML5 <video controls playsinline preload="metadata" poster="{상품사진}"> 로 사이트 안에서 바로 재생 (가로 16:9 / 세로 9:16 자동)
  · 영상 바로 아래에 상품명 · 판매가(특가 배지) · 「바로 예약」(bookingForm) · 「장바구니 담기」(mta-book.js) 버튼.
  · 13개 국어: 이 파일이 MM_I18N_DATA 에 문구를 보태고, mm-i18n.js 가 화면 언어에 맞춰 번역합니다.
  · 무한 재렌더 금지: mmHTML(같은 HTML 이면 쓰지 않음)로만 그리고, MutationObserver 로 다시 그리지 않습니다.
*/
(function () {
  'use strict';
  var V = '20261219c';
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
  addI18n('인스타에서 보기', {
    en: 'View on Instagram', zh: '在 Instagram 查看', 'zh-TW': '在 Instagram 檢視', ja: 'Instagram で見る',
    ru: 'Смотреть в Instagram', es: 'Ver en Instagram', vi: 'Xem trên Instagram', th: 'ดูบน Instagram',
    id: 'Lihat di Instagram', fr: 'Voir sur Instagram', ar: 'عرض على إنستغرام', hi: 'Instagram पर देखें'
  });
  addI18n('틱톡에서 보기', {
    en: 'View on TikTok', zh: '在 TikTok 查看', 'zh-TW': '在 TikTok 檢視', ja: 'TikTok で見る',
    ru: 'Смотреть в TikTok', es: 'Ver en TikTok', vi: 'Xem trên TikTok', th: 'ดูบน TikTok',
    id: 'Lihat di TikTok', fr: 'Voir sur TikTok', ar: 'عرض على تيك توك', hi: 'TikTok पर देखें'
  });
  addI18n('틱톡에서 영상 보기', {
    en: 'Watch on TikTok', zh: '在 TikTok 观看视频', 'zh-TW': '在 TikTok 觀看影片', ja: 'TikTok で動画を見る',
    ru: 'Смотреть видео в TikTok', es: 'Ver vídeo en TikTok', vi: 'Xem video trên TikTok', th: 'ดูวิดีโอบน TikTok',
    id: 'Tonton video di TikTok', fr: 'Voir la vidéo sur TikTok', ar: 'شاهد الفيديو على تيك توك', hi: 'TikTok पर वीडियो देखें'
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
    + '.mlv-video.mlv-vert{aspect-ratio:auto;background:radial-gradient(120% 80% at 50% 0%,#12454E 0%,#0A2422 72%);display:flex;align-items:center;justify-content:center}'
    + '.mlv-vert .mlv-vbox{position:relative;width:100%;max-width:340px;aspect-ratio:9/16;background:#000;overflow:hidden}'
    + '.mlv-vert .mlv-vbox iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}'
    + '.mlv-video.mlv-file{background:#000}'
    + '.mlv-video.mlv-file .mlv-vbox{position:absolute;inset:0;width:100%;height:100%;background:#000;overflow:hidden}'
    + '.mlv-video.mlv-file video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}'
    + '.mlv-video.mlv-file.mlv-vert{aspect-ratio:auto;background:radial-gradient(120% 80% at 50% 0%,#12454E 0%,#0A2422 72%);display:flex;align-items:center;justify-content:center}'
    + '.mlv-video.mlv-file.mlv-vert .mlv-vbox{position:relative;inset:auto;width:100%;max-width:340px;height:auto;aspect-ratio:9/16;background:#000}'
    + '.mlv-shortbtn{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);z-index:3;display:inline-flex;align-items:center;gap:6px;max-width:calc(100% - 28px);padding:11px 16px;border-radius:999px;background:#fff;color:#0B4F62;font-size:12.5px;font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 10px 24px -10px rgba(0,0,0,.65);letter-spacing:-.01em}'
    + '.mlv-shortbtn::before{content:\'▶\';font-size:10px;line-height:1}'
    + '.mlv-open{margin-inline-start:auto;display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;font-size:11px;font-weight:800;line-height:1.2;text-decoration:none;white-space:nowrap;color:#0B5B78;background:#EDF7FB;border:1px solid #C6E3EF}'
    + '.mlv-open::after{content:\'↗\';font-size:11px;line-height:1}'
    + '.mlv-open:hover{background:#E2F2F9}'
    + '.mlv-open.ig{color:#8A2B6B;background:#FCEFF7;border-color:#F1C7E2}'
    + '.mlv-open.tt{color:#0D2B33;background:#EEF4F5;border-color:#C6DBDF}'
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

  /* ------------------------------------- 영상 주소 도우미 — 유튜브 · 인스타그램 · 틱톡 */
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
  /* ------------------------------------- 직접 올린 영상 파일(.mp4/.mov/.webm) — HTML5 <video> 재생
     멤버스투어 상품 올리기에서 Supabase Storage 공개 버킷 mlive-videos 로 올린 영상(또는 .mp4/.mov/.webm 주소)은
     iframe 대신 <video controls playsinline preload="metadata" poster="{상품사진}"> 로 사이트 안에서 바로 재생합니다.
     · 세로 영상(9:16)은 메타데이터를 읽은 뒤 9:16 틀(max 340px)로, 가로 영상은 16:9 틀로 보여 줍니다 (아래 loadedmetadata 리스너). */
  var FILE_EXT = /\.(mp4|mov|webm)$/i;
  var FILE_MIME = { mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm' };
  function fileInfo(url) {
    var s = String(url || '').trim();
    if (!s) return null;
    if (/^[a-z][a-z0-9+.-]*:/i.test(s) && !/^https?:/i.test(s)) return null; /* ftp: · javascript: 등 다른 스킴은 막음 */
    var u;
    try { u = new URL(/^https?:\/\//i.test(s) ? s : ('https://' + s)); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    var m = u.pathname.match(FILE_EXT);
    var bucket = /\/storage\/v1\/object\/public\/mlive-videos\//.test(u.pathname);
    if (!m && !bucket) return null;
    var ext = m ? m[1].toLowerCase() : '';
    return { kind: 'file', src: u.origin + u.pathname + u.search, ext: ext, mime: (ext && FILE_MIME[ext]) || '', embed: '', link: '', linkText: '' };
  }
  /* 한 번 읽은 세로·가로 비율 기억 — 같은 비율이면 다시 그리지 않습니다 */
  var fileAspect = {};
  /* 영상 주소 → 플랫폼 정보. 지원하지 않는 주소면 null.
     { kind:'youtube'|'instagram'|'tiktok', embed: iframe 주소, link: 새 탭 보조 링크, linkText: 보조 링크 문구, short: 단축 링크 } */
  function videoInfo(url) {
    var s = String(url || '').trim();
    if (!s) return null;
    var fv = fileInfo(s);
    if (fv) return fv;
    var id = ytId(s);
    if (id) return {
      kind: 'youtube', id: id, embed: embedUrl(id),
      link: 'https://www.youtube.com/watch?v=' + id, linkText: ''
    };
    var ig = s.match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]{5,})/i);
    if (ig) {
      var k = ig[1].toLowerCase(); if (k === 'reels') k = 'reel';
      var code = ig[2];
      return {
        kind: 'instagram', code: code, sub: k,
        embed: 'https://www.instagram.com/' + k + '/' + code + '/embed/',
        link: 'https://www.instagram.com/' + k + '/' + code + '/',
        linkText: '인스타에서 보기'
      };
    }
    var tt = s.match(/tiktok\.com\/@([A-Za-z0-9_.]+)\/video\/(\d{8,})/i);
    if (tt) return {
      kind: 'tiktok', id: tt[2], user: tt[1],
      embed: 'https://www.tiktok.com/embed/v2/' + tt[2],
      link: 'https://www.tiktok.com/@' + tt[1] + '/video/' + tt[2], linkText: '틱톡에서 보기'
    };
    var tt2 = s.match(/tiktok\.com\/(?:video|v)\/(\d{8,})/i);
    if (tt2) return {
      kind: 'tiktok', id: tt2[1], embed: 'https://www.tiktok.com/embed/v2/' + tt2[1],
      link: 'https://www.tiktok.com/video/' + tt2[1], linkText: '틱톡에서 보기'
    };
    var ts = s.match(/(?:https?:\/\/)?(?:www\.)?(vt|vm)\.tiktok\.com\/([A-Za-z0-9]+)/i);
    if (ts) return {
      kind: 'tiktok', short: true, embed: '',
      link: 'https://' + ts[1].toLowerCase() + '.tiktok.com/' + ts[2] + '/', linkText: '틱톡에서 영상 보기'
    };
    return null;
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

  /* 영상 영역 — 유튜브 16:9 / 인스타·틱톡 9:16 세로 · 단축 링크는 사진+재생 배지+버튼 폴백 */
  function videoBox(it) {
    var vi = videoInfo(it.videoUrl);
    var nm = nmOf(it);
    var photo = it.photo || 'images/hero-seoul.webp';
    /* 직접 올린 영상 파일 — HTML5 <video> (가로 16:9 기본 · 세로는 메타데이터를 읽은 뒤 9:16) */
    if (vi && vi.kind === 'file') {
      if (!isOpen()) {
        return '<div class="mlv-video mlv-file"><div class="mlv-vbox"><div class="mlv-poster"><img src="' + esc2(photo) + '" alt="" loading="lazy">'
          + '<span class="mlv-play" aria-hidden="true">▶</span></div></div></div>';
      }
      var fcls = 'mlv-video mlv-file' + (fileAspect[vi.src] === 'v' ? ' mlv-vert' : '');
      return '<div class="' + fcls + '"><div class="mlv-vbox">'
        + '<video class="mlv-player" controls="" playsinline="" preload="metadata" poster="' + esc2(photo) + '" aria-label="' + esc2(nm) + '" data-mlv-file="1">'
        + '<source src="' + esc2(vi.src) + '"' + (vi.mime ? ' type="' + vi.mime + '"' : '') + '>'
        + '</video></div></div>';
    }
    var vert = !!(vi && vi.kind !== 'youtube');
    var cls = 'mlv-video' + (vert ? ' mlv-vert' : '');
    if (vi && vi.embed && isOpen()) {
      var frame = '<iframe src="' + esc2(vi.embed) + '" title="' + esc2(nm) + '" loading="eager"'
        + ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"'
        + ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
      return '<div class="' + cls + '">' + (vert ? '<div class="mlv-vbox">' + frame + '</div>' : frame) + '</div>';
    }
    if (vi && vi.short) {
      /* 단축 링크(vt/vm.tiktok.com) — 숫자 영상 ID 가 없어 iframe 대신 깔끔한 폴백 */
      return '<div class="' + cls + '"><div class="mlv-vbox">'
        + '<div class="mlv-poster"><img src="' + esc2(photo) + '" alt="" loading="lazy">'
        + '<span class="mlv-play" aria-hidden="true">▶</span></div>'
        + '<a class="mlv-shortbtn" href="' + esc2(vi.link) + '" target="_blank" rel="noopener noreferrer">' + esc2(vi.linkText) + '</a>'
        + '</div></div>';
    }
    var poster = '<div class="mlv-poster"><img src="' + esc2(photo) + '" alt="" loading="lazy">'
      + (vi ? '<span class="mlv-play" aria-hidden="true">▶</span>' : '') + '</div>';
    return '<div class="' + cls + '">' + (vert ? '<div class="mlv-vbox">' + poster + '</div>' : poster) + '</div>';
  }
  /* 인스타 · 틱톡 — 임베드가 로그인·차단으로 안 보일 때를 위한 새 탭 보조 링크 (카드 안) */
  function openLinkHTML(vi) {
    if (!vi || !vi.link || vi.short || vi.kind === 'youtube' || !vi.linkText) return '';
    return '<a class="mlv-open ' + (vi.kind === 'instagram' ? 'ig' : 'tt') + '" href="' + esc2(vi.link) + '" target="_blank" rel="noopener noreferrer">' + esc2(vi.linkText) + '</a>';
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
    var vi = videoInfo(it.videoUrl);
    var tags = '<span class="mlv-live">LIVE</span>';
    if (it.badge) tags += '<span class="mlv-badge">' + esc2(it.badge) + '</span>';
    if (it._liveSample) tags += '<span class="mlv-badge sample">샘플</span>';
    tags += openLinkHTML(vi);
    var priceHtml = price > 0
      ? '<small>1인 기준</small><b>' + moneyOf(price) + '</b><span>원~</span>'
      : '<b class="mlv-tbd">' + esc2(typeof window.priceTbdText === 'function' ? window.priceTbdText() : '가격 미정 · 상담 안내') + '</b>';
    return '<article class="mlv-card" data-code="' + esc2(it.code) + '">'
      + videoBox(it)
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

    /* 직접 올린 영상: 메타데이터를 읽으면 세로(9:16)·가로(16:9) 틀에 맞춰 한 번만 다시 그립니다 */
    document.addEventListener('loadedmetadata', function (e) {
      var v = e.target;
      if (!v || v.tagName !== 'VIDEO' || !v.getAttribute || v.getAttribute('data-mlv-file') !== '1') return;
      var sEl = v.querySelector('source');
      var key = sEl ? sEl.getAttribute('src') : v.currentSrc;
      if (!key) return;
      var a = (v.videoHeight > v.videoWidth) ? 'v' : 'h';
      if (fileAspect[key] === a) return;
      fileAspect[key] = a;
      if (a === 'v' && v.closest) { var bx = v.closest('.mlv-video.mlv-file'); if (bx) bx.classList.add('mlv-vert'); }
      try { render(); } catch (e2) { }
    }, true);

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
    videoInfo: videoInfo,
    fileInfo: fileInfo,
    samples: SAMPLES
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
