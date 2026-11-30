import {
  W, H, TAU, after, alpha, at, blob, cloud, cross, curve, cycle,
  finish, flame, glow, grass, ground, hand, hash, haze, lerp, linear,
  motes, oval, person, poly, rays, ridge, sheep, sky, stroke, tree, walking, wave
} from './love-kit';
import type { C, Look, ScenePainter } from './love-kit';

const linen: Look = { robe: '#cac2a3', hair: '#312224', beard: true, sash: '#807858' };
const john: Look = { robe: '#4e617d', old: true, beard: true, sash: '#ae853e' };
const elder: Look = { robe: '#865461', old: true, beard: true, sash: '#bea365' };
const visitor: Look = { robe: '#78576a', hood: '#5b3b50', dress: true };
const angel: Look = { robe: '#babcc4', hair: '#443d3d', sash: '#c7ac7c' };

function arch(c: C, x: number, y: number, w: number, h: number, color: string | CanvasGradient) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y + h);
  c.lineTo(x, y + w * .5);
  c.bezierCurveTo(x, y - w * .14, x + w, y - w * .14, x + w, y + w * .5);
  c.lineTo(x + w, y + h);
  c.closePath();
  c.fill();
}

function chamber(c: C, t: number, center: number, cool = false) {
  const stone = cool ? '#353950' : '#624033';
  c.fillStyle = linear(c, 0, 0, 0, H, [[0, '#141927'], [.7, stone], [1, '#2c2030']]);
  c.fillRect(0, 0, W, H);
  for (let row = 0; row < 8; row++) {
    const y = 40 + row * 39;
    stroke(c, alpha('#12141b', .35), 2, [0, y, W, y]);
    for (let x = -60 + row % 2 * 56; x < W; x += 112) {
      stroke(c, alpha('#12141b', .25), 2, [x, y, x, y + 39]);
    }
  }
  for (const x of [center - 280, center, center + 280]) {
    arch(c, x - 99, 13, 198, 313, '#181825');
    arch(c, x - 88, 24, 176, 307, linear(c, x, 20, x, 330, [[0, '#17192a'], [.76, cool ? '#63788f' : '#9b6746'], [1, '#211e2a']]));
    for (const side of [-1, 1]) {
      const col = x + side * 104;
      poly(c, linear(c, col - 13, 0, col + 13, 0, [[0, '#231e2c'], [.6, stone], [1, '#161520']]),
        [col - 14, 84, col + 14, 84, col + 14, 351, col - 14, 351]);
      stroke(c, alpha('#e9bb89', .35), 2, [col - 18, 349, col + 18, 349]);
    }
  }
  ground(c, 355, '#130f1a', '#413443');
  for (let i = -4; i <= 4; i++) stroke(c, alpha('#b98f69', .16), 2, [center + i * 46, 355, center + i * 122, H]);
  glow(c, center, 279, 370, cool ? '#93b6e3' : '#fbb372', .45 + .08 * wave(t, 1.3));
}

function throne(c: C, x: number, baseline: number, t: number, s = 1) {
  at(c, x, baseline, s, () => {
    for (let i = 0; i < 4; i++) {
      const y = -i * 19, width = 155 - i * 12;
      poly(c, linear(c, 0, y - 13, 0, y + 8, [[0, '#c2a675'], [1, '#524050']]),
        [-width, y, -width + 8, y - 15, width - 8, y - 15, width, y]);
    }
    arch(c, -73, -249, 146, 170, linear(c, -75, 0, 75, 0, [[0, '#614446'], [.5, '#daa86d'], [1, '#664445']]));
    arch(c, -58, -230, 116, 147, linear(c, 0, -230, 0, -83, [[0, '#ad564d'], [1, '#482435']]));
    poly(c, '#aa774d', [-72, -116, 72, -116, 90, -80, -90, -80]);
    for (const a of [-63, 63]) {
      stroke(c, '#deb780', 6, [a, -211, a, -89]);
      oval(c, a, -208, 5, 9, '#ecc188');
    }
    glow(c, 0, -196, 103, '#ffcf8a', .40 + .10 * wave(t, 2.0));
  });
}

function scroll(c: C, x: number, y: number, s: number, length: number, t: number, seals = false) {
  at(c, x, y, s, () => {
    const wide = 146;
    const foot = Math.max(12, length);
    const paper = linear(c, -wide, 0, wide, foot, [[0, '#aa7548'], [.20, '#fcdf9e'], [.74, '#eed1a1'], [1, '#9b6a4a']]);
    poly(c, paper, [-wide, 0, wide, 0, wide - 9, foot, -wide + 6, foot]);
    for (let y2 = 13; y2 < foot - 8; y2 += 9) {
      const inset = 17 + hash(y2) * 31;
      stroke(c, alpha('#694e39', .35), 1.3, [-wide + 15, y2, wide - inset, y2]);
    }
    for (let i = 0; i < 7 && seals; i++) {
      const a = -120 + i * 40, sw = 2.3 * wave(t, 2.4, i * .6);
      curve(c, '#9f443d', 2, a, foot - 20, a + sw * .5, foot + 1, a + sw, foot + 12);
      oval(c, a + sw, foot + 13, 13.5, 9.5, '#872b35');
      oval(c, a + sw - 1, foot + 12, 7, 5, '#b6534c');
      stroke(c, '#d77760', 1, [a + sw - 4, foot + 13, a + sw + 3, foot + 10]);
    }
    for (const b of [0, foot]) {
      poly(c, linear(c, 0, b - 13, 0, b + 13, [[0, '#b07b50'], [.4, '#f8d696'], [1, '#916449']]),
        [-wide - 10, b - 11, wide + 11, b - 11, wide + 11, b + 9, -wide - 10, b + 9]);
      for (const d of [-1, 1]) oval(c, d * (wide + 10), b - 1, 8, 11, '#a4714a');
    }
  });
}

function lion(c: C, x: number, y: number, t: number, s: number) {
  at(c, x, y, s, () => {
    const bob = 3 * wave(t, 1.25);
    const mane = linear(c, -40, 0, 74, 0, [[0, '#633e42'], [.52, '#ac714f'], [1, '#e0a666']]);
    curve(c, '#996542', 10, -74, -3, -132, -38, -126, -62 + 14 * wave(t, 1.7));
    oval(c, -130, -62 + 14 * wave(t, 1.7), 12, 8, '#5d3740', -.5);
    oval(c, -23, 0, 73, 32 + bob * .3, '#a57851');
    for (const [a, p] of [[-67, .0], [-40, .7], [42, 2.4], [64, 3.7]] as const) {
      const q = wave(t, 2.8, p);
      stroke(c, '#a57851', 12, [a, 3, a + q * 8, 26, a + q * 14 + 4, 42 - Math.max(0, q) * 7]);
    }
    const manePoints: number[] = [];
    for (let i = 0; i < 18; i++) {
      const a = i * TAU / 18, r = 41 + hash(i) * 11 + 2.8 * wave(t, 2.0, i);
      manePoints.push(55 + Math.cos(a) * r, -14 + bob + Math.sin(a) * r);
    }
    blob(c, mane, manePoints);
    oval(c, 65, -14 + bob, 34, 24, '#cb9863');
    oval(c, 85, -8 + bob, 20, 13, '#e1b383');
    oval(c, 99, -14 + bob, 7, 5, '#453139');
    oval(c, 73, -21 + bob, 2.8, 2.6, '#3b242a');
    stroke(c, '#724b42', 2, [78, bob, 92, 1.5 + bob]);
  });
}

const opening: ScenePainter = (c, t, e) => {
  chamber(c, t, 540, true);
  rays(c, 537, -43, '#f8d698', t, 5, .35, 450, .7);
  throne(c, 541, 342, t, 1.14);
  scroll(c, 535, 185 + 4 * wave(t, 1.1), .66, 32, t, true);
  const raise = after(e, .8, 3);
  person(c, 248, 434, 1.16, elder, { lean: -.08, head: -.23, armR: [-1 - .48 * raise, .27 + .12 * wave(t, 1.2)] }, t, 1);
  person(c, 138, 435, 1.15, john, { kneel: 1, lean: .22 - .1 * raise, head: .38 - .56 * raise + .04 * wave(t, 1.4), armR: [-.6, .86] }, t, 2);
  motes(c, t, 270, 45, 490, 290, '#eed5ae', 25);
  finish(c, '#ffcf9a', .05);
};

const sealed: ScenePainter = (c, t, e) => {
  c.fillStyle = linear(c, 0, 0, 0, H, [[0, '#1c1726'], [1, '#413038']]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) curve(c, alpha('#b47356', .13), 2, 0, i * 53, 460, i * 53 + 14, W, i * 53);
  for (const [x, phase] of [[148, 0], [801, 3]] as const) {
    oval(c, x, 328, 35, 11, '#9f704c');
    stroke(c, '#996847', 10, [x, 322, x, 207]);
    flame(c, x, 199, 12, t, phase);
    glow(c, x, 210, 230, '#ffc77f', .45 + .12 * wave(t, 3.4, phase));
  }
  const drift = 10 * wave(t, .56), reach = 90 * after(e, .8, 2.4);
  at(c, 460 + drift, 225, 1, () => scroll(c, 0, 0, 1.28, 36, t, true), -.10);
  at(c, 180 + reach + 14 * wave(t, .75), 352, 1.16, () => hand(c, '#bc8f78', .45, .32), -.75);
  at(c, 756 - reach - 13 * wave(t, .81), 332, 1.20, () => hand(c, '#bb8c68', .3, .29), -2.34);
  motes(c, t, 120, 170, 700, 170, '#ffe2a2', 23);
  finish(c);
};

const worthy: ScenePainter = (c, t, e) => {
  chamber(c, t, 548, true);
  throne(c, 568, 320, t, .75);
  scroll(c, 568, 211, .59, 24, t, true);
  const draw = after(e, .5, 10);
  person(c, 717, 389, 1.2, angel, { head: .15 * draw, armR: [-1.6 + 1.25 * draw, .28 + .08 * wave(t, 1.3)] }, t, 4, -1);
  person(c, 208, 422, 1.22, john, { kneel: 1 - draw, lean: .19 - .12 * draw, head: .26 - .39 * draw, armR: [-.9, .81] }, t, 2);
  glow(c, lerp(405, 517, draw), 371, 132, '#ffde9d', .4 + .1 * wave(t, 1.7));
  sheep(c, lerp(400, 520, draw) + 8 * wave(t, 1.3), 399 - draw * 26, 1.83, t, 1);
  motes(c, t, 404, 160, 285, 240, '#ffde9d', 31);
  finish(c);
};

const surprise: ScenePainter = (c, t, e) => {
  sky(c, '#202745', '#5e586f', '#e5ad75', 306);
  haze(c, 263, 66, '#eac69e', t, .55);
  ridge(c, 328, 56, 175, 3, '#453b50');
  ground(c, 343, '#181c2b', '#68576b');
  const arrival = after(e, 1, 8);
  c.save();
  c.globalAlpha = .64 - .45 * arrival;
  lion(c, 643, 254, t, 1.25);
  c.restore();
  const x = lerp(864, 599, arrival);
  glow(c, x, 389, 170, '#ffe4aa', .58);
  sheep(c, x, 413 + 4 * wave(t, 2.6), 2.0, t, 4, -1);
  person(c, 214, 438, 1.24, john, { lean: -.05 + .1 * arrival, head: -.5 + .57 * arrival, armR: [-.4 - .9 * arrival, .9] }, t, 2);
  grass(c, t, 0, W, H, '#343244', 24, 5);
  finish(c, '#ffcb7d');
};

const conjunction: ScenePainter = (c, t, e) => {
  chamber(c, t, 480);
  const joined = after(e, 1.5, 5);
  for (const [x, side] of [[234, -1], [714, 1]] as const) {
    oval(c, x, 223, 141, 112, linear(c, x - 130, 0, x + 130, 0, [[0, '#513a46'], [.5, '#e4b878'], [1, '#72535d']]));
    oval(c, x, 223, 129, 98, '#302638');
    const shine = .38 + .2 * joined + .075 * wave(t, 1.1, side);
    glow(c, x, 220, 120, '#ffd09b', shine);
  }
  lion(c, 235, 229, t, .82);
  sheep(c, 712, 254, 1.7, t, 2, -1);
  rays(c, 480, -30, '#ffe1b1', t, 7, .80, 445, joined * .68);
  scroll(c, 480, 360, .82, 39, t, true);
  finish(c);
};

function doorway(c: C, t: number, x: number, base: number, width: number, opening: number, bars = false) {
  const y = base - width * 1.40;
  arch(c, x - width * .54, y - 12, width * 1.08, base - y + 15, '#453143');
  arch(c, x - width / 2, y, width, base - y, linear(c, x, y, x, base, [[0, '#ffdc94'], [.4, '#b47758'], [1, '#e0a266']]));
  const latch = x + width * (.5 - opening * .88);
  const hinge = x - width / 2;
  poly(c, linear(c, hinge, 0, latch + .1, 0, [[0, '#352735'], [1, '#6b4543']]),
    [hinge, base, hinge, y + width * .48, latch, y + width * .33, latch, base + opening * 21]);
  for (let i = 1; i < 5; i++) {
    const a = lerp(hinge, latch, i / 5);
    stroke(c, '#9d654c', 2, [a, y + width * .4, a, base + opening * 16]);
  }
  if (bars) for (let x2 = hinge + 10; x2 < latch - 4; x2 += 17) stroke(c, '#322733', 6, [x2, y + width * .4, x2, base]);
  oval(c, latch - 7, base - width * .52, 3.6, 3.6, '#f1be7b');
  glow(c, x + width * .24 * opening, base - 12, width * 1.3, '#ffd589', opening * (.51 + .07 * wave(t, 1.8)));
}

function openingPanels(c: C, t: number, e: number) {
  chamber(c, t, 480);
  for (let i = 0; i < 3; i++) {
    const x = 176 + i * 305, reveal = after(e, .6 + i * 1.2, 2.1);
    c.save();
    c.beginPath(); c.rect(x - 145, 33, 288, 376); c.clip();
    if (i === 0) {
      const crownY = 157 + 6 * wave(t, 1.45);
      poly(c, '#ddb06c', [x - 51, crownY, x - 66, crownY - 35, x - 28, crownY - 19, x, crownY - 58, x + 28, crownY - 19, x + 66, crownY - 35, x + 51, crownY]);
      oval(c, x, 305, 68, 21, '#a9755b');
      oval(c, x, 298, 57, 15, '#557587');
      curve(c, '#c9d9d9', 2, x - 41, 301, x + 5 * wave(t, 1.2), 290, x + 39, 299);
    } else if (i === 1) {
      throne(c, x, 235, t, .55);
      const draw = wave(t, 2.1);
      poly(c, '#987351', [x - 99, 293, x + 111, 293, x + 111, 312, x - 99, 312]);
      at(c, x + 22 * draw, 285, .78, () => hand(c, '#cb9971', .1, .66), -.13);
      stroke(c, '#604744', 8, [x - 80, 307, x - 80, 379]);
      stroke(c, '#604744', 8, [x + 79, 307, x + 79, 379]);
    } else {
      doorway(c, t, x + 39, 357, 115, .9 * reveal, true);
      person(c, x - 64 + 22 * reveal, 383, .67, visitor, walking(t * 3, .7), t, 4);
    }
    const slide = 180 * reveal;
    poly(c, '#302238', [x - 147, 54, x - slide, 69, x - slide, 393, x - 147, 402]);
    poly(c, '#302238', [x + 147, 54, x + slide, 69, x + slide, 393, x + 147, 402]);
    c.restore();
  }
  finish(c);
}

function terrace(c: C, t: number, e: number, highSeat: boolean) {
  sky(c, '#302e51', '#786277', '#f0ae77', 333);
  cloud(c, 137, 128, 1.70, '#d5a693', '#695171', t, 2, 3);
  cloud(c, 659, 102, 1.12, '#e1b69b', '#82607a', t, 6, 4);
  ridge(c, 345, 81, 155, 7, '#5d4c64');
  ground(c, 339, '#272334', '#5b4e6a');
  const descent = after(e, 1, 19);
  if (highSeat) throne(c, 271, 262, t, .91);
  else {
    arch(c, 100, 30, 279, 204, '#a88b79');
    arch(c, 127, 48, 224, 185, '#62546a');
    for (const a of [112, 187, 258, 331]) stroke(c, '#c0a18a', 9, [a, 147, a, 230]);
    poly(c, '#64515d', [66, 224, 420, 224, 432, 245, 73, 245]);
  }
  for (let step = 0; step < 10; step++) {
    const sx = 288 + step * 33, sy = 235 + step * 17;
    poly(c, '#594751', [sx, sy, sx + 152, sy, sx + 116, sy + 18, sx - 33, sy + 18]);
    stroke(c, '#9e786e', 2, [sx, sy, sx + 149, sy]);
  }
  doorway(c, t, 762, 426, 144, .2 + .7 * descent);
  const px = lerp(306, 702, descent), py = lerp(244, 416, descent);
  person(c, px + wave(t, 3.3) * 3, py, .78, linen, { ...walking(t * 3.1, .7 - .25 * descent), head: .23, armR: [-.7 - .6 * descent, .58] }, t, 1);
  person(c, 795, 439, .75, visitor, { kneel: .6, lean: -.1, armR: [-.74 - .51 * descent, .72] }, t, 2, -1);
  rays(c, 190, -20, '#ffe2b6', t, 5, .4, 470, .48);
  finish(c);
}

function bench(c: C, x: number, y: number, width: number) {
  poly(c, '#75513f', [x-width/2,y, x+width/2,y, x+width/2+16,y+16, x-width/2-16,y+16]);
  poly(c, '#4f3338', [x-width/2-16,y+16, x+width/2+16,y+16, x+width/2+16,y+35, x-width/2-16,y+35]);
  for (const side of [-1, 1]) stroke(c, '#765343', 12, [x + side * width * .39, y+31, x + side * width * .39, y+105]);
  stroke(c, '#b98a63', 2, [x-width/2-11,y+19,x+width/2+11,y+19]);
}

const child: ScenePainter = (c, t, e) => {
  sky(c, '#57778a', '#c9b596', '#f4c382', 311);
  ridge(c, 300, 49, 183, 5, '#7d7980');
  ground(c, 326, '#624b45', '#bb936f');
  tree(c, 103, 369, 1.75, t, '#55423b', '#4d6b64', 1, 9);
  tree(c, 860, 355, 1.38, t, '#5a403a', '#6a765c', 1, 3);
  const part = after(e, .7, 3.3), comes = after(e, 2.5, 10);
  for (let i = 0; i < 8; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = 490 + side * (80 + Math.floor(i / 2) * 87 + 70 * part);
    person(c, x, 365 + i % 3 * 27, .77 + i % 2 * .16, { robe: i % 2 ? '#6a686d' : '#785848', dress: i % 3 === 0 },
      { ...walking(t * 3.8 + i, .23 * (1 - part)), head: -.26, lean: .07 * wave(t, 1.28, i) }, t, i, -side);
  }
  person(c, 598, 415, 1.13, linen, { kneel: .71 * comes, lean: .11, head: .17, armR: [-.94 - .47 * comes, .54] }, t, 1, -1);
  person(c, lerp(275, 509, comes) + 5 * wave(t, 2), 433, 1.13, { robe: '#aa6553', child: true },
    { ...walking(t * 4, .65 * (1 - comes)), head: -.21, armR: [-.4 - .8 * comes, .4] }, t, 2);
  finish(c);
};

const companion: ScenePainter = (c, t, e) => {
  chamber(c, t, 428);
  const offer = after(e, 1, 6);
  doorway(c, t, 272, 406, 178, .96 * offer);
  bench(c, 624, 299, 253);
  const seatX = 590 + 64 * offer + 2 * wave(t, 1.1);
  bench(c, seatX, 391, 90);
  person(c, 708, 433, 1.12, linen, { lean: -.14 - .08 * offer, head: .16, armR: [-.84 - .43 * offer, .55] }, t, 0, -1);
  person(c, lerp(300, 551, offer) + 4 * wave(t, 2.5), 437, 1.09, visitor,
    { ...walking(t * 4, .8 * (1 - offer)), sit: .71 * after(e, 7, 2.2), armR: [-.37 - .65 * offer, .85] }, t, 5);
  flame(c, 698, 280, 9, t);
  glow(c, 696, 278, 172, '#f5bc69', .52);
  finish(c);
};

function balance(c: C, x: number, y: number, t: number, settle: number) {
  stroke(c, '#c18962', 7, [x, y + 165, x, y]);
  oval(c, x, y + 165, 47, 9, '#815947');
  const tilt = .29 * (1 - settle) + (.09 - .055 * settle) * wave(t, 1.9);
  at(c, x, y + 28, 1, () => {
    stroke(c, '#e5b57d', 6, [-104, 0, 104, 0]);
    for (const side of [-1, 1]) {
      const a = side * 98;
      stroke(c, '#c39377', 2, [a - 28, 78, a, 0, a + 28, 78]);
      oval(c, a, 78, 34, 8, '#ba8264');
      if (side < 0) poly(c, '#604658', [a - 16, 73, a - 9, 57, a + 13, 57, a + 19, 73]);
    }
  }, tilt);
  oval(c, x, y + 28, 9, 9, '#ffe1a5');
}

const justice: ScenePainter = (c, t, e) => {
  chamber(c, t, 323, true);
  const settle = after(e, .5, 5);
  balance(c, 305, 108, t, settle);
  bench(c, 303, 284, 271);
  doorway(c, t, 742, 423, 172, .92 * settle);
  person(c, lerp(450, 668, settle) + 5 * wave(t, 2.2), 440, 1.05, visitor,
    { ...walking(t * 4, .65 * (1 - settle)), head: .22 - .33 * settle, armR: [-.52 - settle, .55] }, t, 1);
  flame(c, 739, 271, 12, t, 1);
  finish(c);
};

const cloak: ScenePainter = (c, t, e) => {
  chamber(c, t, 592, true);
  const offer = after(e, .5, 7.4);
  doorway(c, t, 580, 420, 235, .96 * after(e, .3, 3.8), true);
  const donor = person(c, lerp(694, 530, offer), 421, 1.22, linen, { lean: -.09, armL: [-1.6, .42], armR: [-1.75, .28] }, t, 4, -1);
  const recipient = person(c, lerp(257, 410, offer), 442, 1.19, visitor, {
    ...walking(t * 4, .72 * (1 - offer)), head: -.09, armR: [-.5 - 1.05 * offer, .53]
  }, t, 5);
  const x = lerp(donor.right[0], recipient.right[0], .93 * after(e, 5.7, 2.9)), y = lerp(donor.right[1], recipient.right[1], .93 * after(e, 5.7, 2.9));
  const billow = 8 * wave(t, 2.4);
  blob(c, '#a06062', [x - 41, y + 5, x + 42, y + 5, x + 47 + billow, y + 70, x - 49 - billow, y + 72]);
  stroke(c, '#e1a785', 3, [x - 32, y + 14, x - 29 - billow, y + 68]);
  oval(c, donor.left[0], donor.left[1] - 5, 20, 11, '#cb995d');
  finish(c);
};

function workshop(c: C, t: number, e: number, towel: boolean) {
  chamber(c, t, 400);
  const daylight = after(e, 1, 6), work = wave(t, towel ? 1.8 : 2.65);
  rays(c, 397, -60, '#ffdfa0', t, 8, .50, 490, .46 + .35 * daylight);
  if (!towel) {
    bench(c, 470, 319, 477);
    for (const [x, p] of [[270, 1], [304, 2], [342, 3], [377, 4]] as const) {
      const sx = x + p * .35 * wave(t, 1.2);
      stroke(c, '#bf9566', 5, [x, 141, sx, 197 - 5 * p]);
      oval(c, sx, 197 - 5 * p, 6, 12 + 2 * p, '#5f4d50');
    }
    const x = 523 + 82 * work;
    person(c, 635 + 21 * work, 420, 1.19, linen, { lean: -.16 + .08 * work, armR: [-1.74, .30], armL: [-1.24, .38], head: .35 }, t, 5, -1);
    poly(c, '#c28e5e', [288, 310, 646, 303, 686, 320, 314, 329]);
    poly(c, '#663c34', [x - 36, 304, x + 36, 304, x + 32, 318, x - 35, 318]);
    at(c, x - 17, 298, .55, () => hand(c, '#c99a7e', .16, .57), -.11);
    for (let i = 0; i < 12; i++) {
      const k = cycle(t, 1.18, i / 12), p = x - 39 - k * (26 + 30 * hash(i)), y = 309 - 35 * Math.sin(k * Math.PI) + 16 * k;
      curve(c, alpha('#f5c996', .65 * (1 - k)), 2, p, y, p + 7, y - 10, p + 12, y);
    }
  } else {
    bench(c, 640, 299, 226);
    person(c, 641, 372, 1.03, elder, { sit: 1, head: .14 }, t, 4, -1);
    const kneel = after(e, 1.1, 2.8);
    const pose = person(c, 418, 411, 1.14, linen, { kneel, head: .36, lean: .27, armR: [-1.3, .48 + .30 * work], armL: [-1.1, .71] }, t, 6);
    const x = pose.right[0], y = pose.right[1];
    const rippleY = 387, basinX = 519;
    oval(c, basinX, 401, 69, 20, '#92694d');
    oval(c, basinX, rippleY, 68, 12, '#93a4a0');
    for (let i = 0; i < 4; i++) {
      const k = cycle(t, 1.5, i / 4);
      oval(c, basinX + 14, rippleY - 2, 32 * k, 4 * k, alpha('#d4e2d8', .44 * (1 - k)));
    }
    const swing = 18 * work;
    blob(c, '#e2d6b5', [x - 18, y, x + 14, y + 3, x + 42 + swing, y + 52, x - 21 + swing, y + 65]);
    oval(c, 548, 373, 29, 11, '#ba9278', .2);
    curve(c, '#c1d1ce', 2, x + 13, y + 11, basinX + 13, rippleY - 29, basinX + 14, rippleY - 8);
    for (let i = 0; i < 7; i++) {
      const k = cycle(t, .79, i / 7);
      oval(c, lerp(x + 13, basinX + 14, k), lerp(y + 11, rippleY - 8, k * k), 2, 3, '#edf1d9');
    }
  }
  motes(c, t, 286, 130, 365, 255, '#ffdc9f', 21);
  finish(c);
}

const entry: ScenePainter = (c, t, e) => {
  sky(c, '#635c82', '#bc8d86', '#f2c78e', 285);
  ridge(c, 311, 55, 170, 45, '#9b776c');
  ground(c, 323, '#6e504b', '#ac805d');
  for (let i = 0; i < 5; i++) stroke(c, alpha('#3c353d', .34), 2, [0, 371 + i * 23, W, 371 + i * 23]);
  for (let i = 0; i < 14; i++) stroke(c, alpha('#3c353d', .34), 2, [235 + i * 35, 327, i * 83 - 110, H]);
  arch(c, 553, 112, 332, 243, '#a17b62');
  arch(c, 587, 148, 264, 208, '#5d4b60');
  const approach = after(e, 1, 27), x = 276 + 381 * approach + 13 * wave(t, 1.5);
  const y = 383 + 4.4 * wave(t, 3.7);
  at(c, x, y, 1.25, () => {
    for (const [a, p] of [[-57, 0], [-29, 1], [35, 2.4], [56, 3.7]] as const) {
      const step = wave(t, 5.1, p);
      stroke(c, '#4b3c42', 8, [a, 5, a + step * 13, 26, a + step * 20, 52 - 8 * Math.max(0, step)]);
    }
    oval(c, -8, -7, 76, 31, '#776363');
    curve(c, '#796664', 8, -70, -16, -91, 7, -100, 16 + 13 * wave(t, 2.56));
    blob(c, '#9a8173', [37, -20, 54, -59, 78, -65, 95, -45, 86, -32, 58, -28]);
    stroke(c, '#7d6461', 9, [64, -53, 55 + 5 * wave(t, 2), -88]);
    stroke(c, '#8e7770', 8, [75, -54, 75 + 5 * wave(t, 2.2), -91]);
    oval(c, 78, -52, 3, 3, '#352734');
    person(c, -5, -7, .8, linen, { sit: 1, lean: .06, head: .10, armR: [-.97, 1.0] }, t, 3);
  });
  for (let i = 0; i < 7; i++) {
    const p = i < 3 ? 31 + i * 98 : 675 + (i - 3) * 87, a = 48 + 12 * wave(t, 2.8, i);
    person(c, p, 446 + i % 2 * 22, .80 + i % 2 * .19, { robe: ['#755067', '#655d6a', '#92604c'][i % 3] ?? '#76666e', dress: i % 2 === 0 },
      { armR: [-2.55 + .32 * wave(t, 2.8, i), .27], lean: .04 * wave(t, 1.8, i) }, t, i);
    curve(c, '#59654c', 4, p + 14, 314, p + a, 235, p + a * 1.5, 227);
    for (let j = 0; j < 4; j++) {
      const px = p + a * (.8 + .14 * j), py = 278 - j * 12;
      curve(c, '#93925b', 2.2, px, py, px + 20, py - 4, px + 30 + 9 * wave(t, 2.8, i), py - 17);
      curve(c, '#777d55', 2.2, px, py, px - 17, py - 8, px - 25 - 7 * wave(t, 2.8, i), py - 22);
    }
  }
  finish(c);
};

function accused(c: C, t: number, e: number, forgiving: boolean) {
  chamber(c, t, forgiving ? 502 : 395, true);
  const press = after(e, 1, 7);
  const ax = forgiving ? 475 : 383;
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? -1 : 1, shift = wave(t, 1.2 + i * .11, i);
    const x = ax + side * (145 + Math.floor(i / 2) * 57 - 28 * press) + 24 * shift;
    person(c, x, 397 + (i % 3) * 23, .97 + (i % 3) * .12, { robe: i % 2 ? '#563648' : '#523e58', hood: '#372738' }, {
      lean: .13, head: .07 * wave(t, 2, i), armR: [-.73 - .86 * Math.max(0, shift), .31 + .16 * shift], armL: [-.62, .56],
    }, t, i, -side);
    if (i === 0 || i === 4) flame(c, x + 6, 252, 9, t, i);
  }
  glow(c, ax, 264, 148, '#ffe1a4', .56);
  person(c, ax, 428, 1.28, linen, {
    lean: -.06, head: forgiving ? -.13 + .07 * wave(t, 1.3) : .11,
    armL: [-.71 - .24 * press, .60], armR: [-.84 - .45 * press, .51 + .2 * wave(t, 1.4)],
  }, t, 7);
  if (!forgiving) {
    poly(c, '#775342', [218, 384, 257, 384, 249, 397, 225, 397]);
    flame(c, 238, 380, 18, t, 3);
    glow(c, 238, 378, 119, '#ffd491', .55);
  }
  finish(c, '#eab18e', .04);
}

function grove(c: C, t: number, e: number, mode: 'reverse' | 'cup' | 'trust') {
  sky(c, '#1c2744', '#465269', '#b89087', 328);
  cloud(c, 201, 110, 1.05, '#a1a0b4', '#3b3d57', t, 3, 2);
  cloud(c, 642, 134, .88, '#c0a7ac', '#4a425d', t, 12, 2);
  ridge(c, 343, 71, 120, 3, '#5c5062');
  ground(c, 337, '#222437', '#565063');
  const px = mode === 'reverse' ? 477 : mode === 'cup' ? 397 : 554;
  tree(c, 111, 410, 1.85, t, '#3b313b', '#596961', 1, 3, 1.32);
  tree(c, 859, 403, 1.80, t, '#382c3c', '#647069', 1, 7, 1.23);
  grass(c, t, 0, W, H, '#47434d', 26, 7);
  const bows = after(e, .8, 6);
  const lightX = mode === 'trust' ? 617 : 469;
  rays(c, lightX, -61, '#ffdbab', t, 7, .69, 498, .34 + .35 * bows);
  glow(c, px, 325, 190, '#e4ba87', .29 + .08 * wave(t, 1.4));
  person(c, px, 428, 1.32, linen, {
    kneel: .94 * bows, lean: .13 + (mode === 'cup' ? .2 : .02) * bows,
    head: mode === 'trust' ? -.33 + .09 * wave(t, 1.3) : .15 + .38 * bows,
    armR: [mode === 'trust' ? -1.43 : -.64 - .36 * bows, .66 + .13 * wave(t, 1.6)],
    armL: [mode === 'trust' ? -1.25 : -.63 - .44 * bows, .61 + .16 * wave(t, 1.5)],
  }, t, 8);
  if (mode === 'cup') {
    const x = 598, y = 390;
    oval(c, x, y + 35, 36, 8, '#372c36');
    stroke(c, '#a07461', 8, [x, y + 27, x, y - 18]);
    blob(c, '#b58268', [x - 22, y - 35, x + 22, y - 35, x + 15, y - 12, x - 15, y - 12]);
    oval(c, x, y - 35, 22, 5, '#604050');
    curve(c, '#d3a48e', 1.5, x - 15, y - 34, x + 5 * wave(t, 1.3), y - 38, x + 15, y - 34);
  }
  motes(c, t, 300, 160, 420, 272, '#f4c99d', 25);
  finish(c, '#eeb685', .04);
}

function threshold(c: C, t: number, e: number, kind: 'clasp' | 'shelter' | 'promise') {
  chamber(c, t, 535);
  const opening = after(e, 1, 7);
  throne(c, 691, 332, t, .73);
  doorway(c, t, 479, 401, 229, .9 * opening);
  scroll(c, 713, 327, .46, kind === 'promise' ? 18 + 89 * opening : 48, t);
  if (kind === 'clasp') {
    const breath = 11 * wave(t, 1.31), give = 3 * wave(t, 1.31, 1.3);
    const left = 201 + 179 * opening + breath;
    const right = 753 - 169 * opening + breath;
    poly(c, '#63495d', [0, 474, left - 52, 389 + give, left + 4, 412 + give, 84, H]);
    poly(c, '#93836b', [W, H, right - 2, 382 + give, right - 32, 415 + give, 839, H]);
    at(c, left, 403 + give, 1.78, () => hand(c, '#bd876a', .39, .23 + .26 * opening), -.17);
    at(c, right, 393 + give, 1.75, () => hand(c, '#d5a783', .28, .32 + .16 * opening), 3.34);
  } else {
    const p = person(c, lerp(255, 444, opening) + 5 * wave(t, 2.1), 439, 1.20, visitor,
      { ...walking(t * 3.8, .72 * (1 - opening)), head: -.35 * opening, armR: [-.5 - .75 * opening, .34] }, t, 1);
    const q = person(c, 573, 415, 1.26, linen, { lean: -.09, armR: [-.77 - .39 * opening, .65 + .12 * wave(t, 1.6)] }, t, 8, -1);
    if (kind === 'promise') scroll(c, lerp(q.right[0], p.right[0], .66 * opening), lerp(q.right[1], p.right[1], .66 * opening), .41, 14 + 78 * opening, t);
  }
  rays(c, 484, 113, '#ffe1a3', t, 6, .57, 325, opening * .5);
  finish(c);
}

const unaltered: ScenePainter = (c, t, e) => {
  sky(c, '#29243f', '#725e75', '#e0a478', 290);
  cloud(c, 209, 100, 1.30, '#c3a294', '#665067', t, 2, 4);
  cloud(c, 734, 96, 1.35, '#ae89a0', '#55445f', t, 6, 3);
  ridge(c, 340, 80, 177, 10, '#6f5769');
  ground(c, 340, '#392b43', '#67505e');
  const align = after(e, .8, 6), x = lerp(703, 525, align);
  cross(c, x, 294, .54, t, .94, '#473344');
  bench(c, 415, 327, 469);
  scroll(c, 480, 303, .95, 59, t);
  const flare = 2.8 * wave(t, 2.1);
  flame(c, 273 + flare, 286, 10, t, 3);
  glow(c, 274, 285, 160, '#f6b373', .66);
  const gust = 12 * wave(t, 1.55);
  poly(c, '#523b51', [238, 382, 355, 382, 387, 389, 379 + gust, 436, 292 + gust, 453, 253, 437]);
  curve(c, alpha('#d19a79', .60), 2, 276, 389, 293 + gust, 424, 298 + gust, 445);
  for (let i = 0; i < 4; i++) {
    const k = cycle(t, 3.8, i / 4), v = 15 + 36 * k;
    curve(c, alpha('#ffc69a', .23 * (1 - k)), 3, 278, 285 - v, 262 + v * .7, 279 - v * 1.30, 281 + v, 265 - v);
  }
  rays(c, x, 110, '#fee0a8', t, 5, .45, 294, .49 * align);
  finish(c);
};

const openingLamb: ScenePainter = (c, t, e) => {
  chamber(c, t, 630, true);
  const advance = after(e, 1, 10), x = lerp(798, 519, advance);
  const y = 383 + 4 * wave(t, 2.7);
  throne(c, 625, 341, t, .88);
  scroll(c, 623, 213, .51, 35, t, true);
  const lo = lerp(.1, .82, advance);
  rays(c, x, -35, '#ffe9bc', t, 9, .64, 470, lo);
  glow(c, x, 339, 189, '#ffdfaa', .38 + .31 * advance);
  sheep(c, x, y, 2.76, t, .6, -1);
  stroke(c, alpha('#824251', .7), 2.3, [x - 9, y - 28, x - 5, y - 22]);
  person(c, 225, 436, 1.14, john, { kneel: .6, lean: -.10, head: -.43 + .11 * wave(t, 1.2), armR: [-.5 - .6 * advance, .76] }, t, 3);
  finish(c);
};

const challenge: ScenePainter = (c, t, e) => {
  chamber(c, t, 452, true);
  const calls = .28 + .62 * after(e, 1.5, 5);
  const wingY = 143 + 10 * wave(t, 1.6);
  for (const side of [-1, 1]) {
    const x = 419 + side * 50, tip = x + side * (177 + 45 * calls);
    blob(c, linear(c, x, 0, tip, 0, [[0, '#bbb0a9'], [1, '#625d70']]),
      [x, 291, x, 151, x + side * 51, 92, tip, wingY - 42, tip - side * 39, 206, x + side * 54, 254]);
    for (let i = 0; i < 8; i++) {
      const p = i / 8, bx = lerp(x + side * 26, tip - side * 17, p);
      curve(c, alpha('#ead7be', .53 - .21 * p), 2, x, 248 + i * 3, bx, 201 + i * 3, bx - side * 21, wingY + i * 10);
    }
  }
  const herald = person(c, 412, 415, 1.44, angel, { head: -.27, armR: [-1.15 - .68 * calls, .27 + .11 * wave(t, 1.2)] }, t, 3);
  glow(c, herald.right[0], herald.right[1], 97, '#efc388', .36);
  scroll(c, 746, 283, .75, 41, t, true);
  person(c, 195, 445, 1.15, john, { kneel: .7, head: -.26 + .05 * wave(t, 2.1), armR: [-.64, .91] }, t, 5);
  finish(c);
};

const footWashing: ScenePainter = (c, t, e) => {
  c.fillStyle = linear(c, 0, 0, 0, H, [[0, '#171928'], [.58, '#463438'], [1, '#765340']]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) stroke(c, alpha('#221924', .42), 3, [90 + i * 127, 0, 40 + i * 137, H]);
  glow(c, 232, 161, 530, '#ffbf76', .66);
  const lift = after(e, 1, 4.2);
  const cx = 550, cy = 336, reach = 20 * wave(t, 1.6);
  // The seated disciple's foot overhangs the basin.
  poly(c, '#8e7483', [W, 35, 722, 33, 694, 218, 661, 300, 743, 313, 811, 225, W, 194]);
  oval(c, cx, cy + 39, 189, 58, '#3f2e39');
  blob(c, '#997756', [cx - 186, cy, cx - 144, cy + 61, cx + 135, cy + 62, cx + 187, cy]);
  oval(c, cx, cy, 181, 48, '#d09e69');
  oval(c, cx, cy, 167, 36, '#6c9292');
  for (let i = 0; i < 4; i++) {
    const k = cycle(t, 1.8, i / 4);
    const r = 8 + 135 * k;
    c.strokeStyle = alpha('#e3ded1', .70 * (1 - k)); c.lineWidth = 2.3;
    c.beginPath(); c.ellipse(cx + 7, cy - 3, r, r * .19, 0, 0, TAU); c.stroke();
  }
  at(c, 676, 283 - 8 * lift, 1, () => {
    blob(c, '#b58b72', [30, -13, 11, 1, -18, 17, -72, 32, -124, 28, -122, 44, -71, 53, -28, 38, 18, 25, 57, 12]);
    for (let i = 0; i < 4; i++) oval(c, -125 + 5 * i, 29 + 5 * i, 12 - i, 5, '#c99e83', .12);
  }, -.04 + .055 * wave(t, 1.6));
  poly(c, '#9d876d', [0, 113, 284 + reach, 210, 326 + reach, 272, 269, 281, 0, 209]);
  at(c, 294 + reach, 243, 1.9, () => hand(c, '#c5957a', .22, .53), .42);
  const tx = 397 + reach, ty = 270 + 7 * wave(t, 1.6);
  blob(c, '#efe0c2', [tx, ty, tx + 94, ty + 12, tx + 80, ty + 86, tx + 21, ty + 101, tx - 10, ty + 76]);
  for (let i = 0; i < 6; i++) {
    const k = cycle(t, .75, i / 6);
    oval(c, tx + 74 + (1 - k) * 9, ty + 66 + 31 * k * k, 1.9, 3, '#e1e4ce');
  }
  flame(c, 180, 211, 14, t);
  finish(c);
};

const meekMajesty: ScenePainter = (c, t, e) => {
  sky(c, '#253055', '#866879', '#e9a86c', 306);
  haze(c, 279, 98, '#edca9b', t, .62);
  cloud(c, 145, 103, 1.05, '#c2a4ad', '#574e72', t, 3, 6);
  cloud(c, 773, 115, 1.13, '#caaab0', '#605070', t, 5, 3);
  ridge(c, 362, 122, 109, 9, '#635067');
  ground(c, 371, '#26283c', '#625069');
  const part = after(e, 1, 10);
  rays(c, 472, -68, '#ffe2ac', t, 10, .95, 520, .67 + .21 * part);
  blob(c, '#765f70', [0, 297, 92, 281, 237, 288, 410, 284, 470, 305, 353, 326, 0, 331]);
  lion(c, lerp(177, 300, part), 230, t, 1.36);
  sheep(c, lerp(802, 697, part), 403 + 3 * wave(t, 2.3), 2.23, t, 1, -1);
  grass(c, t, 0, W, H, '#604c61', 29, 6);
  finish(c);
};
const bindParchment: ScenePainter = (c, t, e) => {
  c.fillStyle = linear(c, 0, 0, 900, 480, [[0, '#251b27'], [.55, '#815443'], [1, '#2d202d']]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) curve(c, alpha('#332335', .3), 3, 0, i * 68, 510, i * 68 + 22, W, i * 68);
  const fold = after(e, 1.2, 7), curl = 6 * wave(t, 1.55);
  at(c, 452, 174, 1, () => scroll(c, 0, 0, 1.23, 172 - 130 * fold, t, fold > .74), -.09);
  const reach = 500 + 20 * wave(t, 1.5), grip = lerp(331, 238, fold);
  poly(c, '#5e5273', [0, 421, 271, grip + 15, 307, grip + 54, 115, H, 0, H]);
  at(c, 287, grip + 30, 1.48, () => hand(c, '#c39a7e', .20, .57), -.55);
  poly(c, '#6a3d47', [W, 429, reach + 59, grip + 29, reach + 83, grip - 9, W, 290]);
  at(c, reach + 76, grip + 8, 1.42, () => hand(c, '#c08c69', .4 * fold, .72), 3.75 + curl * .02);
  oval(c, 746, 306, 50, 20, '#492934');
  const press = 21 * wave(t, 1.65);
  stroke(c, '#895a4b', 19, [743, 259 + press, 744, 307 + press]);
  oval(c, 744, 259 + press, 16, 10, '#ae7960');
  flame(c, 169, 138, 12, t);
  glow(c, 169, 138, 270, '#ffc978', .54);
  finish(c);
};

const jacob: ScenePainter = (c, t, e) => {
  sky(c, '#544e72', '#a37172', '#e5b37f', 311);
  ridge(c, 326, 87, 179, 7, '#775664');
  ground(c, 345, '#3d2d3b', '#9f765b');
  const cloth = 14 * wave(t, 1.43);
  for (const [x, side] of [[127, -1], [794, 1]] as const) {
    poly(c, '#4e3644', [x+side*270,0,x,30,x+side*(153+cloth),365,x+side*262,H]);
    stroke(c, '#b1845c', 4, [x,20,x,412]);
  }
  bench(c, 362, 345, 284);
  const reach = after(e, 2, 5);
  const p = person(c, 341, 400, 1.42, elder, { sit: 1, lean: .12, head: .21, armR: [-1.22 - .53 * reach, .37 + .08 * wave(t, 1.4)] }, t, 2);
  person(c, 561, 429, 1.37, { robe: '#62768b', beard: true }, { kneel: reach, head: .09 + .49 * reach, lean: .23, armR: [-.76, .91] }, t, 3, -1);
  glow(c, p.right[0], p.right[1], 135, '#ffe0a3', .29 + .21 * reach);
  flame(c, 773, 338, 13, t, 8);
  finish(c);
};

const david: ScenePainter = (c, t, e) => {
  sky(c, '#615b82', '#a98180', '#f1c181', 295);
  ridge(c, 318, 91, 185, 3, '#89727c');
  ground(c, 342, '#7a615c', '#b68d68');
  const emerge = after(e, 1, 10), x = 504 + 80 * emerge;
  const sway = 23 * wave(t, 1.7);
  stroke(c, '#775642', 7, [x, 427, x - 12, 79]);
  blob(c, linear(c, x, 121, x + 181, 244, [[0, '#994654'], [1, '#69435f']]),
    [x - 12, 94, x + 53, 80 + sway, x + 155, 110, x + 198, 91 + sway, x + 167, 180, x + 74, 153 + sway, x - 10, 178]);
  lion(c, x + 82, 133 + sway * .22, t, .43);
  person(c, 540 + 68 * emerge + 4 * wave(t, 3), 455, 1.27, { robe: '#7c596a', beard: true, sash: '#c2946d' }, { ...walking(t * 4, .68 * (1 - emerge)), armL: [-1.58, .68] }, t, 8);
  for (let i = 0; i < 4; i++) person(c, 233 + i * 112 + 6 * wave(t, 1.6, i), 394 + (i % 2) * 13, .65, { robe: '#74595b' }, walking(t * 3 + i, .49), t, i);
  grass(c, t, 0, W, H, '#68585e', 21, 7);
  finish(c);
};

const partOne: ScenePainter = (c, t, e) => {
  chamber(c, t, 480);
  const x = 482, unfold = after(e, .3, 7);
  for (const [left, width, side] of [[98, 222, -1], [602, 252, 1]] as const) {
    const sway = 9 * wave(t, 2, side);
    poly(c, '#624355', [left, 92, left + width, 93, left + width, 294 + sway, left + width - 65, 326, left, 306 - sway]);
    stroke(c, '#cf9d68', 4, [left + 14, 94, left + 14, 297]);
    for (let j = 0; j < 4; j++) stroke(c, alpha('#c48870', .43), 2, [left + j * 25, 108, left + 18 + j * 28, 303 + sway]);
  }
  bench(c, x, 335, 325);
  scroll(c, x, 247, 1.05, 21 + 82 * unfold, t);
  at(c, x - 193, 310, 1.4, () => hand(c, '#c79e7d', .40, .68), -.25);
  rays(c, x, -46, '#ffdc9e', t, 7, .37, 470, .54);
  finish(c);
};

function heavens(c: C, t: number, e: number, waves: boolean) {
  sky(c, waves ? '#1d2842' : '#151a36', '#4d5b82', '#c58872', 393);
  const reveal = after(e, .5, 5);
  for (let i = 0; i < (waves ? 32 : 78); i++) {
    const x = (hash(i) * W + 10 * t) % W, y = 12 + hash(i + 80) * (waves ? 166 : 280);
    oval(c, x, y, .8 + 1.7 * hash(i + 30), 1 + .6 * wave(t, 2.3, i), alpha('#f4dcbf', .55));
  }
  const x = waves ? 649 : 395, y = waves ? 161 : 219;
  glow(c, x, y, 298, '#fbc894', .69);
  rays(c, x, y - 30, '#ffdfaf', t, 8, .93, 391, .59 + .22 * reveal);
  for (const [cx, cy, size] of [[91, 190, 1.62], [699, 113, 1.2], [555, 242, 1.36]] as const) {
    const side = cx > x ? 1 : -1;
    cloud(c, cx + side * 39 * reveal, cy, size, '#bca8b1', '#555272', t, cx, 2.6);
  }
  if (waves) {
    for (let i = 0; i < 6; i++) {
      const base = 306 + i * 33, sw = 29 * wave(t, 1.8 + i * .1, i);
      c.fillStyle = linear(c, 0, base - 18, 0, base + 44, [[0, '#6d8ca4'], [.56, '#37546b'], [1, '#263b54']]);
      c.beginPath(); c.moveTo(0, base + sw * .3); c.bezierCurveTo(248, base - 60 + sw, 437, base + 57, 584, base + sw * .6);
      c.bezierCurveTo(739, base - 59, 877, base - 41 - sw, W, base - 5); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      curve(c, alpha('#d3b8b3', .64), 2, 35, base + sw * .3, 254, base - 53 + sw, 460, base + 19);
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const phase = cycle(t, 16, i / 3), cx = lerp(129, 802, phase);
      oval(c, cx, 250 - Math.sin(phase * Math.PI) * 156 + i * 31, 16 + i * 4, 16 + i * 4, '#f6ca9a');
      glow(c, cx, 250 - Math.sin(phase * Math.PI) * 156 + i * 31, 84, '#f2b381', .46);
    }
    ridge(c, 398, 72, 151, 8, '#42415d');
    ground(c, 407, '#27253a', '#60506a');
  }
  finish(c);
}

function lowly(c: C, t: number, e: number, proud: boolean) {
  sky(c, proud ? '#705e73' : '#50738c', '#bda592', '#f2c792', 308);
  ridge(c, 348, 87, 147, 9, '#817582');
  ground(c, 348, '#54434d', '#a17c69');
  const offer = after(e, 1, 7);
  if (!proud) {
    tree(c, 190, 383, 1.81, t, '#593c3b', '#657c6a', 1, 22);
    const help = person(c, 373 + 99 * offer, 437, 1.2, linen, { ...walking(t * 4, .7 * (1 - offer)), kneel: .67 * offer, lean: .20, armR: [-.7 - .83 * offer, .54] }, t, 1);
    person(c, 563, 450, 1.1, visitor, { sit: .84 - .72 * offer, lean: -.17, armR: [-.34 - 1.2 * offer, .5] }, t, 5, -1);
    glow(c, help.right[0], help.right[1], 105, '#ffce80', .41 * offer);
  } else {
    blob(c, '#8f6b62', [143, 410, 222, 325, 298, 292, 441, 311, 561, 397, 638, 438, 267, 454]);
    person(c, 385, 307, 1.36, { robe: '#8f5b6e', hat: '#754b56', sash: '#deb17d' },
      { lean: -.16, head: .21 + .30 * offer, armR: [-1.21 - .52 * offer, .50 + .26 * wave(t, 1.8)], armL: [-.53, .6] }, t, 0);
    for (let i = 0; i < 3; i++) person(c, 508 + i * 121 + 9 * wave(t, 1.4, i), 451 - i * 9, .85, { robe: i % 2 ? '#596679' : '#77646a' },
      { lean: .17, head: -.36, armR: [-.7 + .22 * wave(t, 1.8, i), .7] }, t, i, -1);
  }
  grass(c, t, 0, W, H, '#67545f', 25, 7);
  finish(c);
}

function distantHill(c: C, t: number, e: number) {
  sky(c, '#36263c', '#845763', '#e5a278', 301);
  cloud(c, 233, 92, 1.74, '#a07d8d', '#523a58', t, 22, 5);
  cloud(c, 763, 116, 1.41, '#ae8995', '#51354b', t, 18, 7);
  const shadow = after(e, .6, 5.1);
  ridge(c, 341, 110, 150, 8, '#5a3e54');
  ground(c, 355, '#32273a', '#6d5361');
  blob(c, '#523b51', [296, 366, 409, 291, 495, 251, 564, 270, 688, 361]);
  cross(c, 507, 263, .52, t, .67, '#382736');
  rays(c, 509, 127, '#f9bb91', t, 10, .94, 360, .49 + .20 * shadow);
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? 133 + i * 118 : 615 + (i - 2) * 148;
    const bend = shadow * (.93 + .04 * wave(t, 1.3, i));
    person(c, x + 7 * wave(t, 1.28, i), 445 + 13 * (i % 2), 1.06 + .21 * (i % 2), { robe: i % 2 ? '#665274' : '#74546a', hood: '#45334d' },
      { kneel: bend, lean: .21 * bend, head: .25 + bend * .17, armR: [-.83 - .45 * bend, .43] }, t, i, i < 2 ? 1 : -1);
  }
  grass(c, t, 0, W, H, '#4d3a51', 19, 7);
  finish(c);
}

const worship: ScenePainter = (c, t, e) => {
  chamber(c, t, 480, true);
  throne(c, 481, 340, t, 1.15);
  const bowed = after(e, 1, 6);
  for (let i = 0; i < 6; i++) {
    const x = i < 3 ? 111 + i * 94 : 665 + (i - 3) * 91;
    const side = i < 3 ? 1 : -1;
    const s = .65 + .25 * (i % 3);
    const y = 421 + 20 * (i % 3);
    const wing = 23 * wave(t, 1.45, i);
    blob(c, alpha('#d0b5a0', .72), [x, y - 50, x - side * 44, y - 140, x - side * (77 + wing), y - 151, x - side * 34, y - 69]);
    person(c, x, y, s, angel, { kneel: .86 * bowed, head: .39 * bowed, lean: .16 * bowed, armR: [-.95, .6 + .1 * wave(t, 1.9, i)] }, t, i, side);
  }
  rays(c, 479, -21, '#ffdc9f', t, 9, .75, 480, .80);
  finish(c);
};

const footsteps: ScenePainter = (c, t, e) => {
  sky(c, '#34314c', '#916774', '#ecb181', 296);
  ridge(c, 318, 105, 129, 14, '#644a60');
  ground(c, 311, '#493848', '#806670');
  blob(c, '#ad806e', [272,H,355,402,458,353,554,291,590,300,501,376,457,429,430,H]);
  const follows = after(e, 1, 17);
  cross(c, 577, 287, .32, t, .50);
  for (let i = 0; i < 10; i++) {
    const p = i / 10, x = lerp(319, 552, p) + 9 * (i % 2), y = lerp(475, 310, p);
    oval(c, x, y, 9 - p * 5, 4 - p * 2, alpha('#60485d', .62 * after(e, 1 + i * .45, .6)), -.44);
  }
  person(c, lerp(337, 557, follows), lerp(464, 330, follows), lerp(1.3, .48, follows), linen,
    walking(t * 4.0, .51 * (1 - follows)), t, 4);
  person(c, lerp(215, 463, follows * .86), lerp(468, 370, follows), lerp(1.13, .69, follows), visitor,
    { ...walking(t * 4.2, .58 * (1 - follows)), head: -.12, armL: [-.81, .72] }, t, 2);
  grass(c, t, 0, W, H, '#5c4058', 27, 7);
  finish(c);
};

const yields: ScenePainter = (c, t, e) => {
  sky(c, '#282d4b', '#745772', '#d8a788', 327);
  ridge(c, 343, 74, 132, 8, '#695367');
  ground(c, 352, '#2f263b', '#6a5364');
  tree(c, 850, 403, 1.47, t, '#4b3541', '#676a6b', 1, 5);
  const chooses = after(e, .7, 10);
  cross(c, 656, 293, .57, t, .72);
  const x = lerp(310, 531, chooses), y = lerp(434, 393, chooses);
  person(c, x, y, 1.30 - .31 * chooses, linen,
    { ...walking(t * 4, .56 * (1 - chooses)), lean: .07, head: -.24 * chooses, armR: [-.96 - .43 * chooses, .6 + .10 * wave(t, 2)] }, t, 2);
  for (let i = 0; i < 2; i++) person(c, 205 - i * 75 + 24 * wave(t, 1.7, i), 423 + i * 22, .82, { robe: '#685465', hood: '#554459' }, { armR: [-.71 - .31 * chooses, .53] }, t, i);
  cloudsForHill(c, t);
  finish(c);
};

function cloudsForHill(c: C, t: number) {
  cloud(c, 153, 82, 1.11, '#aa8a9d', '#574468', t, 8, 4);
  cloud(c, 731, 135, 1.18, '#ad8f9e', '#544561', t, 9, 5);
  grass(c, t, 0, W, H, '#454056', 27, 7);
}

const committed: ScenePainter = (c, t, e) => {
  sky(c, '#242d50', '#486079', '#b88e92', 323);
  ridge(c, 343, 73, 147, 3, '#574864');
  ground(c, 349, '#292740', '#514a68');
  const x = 699, y = 104;
  oval(c, x, y, 40, 39, '#edcdb5');
  glow(c, x, y, 173, '#edd4c9', .56);
  tree(c, 172, 337, 1.44, t, '#51414e', '#596666', 1, 11);
  tree(c, 892, 451, 2.25, t, '#463649', '#526166', 1, 7);
  const bow = after(e, .4, 5);
  person(c, 570, 454, 1.62, linen, { kneel: .98, lean: .16 + .12 * bow, head: .16 - .51 * bow,
    armR: [-1.02 - .68 * bow, .7 + .13 * wave(t, 2.0)], armL: [-.61 - .76 * bow, .53 + .11 * wave(t, 1.9)] }, t, 4, -1);
  cloud(c, 568, 95, .83, '#b3a8b9', '#575975', t, 8, 3);
  motes(c, t, 315, 232, 421, 187, '#e3b8a1', 26);
  finish(c);
};

const covenant: ScenePainter = (c, t, e) => {
  chamber(c, t, 477, true);
  throne(c, 685, 343, t, .88);
  bench(c, 375, 345, 430);
  const opens = after(e, 1, 7);
  balance(c, 289, 148, t, .64 + .34 * opens);
  const x = 472 + 10 * wave(t, 1.35), y = 267;
  scroll(c, x, y, .80, 29 + 37 * opens, t);
  at(c, x + 182, y + 51, 1.71, () => hand(c, '#cc9e7d', .58 * opens, .59), 2.93);
  rays(c, 500, -41, '#ffdd9c', t, 7, .61, 453, .58);
  finish(c);
};
const possessor: ScenePainter = (c, t, e) => {
  sky(c, '#121633', '#2b3761', '#564b68');
  const earthX = lerp(677, 485, after(e, 1, 14)), earthY = 260, earthR = 174;
  const rim = linear(c, earthX - earthR, earthY + earthR, earthX + earthR, earthY - earthR, [[0, '#354359'], [.55, '#73a3a0'], [1, '#eadcae']]);
  for (let i = 0; i < 108; i++) {
    const x = (hash(i) * W + 4.1 * t) % W;
    oval(c, x, hash(i + 190) * H, 1.3 + hash(i + 30) * .9, 1.05, alpha('#ead4bf', .47 + .20 * wave(t, 1.3, i)));
  }
  glow(c, earthX + 74, earthY - 123, 285, '#e3b474', .64);
  oval(c, earthX, earthY, earthR, earthR, rim);
  c.save();
  c.beginPath(); c.ellipse(earthX, earthY, earthR, earthR, 0, 0, TAU); c.clip();
  for (let j = 0; j < 4; j++) {
    const x = earthX - 250 + 500 * cycle(t, 31, j / 4);
    const y = earthY + 33 * (j - 1.5) + 15 * wave(t, .42, j);
    blob(c, alpha('#526b61', .78), [x-79,y-15,x-49,y-45,x-13,y-43,x+15,y-13,x+62,y-21,x+72,y+4,x+43,y+19,x+15,y+25,x-20,y+9,x-58,y+16]);
  }
  for (let i = 0; i < 6; i++) {
    const x = earthX - 234 + 500 * cycle(t, 25, i / 6);
    const y = earthY - 112 + i * 39;
    curve(c, alpha('#f0dfbd', .45), 5, x - 65, y + 8, x - 10, y - 25, x + 58, y + 4);
  }
  c.restore();
  curve(c, alpha('#f1cb91', .38), 3, 0, 382, 443, 34, W, 120);
  curve(c, alpha('#c6bcaa', .32), 2, 0, 413, 408, 474, W, 172);
  finish(c, '#efc693', .046);
};

const heavenRider: ScenePainter = (c, t, e) => {
  heavens(c, t, e, false);
  const rise = after(e, 1, 8), tilt = -.42 + .18 * rise + .05 * wave(t, 1.2);
  const x = 660 + 13 * wave(t, 1.21), y = 382 - 139 * rise;
  at(c, x, y, 1, () => {
    const gleam = linear(c, -13, 0, 13, 0, [[0, '#876b76'], [.44, '#ffe5be'], [.58, '#bfafb0'], [1, '#6c627d']]);
    poly(c, gleam, [-14, 26, 0, -186, 15, 26]);
    stroke(c, '#9f7864', 10, [-34, 25, 35, 25]);
    stroke(c, '#633d48', 12, [0, 27, 0, 87]);
    oval(c, 0, 86, 11, 7, '#aa7359');
  }, tilt);
  rays(c, x - 71, y - 85, '#ffdfad', t, 4, .42, 290, .43 + .16 * wave(t, 1.4));
  finish(c);
};

const cost: ScenePainter = (c, t, e) => {
  sky(c, '#352641', '#775965', '#d79972', 326);
  cloud(c, 109, 170, 1.64, '#ac8190', '#563b57', t, 8, 2.2);
  cloud(c, 555, 105, 1.69, '#b9899b', '#58415d', t, 14, 6.5);
  ridge(c, 346, 102, 166, 15, '#645166');
  ground(c, 346, '#342c3d', '#6e5462');
  blob(c, '#49384a', [410, 381, 582, 327, 701, 271, 798, 301, 885, 351, W, 376, W, H, 382, H]);
  const falls = after(e, .7, 7), x = 704;
  cross(c, x, 282, .53, t, .74, '#432d3b');
  rays(c, x, -40, '#f8c198', t, 7, .62, 397, .73 * (1 - .46 * falls));
  tree(c, 147, 386, 2.05, t, '#403040', '#57495d', 1, 5, 1.25);
  person(c, 279, 461, 1.58, visitor, { lean: .25 * falls, kneel: .9 * falls, head: .35 * falls, armR: [-.8, .73 + .12 * wave(t, 1.42)] }, t, 5);
  grass(c, t, 0, W, H, '#4b364d', 29, 7);
  finish(c);
};
export const paintExcellencyAB: Readonly<Record<number, ScenePainter>> = {
  0: opening,
  1: openingLamb,
  5: bindParchment,
  8: sealed,
  10: challenge,
  13: worthy,
  17: jacob,
  20: david,
  21: surprise,
  24: conjunction,
  27: partOne,
  30: openingPanels,
  34: (c, t, e) => terrace(c, t, e, false),
  38: possessor,
  40: (c, t, e) => lowly(c, t, e, false),
  43: child,
  47: companion,
  51: (c, t, e) => lowly(c, t, e, true),
  53: justice,
  57: cloak,
  58: cost,
  60: (c, t, e) => workshop(c, t, e, false),
  65: worship,
  67: (c, t, e) => workshop(c, t, e, true),
  68: footWashing,
  69: meekMajesty,
  71: heavenRider,
  72: (c, t, e) => heavens(c, t, e, true),
  73: entry,
  77: (c, t, e) => accused(c, t, e, true),
  79: (c, t, e) => grove(c, t, e, 'reverse'),
  81: (c, t, e) => accused(c, t, e, false),
  84: distantHill,
  87: footsteps,
  89: (c, t, e) => terrace(c, t, e, true),
  99: yields,
  102: (c, t, e) => {
    terrace(c, t, e, true);
    c.save();
    c.globalAlpha = .88 * after(e, 8, 6);
    grove(c, t, Math.max(0, e - 8), 'reverse');
    c.restore();
  },
  108: (c, t, e) => grove(c, t, e, 'cup'),
  114: (c, t, e) => grove(c, t, e, 'trust'),
  118: committed,
  121: (c, t, e) => threshold(c, t, e, 'clasp'),
  125: (c, t, e) => threshold(c, t, e, 'shelter'),
  128: unaltered,
  130: covenant,
  132: (c, t, e) => threshold(c, t, e, 'promise'),
};
