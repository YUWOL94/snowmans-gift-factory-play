// PROTOTYPE - NOT FOR PRODUCTION
// Question: 고른 눈사람을 움직여 생산·분류·포장하고 선물 10개를 배송하는 3~4분이, 친구에게 주는 따뜻한 크리스마스 카드처럼 느껴지는가?
// Date: 2026-12-10 (v2)
//
// 임시 그래픽 (placeholder art). 모든 그림은 코드로 그립니다: 둥근 입체감, 따뜻한 빛, 금색 테두리.
// assets.js 에서 같은 이름의 PNG를 use: true 로 켜면 여기 그림 대신 그 PNG가 쓰입니다.
// 각 함수는 (ctx, w, h, t, opt) 를 받아 (0,0)~(w,h) 상자 안에 그립니다. t 는 초 단위 시간.
'use strict';

const PAL = {
  red: '#c8272f', redD: '#7a1016', redL: '#f0605a',
  green: '#2f8a43', greenD: '#174d25', greenL: '#6cc77a',
  purple: '#8150c8', purpleD: '#46257c', purpleL: '#b892f0',
  gold: '#e9b84c', goldD: '#946217', goldL: '#ffe7a0',
  wood: '#8b5a2b', woodD: '#4e2f14', woodL: '#c08550',
  cream: '#fbf1dc', creamD: '#d9c39a',
  snow: '#ffffff', snowS: '#c9d6ef', ink: '#2a1a14',
  maroon: '#7d1a1f', maroonD: '#4b0c10',
};
const BOX = { red: [PAL.red, PAL.redD, PAL.redL], green: [PAL.green, PAL.greenD, PAL.greenL], purple: [PAL.purple, PAL.purpleD, PAL.purpleL] };

function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function vgrad(c, y0, y1, stops) { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }
function hgrad(c, x0, x1, stops) { const g = c.createLinearGradient(x0, 0, x1, 0); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }
function ball(c, x, y, r, light, mid, dark) { // a soft lit sphere
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, light); g.addColorStop(0.55, mid); g.addColorStop(1, dark);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function glow(c, x, y, r, color, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'lighter'; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
}
function shadow(c, x, y, w, h, a = 0.35) {
  c.save(); c.globalAlpha = a; c.fillStyle = '#1a0a03'; c.beginPath(); c.ellipse(x, y, w, h, 0, 0, Math.PI * 2); c.fill(); c.restore();
}
function panel3d(c, x, y, w, h, r, top, mid, dark, rim) { // a rounded body with a lit top and a gold rim
  c.fillStyle = vgrad(c, y, y + h, [top, mid, dark]); rr(c, x, y, w, h, r); c.fill();
  if (rim) { c.lineWidth = 2.5; c.strokeStyle = vgrad(c, y, y + h, [PAL.goldL, PAL.gold, PAL.goldD]); c.stroke(); }
  c.save(); c.globalAlpha = 0.25; c.fillStyle = '#fff'; rr(c, x + 4, y + 3, w - 8, Math.min(8, h * 0.2), 4); c.fill(); c.restore();
}
function rivets(c, x, y, w, n) { for (let i = 0; i < n; i++) ball(c, x + (w * (i + 0.5)) / n, y, 2.2, PAL.goldL, PAL.gold, PAL.goldD); }
function pipe(c, pts, r, glass) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = r * 2; c.strokeStyle = glass ? 'rgba(220,240,255,0.35)' : PAL.goldD;
  c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.stroke();
  c.lineWidth = r * 0.8; c.strokeStyle = glass ? 'rgba(255,255,255,0.55)' : PAL.goldL; c.globalAlpha = 0.8; c.stroke();
  c.restore();
}
function lantern(c, x, y, s, t) { // a small brass lantern with a flickering flame
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = PAL.goldD; rr(c, -7, -16, 14, 3, 1); c.fill();
  c.fillStyle = 'rgba(255,214,120,0.9)'; rr(c, -6, -13, 12, 15, 2); c.fill();
  c.strokeStyle = PAL.woodD; c.lineWidth = 1.5; rr(c, -6, -13, 12, 15, 2); c.stroke();
  c.beginPath(); c.moveTo(0, -13); c.lineTo(0, 2); c.stroke();
  c.fillStyle = PAL.goldD; rr(c, -8, 2, 16, 4, 1); c.fill();
  c.restore();
  glow(c, x, y - 5 * s, 26 * s, 'rgba(255,190,90,1)', 0.35 + 0.08 * Math.sin(t * 7 + x));
}
function snowflake(c, x, y, r, color, lw = 1.5) {
  c.save(); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
    c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
    const mx = x + Math.cos(a) * r * 0.55, my = y + Math.sin(a) * r * 0.55;
    for (const d of [-0.6, 0.6]) { c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a + d) * r * 0.3, my + Math.sin(a + d) * r * 0.3); c.stroke(); }
  }
  c.restore();
}
function giftIcon(c, x, y, s, color) { // a tiny gift outline for glowing panels
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = color; c.lineWidth = 2; c.lineJoin = 'round';
  c.strokeRect(-9, -4, 18, 13); c.strokeRect(-11, -8, 22, 5);
  c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 9); c.stroke();
  c.beginPath(); c.ellipse(-4, -11, 4, 3, -0.4, 0, Math.PI * 2); c.ellipse(4, -11, 4, 3, 0.4, 0, Math.PI * 2); c.stroke();
  c.restore();
}
function sparkle(c, x, y, r, a, color = '#fff8d0') {
  c.save(); c.globalAlpha = a; c.fillStyle = color;
  c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); c.restore();
}

const ART = {};

// ---- 생산기: 빨강·초록 몸체, 빛나는 선물 창, 굴뚝 파이프. 단계마다 장식이 늘어남 --------------
ART.producer = function (c, w, h, t, o) {
  const lv = o.lv || 1, work = o.work || 0;
  shadow(c, w * 0.5, h - 4, w * 0.48, 7);
  if (lv >= 3) { // glass tube with floating gifts
    pipe(c, [w * 0.18, h * 0.55, w * 0.18, 4], 11, true);
    for (let i = 0; i < 3; i++) {
      const yy = h * 0.5 - ((t * 22 + i * 22) % (h * 0.5));
      c.save(); c.globalAlpha = 0.9; c.fillStyle = [PAL.red, PAL.green, PAL.purple][i];
      rr(c, w * 0.18 - 6, yy, 12, 10, 2); c.fill(); c.fillStyle = PAL.gold; c.fillRect(w * 0.18 - 1, yy, 2, 10); c.restore();
    }
    for (const yy of [6, h * 0.3]) { c.fillStyle = vgrad(c, yy, yy + 6, [PAL.goldL, PAL.goldD]); rr(c, w * 0.18 - 14, yy, 28, 6, 2); c.fill(); }
  }
  // pipe to the roof
  pipe(c, [w * 0.62, h * 0.32, w * 0.62, h * 0.12, w * 0.78, h * 0.12], 5);
  // main body
  panel3d(c, 4, h * 0.28, w * 0.62, h * 0.68, 14, PAL.redL, PAL.red, PAL.redD, true);
  // dome
  c.fillStyle = vgrad(c, h * 0.16, h * 0.34, [PAL.greenL, PAL.green, PAL.greenD]);
  c.beginPath(); c.ellipse(4 + w * 0.31, h * 0.3, w * 0.27, h * 0.13, 0, Math.PI, 0); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2; c.stroke();
  snowflake(c, 4 + w * 0.31, h * 0.235, 6, PAL.goldL, 1.5);
  // glowing gift window (a furnace of light)
  const wx = 16, wy = h * 0.42, ww = w * 0.62 - 24, wh = h * 0.44;
  c.fillStyle = vgrad(c, wy, wy + wh, ['#fff3c0', '#ffc25a', '#e07a20']); rr(c, wx, wy, ww, wh, 10); c.fill();
  c.lineWidth = 3; c.strokeStyle = PAL.goldD; c.stroke();
  glow(c, wx + ww / 2, wy + wh / 2, ww * 0.8, 'rgba(255,200,90,1)', 0.35 + 0.25 * work);
  giftIcon(c, wx + ww / 2, wy + wh / 2 + 2, 1.3 + 0.15 * work, '#fffbe8');
  // side control box
  panel3d(c, w * 0.62, h * 0.48, w * 0.34, h * 0.48, 8, PAL.greenL, PAL.green, PAL.greenD, true);
  c.fillStyle = '#20140a'; rr(c, w * 0.67, h * 0.56, w * 0.24, h * 0.16, 4); c.fill();
  for (let i = 0; i < 3; i++) ball(c, w * 0.7 + i * w * 0.08, h * 0.64, 3, '#fff', ['#ff6b6b', '#7df08a', '#c7a2ff'][i], '#222');
  c.fillStyle = PAL.woodD; rr(c, w * 0.67, h * 0.8, w * 0.24, h * 0.08, 2); c.fill();
  rivets(c, 10, h * 0.94, w * 0.56, 5);
  if (lv >= 2) { // gold gear and a lamp
    c.save(); c.translate(w * 0.06, h * 0.5); c.rotate(t * 0.8 + work); c.fillStyle = PAL.gold;
    for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-2.5, -15, 5, 6); }
    c.beginPath(); c.arc(0, 0, 11, 0, Math.PI * 2); c.fill(); c.fillStyle = PAL.goldD; c.beginPath(); c.arc(0, 0, 4, 0, Math.PI * 2); c.fill(); c.restore();
    lantern(c, w * 0.88, h * 0.44, 0.9, t);
  }
  if (lv >= 3) for (let i = 0; i < 4; i++) sparkle(c, w * (0.15 + 0.22 * i), h * (0.3 + 0.12 * Math.sin(t * 2 + i)), 4, 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7));
};

// ---- 분류기: 초록·금색 몸체, 앞쪽에 빨강·초록·보라 바구니 3칸, 위에 신호등 -------------------
ART.sorter = function (c, w, h, t, o) {
  const lv = o.lv || 1, hl = o.highlight;
  shadow(c, w * 0.52, h - 4, w * 0.5, 7);
  // brass hopper and pipe
  pipe(c, [w * 0.12, h * 0.4, w * 0.12, h * 0.2, w * 0.25, h * 0.2], 5);
  ball(c, w * 0.42, h * 0.17, 13, '#ffffff', 'rgba(200,230,255,0.6)', 'rgba(120,160,200,0.6)');
  c.fillStyle = PAL.greenD; rr(c, w * 0.34, h * 0.22, w * 0.16, h * 0.08, 3); c.fill();
  // body
  panel3d(c, 6, h * 0.26, w - 10, h * 0.7, 12, PAL.greenL, PAL.green, PAL.greenD, true);
  // signal lights
  ['#ff5a5a', '#68e27a', '#b78cff'].forEach((col, i) => {
    const x = w * (0.5 + i * 0.15), y = h * 0.2;
    c.fillStyle = PAL.goldD; rr(c, x - 6, y + 2, 12, 8, 2); c.fill();
    ball(c, x, y, 6.5, '#fff', col, '#333');
    glow(c, x, y, 16, col, 0.25 + (lv >= 2 ? 0.2 * Math.sin(t * 5 + i) : 0));
  });
  // three bins
  const bw = (w - 34) / 3;
  ['red', 'green', 'purple'].forEach((k, i) => {
    const x = 14 + i * (bw + 4), y = h * 0.42, bh = h * 0.46, [m, d, l] = BOX[k];
    c.fillStyle = PAL.goldD; rr(c, x - 2, y - 2, bw + 4, bh + 4, 7); c.fill();
    c.fillStyle = vgrad(c, y, y + bh, [l, m, d]); rr(c, x, y, bw, bh, 6); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.3)'; rr(c, x + 4, y + 4, bw - 8, bh * 0.28, 4); c.fill();
    giftIcon(c, x + bw / 2, y + bh * 0.66, 0.8, 'rgba(255,245,220,0.9)');
    if (hl === k) { c.lineWidth = 3; c.strokeStyle = '#fff6c8'; rr(c, x - 3, y - 3, bw + 6, bh + 6, 8); c.stroke(); glow(c, x + bw / 2, y + bh / 2, bw, '#fff2b0', 0.4); }
  });
  rivets(c, 14, h * 0.94, w - 28, 6);
  if (lv >= 2) { lantern(c, w * 0.88, h * 0.18, 0.85, t); c.fillStyle = PAL.gold; rr(c, 8, h * 0.3, w - 14, 4, 2); c.fill(); }
  if (lv >= 3) { snowflake(c, w * 0.18, h * 0.16, 9, PAL.goldL, 2); for (let i = 0; i < 3; i++) sparkle(c, w * (0.3 + 0.25 * i), h * (0.36 + 0.05 * Math.sin(t * 3 + i)), 4, 0.5 + 0.5 * Math.sin(t * 4 + i)); }
};

// ---- 포장기: 원목·황동 틀에 포장지 롤 3개, 빛나는 선물 패널 ----------------------------------
ART.wrapper = function (c, w, h, t, o) {
  const lv = o.lv || 1, work = o.work || 0;
  shadow(c, w * 0.5, h - 4, w * 0.5, 7);
  // frame
  c.fillStyle = vgrad(c, h * 0.08, h, [PAL.woodL, PAL.wood, PAL.woodD]); rr(c, 6, h * 0.12, w * 0.62, h * 0.84, 8); c.fill();
  c.lineWidth = 2.5; c.strokeStyle = PAL.gold; c.stroke();
  pipe(c, [10, h * 0.12, w * 0.66, h * 0.12], 5);
  ball(c, 10, h * 0.12, 7, PAL.goldL, PAL.gold, PAL.goldD); ball(c, w * 0.66, h * 0.12, 7, PAL.goldL, PAL.gold, PAL.goldD);
  // rolls
  const rolls = [['#d23a3a', '#8e1a1a', '#f6d27a'], ['#2f8a43', '#174d25', '#f6d27a'], ['#fbf1dc', '#d4bd8e', '#d9a441']];
  rolls.forEach(([m, d, dot], i) => {
    const y = h * (0.22 + i * 0.22), x = 14, rw = w * 0.5, rh = h * 0.17;
    c.fillStyle = vgrad(c, y, y + rh, [m, m, d]); rr(c, x, y, rw, rh, rh / 2); c.fill();
    c.save(); c.beginPath(); rr(c, x, y, rw, rh, rh / 2); c.clip();
    c.fillStyle = dot; const off = (t * 10 * (work ? 3 : 0.4)) % 12;
    for (let k = -1; k < rw / 12 + 1; k++) { c.beginPath(); c.arc(x + k * 12 + off, y + rh * 0.5, 1.8, 0, Math.PI * 2); c.fill(); }
    c.globalAlpha = 0.3; c.fillStyle = '#fff'; c.fillRect(x, y + 2, rw, rh * 0.22); c.restore();
    ball(c, x + rw, y + rh / 2, rh * 0.42, PAL.goldL, PAL.gold, PAL.goldD);
  });
  // glowing gift panel
  panel3d(c, w * 0.66, h * 0.4, w * 0.32, h * 0.56, 8, PAL.greenL, PAL.green, PAL.greenD, true);
  const px = w * 0.7, py = h * 0.48, pw = w * 0.24, ph = h * 0.3;
  c.fillStyle = vgrad(c, py, py + ph, ['#fff3c0', '#ffc25a', '#e07a20']); rr(c, px, py, pw, ph, 6); c.fill();
  glow(c, px + pw / 2, py + ph / 2, pw, 'rgba(255,200,90,1)', 0.3 + 0.3 * work);
  giftIcon(c, px + pw / 2, py + ph / 2 + 2, 0.95, '#fffbe8');
  lantern(c, w * 0.82, h * 0.3, 0.85, t);
  if (lv >= 2) { c.fillStyle = PAL.gold; for (let i = 0; i < 3; i++) { rr(c, 8, h * (0.2 + i * 0.22) - 3, w * 0.58, 2, 1); c.fill(); } }
  if (lv >= 3) { for (let i = 0; i < 4; i++) sparkle(c, w * (0.12 + 0.17 * i), h * (0.15 + 0.06 * Math.sin(t * 3 + i)), 4, 0.5 + 0.5 * Math.sin(t * 4 + i * 1.3)); snowflake(c, w * 0.82, h * 0.88, 7, PAL.goldL, 1.5); }
};

// ---- 컨베이어 틀: 어두운 원목 벨트, 금색 롤러 불빛, 오른쪽 끝 기둥과 랜턴 -----------------------
// (벨트 표면의 움직임은 게임이 BELT 영역 위에 따로 그림)
ART.BELT = { x: 4, y: 14, wFromRight: 40, h: 22 }; // belt surface box inside the conveyor frame
ART.conveyor = function (c, w, h, t) {
  shadow(c, w * 0.48, h - 4, w * 0.5, 6, 0.3);
  const bx = 4, bw = w - 40;
  // side rail
  c.fillStyle = vgrad(c, 34, h - 6, ['#5a3a1e', '#3a2410', '#24150a']); rr(c, bx, 34, bw, h - 42, 6); c.fill();
  c.lineWidth = 2; c.strokeStyle = PAL.goldD; c.stroke();
  // roller lights
  const n = 8;
  for (let i = 0; i < n; i++) {
    const x = bx + 16 + i * ((bw - 32) / (n - 1)), y = 34 + (h - 42) / 2;
    ball(c, x, y, 6.5, '#fff6cf', PAL.gold, PAL.goldD);
    glow(c, x, y, 12, 'rgba(255,200,100,1)', 0.25);
  }
  // belt top (static base: the game draws the moving slats over it)
  c.fillStyle = vgrad(c, 12, 36, ['#6e5038', '#4a3220', '#2e1e12']); rr(c, bx, 12, bw, 24, 5); c.fill();
  c.strokeStyle = PAL.goldD; c.lineWidth = 2; c.stroke();
  // right end post with hazard stripes and lantern
  const px = w - 34;
  c.fillStyle = vgrad(c, 0, h, [PAL.woodL, PAL.wood, PAL.woodD]); rr(c, px, 4, 30, h - 8, 4); c.fill();
  c.save(); c.beginPath(); rr(c, px + 3, 8, 24, 18, 2); c.clip();
  for (let k = -3; k < 6; k++) { c.fillStyle = k % 2 ? '#f0c040' : '#2a3a2a'; c.beginPath(); c.moveTo(px + k * 8, 8); c.lineTo(px + k * 8 + 8, 8); c.lineTo(px + k * 8 - 10, 26); c.lineTo(px + k * 8 - 18, 26); c.fill(); }
  c.restore();
  c.fillStyle = PAL.red; rr(c, px + 3, 30, 24, h - 40, 3); c.fill(); snowflake(c, px + 15, 30 + (h - 40) / 2, 6, PAL.goldL, 1.2);
  lantern(c, px + 15, 4, 0.9, t);
};
// the belt's moving slats, drawn by the game over the belt box: speed in px/s, dir +1 right
ART.beltSlats = function (c, x, y, w, h, t, speed, dir) {
  c.save(); rr(c, x, y, w, h, 4); c.clip();
  const gap = 14, off = ((t * speed * dir) % gap + gap) % gap;
  c.strokeStyle = 'rgba(255,225,170,0.22)'; c.lineWidth = 2;
  for (let k = -1; k < w / gap + 1; k++) { const xx = x + k * gap + off; c.beginPath(); c.moveTo(xx, y + 2); c.lineTo(xx, y + h - 2); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x, y + 1, w, 3);
  c.restore();
};

// ---- 구역 간판: 진한 빨강 판에 금색 테두리, 양옆 아이콘 ---------------------------------------
ART.sign = function (c, w, h, t, o) {
  shadow(c, w / 2, h + 2, w * 0.4, 3, 0.25);
  c.fillStyle = vgrad(c, 0, h, [PAL.goldL, PAL.gold, PAL.goldD]); rr(c, 0, 0, w, h, h / 2.4); c.fill();
  c.fillStyle = vgrad(c, 2, h - 2, ['#9c2a2f', PAL.maroon, PAL.maroonD]); rr(c, 3, 3, w - 6, h - 6, h / 2.8); c.fill();
  c.strokeStyle = 'rgba(255,220,150,0.5)'; c.lineWidth = 1; rr(c, 6, 6, w - 12, h - 12, h / 3.4); c.stroke();
  c.fillStyle = '#fff1d2'; c.font = `bold ${Math.round(h * 0.46)}px ${o.font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(o.label, w / 2, h / 2 + 1);
  const ic = o.icon, ix = [18, w - 18];
  ix.forEach(x => {
    c.save(); c.strokeStyle = PAL.goldL; c.fillStyle = PAL.goldL; c.lineWidth = 1.8; c.translate(x, h / 2);
    if (ic === 'gear') { for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-1.5, -8, 3, 3); } c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.stroke(); }
    else if (ic === 'box') { c.strokeRect(-6, -4, 12, 10); c.beginPath(); c.moveTo(-6, -4); c.lineTo(-2, -8); c.lineTo(10, -8); c.lineTo(6, -4); c.moveTo(6, 6); c.lineTo(10, 2); c.lineTo(10, -8); c.stroke(); }
    else { c.beginPath(); c.ellipse(-4, -1, 5, 3.5, -0.5, 0, Math.PI * 2); c.ellipse(4, -1, 5, 3.5, 0.5, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(-1, 1); c.lineTo(-5, 8); c.moveTo(1, 1); c.lineTo(5, 8); c.stroke(); }
    c.restore();
  });
};

// ---- 눈사람 4종: 동물 탈 + 목도리. o.work 1이면 일하는 동작 ----------------------------------
const STAFF_STYLE = {
  bear:     { hood: ['#fffaf2', '#efe4d2', '#b8a88e'], scarf: ['#7fb2ee', '#3d74c4'], name: '북극곰' },
  rabbit:   { hood: ['#ffe4ef', '#f7bcd4', '#c98aa6'], scarf: ['#ff9cc4', '#d65c93'], name: '토끼' },
  reindeer: { hood: ['#d9a878', '#a97447', '#6a4426'], scarf: ['#e0423f', '#8e1a1a'], name: '순록' },
  cat:      { hood: ['#f3eefb', '#ddd2ee', '#a99bc4'], scarf: ['#b48ae6', '#6f43b0'], name: '고양이' },
};
// o.dir: 'down'(앞) · 'up'(뒤) · 'side'(오른쪽을 봄, 왼쪽은 부르는 쪽에서 좌우 뒤집기)
// o.walk: 0~1 걷는 정도, o.wt: 걷기 시간 · o.work: 1이면 일하는 동작 · o.carry: 'box' | 'wrapped' | null
ART.snowman = function (c, w, h, t, o) {
  const k = o.kind, s = STAFF_STYLE[k], work = o.work || 0, dir = o.dir || 'down', walk = o.walk || 0, wt = o.wt || 0;
  const ph = o.phase || 0, back = dir === 'up', side = dir === 'side';
  const step = Math.sin(wt * 11);
  const bob = Math.sin(t * 3 + ph) * 1.5 * (1 - walk) - work * 4 - Math.abs(step) * 4 * walk;
  const tilt = step * 0.09 * walk + (work ? Math.sin(t * 9) * 0.04 : 0);
  const sc = w / 64;
  c.save(); c.scale(sc, sc);
  shadow(c, 32, 71, 22 - Math.abs(step) * 3 * walk, 4.5, 0.3);
  c.translate(32, 70); c.rotate(tilt); c.translate(-32, -70 + bob);
  const [hl, hm, hd] = s.hood, [sl, sd] = s.scarf;
  // arms (twigs): swing when walking, wave when working, forward when carrying
  c.strokeStyle = '#6b4423'; c.lineWidth = 2.4; c.lineCap = 'round';
  const wave = work ? Math.sin(t * 18) * 0.5 : Math.sin(t * 2 + ph) * 0.12 + step * 0.35 * walk;
  const arm = (side2, rot) => { c.save(); c.translate(32 + side2 * 15, 46); c.rotate(rot); c.beginPath(); c.moveTo(0, 0); c.lineTo(side2 * 12, -6); c.moveTo(side2 * 8, -4); c.lineTo(side2 * 11, -10); c.stroke(); c.restore(); };
  if (!o.carry) for (const sd2 of [-1, 1]) arm(sd2, sd2 * (-0.5 - (sd2 > 0 ? wave : -wave * (walk ? 1 : 0))));
  // body
  ball(c, 32, 54, 18, '#ffffff', '#f2f6ff', k === 'reindeer' ? '#c9cfe6' : PAL.snowS);
  if (!back && !side) {
    if (k === 'rabbit') { c.fillStyle = '#e8457a'; for (const y of [50, 60]) { c.beginPath(); c.moveTo(32, y + 3); c.bezierCurveTo(26, y - 2, 29, y - 5, 32, y - 2); c.bezierCurveTo(35, y - 5, 38, y - 2, 32, y + 3); c.fill(); } }
    else for (const y of [50, 59]) ball(c, 32, y, 2.2, PAL.goldL, k === 'cat' ? '#8a5bd0' : PAL.gold, PAL.goldD);
  }
  if (side) for (const y of [50, 59]) ball(c, 41, y, 1.8, PAL.goldL, k === 'cat' ? '#8a5bd0' : PAL.gold, PAL.goldD);
  // head
  ball(c, 32, 30, 14, '#ffffff', '#f4f7ff', '#c7d2ea');
  // ears / antlers (behind the hood cap)
  const ears = () => {
    if (k === 'bear') for (const x of [19, 45]) { ball(c, x, 16, 5.5, hl, hm, hd); if (!back) ball(c, x, 16.5, 2.8, '#f7d7c8', '#e7b9a7', '#c99080'); }
    if (k === 'rabbit') for (const [x, r] of [[24, -0.25], [40, 0.25]]) { c.save(); c.translate(x, 16); c.rotate(r + step * 0.12 * walk); c.fillStyle = vgrad(c, -22, 2, [hl, hm, hd]); c.beginPath(); c.ellipse(0, -9, 4.5, 12, 0, 0, Math.PI * 2); c.fill(); if (!back) { c.fillStyle = '#ff9fc2'; c.beginPath(); c.ellipse(0, -9, 2, 8.5, 0, 0, Math.PI * 2); c.fill(); } c.restore(); }
    if (k === 'reindeer') {
      c.strokeStyle = '#7a4a22'; c.lineWidth = 2.6;
      for (const sd2 of [-1, 1]) { c.beginPath(); c.moveTo(32 + sd2 * 9, 17); c.lineTo(32 + sd2 * 15, 5); c.lineTo(32 + sd2 * 21, 1); c.moveTo(32 + sd2 * 14, 8); c.lineTo(32 + sd2 * 20, 9); c.moveTo(32 + sd2 * 15, 5); c.lineTo(32 + sd2 * 13, -1); c.stroke(); }
      for (const sd2 of [-1, 1]) { c.fillStyle = hm; c.beginPath(); c.ellipse(32 + sd2 * 17, 19, 5, 2.6, sd2 * 0.5, 0, Math.PI * 2); c.fill(); }
    }
    if (k === 'cat') for (const sd2 of [-1, 1]) { c.fillStyle = hm; c.beginPath(); c.moveTo(32 + sd2 * 7, 16); c.lineTo(32 + sd2 * 15, 4); c.lineTo(32 + sd2 * 17, 19); c.fill(); if (!back) { c.fillStyle = '#f7c6dc'; c.beginPath(); c.moveTo(32 + sd2 * 10, 15); c.lineTo(32 + sd2 * 14.5, 8); c.lineTo(32 + sd2 * 15.5, 17); c.fill(); } }
  };
  ears();
  if (back) { // the hood covers the whole head from behind
    c.fillStyle = vgrad(c, 14, 44, [hl, hm, hd]); c.beginPath(); c.arc(32, 30, 16.5, Math.PI * 0.85, Math.PI * 2.15); c.quadraticCurveTo(32, 48, 16.6, 37); c.fill();
    c.strokeStyle = hd; c.lineWidth = 1; c.stroke();
    c.strokeStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.moveTo(32, 15); c.lineTo(32, 42); c.stroke();
    if (k === 'cat') { c.strokeStyle = hl; c.lineWidth = 3; c.beginPath(); c.moveTo(43, 62); c.quadraticCurveTo(54, 60, 52, 48); c.stroke(); }
    if (k === 'rabbit') ball(c, 32, 66, 4.5, '#ffffff', hl, hm);
    if (k === 'bear') ball(c, 32, 66, 3.5, hl, hm, hd);
  } else {
    c.fillStyle = vgrad(c, 10, 30, [hl, hm, hd]);
    c.beginPath(); c.arc(32, 30, 16.5, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(32, 23, 15.6, 28.5); c.fill();
    c.strokeStyle = hd; c.lineWidth = 1; c.stroke();
    if (k === 'reindeer') ball(c, side ? 38 : 32, 17, 3.2, '#ff8c8c', '#e02b2b', '#8a0f0f');
    c.fillStyle = hl; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(18 + i * 4.7, 27 + Math.abs(i - 3) * 0.6, 2.8, 0, Math.PI * 2); c.fill(); }
    // face
    const fx = side ? 6 : 0, blink = Math.sin(t * 1.3 + ph * 3) > 0.97, happy = work || k === 'rabbit' || k === 'cat';
    const eyes = side ? [[33, 1.5], [41, 2.3]] : [[27, 2.3], [37, 2.3]];
    c.fillStyle = PAL.ink; c.strokeStyle = PAL.ink; c.lineWidth = 1.6;
    for (const [x, ew] of eyes) { if (happy) { c.beginPath(); c.arc(x, 33, ew, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { c.beginPath(); c.ellipse(x, 32.5, ew * 0.8, blink ? 0.4 : 2.3, 0, 0, Math.PI * 2); c.fill(); } }
    c.fillStyle = 'rgba(255,120,140,0.45)'; for (const x of side ? [36, 45] : [23, 41]) { c.beginPath(); c.ellipse(x, 37, side && x < 40 ? 2 : 3.2, 2, 0, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#f28a2e'; c.beginPath(); c.moveTo(31 + fx, 35); c.lineTo(38 + fx + (side ? 4 : 0), 37.5); c.lineTo(31 + fx, 38.5); c.closePath(); c.fill();
    c.strokeStyle = PAL.ink; c.lineWidth = 1.3; c.beginPath(); c.arc(32 + fx, 39, 3, 0.2, Math.PI - 0.2); c.stroke();
  }
  // scarf
  c.fillStyle = vgrad(c, 40, 48, [sl, sd]); rr(c, 17, 40.5, 30, 7, 3.5); c.fill();
  if (back) { c.fillStyle = vgrad(c, 44, 60, [sl, sd]); rr(c, 22, 44, 7, 15, 2.5); c.fill(); rr(c, 30, 44, 7, 13, 2.5); c.fill(); }
  else if (side) { c.save(); c.translate(20, 44); c.rotate(0.5 + step * 0.3 * walk); c.fillStyle = vgrad(c, 0, 14, [sl, sd]); rr(c, -3, 0, 7, 15, 2.5); c.fill(); c.restore(); }
  else {
    c.fillStyle = vgrad(c, 44, 60, [sl, sd]); rr(c, 37, 44, 7, 15, 2.5); c.fill();
    if (k === 'reindeer') { c.strokeStyle = 'rgba(40,10,10,0.5)'; c.lineWidth = 1; for (let x = 20; x < 46; x += 5) { c.beginPath(); c.moveTo(x, 41); c.lineTo(x, 47); c.stroke(); } ball(c, 32, 49, 3, PAL.goldL, PAL.gold, PAL.goldD); }
    if (k === 'bear') snowflake(c, 26, 44, 2.5, '#fff', 1);
    if (k === 'cat') { c.fillStyle = PAL.gold; star(c, 26, 44, 3.4, 1.5); c.fill(); }
    if (k === 'rabbit') { c.fillStyle = '#ffd1e3'; c.beginPath(); c.ellipse(24, 44, 4, 2.6, 0, 0, Math.PI * 2); c.fill(); }
  }
  // carrying: a box held in front with both twig arms
  if (o.carry && !back) {
    const bx = side ? 36 : 21, by = 46 + Math.abs(step) * 1.5 * walk;
    c.save(); c.translate(bx, by);
    if (o.carry === 'wrapped') ART.wrapped(c, 22, 23, t, { paper: o.paper || 'red', ribbon: o.ribbon || 'gold' });
    else ART.giftBox(c, 22, 21, t, { color: o.color || 'red' });
    c.restore();
    c.strokeStyle = '#6b4423'; c.lineWidth = 2.4;
    for (const ax of side ? [38] : [19, 45]) { c.beginPath(); c.moveTo(ax < 32 ? 22 : 42, 48); c.lineTo(ax, 55); c.stroke(); }
  } else if (o.carry && back) {
    c.strokeStyle = '#6b4423'; c.lineWidth = 2.4; for (const sd2 of [-1, 1]) { c.beginPath(); c.moveTo(32 + sd2 * 15, 46); c.lineTo(32 + sd2 * 10, 40); c.stroke(); }
  }
  c.restore();
};
function star(c, x, y, r, ri) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? ri : r; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } c.closePath(); }

// ---- 분류 전 선물 상자: 색 상자 + 뚜껑 + 눈꽃 도장 ---------------------------------------------
ART.giftBox = function (c, w, h, t, o) {
  const [m, d, l] = BOX[o.color];
  const s = w / 34; c.save(); c.scale(s, s);
  shadow(c, 17, 31, 14, 2.5, 0.3);
  c.fillStyle = vgrad(c, 10, 31, [l, m, d]); rr(c, 3, 10, 28, 21, 3); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(23, 11, 7, 19);
  c.fillStyle = vgrad(c, 5, 12, [l, m]); rr(c, 1, 5, 32, 8, 3); c.fill();
  c.strokeStyle = d; c.lineWidth = 1; rr(c, 1, 5, 32, 8, 3); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(4, 6, 24, 2);
  snowflake(c, 14, 21, 5, 'rgba(255,245,225,0.85)', 1.2);
  c.restore();
};
// ---- 포장 완료 선물: 무늬 포장지 + 리본 + 나비 리본 ------------------------------------------
const PAPER = { red: ['#e34b4b', '#b8252b', '#7a1016', '#ffd77a'], green: ['#4caf5e', '#2f8a43', '#174d25', '#ffd77a'], cream: ['#fff8e8', '#f3e2bd', '#cdb27e', '#d9a441'] };
const RIBBON = { red: ['#ff6a6a', '#d0242c', '#7a1016'], green: ['#6fd884', '#2f8a43', '#174d25'], gold: ['#fff0a8', '#e9b84c', '#946217'] };
ART.wrapped = function (c, w, h, t, o) {
  const p = PAPER[o.paper || 'red'], r = RIBBON[o.ribbon || 'gold'];
  const s = w / 34; c.save(); c.scale(s, s);
  shadow(c, 17, 35, 14, 2.5, 0.3);
  c.fillStyle = vgrad(c, 12, 35, [p[0], p[1], p[2]]); rr(c, 3, 13, 28, 22, 3); c.fill();
  c.fillStyle = vgrad(c, 8, 15, [p[0], p[1]]); rr(c, 1, 8, 32, 8, 3); c.fill();
  c.fillStyle = p[3]; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { star(c, 7 + i * 7, 19 + j * 6, 1.4, 0.6); c.fill(); }
  if (o.ribbon === null) { c.restore(); return; } // paper on, ribbon not yet
  c.fillStyle = vgrad(c, 8, 35, [r[0], r[1], r[2]]); c.fillRect(14, 8, 6, 27); c.fillRect(1, 10, 32, 4);
  c.fillStyle = vgrad(c, 0, 10, [r[0], r[1]]);
  c.beginPath(); c.ellipse(11, 5, 6, 4, -0.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(23, 5, 6, 4, 0.5, 0, Math.PI * 2); c.fill();
  ball(c, 17, 7, 3, r[0], r[1], r[2]);
  c.restore();
};

// ---- 선물 도감 장난감 6종 ----------------------------------------------------------------------
ART.toy = function (c, w, h, t, o) {
  const s = w / 64; c.save(); c.scale(s, s);
  shadow(c, 32, 58, 20, 4, 0.25);
  const k = o.kind;
  if (k === 'teddy') {
    for (const x of [18, 46]) ball(c, x, 14, 7, '#d9a06a', '#b07038', '#6e4220');
    ball(c, 32, 42, 16, '#d9a06a', '#b07038', '#6e4220');
    ball(c, 32, 22, 13, '#e2ae78', '#b97a40', '#6e4220');
    ball(c, 32, 26, 5.5, '#f6dcc0', '#e6c09a', '#b98d62');
    c.fillStyle = PAL.ink; for (const x of [27, 37]) { c.beginPath(); c.arc(x, 20, 1.8, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(32, 24.5, 2.2, 1.6, 0, 0, 7); c.fill();
    c.fillStyle = PAL.red; c.beginPath(); c.moveTo(32, 34); c.lineTo(23, 29); c.lineTo(23, 39); c.closePath(); c.moveTo(32, 34); c.lineTo(41, 29); c.lineTo(41, 39); c.closePath(); c.fill();
    ball(c, 32, 34, 2.6, PAL.redL, PAL.red, PAL.redD);
  } else if (k === 'train') {
    c.fillStyle = vgrad(c, 22, 48, [PAL.redL, PAL.red, PAL.redD]); rr(c, 8, 26, 34, 22, 4); c.fill();
    c.fillStyle = vgrad(c, 12, 30, [PAL.greenL, PAL.green, PAL.greenD]); rr(c, 30, 12, 20, 36, 4); c.fill();
    c.fillStyle = '#ffe6a8'; rr(c, 34, 17, 12, 10, 2); c.fill();
    c.fillStyle = PAL.ink; rr(c, 12, 16, 8, 12, 2); c.fill(); c.fillStyle = PAL.gold; rr(c, 10, 14, 12, 4, 2); c.fill();
    c.fillStyle = PAL.gold; rr(c, 6, 46, 48, 4, 2); c.fill();
    for (const x of [16, 30, 44]) { ball(c, x, 52, 6, '#555', '#222', '#000'); ball(c, x, 52, 2.4, PAL.goldL, PAL.gold, PAL.goldD); }
    ball(c, 54, 42, 3, '#fff8c0', '#ffd24a', '#c08a10');
  } else if (k === 'horse') {
    c.strokeStyle = PAL.redD; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(6, 50); c.quadraticCurveTo(32, 62, 58, 50); c.stroke();
    c.strokeStyle = PAL.red; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = vgrad(c, 18, 46, ['#ffffff', '#f2ece2', '#c9bda8']);
    c.beginPath(); c.ellipse(30, 34, 16, 9, 0, 0, 7); c.fill();
    c.strokeStyle = '#d9cfbd'; c.lineWidth = 3.4; for (const x of [19, 26, 35, 42]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x + (x < 30 ? -3 : 3), 52); c.stroke(); }
    c.save(); c.translate(43, 24); c.rotate(-0.5); c.fillStyle = vgrad(c, -10, 10, ['#ffffff', '#ece4d6']); c.beginPath(); c.ellipse(0, 0, 7, 11, 0, 0, 7); c.fill(); c.restore();
    c.save(); c.translate(50, 15); c.rotate(0.35); c.fillStyle = '#f7f1e6'; c.beginPath(); c.ellipse(0, 0, 9, 6, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = PAL.redD; c.beginPath(); c.moveTo(38, 12); c.quadraticCurveTo(30, 18, 36, 30); c.lineTo(40, 22); c.fill();
    c.fillStyle = PAL.ink; c.beginPath(); c.arc(51, 13, 1.5, 0, 7); c.fill();
    c.fillStyle = PAL.red; rr(c, 24, 26, 12, 6, 2); c.fill(); c.fillStyle = PAL.gold; c.fillRect(24, 31, 12, 2);
  } else if (k === 'star') {
    glow(c, 32, 30, 30, '#fff1a0', 0.4 + 0.2 * Math.sin(t * 3));
    c.fillStyle = vgrad(c, 6, 54, [PAL.goldL, PAL.gold, PAL.goldD]); star(c, 32, 30, 24, 10); c.fill();
    c.strokeStyle = PAL.goldD; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.6)'; star(c, 28, 25, 7, 3); c.fill();
    c.strokeStyle = PAL.red; c.lineWidth = 2; c.beginPath(); c.moveTo(32, 6); c.lineTo(32, 0); c.stroke();
  } else if (k === 'music') {
    c.fillStyle = vgrad(c, 28, 56, [PAL.woodL, PAL.wood, PAL.woodD]); rr(c, 10, 30, 44, 24, 4); c.fill();
    c.strokeStyle = PAL.gold; c.lineWidth = 2; rr(c, 10, 30, 44, 24, 4); c.stroke();
    c.fillStyle = vgrad(c, 12, 32, [PAL.woodL, PAL.wood]); c.save(); c.translate(10, 30); c.rotate(-0.35); rr(c, 0, -20, 44, 20, 4); c.fill(); c.strokeStyle = PAL.gold; c.stroke(); c.restore();
    ball(c, 32, 26, 7, '#ffffff', '#ffe7f0', '#e8a2bc');
    c.fillStyle = '#ff9fc2'; c.beginPath(); c.moveTo(25, 34); c.lineTo(39, 34); c.lineTo(32, 26); c.fill();
    snowflake(c, 32, 43, 6, PAL.goldL, 1.5);
    c.fillStyle = PAL.gold; c.font = 'bold 12px serif'; c.textAlign = 'center';
    c.save(); c.translate(50, 16 + Math.sin(t * 3) * 2); c.beginPath(); c.ellipse(0, 6, 3, 2.2, -0.4, 0, 7); c.fill(); c.fillRect(2, -6, 1.5, 12); c.restore();
  } else if (k === 'globe') {
    c.fillStyle = vgrad(c, 44, 58, [PAL.woodL, PAL.wood, PAL.woodD]); rr(c, 14, 44, 36, 12, 4); c.fill(); c.fillStyle = PAL.gold; c.fillRect(14, 47, 36, 2);
    const g = c.createRadialGradient(26, 18, 2, 32, 26, 22); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(170,210,255,0.55)'); g.addColorStop(1, 'rgba(90,120,200,0.7)');
    c.fillStyle = g; c.beginPath(); c.arc(32, 26, 20, 0, 7); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(32, 40, 15, 4, 0, 0, 7); c.fill();
    c.fillStyle = PAL.green; c.beginPath(); c.moveTo(32, 18); c.lineTo(24, 38); c.lineTo(40, 38); c.fill();
    snowflake(c, 32, 22, 3, '#fff', 1);
    for (let i = 0; i < 6; i++) { c.fillStyle = '#fff'; c.beginPath(); c.arc(20 + ((i * 7 + t * 6) % 24), 12 + ((i * 11 + t * 10) % 26), 1.2, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; c.beginPath(); c.arc(32, 26, 16, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
  }
  c.restore();
};

// ---- 포장 재료: 포장지 롤, 리본 실패 ------------------------------------------------------------
ART.paperRoll = function (c, w, h, t, o) {
  const p = PAPER[o.color]; const s = w / 64; c.save(); c.scale(s, s);
  shadow(c, 32, 52, 26, 4, 0.3);
  c.fillStyle = vgrad(c, 12, 48, [p[0], p[1], p[2]]); rr(c, 6, 12, 50, 36, 18); c.fill();
  c.save(); rr(c, 6, 12, 50, 36, 18); c.clip(); c.fillStyle = p[3];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { star(c, 12 + i * 8 + (j % 2) * 4, 20 + j * 10, 2, 0.9); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(6, 14, 50, 6); c.restore();
  c.fillStyle = vgrad(c, 12, 48, [p[1], p[2]]); c.beginPath(); c.ellipse(56, 30, 7, 18, 0, 0, 7); c.fill();
  ball(c, 56, 30, 5, PAL.goldL, PAL.gold, PAL.goldD);
  c.restore();
};
ART.ribbonSpool = function (c, w, h, t, o) {
  const r = RIBBON[o.color]; const s = w / 56; c.save(); c.scale(s, s);
  shadow(c, 28, 50, 20, 3.5, 0.3);
  c.fillStyle = vgrad(c, 6, 50, [PAL.woodL, PAL.wood, PAL.woodD]); rr(c, 10, 6, 36, 6, 3); c.fill(); rr(c, 10, 42, 36, 6, 3); c.fill();
  c.fillStyle = vgrad(c, 12, 42, [r[0], r[1], r[2]]); rr(c, 13, 12, 30, 30, 4); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1; for (let y = 16; y < 42; y += 4) { c.beginPath(); c.moveTo(14, y); c.lineTo(42, y); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(15, 13, 26, 4);
  c.fillStyle = r[1]; c.beginPath(); c.moveTo(43, 34); c.quadraticCurveTo(52, 40, 50, 52); c.lineTo(46, 50); c.quadraticCurveTo(47, 42, 41, 38); c.fill();
  c.restore();
};

// ---- 썰매: 순록 두 마리 + 산타 + 선물 자루 (오른쪽을 봄) -------------------------------------
ART.sleigh = function (c, w, h, t) {
  const s = w / 220; c.save(); c.scale(s, s);
  // reins
  c.strokeStyle = PAL.goldL; c.lineWidth = 1.2; c.beginPath(); c.moveTo(80, 52); c.quadraticCurveTo(120, 40, 160, 38); c.stroke();
  // reindeer
  for (const [x, y, ph] of [[150, 36, 0], [186, 28, 1.3]]) {
    const leg = Math.sin(t * 10 + ph) * 0.6;
    c.save(); c.translate(x, y);
    c.strokeStyle = '#6e4222'; c.lineWidth = 3; c.lineCap = 'round';
    for (const [lx, d] of [[-9, 1], [-4, -1], [7, 1], [11, -1]]) { c.beginPath(); c.moveTo(lx, 8); c.lineTo(lx + d * leg * 8, 18); c.stroke(); }
    c.fillStyle = vgrad(c, -6, 12, ['#d9a06a', '#a56a38', '#6e4222']); c.beginPath(); c.ellipse(0, 4, 15, 8, -0.1, 0, 7); c.fill();
    c.fillStyle = '#fff6e8'; c.beginPath(); c.ellipse(-13, 1, 3, 3, 0, 0, 7); c.fill();
    c.save(); c.translate(13, -5); c.rotate(-0.6); c.fillStyle = '#a56a38'; rr(c, -3, -10, 7, 14, 3); c.fill(); c.restore();
    c.fillStyle = vgrad(c, -16, -4, ['#d9a06a', '#a56a38']); c.beginPath(); c.ellipse(20, -13, 7, 5, 0.3, 0, 7); c.fill();
    c.strokeStyle = '#7a4a22'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(17, -17); c.lineTo(14, -27); c.lineTo(9, -30); c.moveTo(15, -23); c.lineTo(20, -28); c.moveTo(20, -17); c.lineTo(22, -27); c.lineTo(27, -30); c.stroke();
    ball(c, 27, -11, 2.4, '#ff9b9b', '#e02b2b', '#8a0f0f');
    c.fillStyle = PAL.ink; c.beginPath(); c.arc(21, -15, 1.2, 0, 7); c.fill();
    c.fillStyle = PAL.red; rr(c, -2, -3, 6, 13, 2); c.fill(); ball(c, 1, 10, 1.8, PAL.goldL, PAL.gold, PAL.goldD);
    c.restore();
  }
  // sleigh body
  c.save(); c.translate(0, 8);
  c.strokeStyle = PAL.gold; c.lineWidth = 3.2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(14, 74); c.lineTo(92, 74); c.quadraticCurveTo(104, 74, 104, 64); c.stroke();
  for (const x of [30, 76]) { c.beginPath(); c.moveTo(x, 74); c.lineTo(x, 64); c.stroke(); }
  // sack of gifts
  ball(c, 30, 32, 18, '#c08a5a', '#8a5a2b', '#4e2f14');
  for (const [x, y, col] of [[22, 18, 'red'], [36, 14, 'green'], [30, 6, 'purple']]) { c.save(); c.translate(x - 9, y - 8); ART.giftBox(c, 18, 17, t, { color: col }); c.restore(); }
  c.fillStyle = vgrad(c, 34, 66, [PAL.redL, PAL.red, PAL.redD]);
  c.beginPath(); c.moveTo(8, 38); c.quadraticCurveTo(4, 66, 24, 66); c.lineTo(84, 66); c.quadraticCurveTo(100, 66, 98, 44); c.lineTo(78, 46); c.lineTo(66, 34); c.closePath(); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2.4; c.stroke();
  c.beginPath(); c.moveTo(14, 52); c.quadraticCurveTo(50, 60, 92, 52); c.stroke();
  // santa
  ball(c, 64, 34, 11, PAL.redL, PAL.red, PAL.redD);
  ball(c, 66, 18, 7.5, '#ffe2cc', '#f6c4a4', '#d0987a');
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(67, 24, 8, 6.5, 0, 0, 7); c.fill();
  c.fillStyle = PAL.red; c.beginPath(); c.moveTo(58, 14); c.quadraticCurveTo(66, 2, 76, 10); c.lineTo(80, 16); c.closePath(); c.fill();
  ball(c, 80, 16, 2.6, '#fff', '#fff', '#ddd'); c.fillStyle = '#fff'; rr(c, 57, 12, 19, 4, 2); c.fill();
  c.restore();
  c.restore();
};

// ---- 코인 ---------------------------------------------------------------------------------------
ART.coin = function (c, w, h, t) {
  const s = w / 28; c.save(); c.scale(s, s);
  ball(c, 14, 14, 13, PAL.goldL, PAL.gold, PAL.goldD);
  c.strokeStyle = PAL.goldD; c.lineWidth = 1.2; c.beginPath(); c.arc(14, 14, 10, 0, 7); c.stroke();
  snowflake(c, 14, 14, 5.5, '#fff6d0', 1.4);
  c.restore();
};

// ---- 타이틀 로고: 금테 빨강 판 + 제목 ------------------------------------------------------------
ART.logo = function (c, w, h, t, o) {
  shadow(c, w / 2, h - 6, w * 0.44, 10, 0.35);
  c.fillStyle = vgrad(c, 0, h, [PAL.goldL, PAL.gold, PAL.goldD]); rr(c, 10, 18, w - 20, h - 34, 26); c.fill();
  c.fillStyle = vgrad(c, 22, h - 22, ['#b0303a', PAL.maroon, PAL.maroonD]); rr(c, 16, 24, w - 32, h - 46, 22); c.fill();
  c.strokeStyle = 'rgba(255,225,160,0.55)'; c.lineWidth = 1.5; rr(c, 22, 30, w - 44, h - 58, 18); c.stroke();
  // snow cap
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(16, 34);
  for (let x = 16; x <= w - 16; x += 16) c.quadraticCurveTo(x + 8, 16 + ((x / 16) % 2) * 6, x + 16, 28);
  c.lineTo(w - 16, 40); c.lineTo(16, 40); c.fill();
  // bow
  c.save(); c.translate(w / 2, 14);
  c.fillStyle = vgrad(c, -14, 14, [PAL.redL, PAL.red, PAL.redD]);
  c.beginPath(); c.ellipse(-18, 0, 18, 11, -0.25, 0, 7); c.fill(); c.beginPath(); c.ellipse(18, 0, 18, 11, 0.25, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-6, 4); c.lineTo(-16, 26); c.lineTo(-6, 22); c.lineTo(-2, 8); c.fill(); c.beginPath(); c.moveTo(6, 4); c.lineTo(16, 26); c.lineTo(6, 22); c.lineTo(2, 8); c.fill();
  ball(c, 0, 0, 7, PAL.goldL, PAL.gold, PAL.goldD); c.restore();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `bold 40px ${o.font}`; c.lineWidth = 6; c.strokeStyle = PAL.maroonD; c.strokeText('눈사람의 선물 공장', w / 2, h * 0.5);
  c.fillStyle = vgrad(c, h * 0.38, h * 0.62, ['#fffbe8', PAL.goldL, PAL.gold]); c.fillText('눈사람의 선물 공장', w / 2, h * 0.5);
  c.font = `italic 19px Georgia, ${o.font}`; c.fillStyle = '#ffe9c0'; c.fillText("Snowman's Gift Factory", w / 2, h * 0.73);
  for (const x of [44, w - 44]) snowflake(c, x, h * 0.5, 9, PAL.goldL, 2);
};

window.ART = ART;
window.ART_HELPERS = { rr, vgrad, hgrad, ball, glow, shadow, sparkle, snowflake, star, lantern, panel3d, PAL, STAFF_STYLE };

// ---- 상호작용 말풍선 (양피지 + 금색 테두리, 아래 꼬리). 글씨는 게임이 위에 씀 ------------------------
ART.bubble = function (c, w, h, t, o) {
  shadow(c, w / 2, h + 7, w * 0.36, 4, 0.25);
  c.fillStyle = vgrad(c, 0, h, ['#fffaf0', '#f6e6c4', '#e6cc98']); rr(c, 0, 0, w, h, h / 2); c.fill();
  c.beginPath(); c.moveTo(w / 2 - 8, h - 1); c.lineTo(w / 2, h + 8); c.lineTo(w / 2 + 8, h - 1); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2; rr(c, 1, 1, w - 2, h - 2, h / 2 - 1); c.stroke();
  ball(c, 9, h / 2, 3.5, '#ff8a8a', PAL.red, PAL.redD); ball(c, w - 9, h / 2, 3.5, '#ff8a8a', PAL.red, PAL.redD);
};
// ---- 방향 버튼 임시 그림 (최종 PNG가 없을 때만) ------------------------------------------------------
ART.dpad = function (c, w, h, t, o) {
  const r = w / 2;
  shadow(c, r, h - 2, r * 0.8, 5, 0.35);
  c.fillStyle = vgrad(c, 0, h, [PAL.goldL, PAL.gold, PAL.goldD]); c.beginPath(); c.arc(r, r, r - 2, 0, 7); c.fill();
  c.fillStyle = vgrad(c, 4, h - 4, [PAL.woodL, PAL.wood, PAL.woodD]); c.beginPath(); c.arc(r, r, r - 8, 0, 7); c.fill();
  c.save(); c.translate(r, r); c.rotate({ up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[o.dir]);
  c.fillStyle = '#fff3d6'; c.beginPath(); c.moveTo(0, -r * 0.5); c.lineTo(r * 0.42, 0); c.lineTo(r * 0.16, 0); c.lineTo(r * 0.16, r * 0.4); c.lineTo(-r * 0.16, r * 0.4); c.lineTo(-r * 0.16, 0); c.lineTo(-r * 0.42, 0); c.closePath(); c.fill();
  c.restore();
};
