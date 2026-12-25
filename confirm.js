/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: confirm.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  📄 고객용 확정서 · 호텔 바우처 열람 (/confirm.html) — Phase ③ · 2026-12-25
  · 예약번호 + 뒷 4자리로 조회 (RPC confirmation_lookup) · ?demo=1 샘플 미리보기
  · 4개 국어 (ko/en/ja/zh) — 모든 문구는 사전(DICT)에서만 그려서 EN 한글 누수 0
  · 시니어 3중 안전망: A+/A- 큰 글씨 + 🖨️ A4 큰 글씨 인쇄/PDF + 🔊 소리로 듣기(TTS · zero API) + ✅ 안내 확인했어요
  · 개인정보 최소화: 예약번호+뒷 4자리가 맞을 때만 · 귀국 후 D+3 자동 만료 (서버 expires_at)
*/
(function () {
  'use strict';

  var SB = { url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co', key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT' };
  var HQ_TEL = '070-7547-5947';
  var HQ_TEL_HREF = 'tel:07075475947';
  var TALK_URL = 'https://memberstourkorea.com/talk.html';
  var BIG = [1, 1.15, 1.3, 1.5];
  var LOCALE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' };
  var LANGS = [['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh', '中文']];

  /* ================================================================ 사전 (ko/en/ja/zh) */
  var DICT = {
    ko: {
      brand: '맨투맨코리아', topTitle: '확정서 · 호텔 바우처', topSub: 'MAN TO MAN Korea',
      docTitle: '확정서 · 호텔 바우처 | 맨투맨코리아', langLabel: '언어', homeAria: '맨투맨코리아 홈으로',
      'look.eyebrow': 'CONFIRMATION LOOKUP', 'look.h1': '확정서 조회',
      'look.lead': '예약번호와 예약자 연락처 뒤 4자리를 입력하면 최종 확정서 · 호텔 바우처를 볼 수 있습니다.',
      'look.code': '예약번호', 'look.codePh': '예: MM-270115-AB12',
      'look.last4': '연락처 뒤 4자리', 'look.last4Ph': '숫자 4자리', 'look.btn': '확정서 보기',
      'look.demo': '샘플 확정서 미리보기',
      'look.invalid': '예약번호와 뒤 4자리를 확인해 주세요.',
      'look.none': '확정서를 찾을 수 없거나 만료되었습니다. 예약번호와 뒤 4자리를 다시 확인해 주세요.',
      'look.net': '조회에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      'look.privacy': '🔒 예약번호와 뒤 4자리가 맞는 분에게만 보이며, 귀국 후 D+3일에 자동 만료됩니다.',
      'demo.badge': 'DEMO · 샘플', 'demo.note': '샘플 미리보기입니다 — 실제 확정서는 예약번호 + 뒤 4자리로 조회합니다.',
      'demo.fallback': '확정서 서버에 연결되지 않아 샘플로 보여 드립니다.',
      'doc.kind.confirmation': '최종 확정서', 'doc.kind.hotel_voucher': '호텔 바우처',
      'f.code': '예약번호', 'f.lead': '대표 여행자', 'f.period': '일정', 'f.pax': '인원', 'f.paxUnit': '명', 'f.product': '상품명',
      'sec.flight': '항공 · E-ticket', 'sec.hotel': '호텔 바우처', 'sec.meeting': '공항 미팅 · 샌딩',
      'sec.cautions': '현지 주의사항', 'sec.qr': '입출국 QR 공식 가이드', 'sec.emg': '긴급 연락처',
      'kv.hotel': '호텔', 'kv.checkinout': '체크인 / 체크아웃', 'kv.room': '객실 · 조식', 'kv.voucherNo': '바우처 번호',
      'f.outbound': '가는편', 'f.inboundFlight': '오는편', 'kv.pnr': 'PNR', 'kv.eticket': 'E-ticket',
      'kv.airport': '공항', 'kv.terminal': '터미널 · 게이트 · 카운터', 'kv.vendor': '미팅 · 샌딩 업체',
      'kv.staff': '현장 담당자', 'kv.inbound': '국내 인바운드 미팅', 'kv.map': '지도', 'kv.photo': '사진 안내',
      'btn.map': '🗺 지도에서 보기', 'btn.photo': '📷 사진 안내 보기',
      'emg.hq': '본사 · 멤버스투어', 'emg.local': '현지 비상 연락처',
      'qr.note': '🔒 공식 사이트에서 본인이 직접 발급합니다 — 개인 QR·여권 원본은 저장하지 않습니다.',
      'qr.go': '열기 ↗',
      'expire.text': '이 확정서는 귀국 후 D+3일에 자동 만료됩니다.', 'expire.at': '만료일 {d}',
      'tool.bigger': 'A+', 'tool.smaller': 'A-', 'tool.bigLabel': '큰 글씨 {p}%', 'tool.biggerAria': '글씨 크게', 'tool.smallerAria': '글씨 작게',
      'tool.print': '🖨️ A4 큰 글씨 인쇄 / PDF 저장', 'tool.tts': '🔊 소리로 듣기', 'tool.ttsStop': '⏹ 소리 멈추기',
      'tool.ttsNa': '이 브라우저에서는 소리로 듣기를 지원하지 않습니다.',
      'ack.btn': '✅ 안내 확인했어요', 'ack.sub': '눌러서 확인을 알려 주세요', 'ack.done': '✅ 확인 완료',
      'ack.doneAt': '안내를 확인했습니다 · {t}', 'ack.saved': '확인 시각을 저장했습니다.', 'ack.local': '샘플 — 이 기기에만 확인 시각을 저장했습니다.',
      'tool.talk': '💬 엠톡으로 질문하기', 'tool.tel': '📞 본사 070-7547-5947',
      'sw.title': '확정서 선택', 'foot.brand': 'MEMBERS TOUR · MAN TO MAN Korea',
      'foot.slogan': '사람이 사람을 만든다 — HX (Human Experience)', 'foot.rights': '권리 표시', 'foot.privacy': '개인정보처리방침',
      ttsHead: '확정서 낭독', ttsFlight: '항공', ttsHotel: '호텔', ttsMeeting: '미팅', ttsCautions: '주의사항', ttsQr: '입출국 QR', ttsEmg: '긴급 연락처', ttsExpire: '만료 안내',
      v_none: '정보 없음', v_to: '에서', v_from: '출발', v_arrive: '도착', v_staff: '담당', v_tel: '연락처'
    },
    en: {
      brand: 'MAN TO MAN Korea', topTitle: 'Confirmation · Voucher', topSub: 'MAN TO MAN Korea',
      docTitle: 'Confirmation · Hotel Voucher | MAN TO MAN Korea', langLabel: 'Language', homeAria: 'Back to MAN TO MAN Korea home',
      'look.eyebrow': 'CONFIRMATION LOOKUP', 'look.h1': 'View your confirmation',
      'look.lead': 'Enter your booking number and the last 4 digits of the contact number to view your final confirmation and hotel voucher.',
      'look.code': 'Booking number', 'look.codePh': 'e.g. MM-270115-AB12',
      'look.last4': 'Last 4 digits of contact', 'look.last4Ph': '4 digits', 'look.btn': 'View confirmation',
      'look.demo': 'Preview a sample confirmation',
      'look.invalid': 'Please check your booking number and the last 4 digits.',
      'look.none': 'We could not find this confirmation or it has expired. Please check the booking number and the last 4 digits.',
      'look.net': 'Lookup failed. Please try again in a moment.',
      'look.privacy': '🔒 Shown only when the booking number and last 4 digits match. Expires 3 days after your return.',
      'demo.badge': 'DEMO · Sample', 'demo.note': 'Sample preview — real confirmations are looked up with booking number + last 4 digits.',
      'demo.fallback': 'The confirmation server is not connected yet, so this sample is shown.',
      'doc.kind.confirmation': 'Final Confirmation', 'doc.kind.hotel_voucher': 'Hotel Voucher',
      'f.code': 'Booking No.', 'f.lead': 'Lead traveler', 'f.period': 'Dates', 'f.pax': 'Travelers', 'f.paxUnit': 'guests', 'f.product': 'Tour',
      'sec.flight': 'Flight · E-ticket', 'sec.hotel': 'Hotel Voucher', 'sec.meeting': 'Airport meet & greet · transfer',
      'sec.cautions': 'Local notes', 'sec.qr': 'Official entry QR guides', 'sec.emg': 'Emergency contacts',
      'kv.hotel': 'Hotel', 'kv.checkinout': 'Check-in / out', 'kv.room': 'Room · Breakfast', 'kv.voucherNo': 'Voucher No.',
      'f.outbound': 'Outbound', 'f.inboundFlight': 'Return', 'kv.pnr': 'PNR', 'kv.eticket': 'E-ticket',
      'kv.airport': 'Airports', 'kv.terminal': 'Terminal · gate · counter', 'kv.vendor': 'Meet & greet vendor',
      'kv.staff': 'On-site staff', 'kv.inbound': 'Korea inbound meeting', 'kv.map': 'Map', 'kv.photo': 'Photo guide',
      'btn.map': '🗺 Open in maps', 'btn.photo': '📷 View photo guide',
      'emg.hq': 'Head office · MEMBERS Tour', 'emg.local': 'Local emergency contact',
      'qr.note': '🔒 Apply yourself on the official site — no personal QR or passport originals are stored.',
      'qr.go': 'Open ↗',
      'expire.text': 'This confirmation expires 3 days after your return.', 'expire.at': 'Expires {d}',
      'tool.bigger': 'A+', 'tool.smaller': 'A-', 'tool.bigLabel': 'Large text {p}%', 'tool.biggerAria': 'Larger text', 'tool.smallerAria': 'Smaller text',
      'tool.print': '🖨️ Print / Save PDF (A4 large print)', 'tool.tts': '🔊 Listen aloud', 'tool.ttsStop': '⏹ Stop reading',
      'tool.ttsNa': 'Read-aloud is not supported in this browser.',
      'ack.btn': '✅ I have read this notice', 'ack.sub': 'Tap to let us know you checked', 'ack.done': '✅ Confirmed',
      'ack.doneAt': 'Notice confirmed · {t}', 'ack.saved': 'Confirmation time saved.', 'ack.local': 'Sample — saved on this device only.',
      'tool.talk': '💬 Ask on Mtalk', 'tool.tel': '📞 Head office 070-7547-5947',
      'sw.title': 'Choose document', 'foot.brand': 'MEMBERS TOUR · MAN TO MAN Korea',
      'foot.slogan': 'People make people — HX (Human Experience)', 'foot.rights': 'Rights', 'foot.privacy': 'Privacy Policy',
      ttsHead: 'Confirmation read-aloud', ttsFlight: 'Flight', ttsHotel: 'Hotel', ttsMeeting: 'Meeting', ttsCautions: 'Notes', ttsQr: 'Entry QR', ttsEmg: 'Emergency', ttsExpire: 'Expiry',
      v_none: 'Not provided', v_to: 'to', v_from: 'from', v_arrive: 'arrive', v_staff: 'Staff', v_tel: 'Contact'
    },
    ja: {
      brand: 'MAN TO MAN Korea', topTitle: '確定書・バウチャー', topSub: 'MAN TO MAN Korea',
      docTitle: '確定書・ホテルバウチャー | MAN TO MAN Korea', langLabel: '言語', homeAria: 'MAN TO MAN Korea ホームへ',
      'look.eyebrow': 'CONFIRMATION LOOKUP', 'look.h1': '確定書の確認',
      'look.lead': '予約番号と連絡先の下4桁を入力すると、最終確定書・ホテルバウチャーを表示できます。',
      'look.code': '予約番号', 'look.codePh': '例：MM-270115-AB12',
      'look.last4': '連絡先の下4桁', 'look.last4Ph': '数字4桁', 'look.btn': '確定書を見る',
      'look.demo': 'サンプル確定書を見る',
      'look.invalid': '予約番号と下4桁をご確認ください。',
      'look.none': '確定書が見つからないか、期限切れです。予約番号と下4桁を再度ご確認ください。',
      'look.net': '照会に失敗しました。しばらくしてからもう一度お試しください。',
      'look.privacy': '🔒 予約番号と下4桁が一致する方にのみ表示され、帰国後3日（D+3）で自動的に期限切れになります。',
      'demo.badge': 'DEMO · サンプル', 'demo.note': 'サンプル表示です — 実際の確定書は予約番号＋下4桁で確認します。',
      'demo.fallback': '確定書サーバーに接続できないため、サンプルを表示しています。',
      'doc.kind.confirmation': '最終確定書', 'doc.kind.hotel_voucher': 'ホテルバウチャー',
      'f.code': '予約番号', 'f.lead': '代表旅行者', 'f.period': '日程', 'f.pax': '人数', 'f.paxUnit': '名', 'f.product': '商品名',
      'sec.flight': '航空 · E-ticket', 'sec.hotel': 'ホテルバウチャー', 'sec.meeting': '空港ミート・送迎',
      'sec.cautions': '現地注意事項', 'sec.qr': '入出国QR 公式ガイド', 'sec.emg': '緊急連絡先',
      'kv.hotel': 'ホテル', 'kv.checkinout': 'チェックイン / アウト', 'kv.room': '客室 · 朝食', 'kv.voucherNo': 'バウチャー番号',
      'f.outbound': '往路', 'f.inboundFlight': '復路', 'kv.pnr': 'PNR', 'kv.eticket': 'E-ticket',
      'kv.airport': '空港', 'kv.terminal': 'ターミナル · ゲート · カウンター', 'kv.vendor': 'ミート・送迎会社',
      'kv.staff': '現地担当者', 'kv.inbound': '韓国インバウンド ミート', 'kv.map': '地図', 'kv.photo': '写真案内',
      'btn.map': '🗺 地図で見る', 'btn.photo': '📷 写真案内を見る',
      'emg.hq': '本社 · メンバーズツアー', 'emg.local': '現地緊急連絡先',
      'qr.note': '🔒 公式サイトでご本人が発行してください — 個人QR・パスポート原本は保存しません。',
      'qr.go': '開く ↗',
      'expire.text': 'この確定書は帰国後3日（D+3）で自動的に期限切れになります。', 'expire.at': '有効期限 {d}',
      'tool.bigger': 'A+', 'tool.smaller': 'A-', 'tool.bigLabel': '大きな文字 {p}%', 'tool.biggerAria': '文字を大きく', 'tool.smallerAria': '文字を小さく',
      'tool.print': '🖨️ A4 大きな文字で印刷 / PDF保存', 'tool.tts': '🔊 音声で聞く', 'tool.ttsStop': '⏹ 読み上げを停止',
      'tool.ttsNa': 'このブラウザは読み上げに対応していません。',
      'ack.btn': '✅ 案内を確認しました', 'ack.sub': 'タップして確認をお知らせください', 'ack.done': '✅ 確認済み',
      'ack.doneAt': '案内を確認しました · {t}', 'ack.saved': '確認時刻を保存しました。', 'ack.local': 'サンプル — この端末にのみ保存しました。',
      'tool.talk': '💬 Mtalkで質問する', 'tool.tel': '📞 本社 070-7547-5947',
      'sw.title': '確定書の選択', 'foot.brand': 'MEMBERS TOUR · MAN TO MAN Korea',
      'foot.slogan': '人が人をつくる — HX (Human Experience)', 'foot.rights': '権利表示', 'foot.privacy': '個人情報保護方針',
      ttsHead: '確定書の読み上げ', ttsFlight: '航空', ttsHotel: 'ホテル', ttsMeeting: 'ミート', ttsCautions: '注意事項', ttsQr: '入出国QR', ttsEmg: '緊急連絡先', ttsExpire: '有効期限',
      v_none: '情報なし', v_to: 'から', v_from: '発', v_arrive: '着', v_staff: '担当', v_tel: '連絡先'
    },
    zh: {
      brand: 'MAN TO MAN Korea', topTitle: '确认书 · 凭证', topSub: 'MAN TO MAN Korea',
      docTitle: '确认书 · 酒店凭证 | MAN TO MAN Korea', langLabel: '语言', homeAria: '返回 MAN TO MAN Korea 首页',
      'look.eyebrow': 'CONFIRMATION LOOKUP', 'look.h1': '查询确认书',
      'look.lead': '输入预订编号和联系电话后4位，即可查看最终确认书和酒店凭证。',
      'look.code': '预订编号', 'look.codePh': '例：MM-270115-AB12',
      'look.last4': '联系电话后4位', 'look.last4Ph': '4位数字', 'look.btn': '查看确认书',
      'look.demo': '查看示例确认书',
      'look.invalid': '请确认预订编号和后4位。',
      'look.none': '找不到该确认书或已过期。请再次确认预订编号和后4位。',
      'look.net': '查询失败，请稍后再试。',
      'look.privacy': '🔒 仅向预订编号与后4位一致的人显示，回国后第3天（D+3）自动失效。',
      'demo.badge': 'DEMO · 示例', 'demo.note': '这是示例预览 — 实际确认书请用预订编号 + 后4位查询。',
      'demo.fallback': '确认书服务器尚未连接，现显示示例。',
      'doc.kind.confirmation': '最终确认书', 'doc.kind.hotel_voucher': '酒店凭证',
      'f.code': '预订编号', 'f.lead': '主要旅客', 'f.period': '行程', 'f.pax': '人数', 'f.paxUnit': '人', 'f.product': '产品',
      'sec.flight': '航班 · E-ticket', 'sec.hotel': '酒店凭证', 'sec.meeting': '机场接机 · 送机',
      'sec.cautions': '当地注意事项', 'sec.qr': '出入境QR 官方指南', 'sec.emg': '紧急联系方式',
      'kv.hotel': '酒店', 'kv.checkinout': '入住 / 退房', 'kv.room': '客房 · 早餐', 'kv.voucherNo': '凭证编号',
      'f.outbound': '去程', 'f.inboundFlight': '回程', 'kv.pnr': 'PNR', 'kv.eticket': 'E-ticket',
      'kv.airport': '机场', 'kv.terminal': '航站楼 · 登机口 · 柜台', 'kv.vendor': '接机 · 送机公司',
      'kv.staff': '现场负责人', 'kv.inbound': '韩国入境接机', 'kv.map': '地图', 'kv.photo': '照片指引',
      'btn.map': '🗺 在地图中查看', 'btn.photo': '📷 查看照片指引',
      'emg.hq': '总部 · MEMBERS Tour', 'emg.local': '当地紧急联系人',
      'qr.note': '🔒 请在官方网站自行申请 — 不保存个人QR和护照原件。',
      'qr.go': '打开 ↗',
      'expire.text': '本确认书在回国后第3天（D+3）自动失效。', 'expire.at': '有效期至 {d}',
      'tool.bigger': 'A+', 'tool.smaller': 'A-', 'tool.bigLabel': '大字体 {p}%', 'tool.biggerAria': '放大字体', 'tool.smallerAria': '缩小字体',
      'tool.print': '🖨️ A4 大字体打印 / 保存 PDF', 'tool.tts': '🔊 语音朗读', 'tool.ttsStop': '⏹ 停止朗读',
      'tool.ttsNa': '此浏览器不支持语音朗读。',
      'ack.btn': '✅ 我已阅读须知', 'ack.sub': '点一下告诉我们您已确认', 'ack.done': '✅ 已确认',
      'ack.doneAt': '已确认须知 · {t}', 'ack.saved': '已保存确认时间。', 'ack.local': '示例 — 仅保存到此设备。',
      'tool.talk': '💬 在 Mtalk 提问', 'tool.tel': '📞 总部 070-7547-5947',
      'sw.title': '选择确认书', 'foot.brand': 'MEMBERS TOUR · MAN TO MAN Korea',
      'foot.slogan': '人成就人 — HX (Human Experience)', 'foot.rights': '权利声明', 'foot.privacy': '隐私政策',
      ttsHead: '确认书朗读', ttsFlight: '航班', ttsHotel: '酒店', ttsMeeting: '接机', ttsCautions: '注意事项', ttsQr: '出入境QR', ttsEmg: '紧急联系', ttsExpire: '有效期',
      v_none: '暂无信息', v_to: '至', v_from: '从', v_arrive: '到达', v_staff: '负责人', v_tel: '联系方式'
    }
  };

  var state = { lang: 'ko', big: 0, doc: null, docs: [], idx: 0, demo: false, code: '', last4: '', speaking: false, ackBusy: false };

  function t(k, vars) {
    var d = DICT[state.lang] || DICT.ko;
    var s = d[k];
    if (s == null) s = DICT.ko[k];
    if (s == null) s = k;
    if (vars) Object.keys(vars).forEach(function (x) { s = s.replace(new RegExp('\\{' + x + '\\}', 'g'), String(vars[x])); });
    return s;
  }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isLocObj(v) { return v && typeof v === 'object' && (typeof v.ko === 'string' || typeof v.en === 'string' || typeof v.ja === 'string' || typeof v.zh === 'string'); }
  function val(v) {
    if (v == null) return '';
    if (isLocObj(v)) return String(v[state.lang] || v.ko || v.en || v.ja || v.zh || '');
    if (typeof v === 'object') return '';
    return String(v);
  }
  function safeUrl(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  function telHref(s) { var d = String(s || '').replace(/[^\d+]/g, ''); return d ? ('tel:' + d) : ''; }
  function fmtD(v) {
    if (!v) return '';
    var m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (m[1] + '.' + m[2] + '.' + m[3]) : String(v);
  }
  function fmtDT(v) {
    if (!v) return '';
    var s = String(v).replace('T', ' ');
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
    if (m) return m[2] + '.' + m[3] + ' ' + m[4];
    return fmtD(s);
  }
  function fmtAck(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso); if (isNaN(d.getTime())) return String(iso).slice(0, 16).replace('T', ' ');
      var z = function (n) { return ('0' + n).slice(-2); };
      return d.getFullYear() + '.' + z(d.getMonth() + 1) + '.' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
    } catch (e) { return ''; }
  }
  function hostOf(u) { try { return new URL(u).host; } catch (e) { return ''; } }
  function anyOf(o) { if (!o) return false; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && o[k]) return true; return false; }

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast'); if (!el) return;
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  /* ================================================================ 샘플 데이터 */
  function loc(ko, en, ja, zh) { return { ko: ko, en: en, ja: ja, zh: zh }; }
  function sampleDoc() {
    return {
      code: 'MM-270115-AB12', kind: 'confirmation',
      lead_name: loc('김*수', 'KIM*SU', 'キム*ス', '金*秀'),
      departure_date: '2027-01-15', return_date: '2027-01-18', pax: 2,
      product_title: loc('오사카·교토 3박4일 골든루트', 'Osaka & Kyoto 3N4D Golden Route', '大阪・京都 3泊4日 ゴールデンルート', '大阪·京都 3晚4日 黄金路线'),
      flight: { no: 'KE721', dep_at: '2027-01-15T08:40', arr_at: '2027-01-15T10:25', pnr: 'KE7Q2M', eticket: '123-4567890123', ret_no: 'OZ113', ret_dep_at: '2027-01-18T13:10', ret_arr_at: '2027-01-18T15:05' },
      hotel: {
        name: loc('오사카 난바 그랜드 호텔', 'Osaka Namba Grand Hotel', '大阪なんばグランドホテル', '大阪难波格兰酒店'),
        address: loc('〒556-0011 大阪府大阪市浪速区難波中2-11-1', '2-11-1 Namba-naka, Naniwa-ku, Osaka 556-0011, Japan', '〒556-0011 大阪府大阪市浪速区難波中2-11-1', '日本大阪府大阪市浪速区难波中2-11-1'),
        checkin: '2027-01-15', checkout: '2027-01-18',
        room: loc('트윈 2실 · 조식 포함 (07:00~09:30)', 'Twin ×2 rooms · Breakfast included (07:00–09:30)', 'ツイン2室・朝食付き（07:00〜09:30）', '双床房2间 · 含早餐（07:00–09:30）'),
        voucher_no: 'HTL-OSA-270115-001'
      },
      meeting: {
        dep_airport: loc('인천국제공항 T1', 'Incheon Intl. Airport T1', '仁川国際空港 T1', '仁川国际机场 T1'),
        arr_airport: loc('간사이국제공항 KIX', 'Kansai Intl. Airport KIX', '関西国際空港 KIX', '关西国际机场 KIX'),
        terminal: loc('T1 3층 F 카운터 (KE 721)', 'T1 3F Counter F (KE 721)', 'T1 3階 Fカウンター（KE 721）', 'T1 3层 F柜台（KE 721）'),
        vendor: loc('오사카 익스프레스 샌딩', 'Osaka Express Transfer', '大阪エクスプレス送迎', '大阪快线接送'),
        staff_name: loc('다나카 하루 (일본어·영어)', 'Haru Tanaka (JA/EN)', '田中ハル（日本語・英語）', '田中春（日语/英语）'),
        staff_contact: '+81-6-5555-0101',
        map_url: 'https://maps.google.com/?q=Kansai+International+Airport',
        photo_url: 'https://mantomankorea.com/map.html',
        inbound: loc('KIX 도착 후 1층 북쪽 2번 출구 — 「MEMBERS TOUR」 명패', 'After arrival at KIX — Exit 2, north side, 1F — look for the "MEMBERS TOUR" sign', 'KIX到着後 1階北側2番出口 — 「MEMBERS TOUR」の看板', '抵达KIX后 1层北侧2号出口 — 「MEMBERS TOUR」接机牌')
      },
      cautions: loc('1. 여권은 항상 소지하세요.\n2. 사진 촬영 금지 구역을 확인하세요.\n3. 귀중품은 호텔 세이프티박스에 보관하세요.\n4. 조식은 07:00~09:30, 1층 뷔페입니다.',
        '1. Always carry your passport.\n2. Check areas where photography is not allowed.\n3. Keep valuables in the hotel safe.\n4. Breakfast is 07:00–09:30, 1F buffet.',
        '1. パスポートは常に携帯してください。\n2. 撮影禁止エリアをご確認ください。\n3. 貴重品はホテルのセーフティボックスへ。\n4. 朝食は07:00〜09:30、1階ビュッフェです。',
        '1. 请随身携带护照。\n2. 请留意禁止拍照的区域。\n3. 贵重物品请存放在酒店保险箱。\n4. 早餐 07:00–09:30，1层自助餐。'),
      safety_qr: [{ label: 'Visit Japan Web', url: 'https://vjw-lp.digital.go.jp/' }, { label: 'K-ETA', url: 'https://www.k-eta.go.kr/' }, { label: 'ESTA', url: 'https://esta.cbp.dhs.gov/' }],
      emergency: { hq: HQ_TEL, local_name: loc('오사카 현지 랜드사 24시간', 'Osaka local operator (24h)', '大阪現地ランド会社 24時間', '大阪当地地接社 24小时'), local: '+81-80-5555-0199' },
      senior_large_print: true,
      expires_at: '2027-01-21T23:59:59+09:00'
    };
  }

  /* ================================================================ RPC */
  function rpc(fn, body) {
    return fetch(SB.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { 'apikey': SB.key, 'Authorization': 'Bearer ' + SB.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}), cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (tx) {
        var e = new Error('rpc ' + r.status + ' ' + String(tx || '').slice(0, 160)); e.status = r.status; e.body = tx; throw e;
      });
      return r.text().then(function (tx) { try { return tx ? JSON.parse(tx) : null; } catch (e) { return null; } });
    });
  }

  /* ================================================================ 조회 */
  function showErr(msg) { var e = $('cfErr'); if (e) e.textContent = msg || ''; }
  function doLookup() {
    var codeEl = $('cfCode'), l4El = $('cfLast4');
    var code = String(codeEl && codeEl.value || '').trim().toUpperCase().replace(/\s+/g, '');
    var l4 = String(l4El && l4El.value || '').trim().toUpperCase().replace(/[^0-9A-Za-z]/g, '').slice(0, 4);
    if (l4El) l4El.value = l4;
    if (!code || l4.length !== 4) { showErr(t('look.invalid')); return; }
    showErr('');
    var btn = $('cfLookBtn'); if (btn) { btn.disabled = true; }
    rpc('confirmation_lookup', { p_code: code, p_last4: l4 }).then(function (res) {
      if (res && res.ok && res.items && res.items.length) {
        state.demo = false; state.docs = res.items; state.idx = 0; state.doc = state.docs[0];
        state.code = code; state.last4 = l4; state.speaking = false;
        renderDoc();
        try { var d = $('cfDoc'); if (d && d.scrollIntoView) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { }
      } else showErr(t('look.none'));
    }).catch(function (e) {
      var msg = String(e && (e.body || e.message) || '');
      if (e && (e.status === 404 || e.status === 400) && /PGRST202|Could not find the function|does not exist|confirmation_lookup/i.test(msg)) {
        showDemo(); showErr(t('demo.fallback'));
      } else showErr(t('look.net'));
    }).then(function () { if (btn) btn.disabled = false; });
  }
  function showDemo() {
    state.demo = true; state.docs = [sampleDoc()]; state.idx = 0; state.doc = state.docs[0];
    state.code = ''; state.last4 = ''; state.speaking = false; state.big = 0;
    renderDoc();
  }

  /* ================================================================ 렌더 — 껍데기 */
  function headerHTML() {
    var opts = LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === state.lang ? ' selected' : '') + '>' + esc(l[1]) + '</option>'; }).join('');
    return '<header class="cf-hd">' +
      '<a class="cf-back" href="/" aria-label="' + esc(t('homeAria')) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></a>' +
      '<div class="cf-brand"><span class="cf-mark" aria-hidden="true">MT</span>' +
      '<div class="cf-titles"><b>' + esc(t('topTitle')) + '</b><small>' + esc(t('topSub')) + '</small></div></div>' +
      '<select class="cf-lang" id="cfLang" aria-label="' + esc(t('langLabel')) + '">' + opts + '</select>' +
      '</header>';
  }
  function lookHTML() {
    return '<section class="cf-look" id="cfLook" aria-label="' + esc(t('look.h1')) + '">' +
      '<div class="cf-eyebrow">' + esc(t('look.eyebrow')) + '</div>' +
      '<h1>' + esc(t('look.h1')) + '</h1>' +
      '<p class="lead">' + esc(t('look.lead')) + '</p>' +
      '<form class="cf-form" id="cfForm" novalidate autocomplete="off">' +
      '<label class="cf-fld"><span>' + esc(t('look.code')) + '</span>' +
      '<input class="cf-inp" id="cfCode" type="text" maxlength="24" placeholder="' + esc(t('look.codePh')) + '" aria-label="' + esc(t('look.code')) + '"></label>' +
      '<label class="cf-fld"><span>' + esc(t('look.last4')) + '</span>' +
      '<input class="cf-inp" id="cfLast4" type="text" inputmode="numeric" maxlength="4" placeholder="' + esc(t('look.last4Ph')) + '" aria-label="' + esc(t('look.last4')) + '"></label>' +
      '<button type="submit" class="cf-btn" id="cfLookBtn">' + esc(t('look.btn')) + '</button>' +
      '</form>' +
      '<p class="cf-err" id="cfErr" role="alert"></p>' +
      '<div class="cf-look-foot"><button type="button" class="cf-linkbtn" id="cfDemoBtn">' + esc(t('look.demo')) + '</button></div>' +
      '<p class="cf-privacy-note">' + esc(t('look.privacy')) + '</p>' +
      '</section>';
  }
  function footHTML() {
    return '<footer class="cf-foot">' +
      '<b>' + esc(t('foot.brand')) + '</b>' +
      '<span>' + esc(t('foot.slogan')) + '</span>' +
      '<div class="cf-links"><a href="/rights.html">' + esc(t('foot.rights')) + '</a><a href="/privacy.html">' + esc(t('foot.privacy')) + '</a></div>' +
      '</footer>';
  }

  /* ================================================================ 렌더 — 확정서 */
  function v(v0, fallback) { var s = val(v0); return s || (fallback == null ? '' : fallback); }
  function row(dt, dd) {
    if (!dd) return '';
    return '<dt>' + esc(dt) + '</dt><dd>' + dd + '</dd>';
  }
  function flightHTML(f) {
    if (!anyOf(f)) return '';
    var h = '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">✈️</span><h3>' + esc(t('sec.flight')) + '</h3></div><div class="cf-flightbox">';
    if (f.no || f.dep_at || f.arr_at) {
      h += '<div class="cf-flight"><span class="no">' + esc(f.no || '—') + '</span><span class="times">' + esc(fmtDT(f.dep_at) || '—') + ' → ' + esc(fmtDT(f.arr_at) || '—') + '</span></div>';
    }
    if (f.ret_no || f.ret_dep_at || f.ret_arr_at) {
      h += '<div class="cf-flight"><span class="no">' + esc(f.ret_no || '—') + '</span><span class="times">' + esc(fmtDT(f.ret_dep_at) || '—') + ' → ' + esc(fmtDT(f.ret_arr_at) || '—') + '</span></div>';
    }
    h += '</div><dl class="cf-kv" style="margin-top:8px">' +
      row(t('kv.pnr'), esc(f.pnr || '—')) + row(t('kv.eticket'), esc(f.eticket || '—')) + '</dl></section>';
    return h;
  }
  function hotelHTML(h0) {
    if (!anyOf(h0)) return '';
    var nm = v(h0.name), ad = v(h0.address);
    var hh = '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">🏨</span><h3>' + esc(t('sec.hotel')) + '</h3></div><dl class="cf-kv">';
    if (nm || ad) hh += '<dt>' + esc(t('kv.hotel')) + '</dt><dd><b>' + esc(nm || '—') + '</b>' + (ad ? '<br><span class="cf-mut">' + esc(ad) + '</span>' : '') + '</dd>';
    if (h0.checkin || h0.checkout) hh += '<dt>' + esc(t('kv.checkinout')) + '</dt><dd>' + esc(fmtD(h0.checkin) || '—') + ' ~ ' + esc(fmtD(h0.checkout) || '—') + '</dd>';
    if (v(h0.room)) hh += row(t('kv.room'), esc(v(h0.room)));
    if (h0.voucher_no) hh += row(t('kv.voucherNo'), '<b>' + esc(h0.voucher_no) + '</b>');
    hh += '</dl></section>';
    return hh;
  }
  function meetingHTML(m) {
    if (!anyOf(m)) return '';
    var h = '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">🛬</span><h3>' + esc(t('sec.meeting')) + '</h3></div><dl class="cf-kv">';
    var ap = [v(m.dep_airport), v(m.arr_airport)].filter(Boolean).join(' → ');
    if (ap) h += row(t('kv.airport'), esc(ap));
    if (v(m.terminal)) h += row(t('kv.terminal'), esc(v(m.terminal)));
    if (v(m.vendor)) h += row(t('kv.vendor'), esc(v(m.vendor)));
    if (v(m.staff_name) || m.staff_contact) {
      var staff = esc(v(m.staff_name) || '—');
      if (m.staff_contact) {
        var th = telHref(m.staff_contact);
        staff += ' · ' + (th ? '<a href="' + esc(th) + '">' + esc(m.staff_contact) + '</a>' : esc(m.staff_contact));
      }
      h += row(t('kv.staff'), staff);
    }
    if (v(m.inbound)) h += row(t('kv.inbound'), esc(v(m.inbound)));
    h += '</dl>';
    var map = safeUrl(m.map_url), photo = safeUrl(m.photo_url);
    if (map) h += '<a class="cf-biglink" href="' + esc(map) + '" target="_blank" rel="noopener">' + esc(t('btn.map')) + '</a>';
    if (photo) h += '<a class="cf-biglink sm" href="' + esc(photo) + '" target="_blank" rel="noopener">' + esc(t('btn.photo')) + '</a>';
    h += '</section>';
    return h;
  }
  function cautionsHTML(d) {
    var s = v(d.cautions); if (!s) return '';
    return '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">⚠️</span><h3>' + esc(t('sec.cautions')) + '</h3></div>' +
      '<div class="cf-caution">' + esc(s) + '</div></section>';
  }
  function qrHTML(d) {
    var qs = d.safety_qr || []; if (!qs.length) return '';
    var h = '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">🛂</span><h3>' + esc(t('sec.qr')) + '</h3></div><div class="cf-qrlist">';
    qs.forEach(function (q) {
      var u = safeUrl(q && q.url); if (!u) return;
      var lb = val(q.label) || hostOf(u);
      h += '<a class="cf-qr" href="' + esc(u) + '" target="_blank" rel="noopener"><span><b>' + esc(lb) + '</b><small>' + esc(hostOf(u)) + '</small></span><span class="go">' + esc(t('qr.go')) + '</span></a>';
    });
    h += '</div><p class="cf-note">' + esc(t('qr.note')) + '</p></section>';
    return h;
  }
  function emgHTML(d) {
    var e = d.emergency || {};
    var hq = String(e.hq || HQ_TEL), loc = String(e.local || ''), ln = val(e.local_name) || t('emg.local');
    var h = '<section class="cf-sec"><div class="cf-sec-h"><span class="cf-sec-ic" aria-hidden="true">☎️</span><h3>' + esc(t('sec.emg')) + '</h3></div><div class="cf-emg">' +
      '<a href="' + esc(telHref(hq) || HQ_TEL_HREF) + '"><span>' + esc(t('emg.hq')) + '</span><b>' + esc(hq) + '</b></a>';
    if (loc) h += '<a href="' + esc(telHref(loc) || '#') + '"><span>' + esc(ln) + '</span><b>' + esc(loc) + '</b></a>';
    else h += '<div><span>' + esc(t('emg.local')) + '</span><b>—</b></div>';
    h += '</div></section>';
    return h;
  }
  function expireHTML(d) {
    var ex = d.expires_at ? fmtD(d.expires_at) : '';
    return '<p class="cf-expire">🕒 <span><b>' + esc(t('expire.text')) + '</b>' + (ex ? ' · ' + esc(t('expire.at', { d: ex })) : '') + '</span></p>';
  }
  function toolsHTML() {
    var pad = '<button type="button" class="' + 'cf-tool gold" id="cfPrintBtn">' + esc(t('tool.print')) + '</button>';
    return '<div class="cf-tools">' +
      '<div class="cf-fsrow">' +
        '<button type="button" class="cf-fsbtn" id="cfBigMinus" aria-label="' + esc(t('tool.smallerAria')) + '">' + esc(t('tool.smaller')) + '</button>' +
        '<div class="cf-fsval" id="cfBigVal">' + esc(t('tool.bigLabel', { p: 100 })) + '</div>' +
        '<button type="button" class="cf-fsbtn" id="cfBigPlus" aria-label="' + esc(t('tool.biggerAria')) + '">' + esc(t('tool.bigger')) + '</button>' +
      '</div>' +
      '<div class="cf-toolgrid">' +
        pad +
        '<button type="button" class="cf-tool teal" id="cfTtsBtn" aria-pressed="false">' + esc(t('tool.tts')) + '</button>' +
        '<a class="cf-tool" href="' + esc(TALK_URL) + '" target="_blank" rel="noopener">' + esc(t('tool.talk')) + '</a>' +
        '<a class="cf-tool" href="' + esc(HQ_TEL_HREF) + '">' + esc(t('tool.tel')) + '</a>' +
      '</div>' +
      '<button type="button" class="cf-ackbtn" id="cfAckBtn"><span>' + esc(t('ack.btn')) + '</span><small>' + esc(t('ack.sub')) + '</small></button>' +
      '<p class="cf-ackstate" id="cfAckState" role="status" aria-live="polite"></p>' +
      '</div>';
  }
  function docHTML(d) {
    var kind = d.kind === 'hotel_voucher' ? 'hotel_voucher' : 'confirmation';
    var isHV = kind === 'hotel_voucher';
    var lead = v(d.lead_name), prod = v(d.product_title);
    var period = (d.departure_date || d.return_date) ? (fmtD(d.departure_date) || '—') + ' ~ ' + (fmtD(d.return_date) || '—') : '—';
    var pax = d.pax ? (esc(String(d.pax)) + ' ' + esc(t('f.paxUnit'))) : '—';
    var h = '<article id="cfDoc" data-big="0" aria-label="' + esc(t('topTitle')) + '">';
    h += '<div class="cf-hero"><div class="cf-hero-top">' +
      '<span class="cf-kindpill' + (isHV ? ' teal' : '') + '">' + esc(t('doc.kind.' + kind)) + '</span>' +
      (state.demo ? '<span class="cf-demopill">' + esc(t('demo.badge')) + '</span>' : '') +
      '</div>' +
      '<h2>' + esc(lead || '—') + '</h2>' +
      '<div class="cf-hero-code">' + esc(d.code || '—') + '</div>' +
      '<div class="cf-hero-grid">' +
        '<div><span>' + esc(t('f.period')) + '</span><b>' + esc(period) + '</b></div>' +
        '<div><span>' + esc(t('f.pax')) + '</span><b>' + pax + '</b></div>' +
        '<div style="grid-column:1/-1"><span>' + esc(t('f.product')) + '</span><b>' + esc(prod || '—') + '</b></div>' +
      '</div>' +
      (state.demo ? '<div class="cf-hero-note">' + esc(t('demo.note')) + '</div>' : '') +
      '</div>';
    h += toolsHTML();
    var secs = [];
    if (isHV) {
      secs.push(hotelHTML(d.hotel)); secs.push(meetingHTML(d.meeting)); secs.push(flightHTML(d.flight));
    } else {
      secs.push(flightHTML(d.flight)); secs.push(hotelHTML(d.hotel)); secs.push(meetingHTML(d.meeting));
    }
    secs.push(cautionsHTML(d)); secs.push(qrHTML(d)); secs.push(emgHTML(d));
    h += secs.join('');
    h += expireHTML(d);
    h += '</article>';
    if (state.docs.length > 1) {
      h += '<div class="cf-sec" role="group" aria-label="' + esc(t('sw.title')) + '" style="display:flex;gap:6px;flex-wrap:wrap;padding:10px">' +
        state.docs.map(function (x, i) {
          var kl = t('doc.kind.' + (x.kind === 'hotel_voucher' ? 'hotel_voucher' : 'confirmation'));
          return '<button type="button" class="cf-tool' + (i === state.idx ? ' on' : '') + '" data-cf-sw="' + i + '" style="flex:1 1 140px">' + esc(kl) + '</button>';
        }).join('') + '</div>';
    }
    return h;
  }

  function renderDoc() {
    var host = $('cfDocHost'); if (!host) return;
    if (!state.doc) { host.innerHTML = ''; return; }
    host.innerHTML = docHTML(state.doc);
    bindDoc();
    applyBig(); paintTTS(); paintAck();
  }

  /* ================================================================ 큰 글씨 */
  function applyBig() {
    var el = $('cfDoc'); if (!el) return;
    el.setAttribute('data-big', String(state.big));
    el.style.setProperty('--cf-fs', (15 * BIG[state.big]).toFixed(2) + 'px');
    var lab = $('cfBigVal'); if (lab) lab.textContent = t('tool.bigLabel', { p: Math.round(BIG[state.big] * 100) });
    var bm = $('cfBigMinus'); if (bm) bm.disabled = state.big <= 0;
    var bp = $('cfBigPlus'); if (bp) bp.disabled = state.big >= BIG.length - 1;
  }
  function setBig(n) { state.big = Math.max(0, Math.min(BIG.length - 1, n)); applyBig(); }

  /* ================================================================ 인쇄 (A4 큰 글씨) */
  function doPrint() {
    document.documentElement.classList.add('cf-print-big');
    var cleaned = false;
    var cleanup = function () {
      if (cleaned) return; cleaned = true;
      document.documentElement.classList.remove('cf-print-big');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(function () {
      try { window.print(); } catch (e) { }
      setTimeout(cleanup, 1200);
    }, 50);
  }

  /* ================================================================ 소리로 듣기 (speechSynthesis · zero API) */
  function ttsText() {
    var d = state.doc; if (!d) return '';
    var L = [];
    L.push(t('ttsHead'));
    L.push(t('doc.kind.' + (d.kind === 'hotel_voucher' ? 'hotel_voucher' : 'confirmation')));
    L.push(t('f.code') + ' ' + (d.code || ''));
    L.push(t('f.lead') + ' ' + v(d.lead_name));
    var period = (d.departure_date || d.return_date) ? (fmtD(d.departure_date) || '') + ' ' + t('v_to') + ' ' + (fmtD(d.return_date) || '') : '';
    if (period) L.push(t('f.period') + ' ' + period);
    if (d.pax) L.push(t('f.pax') + ' ' + d.pax + ' ' + t('f.paxUnit'));
    if (v(d.product_title)) L.push(t('f.product') + ' ' + v(d.product_title));
    var f = d.flight || {}, h = d.hotel || {}, m = d.meeting || {};
    if (anyOf(f)) {
      L.push(t('ttsFlight'));
      if (f.no) L.push(t('f.outbound') + ' ' + f.no + ' ' + (fmtDT(f.dep_at) || '') + ' ' + t('v_to') + ' ' + (fmtDT(f.arr_at) || ''));
      if (f.ret_no) L.push(t('f.inboundFlight') + ' ' + f.ret_no + ' ' + (fmtDT(f.ret_dep_at) || '') + ' ' + t('v_to') + ' ' + (fmtDT(f.ret_arr_at) || ''));
      if (f.pnr) L.push(t('kv.pnr') + ' ' + f.pnr);
      if (f.eticket) L.push(t('kv.eticket') + ' ' + f.eticket);
    }
    if (anyOf(h)) {
      L.push(t('ttsHotel'));
      if (v(h.name)) L.push(v(h.name));
      if (v(h.address)) L.push(v(h.address));
      if (h.checkin || h.checkout) L.push(t('kv.checkinout') + ' ' + (fmtD(h.checkin) || '') + ' ' + t('v_to') + ' ' + (fmtD(h.checkout) || ''));
      if (v(h.room)) L.push(t('kv.room') + ' ' + v(h.room));
      if (h.voucher_no) L.push(t('kv.voucherNo') + ' ' + h.voucher_no);
    }
    if (anyOf(m)) {
      L.push(t('ttsMeeting'));
      var ap = [v(m.dep_airport), v(m.arr_airport)].filter(Boolean).join(' ' + t('v_to') + ' ');
      if (ap) L.push(t('kv.airport') + ' ' + ap);
      if (v(m.terminal)) L.push(t('kv.terminal') + ' ' + v(m.terminal));
      if (v(m.vendor)) L.push(t('kv.vendor') + ' ' + v(m.vendor));
      if (v(m.staff_name)) L.push(t('kv.staff') + ' ' + v(m.staff_name));
      if (m.staff_contact) L.push(t('v_tel') + ' ' + m.staff_contact);
      if (v(m.inbound)) L.push(t('kv.inbound') + ' ' + v(m.inbound));
    }
    if (v(d.cautions)) { L.push(t('ttsCautions')); L.push(v(d.cautions).replace(/\n+/g, '. ')); }
    (d.safety_qr || []).forEach(function (q) { if (q && safeUrl(q.url)) L.push(t('ttsQr') + ' ' + (val(q.label) || hostOf(q.url))); });
    var e = d.emergency || {};
    L.push(t('ttsEmg'));
    L.push(t('emg.hq') + ' ' + String(e.hq || HQ_TEL));
    if (e.local) L.push((val(e.local_name) || t('emg.local')) + ' ' + e.local);
    L.push(t('ttsExpire'));
    L.push(t('expire.text') + (d.expires_at ? ' ' + t('expire.at', { d: fmtD(d.expires_at) }) : ''));
    return L.filter(Boolean).join('. ');
  }
  function paintTTS() {
    var b = $('cfTtsBtn'); if (!b) return;
    b.classList.toggle('on', !!state.speaking);
    b.setAttribute('aria-pressed', state.speaking ? 'true' : 'false');
    b.textContent = state.speaking ? t('tool.ttsStop') : t('tool.tts');
  }
  function stopTTS() {
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { }
    if (state.speaking) { state.speaking = false; paintTTS(); }
  }
  function toggleTTS() {
    if (state.speaking) { stopTTS(); return; }
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') { toast(t('tool.ttsNa')); return; }
    var text = ttsText(); if (!text) return;
    try { window.speechSynthesis.cancel(); } catch (e) { }
    try {
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = LOCALE[state.lang] || 'ko-KR';
      u.rate = 0.95; u.pitch = 1;
      u.onend = function () { state.speaking = false; paintTTS(); };
      u.onerror = function () { state.speaking = false; paintTTS(); };
      state.speaking = true; paintTTS();
      window.speechSynthesis.speak(u);
    } catch (e) {
      state.speaking = false; paintTTS(); toast(t('tool.ttsNa'));
    }
  }

  /* ================================================================ ✅ 안내 확인했어요 */
  function ackKey() {
    var d = state.doc; if (!d) return '';
    return 'mm_confirm_ack_' + (state.demo ? 'demo_' : '') + String(d.code || '') + '_' + String(d.kind || 'confirmation');
  }
  function loadAck() { try { return JSON.parse(localStorage.getItem(ackKey()) || 'null'); } catch (e) { return null; } }
  function ackAt() {
    var rec = loadAck();
    return (rec && rec.ack_at) || (state.doc && state.doc.ack_at) || null;
  }
  function paintAck() {
    var btn = $('cfAckBtn'), st = $('cfAckState'); if (!btn) return;
    var at = ackAt();
    if (at) {
      btn.classList.add('done');
      btn.setAttribute('aria-disabled', 'true');
      btn.innerHTML = '<span>' + esc(t('ack.done')) + '</span>';
      if (st) { st.className = 'cf-ackstate done'; st.textContent = t('ack.doneAt', { t: fmtAck(at) }); }
    } else {
      btn.classList.remove('done');
      btn.removeAttribute('aria-disabled');
      btn.innerHTML = '<span>' + esc(t('ack.btn')) + '</span><small>' + esc(t('ack.sub')) + '</small>';
      if (st) { st.className = 'cf-ackstate'; st.textContent = ''; }
    }
  }
  function doAck() {
    var d = state.doc; if (!d) return;
    if (ackAt()) return;
    var now = new Date().toISOString();
    d.ack_at = now;
    try { localStorage.setItem(ackKey(), JSON.stringify({ ack_at: now, method: 'web', code: d.code, kind: d.kind })); } catch (e) { }
    paintAck();
    toast(state.demo ? t('ack.local') : t('ack.saved'));
    if (!state.demo && state.code && state.last4) {
      rpc('confirmation_ack', { p_code: state.code, p_last4: state.last4, p_method: 'web' }).then(function (res) {
        if (res && res.ok && res.ack_at) {
          d.ack_at = res.ack_at;
          try { localStorage.setItem(ackKey(), JSON.stringify({ ack_at: res.ack_at, method: 'web', code: d.code, kind: d.kind })); } catch (e) { }
          paintAck();
        }
      }).catch(function () { /* 이 기기에만 저장된 상태 유지 */ });
    }
  }

  /* ================================================================ 이벤트 */
  function bindDoc() {
    var b;
    if ((b = $('cfBigMinus'))) b.addEventListener('click', function () { setBig(state.big - 1); });
    if ((b = $('cfBigPlus'))) b.addEventListener('click', function () { setBig(state.big + 1); });
    if ((b = $('cfPrintBtn'))) b.addEventListener('click', doPrint);
    if ((b = $('cfTtsBtn'))) b.addEventListener('click', toggleTTS);
    if ((b = $('cfAckBtn'))) b.addEventListener('click', doAck);
    Array.prototype.forEach.call(document.querySelectorAll('[data-cf-sw]'), function (x) {
      x.addEventListener('click', function () {
        var i = Number(x.getAttribute('data-cf-sw')); if (isNaN(i) || !state.docs[i]) return;
        stopTTS(); state.idx = i; state.doc = state.docs[i]; renderDoc();
      });
    });
  }
  function bindLookup() {
    var f = $('cfForm');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); doLookup(); });
    var l4 = $('cfLast4');
    if (l4) l4.addEventListener('input', function () { l4.value = l4.value.replace(/[^0-9A-Za-z]/g, '').toUpperCase().slice(0, 4); });
    var d = $('cfDemoBtn');
    if (d) d.addEventListener('click', function () { showErr(''); showDemo(); try { $('cfDoc').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } });
  }
  function bindLang() {
    var s = $('cfLang');
    if (s) s.addEventListener('change', function () { setLang(s.value); });
  }
  function setLang(code) {
    if (!DICT[code]) code = 'ko';
    state.lang = code;
    try { localStorage.setItem('mm_lang', code); } catch (e) { }
    stopTTS();
    document.documentElement.lang = code === 'zh' ? 'zh-CN' : code;
    document.title = t('docTitle');
    renderApp();
  }

  function renderApp() {
    var app = $('cfApp'); if (!app) return;
    app.innerHTML = headerHTML() + '<main class="cf-main">' + lookHTML() + '<div id="cfDocHost"></div>' + footHTML() + '</main>';
    bindLang(); bindLookup();
    if (state.doc) renderDoc();
  }

  /* ================================================================ 초기화 */
  function init() {
    var q = new URLSearchParams(location.search || '');
    var ql = q.get('lang');
    var saved = ''; try { saved = localStorage.getItem('mm_lang') || ''; } catch (e) { }
    var nav = (navigator.language || 'ko').toLowerCase();
    var guess = nav.indexOf('ko') === 0 ? 'ko' : nav.indexOf('ja') === 0 ? 'ja' : nav.indexOf('zh') === 0 ? 'zh' : 'en';
    var lang = ql && DICT[ql] ? ql : (saved && DICT[saved] ? saved : 'ko');
    state.lang = lang || guess || 'ko';
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : state.lang;
    document.title = t('docTitle');

    renderApp();

    var ref = q.get('ref');
    if (ref) { var ce = $('cfCode'); if (ce) ce.value = String(ref).toUpperCase().slice(0, 24); var l4 = $('cfLast4'); if (l4) { try { l4.focus({ preventScroll: true }); } catch (e) { } } }
    if (q.get('demo') === '1') showDemo();

    window.addEventListener('beforeunload', stopTTS);
    document.addEventListener('visibilitychange', function () { if (document.hidden && state.speaking) stopTTS(); });

    window.CF_CONFIRM = { state: state, t: t, showDemo: showDemo, doLookup: doLookup, setLang: setLang, ttsText: ttsText };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
