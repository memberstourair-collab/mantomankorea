/* =========================================================================
   SL 휴먼타임즈 · SL Human Times — 매일 고정 코너 데이터 (2026-12-30)
   · 오늘의 명언 한마디 / 오늘의 여행 회화 한마디 (KO · EN · JA · ZH)
   · 매일 아침 이 파일의 데이터만 바꾸면 /news/ 첫 화면의 「매일 고정 코너」가 갱신됩니다.
     (news.js renderCorners() 가 window.HLT_CORNERS 를 읽어 그립니다)
   · date: 오늘 날짜(YYYY-MM-DD) — 화면에 언어별 날짜로 표시
   ========================================================================= */
window.HLT_CORNERS = {
  date: '2026-12-30',
  title: { ko: '매일 고정 코너', en: 'Daily corners', ja: '毎日の定番コーナー', zh: '每日固定栏目' },
  quote: {
    label: { ko: '오늘의 명언 한마디', en: "Today's quote", ja: '今日の一言', zh: '今日格言' },
    head: {
      ko: '담수지교(淡水之交)',
      en: 'Dànshuǐ zhī jiāo (淡水之交)',
      ja: '淡水之交（たんすいのこう）',
      zh: '淡水之交'
    },
    sub: {
      ko: '“맑은 물처럼 담담한 사귐” (『장자』 「산목」편 유래)',
      en: '“A friendship as plain as clear water” (from the Shanmu chapter of Zhuangzi)',
      ja: '「澄んだ水のように淡々とした交わり」（『荘子』「山木」篇より）',
      zh: '“如清水般平淡的交情”（出自《庄子·山木》）'
    },
    body: {
      ko: '지나치게 뜨겁거나 계산적이지 않은 관계가 오래 갑니다. 여행지에서의 인연도, 오래 함께하는 파트너십도 결국 담담한 신뢰에서 빛납니다.',
      en: 'Relationships that are neither overheated nor calculating last longer. The connections you make on a trip, and partnerships that go the distance, ultimately shine through calm, unforced trust.',
      ja: '熱すぎず、損得勘定のない関係ほど長く続きます。旅先で結ばれたご縁も、長く連れ添うパートナーシップも、結局は淡々とした信頼の中でこそ輝きます。',
      zh: '既不炙热也不计较的关系，才能长久。旅途中的缘分，长期同行的伙伴关系，终究都是在平淡的信任中闪耀。'
    }
  },
  phrase: {
    label: { ko: '오늘의 여행 회화 한마디', en: "Today's travel phrase", ja: '今日の旅のひとこと', zh: '今日旅行用语' },
    topic: { ko: '호텔 체크인', en: 'Hotel check-in', ja: 'ホテルのチェックイン', zh: '酒店入住' },
    lines: [
      {
        code: 'ko',
        text: '체크인 부탁합니다.',
        pron: { en: 'Che-keu-in bu-tak-ham-ni-da', ja: 'チェクイン プタカムニダ', zh: '切克因 普塔哈姆尼达' }
      },
      {
        code: 'en',
        text: "I'd like to check in, please.",
        pron: { ko: '아이드 라이크 투 체크 인, 플리즈', ja: 'アイド ライク トゥ チェックイン、プリーズ', zh: '艾德 莱克 图 切克因，普利兹' }
      },
      {
        code: 'ja',
        text: 'チェックインをお願いします。',
        pron: { ko: '쳇쿠인오 오네가이시마스', en: 'Chekku-in o onegai shimasu', zh: '切库因 奥 奥内盖伊西马斯' }
      },
      {
        code: 'zh',
        text: '我想办理入住。',
        pron: { ko: 'Wǒ xiǎng bànlǐ rùzhù / 워 샹 반리 루주', en: 'Wǒ xiǎng bànlǐ rùzhù', ja: 'ウォー シャン バンリー ルージュー' }
      }
    ]
  }
};
