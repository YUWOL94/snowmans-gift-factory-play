// PROTOTYPE - NOT FOR PRODUCTION
// Question: 고른 눈사람을 움직여 생산·분류·포장하고 선물 10개를 배송하는 3~4분이, 친구에게 주는 따뜻한 크리스마스 카드처럼 느껴지는가?
// Date: 2026-12-10 (v2)
//
// ============================================================================================
//  에셋 표 (그림·소리 교체는 이 파일 하나만 보면 됩니다)
// ============================================================================================
//  지금 배경 3장과 방향 버튼 4개는 제작자의 최종 그림이고, 나머지는 코드로 그린 "임시 그래픽"입니다.
//  주소 끝에 ?dev=1 을 붙이면 왼쪽 아래에 "임시 그래픽 N개"가 보이고, 누르면 임시 그림마다 테두리가 생깁니다.
//
//  임시 그래픽을 최종 PNG로 바꾸는 법 (예: 북극곰 눈사람)
//    1. PNG를 file 칸에 적힌 경로에 넣습니다.   → assets/staff/bear-front.png
//    2. 같은 줄의 use: false 를 use: true 로 바꿉니다.
//    3. 새로고침. 게임이 그 PNG를 w × h 크기 상자에 맞춰 그리고, "임시" 표시가 사라집니다.
//
//  w, h   : 게임 화면에서 그 그림이 차지하는 크기 (게임 화면 전체는 540 × 960)
//           PNG는 이 비율로, 2~3배 크기로 만들면 선명합니다 (예: 120 × 110 → 360 × 330 px).
//           배경은 투명(PNG 알파)으로 만들어 주세요.
//  x, y   : 그 그림의 화면 위치 (왼쪽 위 기준). 위치가 정해지지 않은 것(선물, 눈사람 등)은 없음.
//  frames : 여러 장면이 가로로 이어진 그림(스프라이트)이면 장 수. 1이면 한 장.
//           눈사람 걷기는 frames: 4 (가로로 4장: 서 있기, 걸음1, 서 있기, 걸음2). 옆모습은 오른쪽을 보게
//           그리면 왼쪽은 게임이 좌우를 뒤집어 씁니다.
//
//  소리 (sfx, bgm) 도 같은 방법입니다: 파일을 넣고 use: true.
//  배경음악은 assets/bgm/bgm.mp3 를 넣고 use: true 로 바꾸면 반복 재생됩니다.
// ============================================================================================

window.ASSET_TABLE = {
  // ---- 배경 (최종, 제작자 그림) --------------------------------------------------------------
  bg_title:   { use: true, file: 'assets/bg/title-exterior.jpg',  x: 0, y: 0, w: 540, h: 960, note: '타이틀·배송 연출 배경' },
  bg_factory: { use: true, file: 'assets/bg/factory-interior.jpg', x: 0, y: 0, w: 540, h: 960, note: '공장 내부 배경 (설비 없는 그림)' },
  bg_ending:  { use: true, file: 'assets/bg/ending-card.jpg',     x: 0, y: 0, w: 540, h: 960, note: '엔딩 카드 (문구는 게임이 씀)' },

  // ---- 설비: 단계마다 한 장 (임시) ------------------------------------------------------------
  producer_1: { use: false, file: 'assets/machines/producer-lv1.png', x: 26, y: 360, w: 162, h: 135, note: '생산기 1단계' },
  producer_2: { use: false, file: 'assets/machines/producer-lv2.png', x: 26, y: 360, w: 162, h: 135, note: '(v2에서 쓰지 않음) 생산기 2단계' },
  producer_3: { use: false, file: 'assets/machines/producer-lv3.png', x: 26, y: 360, w: 162, h: 135, note: '(v2에서 쓰지 않음) 생산기 3단계' },
  sorter_1:   { use: false, file: 'assets/machines/sorter-lv1.png',   x: 8,  y: 500, w: 178, h: 128, note: '분류기 1단계 (빨강·초록·보라 바구니)' },
  sorter_2:   { use: false, file: 'assets/machines/sorter-lv2.png',   x: 8,  y: 500, w: 178, h: 128, note: '(v2에서 쓰지 않음) 분류기 2단계' },
  sorter_3:   { use: false, file: 'assets/machines/sorter-lv3.png',   x: 8,  y: 500, w: 178, h: 128, note: '(v2에서 쓰지 않음) 분류기 3단계' },
  wrapper_1:  { use: false, file: 'assets/machines/wrapper-lv1.png',  x: 6,  y: 640, w: 186, h: 130, note: '포장기 1단계 (포장지 롤 3개)' },
  wrapper_2:  { use: false, file: 'assets/machines/wrapper-lv2.png',  x: 6,  y: 640, w: 186, h: 130, note: '(v2에서 쓰지 않음) 포장기 2단계' },
  wrapper_3:  { use: false, file: 'assets/machines/wrapper-lv3.png',  x: 6,  y: 640, w: 186, h: 130, note: '(v2에서 쓰지 않음) 포장기 3단계' },

  // ---- 컨베이어: 틀(고정) 한 장, 벨트 움직임은 게임이 위에 그림 (임시) -------------------------
  conveyor_1: { use: false, file: 'assets/conveyor/conveyor.png', x: 176, y: 432, w: 340, h: 62, note: '생산 구역 컨베이어' },
  conveyor_2: { use: false, file: 'assets/conveyor/conveyor.png', x: 176, y: 562, w: 340, h: 62, note: '분류 구역 컨베이어' },
  conveyor_3: { use: false, file: 'assets/conveyor/conveyor.png', x: 186, y: 708, w: 330, h: 62, note: '포장 구역 컨베이어' },

  // ---- 구역 간판 (임시) ------------------------------------------------------------------------
  sign_produce: { use: false, file: 'assets/signs/sign-produce.png', x: 204, y: 384, w: 146, h: 34, note: '생산 구역 간판' },
  sign_sort:    { use: false, file: 'assets/signs/sign-sort.png',    x: 204, y: 514, w: 146, h: 34, note: '분류 구역 간판' },
  sign_wrap:    { use: false, file: 'assets/signs/sign-wrap.png',    x: 204, y: 649, w: 146, h: 34, note: '포장 구역 간판' },

  // ---- 눈사람 4종: 앞·뒤·옆 3방향 × 걷기 4장 (frames: 4), 크기 56 × 66 (임시) ---------------------
  staff_bear_front:       { use: false, file: 'assets/staff/bear-front.png', w: 56, h: 66, frames: 4, note: '북극곰 탈 + 파란 목도리 · 앞모습' },
  staff_bear_back:        { use: false, file: 'assets/staff/bear-back.png', w: 56, h: 66, frames: 4, note: '북극곰 탈 + 파란 목도리 · 뒷모습' },
  staff_bear_side:        { use: false, file: 'assets/staff/bear-side.png', w: 56, h: 66, frames: 4, note: '북극곰 탈 + 파란 목도리 · 옆모습, 오른쪽을 봄' },
  staff_rabbit_front:     { use: false, file: 'assets/staff/rabbit-front.png', w: 56, h: 66, frames: 4, note: '토끼 탈 + 분홍 목도리 · 앞모습' },
  staff_rabbit_back:      { use: false, file: 'assets/staff/rabbit-back.png', w: 56, h: 66, frames: 4, note: '토끼 탈 + 분홍 목도리 · 뒷모습' },
  staff_rabbit_side:      { use: false, file: 'assets/staff/rabbit-side.png', w: 56, h: 66, frames: 4, note: '토끼 탈 + 분홍 목도리 · 옆모습, 오른쪽을 봄' },
  staff_reindeer_front:   { use: false, file: 'assets/staff/reindeer-front.png', w: 56, h: 66, frames: 4, note: '순록 탈 + 빨간 체크 목도리, 방울 · 앞모습' },
  staff_reindeer_back:    { use: false, file: 'assets/staff/reindeer-back.png', w: 56, h: 66, frames: 4, note: '순록 탈 + 빨간 체크 목도리, 방울 · 뒷모습' },
  staff_reindeer_side:    { use: false, file: 'assets/staff/reindeer-side.png', w: 56, h: 66, frames: 4, note: '순록 탈 + 빨간 체크 목도리, 방울 · 옆모습, 오른쪽을 봄' },
  staff_cat_front:        { use: false, file: 'assets/staff/cat-front.png', w: 56, h: 66, frames: 4, note: '고양이 탈 + 보라 목도리, 별 · 앞모습' },
  staff_cat_back:         { use: false, file: 'assets/staff/cat-back.png', w: 56, h: 66, frames: 4, note: '고양이 탈 + 보라 목도리, 별 · 뒷모습' },
  staff_cat_side:         { use: false, file: 'assets/staff/cat-side.png', w: 56, h: 66, frames: 4, note: '고양이 탈 + 보라 목도리, 별 · 옆모습, 오른쪽을 봄' },

  // ---- 선물 상자 (임시) ------------------------------------------------------------------------
  gift_red:    { use: false, file: 'assets/gifts/box-red.png',    w: 34, h: 32, note: '분류 전 빨강 상자' },
  gift_green:  { use: false, file: 'assets/gifts/box-green.png',  w: 34, h: 32, note: '분류 전 초록 상자' },
  gift_purple: { use: false, file: 'assets/gifts/box-purple.png', w: 34, h: 32, note: '분류 전 보라 상자' },
  wrapped_red:   { use: false, file: 'assets/gifts/wrapped-red.png',   w: 34, h: 36, note: '포장 완료: 빨강 포장지' },
  wrapped_green: { use: false, file: 'assets/gifts/wrapped-green.png', w: 34, h: 36, note: '포장 완료: 초록 포장지' },
  wrapped_cream: { use: false, file: 'assets/gifts/wrapped-cream.png', w: 34, h: 36, note: '포장 완료: 크림·금색 포장지' },

  // ---- 상자 속 선물 6종: 포장 주문서에 나옴 (임시) --------------------------------------------------------------------
  toy_teddy:  { use: false, file: 'assets/toys/teddy.png',     w: 64, h: 64, note: '곰인형' },
  toy_train:  { use: false, file: 'assets/toys/train.png',     w: 64, h: 64, note: '장난감 기차' },
  toy_horse:  { use: false, file: 'assets/toys/horse.png',     w: 64, h: 64, note: '흔들목마' },
  toy_star:   { use: false, file: 'assets/toys/star.png',      w: 64, h: 64, note: '별 장식' },
  toy_music:  { use: false, file: 'assets/toys/musicbox.png',  w: 64, h: 64, note: '오르골' },
  toy_globe:  { use: false, file: 'assets/toys/snowglobe.png', w: 64, h: 64, note: '눈꽃 스노볼' },

  // ---- 포장 재료 (임시) ------------------------------------------------------------------------
  paper_red:    { use: false, file: 'assets/items/paper-red.png',    w: 64, h: 56, note: '빨강 포장지 롤' },
  paper_green:  { use: false, file: 'assets/items/paper-green.png',  w: 64, h: 56, note: '초록 포장지 롤' },
  paper_cream:  { use: false, file: 'assets/items/paper-cream.png',  w: 64, h: 56, note: '크림·금색 포장지 롤' },
  ribbon_red:   { use: false, file: 'assets/items/ribbon-red.png',   w: 56, h: 56, note: '빨강 리본 실패' },
  ribbon_green: { use: false, file: 'assets/items/ribbon-green.png', w: 56, h: 56, note: '초록 리본 실패' },
  ribbon_gold:  { use: false, file: 'assets/items/ribbon-gold.png',  w: 56, h: 56, note: '금색 리본 실패' },

  // ---- 기타 (임시) -----------------------------------------------------------------------------
  sleigh: { use: false, file: 'assets/items/sleigh.png', w: 220, h: 90, note: '순록이 이끄는 산타 썰매 (오른쪽을 보고)' },
  logo:   { use: false, file: 'assets/ui/logo.png',      x: 40, y: 64, w: 460, h: 150, note: '타이틀 로고 (게임 제목)' },
  bubble: { use: false, file: 'assets/ui/bubble.png',    w: 150, h: 40, note: '설비·동료 위 상호작용 말풍선 (가운데 글씨는 게임이 씀)' },

  // ---- 방향 버튼 (최종, 제작자 그림 · 모바일에서만 보임) ----------------------------------------
  dpad_up:    { use: true, file: 'assets/ui/dpad-up.png',    w: 70, h: 70, note: '위 버튼 (투명 PNG, 정사각형)' },
  dpad_down:  { use: true, file: 'assets/ui/dpad-down.png',  w: 70, h: 70, note: '아래 버튼' },
  dpad_left:  { use: true, file: 'assets/ui/dpad-left.png',  w: 70, h: 70, note: '왼쪽 버튼' },
  dpad_right: { use: true, file: 'assets/ui/dpad-right.png', w: 70, h: 70, note: '오른쪽 버튼' },

  // ---- 효과음 (없으면 코드로 만든 소리) ---------------------------------------------------------
  sfx_tap:     { use: false, file: 'assets/sfx/tap.mp3',     note: '버튼·생산기·말 걸기' },
  sfx_correct: { use: false, file: 'assets/sfx/correct.mp3', note: '분류·포장 성공' },
  sfx_wrong:   { use: false, file: 'assets/sfx/wrong.mp3',   note: '틀림 (부드러운 소리)' },
  sfx_unlock:  { use: false, file: 'assets/sfx/unlock.mp3',  note: '미니게임 완료 · 배송 준비 완료' },
  sfx_bells:   { use: false, file: 'assets/sfx/bells.mp3',   note: '썰매 출발 방울 소리' },

  // ---- 배경음악 (추후 제공) ----------------------------------------------------------------------
  bgm: { use: false, file: 'assets/bgm/bgm.mp3', note: '배경음악, 반복 재생' },
};

// ---- Loader: use: true 인 파일만 불러옵니다 (없는 파일은 요청하지 않음) -----------------------
window.ASSETS = (function () {
  const T = window.ASSET_TABLE, img = {}, snd = {}, failed = {};
  let pending = 0;
  for (const id in T) {
    const a = T[id];
    if (!a.use) continue;
    if (id.startsWith('sfx_') || id === 'bgm') {
      const el = new Audio(); el.preload = 'auto';
      el.addEventListener('error', () => { failed[id] = true; delete snd[id]; });
      el.src = a.file; snd[id] = el;
      continue;
    }
    const im = new Image(); pending++;
    im.onload = () => { img[id] = im; pending--; };
    im.onerror = () => { failed[id] = true; pending--; };
    im.src = a.file;
  }
  return {
    table: T,
    image: id => img[id] || null,         // the final image, or null: the placeholder draws
    sound: id => snd[id] || null,
    failed,
    get loading() { return pending > 0; },
    isFinal: id => !!img[id],
  };
})();
