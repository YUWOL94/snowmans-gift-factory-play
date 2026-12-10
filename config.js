// PROTOTYPE - NOT FOR PRODUCTION
// Question: 생산 → 분류 → 포장 → 고용·업그레이드 흐름이 3~5분 안에 기분 좋게 이어지고, 공장이 살아나는 게 눈에 보이는가?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// 게임의 모든 숫자는 여기 있습니다. value만 바꾸면 바로 적용됩니다.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)

  // ---- 목표 -------------------------------------------------------------------------------
  delivery_goal: { value: 10, min: 1, max: 100, step: 1 },        // 포장 완료 선물 몇 개면 배송 출발
  sort_min_gifts: { value: 3, min: 1, max: 10, step: 1 },         // 분류하기 버튼이 켜지는 대기 선물 수

  // ---- 미니게임 ----------------------------------------------------------------------------
  sort_time: { value: 20, min: 8, max: 60, step: 1 },             // 분류 미니게임 제한 시간 (초)
  sort_batch: { value: 5, min: 1, max: 12, step: 1 },             // 분류 한 판에 나오는 최대 선물 수
  sort_belt_speed: { value: 70, min: 20, max: 200, step: 5 },     // 분류 컨베이어 속도 (px/초), 첫 판
  sort_speed_ramp: { value: 1.25, min: 1, max: 2, step: 0.05 },   // 판마다 곱해지는 속도 배율
  sort_speed_max: { value: 130, min: 40, max: 260, step: 5 },     // 분류 컨베이어 최고 속도 (px/초)
  wrap_time: { value: 20, min: 8, max: 60, step: 1 },             // 포장 미니게임 제한 시간 (초)
  wrap_batch: { value: 5, min: 1, max: 12, step: 1 },             // 포장 한 판의 최대 선물 수

  // ---- 코인 (보상) ---------------------------------------------------------------------------
  coin_produce: { value: 1, min: 0, max: 10, step: 1 },           // 선물 하나 생산할 때
  coin_sort: { value: 6, min: 0, max: 30, step: 1 },              // 분류 하나 맞힐 때 (분류기 1단계)
  coin_wrap: { value: 12, min: 0, max: 50, step: 1 },             // 포장 하나 완료할 때 (포장기 1단계)
  level_coin_bonus: { value: 0.5, min: 0, max: 2, step: 0.1 },    // 분류기·포장기 단계마다 보상 +50%

  // ---- 생산 --------------------------------------------------------------------------------
  tap_cooldown: { value: 0.35, min: 0, max: 2, step: 0.05 },      // 생산기 연타 간격 (초)
  staff_interval: { value: 6, min: 1, max: 30, step: 0.5 },       // 눈사람 1명이 선물 하나 만드는 간격 (초), 생산기 1단계
  producer_speed_bonus: { value: 0.35, min: 0, max: 1, step: 0.05 }, // 생산기 단계마다 눈사람 생산 간격 -35%
  pile_max: { value: 12, min: 3, max: 40, step: 1 },              // 분류 대기 선물 최대 수
  belt_speed: { value: 120, min: 30, max: 300, step: 5 },         // 생산 컨베이어 위 선물 속도 (px/초)

  // ---- 가격 --------------------------------------------------------------------------------
  hire_cost_1: { value: 8, min: 0, max: 200, step: 1 },           // 북극곰 눈사람
  hire_cost_2: { value: 16, min: 0, max: 200, step: 1 },          // 토끼 눈사람
  hire_cost_3: { value: 24, min: 0, max: 200, step: 1 },          // 순록 눈사람
  hire_cost_4: { value: 32, min: 0, max: 200, step: 1 },          // 고양이 눈사람
  upgrade_cost_2: { value: 12, min: 0, max: 200, step: 1 },       // 설비 2단계
  upgrade_cost_3: { value: 24, min: 0, max: 200, step: 1 },       // 설비 3단계

  // ---- 선물 도감 해금 (포장 완료 개수) ------------------------------------------------------
  unlock_at_2: { value: 2, min: 1, max: 50, step: 1 },            // 장난감 기차
  unlock_at_3: { value: 4, min: 1, max: 50, step: 1 },            // 흔들목마
  unlock_at_4: { value: 6, min: 1, max: 50, step: 1 },            // 별 장식
  unlock_at_5: { value: 8, min: 1, max: 50, step: 1 },            // 오르골
  unlock_at_6: { value: 10, min: 1, max: 50, step: 1 },           // 눈꽃 스노볼

  // ---- 연출 --------------------------------------------------------------------------------
  sleigh_time: { value: 6, min: 2, max: 15, step: 0.5 },          // 썰매 비행 연출 (초)
  ending_line_gap: { value: 1.1, min: 0.2, max: 4, step: 0.1 },   // 엔딩 문구 한 줄씩 나오는 간격 (초)
  ending_fade: { value: 2, min: 0.2, max: 5, step: 0.1 },         // 엔딩 카드가 서서히 나타나는 시간 (초)

  // ---- 소리 --------------------------------------------------------------------------------
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },             // 효과음 전체 크기
  bgm_volume: { value: 0.4, min: 0, max: 1, step: 0.05 },         // 배경음악 크기
};
