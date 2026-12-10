// PROTOTYPE - NOT FOR PRODUCTION
// Question: 고른 눈사람을 움직여 생산·분류·포장하고 선물 10개를 배송하는 3~4분이, 친구에게 주는 따뜻한 크리스마스 카드처럼 느껴지는가?
// Date: 2026-12-10 (v2)
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// 게임의 모든 숫자는 여기 있습니다. value만 바꾸면 바로 적용됩니다.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)

  // ---- 목표 -------------------------------------------------------------------------------
  delivery_goal: { value: 10, min: 1, max: 100, step: 1 },        // 플레이어가 직접 포장한 선물 몇 개면 배송 출발
  sort_min_gifts: { value: 1, min: 1, max: 10, step: 1 },         // 분류기가 작동하는 대기 선물 수 (1개부터)

  // ---- 미니게임 ----------------------------------------------------------------------------
  sort_time: { value: 20, min: 8, max: 60, step: 1 },             // 분류 미니게임 제한 시간 (초), 다 분류하면 바로 끝
  sort_batch: { value: 5, min: 1, max: 12, step: 1 },             // 분류 한 판에 나오는 최대 선물 수
  sort_belt_speed: { value: 70, min: 20, max: 200, step: 5 },     // 분류 컨베이어 속도 (px/초), 첫 판
  sort_speed_ramp: { value: 1.2, min: 1, max: 2, step: 0.05 },    // 판마다 곱해지는 속도 배율
  sort_speed_max: { value: 120, min: 40, max: 260, step: 5 },     // 분류 컨베이어 최고 속도 (px/초)
  wrap_time: { value: 20, min: 8, max: 60, step: 1 },             // 포장 미니게임 제한 시간 (초), 다 포장하면 바로 끝
  wrap_batch: { value: 5, min: 1, max: 12, step: 1 },             // 포장 한 판의 최대 선물 수
  result_time: { value: 0.9, min: 0.3, max: 3, step: 0.1 },       // 미니게임 끝 "완료!" 표시 시간 (초)

  // ---- 생산 --------------------------------------------------------------------------------
  tap_cooldown: { value: 0.35, min: 0, max: 2, step: 0.05 },      // 생산기 연타 간격 (초)
  pile_max: { value: 12, min: 3, max: 40, step: 1 },              // 분류 대기 선물 최대 수
  belt_speed: { value: 120, min: 30, max: 300, step: 5 },         // 생산 컨베이어 위 선물 속도 (px/초)

  // ---- 움직임 ------------------------------------------------------------------------------
  walk_speed: { value: 180, min: 60, max: 400, step: 10 },        // 플레이어 눈사람 걷는 속도 (px/초)
  npc_speed: { value: 70, min: 20, max: 200, step: 5 },           // 동료 눈사람 걷는 속도 (px/초)
  interact_range: { value: 64, min: 20, max: 160, step: 2 },      // 설비 앞 몇 px 안에 오면 E·말풍선이 켜지나
  hop_height: { value: 16, min: 0, max: 40, step: 1 },            // 컨베이어를 건널 때 폴짝 뛰는 높이 (px)

  // ---- 방향 버튼 (모바일) ------------------------------------------------------------------
  dpad_size: { value: 68, min: 40, max: 110, step: 2 },           // 버튼 하나의 크기 (px, 게임 화면 540 기준)
  dpad_alpha: { value: 0.8, min: 0.3, max: 1, step: 0.05 },       // 누르지 않을 때의 불투명도 (배경이 비쳐 보이게)

  // ---- 연출 --------------------------------------------------------------------------------
  sleigh_time: { value: 6, min: 2, max: 15, step: 0.5 },          // 썰매 비행 연출 (초)
  ending_line_gap: { value: 1.1, min: 0.2, max: 4, step: 0.1 },   // 엔딩 문구 한 줄씩 나오는 간격 (초)
  ending_fade: { value: 2, min: 0.2, max: 5, step: 0.1 },         // 엔딩 카드가 서서히 나타나는 시간 (초)

  // ---- 소리 --------------------------------------------------------------------------------
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },             // 효과음 전체 크기
  bgm_volume: { value: 0.4, min: 0, max: 1, step: 0.05 },         // 배경음악 크기
};
