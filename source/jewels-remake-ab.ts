import {
  TAU, after, alpha, at, blob, curve, cycle, flame, glow,
  hand, hash, lerp, linear, oval, person, poly, radial, stroke, walking, wave,
} from './love-kit';
import type { C, Look, ScenePainter } from './love-kit';

const reader: Look = { robe: '#675b49', old: true, beard: true, sash: '#8e7452' };
const listener: Look = { robe: '#3f4a50', hair: '#342a27', sash: '#887854', skin: '#bb8c6d' };
const neighbour: Look = { robe: '#785a54', dress: true, hood: '#6a4946', skin: '#bd8c73' };

function shadow(c: C, x: number, y: number, width: number, strength = .52) {
  oval(c, x, y, width, width * .16,
    radial(c, x, y, 0, width, [[0, alpha('#211a17', strength)], [1, alpha('#211a17', 0)]]));
}

function stool(c: C, x: number, y: number, s: number) {
  at(c, x, y, s, () => {
    shadow(c, 0, 1, 69);
    stroke(c, '#573b2d', 9, [-31, -52, -39, 0]);
    stroke(c, '#573b2d', 8, [34, -52, 43, 0]);
    stroke(c, '#926749', 3, [-27, -50, -32, -7]);
    stroke(c, '#926749', 3, [34, -49, 39, -8]);
    stroke(c, '#6e4b35', 7, [-36, -22, 40, -22]);
    oval(c, 0, -57, 49, 12, '#634029');
    oval(c, 0, -62, 47, 10, linear(c, -50, 0, 50, 0, [[0, '#6f4a36'], [.7, '#b4875c'], [1, '#7d583d']]));
    curve(c, '#c4986c', 1, -33, -62, 0, -67, 36, -64);
  });
}

function book(c: C, x: number, y: number, s: number, open: number, t: number) {
  at(c, x, y, s, () => {
    const lip = 21 + 22 * open, width = 70 + 18 * open;
    poly(c, '#54352a', [-width-9, 6, -6, 24, width+11, 5, width+4, -lip, -width-11, -lip]);
    const page = linear(c, -width, 0, width, 0, [[0, '#c5a779'], [.40, '#f1d8a1'], [.51, '#b99a68'], [.63, '#e3c48d'], [1, '#af865e']]);
    blob(c, page, [-width, -13, -width+3, -lip, -38, -lip+4, 0, -lip+13, 45, -lip+2, width, -lip, width-3, 3, 3, 18, -55, 7]);
    curve(c, '#74573e', 1.9, 0, -lip+13, 3, -7, 3, 18);
    for (let i = 0; i < 5; i++) {
      const a = i * 5;
      curve(c, alpha('#604632', .42), 1.2, -width+9, -lip+8+a, -41, -lip+11+a, -10, -lip+17+a);
      curve(c, alpha('#604632', .40), 1.15, 13, -lip+16+a, 45, -lip+9+a, width-10, -lip+8+a);
    }
    const pageFlip = Math.pow(Math.max(0, wave(t, .68)), 8) * open;
    poly(c, alpha('#ffe4ac', .86), [3, 16, 0, -lip+13, 39+28*pageFlip, -lip+3-29*pageFlip, 51+25*pageFlip, 7-8*pageFlip]);
  });
}

function clayLamp(c: C, x: number, y: number, t: number, size: number) {
  at(c, x, y, size, () => {
    oval(c, 0, 5, 38, 9, '#49322a');
    blob(c, linear(c, -34, -15, 31, 8, [[0, '#a67749'], [.52, '#b98853'], [1, '#5d3e2b']]),
      [-34, -4, -27, -17, -3, -21, 15, -17, 36, -16, 38, -7, 19, 1, -2, 7, -25, 3]);
    oval(c, 0, -16, 13, 5, '#664834');
    stroke(c, '#5e4433', 3, [27, -14, 31, -19]);
    flame(c, 31, -24, 14, t, .3);
    glow(c, 26, -25, 114, '#ffbb65', .39 + .10 * wave(t, 2.2));
  });
}

function gathering(c: C, t: number, e: number, phase: 'initial' | 'welcome' | 'assembly') {
  const settled = after(e, .6, 5);
  const invited = phase !== 'initial';
  const additional = phase === 'assembly';
  const left = lerp(257, 325, settled);
  const right = lerp(735, 670, settled);
  stool(c, left, 596, .78);
  stool(c, right, 598, .82);
  if (additional) stool(c, 815, 588, .66);
  const s = additional ? 1.27 : 1.34;
  // Seated figures stand their feet on the floor beside the stool, not on its seat.
  person(c, left, 596, s, reader, {
    sit: .43 + .49 * settled, lean: .11,
    head: .10 + .14 * wave(t, 1.13),
    armR: [-1.12 - .5 * settled, .58 + .51 * wave(t, 1.64)], armL: [-.35, 1.14],
  }, t, 2);
  const shield = .55 + .45 * wave(t, 1.44);
  person(c, right, 598, s, neighbour, {
    sit: .45 + .40 * settled, lean: -.05,
    armR: [-.88 - .55 * shield, .42 + .43 * shield], armL: [-.5, .71],
    head: .18 + .11 * wave(t, 1.05),
  }, t, 4, -1);
  book(c, 465, 484, .73, settled, t);
  clayLamp(c, 569, 457, t, .74);
  if (invited) {
    const inRoom = after(e, 1.5, 8), position = additional ? 807 : 223;
    const x = lerp(additional ? 929 : 128, position, inRoom);
    person(c, x, additional ? 588 : 571, 1.23, listener, {
      ...walking(t * 3.7, .6 * (1 - inRoom)),
      sit: additional ? .85 * inRoom : 0,
      head: -.17 * inRoom,
      armR: [-.37 - .79 * inRoom, .51 + .14 * wave(t, 1.27)],
    }, t, 8, additional ? -1 : 1);
    if (additional) {
      // Keep the reader's companion behind the plate's existing tabletop.
      c.save(); c.beginPath(); c.rect(360, 284, 179, 156); c.clip();
      person(c, 437, 487, 1.11, { robe: '#7a5b4d', old: true, dress: true, hood: '#97775b' },
        { sit: .72, lean: -.08, head: -.17 * wave(t, 1.17), armR: [-1.0 - .44 * wave(t, 1.4), .6] }, t, 7);
      c.restore();
    }
  }
}

function facet(c: C, x: number, y: number, width: number, t: number, color: 'clear' | 'blue' | 'amber' | 'green' | 'red') {
  const colors = {
    clear: ['#f3e9d4', '#a9bec0', '#627c87', '#d6ddce'],
    blue: ['#b9e0da', '#6296ac', '#345a70', '#a9c9cd'],
    amber: ['#ffe7a2', '#d7a66a', '#9b663c', '#ecc480'],
    green: ['#d8e2ac', '#739a71', '#4b6f61', '#a5ba87'],
    red: ['#efc7a3', '#b36c69', '#7d434d', '#dc9c89'],
  } as const;
  const [high, mid, dark, edge] = colors[color];
  const twist = .78 + .22 * Math.sin(t * .76);
  at(c, x, y, width, () => {
    c.scale(twist, 1);
    poly(c, dark, [-.98, -.22, -.58, -.59, .60, -.59, .97, -.19, .03, .77]);
    poly(c, mid, [-.98, -.22, -.35, -.13, .03, .77]);
    poly(c, high, [-.58, -.59, -.35, -.13, -.98, -.22]);
    poly(c, edge, [-.58, -.59, .60, -.59, .27, -.14, -.35, -.13]);
    poly(c, high, [.60, -.59, .97, -.19, .27, -.14]);
    poly(c, mid, [.97, -.19, .27, -.14, .03, .77]);
    poly(c, edge, [.27, -.14, -.35, -.13, .03, .77]);
    stroke(c, alpha('#fff5d7', .44 + .31 * Math.max(0, wave(t, 1.6))), .032,
      [-.93, -.24, -.58, -.57, .56, -.57]);
  }, .16 * wave(t, 1.31));
}

function sparkle(c: C, x: number, y: number, s: number, t: number) {
  const k = Math.max(0, wave(t, 2.2));
  glow(c, x, y, s * 2.8, '#fff2c8', .34 * k);
  for (const [dx, dy] of [[1, 0], [0, 1], [.45, .45], [.45, -.45]] as const) {
    stroke(c, alpha('#fff9df', k * .8), 1.7, [x - dx*s*k, y - dy*s*k, x + dx*s*k, y + dy*s*k]);
  }
}

function rough(c: C, x: number, y: number, s: number, t: number) {
  at(c, x, y, s, () => {
    const crystal = linear(c, -51, -31, 59, 28, [[0, '#c8c0a1'], [.42, '#8e9383'], [.73, '#636b65'], [1, '#404343']]);
    poly(c, crystal, [-57, 7, -47, -32, -19, -48, -4, -40, 24, -43, 51, -22, 60, 13, 30, 36, -23, 31]);
    for (let i = 0; i < 9; i++) {
      const px = (hash(i) - .5) * 90, py = (hash(i + 15) - .5) * 48;
      curve(c, alpha('#3f4542', .44), 1.5, px-9, py+5, px+4, py-4, px+7, py);
    }
    poly(c, '#a6af9e', [-47, -31, -19, -47, 3, -38, -31, -13]);
  }, .17 * wave(t, .91));
}

function handArm(c: C, x: number, y: number, scale: number, angle: number, sleeve: string, skin: string, curl: number) {
  at(c, x, y, scale, () => {
    const cloth = linear(c, 0, -33, 0, 32, [[0, '#4e423b'], [.51, sleeve], [1, '#342c28']]);
    blob(c, cloth, [-172, -36, -95, -30, -40, -23, 7, -15, 6, 15, -44, 20, -104, 28, -174, 37]);
    curve(c, alpha('#c6a581', .32), 1.6, -157, 12, -67, 6, -16, 13);
    poly(c, '#87765f', [-17, -16, 3, -14, 3, 14, -17, 16]);
    hand(c, skin, .18, curl, true);
  }, angle);
}

const writing: ScenePainter = (c, t, e) => {
  const period = cycle(e, 15), line = Math.floor(period * 5), sl = period * 5 - line;
  const columns = 191, left = 485, rowY = 471 + 11.5 * line;
  const ink = 54 + 121 * sl;
  at(c, 624, 496, 1.36, () => book(c, 0, 0, 1, 1, t * .48), -.13);
  for (let i = 0; i <= line; i++) {
    const width = i === line ? ink : columns;
    const y = 471 + 11.5 * i;
    const path: number[] = [];
    for (let m = 0; m <= 14; m++) path.push(left + width * m / 14, y + 2.7 * wave(m, 1.85 + i * .16, i) - m * .35);
    stroke(c, '#665142', 1.85, path);
  }
  const x = left + ink, y = rowY - 4 + 2 * wave(t, 1.4);
  stroke(c, '#84644c', 5, [x, y, x + 69, y - 103]);
  blob(c, linear(c, x+40, y-106, x+97, y-154, [[0, '#afa180'], [1, '#f5dfb3']]),
    [x+44,y-65,x+57,y-121,x+99,y-179,x+103,y-150,x+76,y-96]);
  handArm(c, x + 43, y - 35, 1.16, 2.66, '#736354', '#c39371', .68);
  glow(c, 560, 466, 202, '#fdc985', .13 + .08 * wave(t, 2.2));
};

function wheel(c: C, x: number, y: number, r: number, t: number) {
  const rot = t * 5.25;
  oval(c, x + r *.10, y + r*.02, r*.79, r, '#473e39');
  oval(c, x, y, r*.77, r, radial(c, x-r*.2, y-r*.27, 1, r, [[0, '#a29b8a'], [.65, '#777970'], [1, '#4a4840']]));
  c.strokeStyle = '#b8aa8d'; c.lineWidth = Math.max(2, r * .05);
  c.beginPath(); c.ellipse(x, y, r*.67, r*.88, 0, 0, TAU); c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = rot + i * TAU / 8;
    stroke(c, alpha('#d1c298', .51), r*.039, [x, y, x+Math.cos(a)*r*.62, y+Math.sin(a)*r*.83]);
    oval(c, x+Math.cos(a)*r*.58, y+Math.sin(a)*r*.75, r*.028, r*.042, '#d2b58b');
  }
  oval(c, x, y, r*.135, r*.168, '#5a4b3e');
  oval(c, x-r*.02, y-r*.025, r*.081, r*.101, '#b29871');
}

const threePoints: ScenePainter = (c, t, e) => {
  const phase = Math.min(1, e / 25);
  const reveal = after(e, .2, 2.2);
  const x = 541, y = 436;
  shadow(c, x, y + 84, 154, .69);
  if (phase < .33) {
    const pick = after(e, .3, 5);
    rough(c, x, y - 33 * pick, 1.54, t);
    handArm(c, x-97+29*pick, y+46-43*pick, .96, -.55, '#636259', '#c18d70', .5);
  } else if (phase < .66) {
    wheel(c, x, y - 34, 102, t);
    for (let i = 0; i < 11; i++) {
      const k = cycle(t, .53, i / 11);
      oval(c, x - 77 - (72 + 24*hash(i))*k, y - 69 - 51*k + 70*k*k, 2.2*(1-k), 1.1, alpha('#f8d18e', .66*(1-k)));
    }
  } else {
    const ringY = y - 12 + 8 * wave(t, 1.4);
    oval(c, x, ringY, 104, 74, '#524133');
    oval(c, x-4, ringY-7, 100, 68, linear(c, x-105, ringY+52, x+105, ringY-51,
      [[0, '#735437'], [.46, '#d6ad65'], [.60, '#efd198'], [1, '#8c623e']]));
    oval(c, x-4, ringY-8, 76, 48, '#624a3a');
    for (const d of [-1, 1]) oval(c, x+d*74, ringY-34, 14, 12, '#dfbf7f');
    sparkle(c, x+81, ringY-37, 21, t);
  }
  glow(c, x, y, 194, '#ffd390', .14 * reveal);
};

function scales(c: C, x: number, y: number, t: number, load: number) {
  stroke(c, '#73523a', 9, [x,y+116,x,y-58]);
  oval(c, x, y+116, 37, 7, '#786047');
  const tilt = load * .13 + .12 * wave(t, 1.6);
  at(c, x, y-48, .93, () => {
    stroke(c, '#b58f60', 7, [-100,0,100,0]);
    for(const side of [-1,1]) {
      const p = side * 89;
      stroke(c, '#a67d58', 1.8, [p-28,88,p,0,p+28,88]);
      oval(c, p, 88, 32, 8, '#a77a51');
      oval(c, p, 86, 27, 4, '#624f41');
      if (side === -1) facet(c, p, 80, 13, t, 'amber');
      else poly(c, '#6b675f', [p-10,83,p-6,71,p+8,71,p+12,83]);
    }
  }, tilt);
  oval(c, x, y-48, 7, 7, '#c6a67b');
}

const market: ScenePainter = (c, t, e) => {
  const meets = after(e, 1, 8);
  person(c, 430, 583, 1.53, { robe: '#645348', hat: '#56453d', beard: true },
    { lean: .11, armR: [-1.03 - .62 * meets, .38 + .27 * wave(t, 1.4)], head: .18 }, t, 1);
  person(c, 778-34*meets, 595, 1.41, { robe: '#4d5962', hat: '#4f4945', sash: '#93816b' },
    { armR: [-1.27 - .14 * wave(t, 1.37), .58], lean: .03, head: .14 }, t, 4, -1);
  poly(c, '#634937', [387,456,773,456,803,483,357,483]);
  const fabric = 5 * wave(t, 1.83);
  poly(c, linear(c, 460, 474, 460, 606, [[0, '#a68c70'], [.5, '#88735c'], [1, '#605144']]),
    [360,475,800,477,782+fabric,591,721,584,690,592,388-fabric,598]);
  for (const x of [401,461,521,581,640,700,747]) {
    curve(c, alpha('#544c41',.48), 2.2, x,482,x+5,520,x+fabric,589);
  }
  stroke(c, '#ae9370', 2.2, [373,481,785,484]);
  scales(c, 584, 366, t, meets);
  for (const [x,y,w] of [[461,468,13],[501,470,11],[683,461,12],[715,468,10]] as const) facet(c,x,y,w,t+x,'blue');
};

const lapidary: ScenePainter = (c, t, e) => {
  const meet = after(e, .75, 5.5), kick = wave(t, 5.05);
  const x = 613, y = 406, r = 84, lean = .17 + .045 * wave(t, 1.8);
  person(c, 417, 586 + 6*kick, 1.52, { robe: '#675744', hair: '#4d3a31', beard: true, sash: '#907059' },
    { sit: .42, lean, head: .31, armR: [-1.26 - .25*meet, .47], legR: .20*kick }, t, 3);
  stroke(c, '#735b49', 17, [x-71,483,x-71,587,x+72,587,x+72,479]);
  stroke(c, '#6b5341', 13, [x+18,y+22,x+26,558+15*kick]);
  poly(c, '#695443', [x-146,574,x+47,556+15*kick,x+53,566+15*kick,x-145,587]);
  wheel(c,x,y,r,t);
  poly(c, '#6e5848', [x-109,475,x+106,480,x+103,506,x-100,505]);
  oval(c, x-6, 482, 101, 11, '#56666a');
  for (let i=0;i<5;i++) {
    const k=cycle(t,1.05,i/5);
    curve(c,alpha('#dce2ca',.59*(1-k)),1.45,x-69+49*k,483,x-47+93*k,476,x-22+107*k,483);
  }
  const rx=x-114+42*meet,ry=y-39+8*wave(t, 2.0);
  handArm(c, rx-39, ry+28, .65, -.58, '#675c50', '#b98867', .72);
  rough(c,rx,ry,.43,t*1.6);
  for (let i=0;i<19;i++) {
    const k=cycle(t,.66,i/19), reach=18+73*hash(i);
    oval(c,rx-k*reach,ry-k*(24+45*hash(i+8))+91*k*k,2.7*(1-k),1.5,alpha('#eed199',.85*(1-k)));
  }
};

const discovery: ScenePainter = (c, t, e) => {
  const scrub = wave(t, 2.4), expose = after(e, 1.2, 9);
  const x = 569, y = 495;
  shadow(c,x,y+64,249,.32);
  for (let i=0;i<23;i++) {
    const a=(hash(i)-.5)*431,b=(hash(i+46)-.5)*108;
    oval(c,x+a,y+b,6+20*hash(i+20),4+6*hash(i+3),i%3?'#9a7956':'#685b4d',hash(i+4)-.5);
  }
  at(c,299,506,.95,()=>{
    poly(c,linear(c,-68,0,64,0,[[0,'#8b694f'],[.59,'#5f5246'],[1,'#463b34']]),
      [-70,-14,-35,-34,-16,-17,55,-20,73,2,48,13,-53,9]);
    for (let i=0;i<12;i++) {
      const q=(hash(i)-.5)*129,r=(hash(i+19)-.5)*17;
      oval(c,q,r,2+6*hash(i+3),1.9,'#b17950');
    }
  },-.18);
  facet(c,x+28,y-3,42,t*.5,'clear');
  c.save(); c.globalAlpha=1-.84*expose;
  blob(c, '#9c7d58', [x-28,y-22,x+42,y-57,x+83,y-16,x+80,y+39,x+10,y+40]);
  c.restore();
  const bx=x-20+61*scrub,by=y-16+6*wave(t,2.4,.7);
  c.save();
  const finishBrush = bx - 102;
  const elbow = bx - 278;
  poly(c, linear(c, 0, by - 168, 0, by - 71, [[0, '#625d53'], [1, '#504638']]),
    [0,by-200,elbow,by-159,finishBrush,by-66,finishBrush-22,by-43,elbow-36,by-115,0,by-141]);
  handArm(c,finishBrush,by-58,.89,.45,'#6c6555','#a77c5f',.66);
  stroke(c,'#725743',11,[bx-72,by-48,bx-10,by-7]);
  c.restore();
  for(let i=0;i<13;i++) stroke(c,i%2?'#c4a372':'#a88a60',1.7,[bx-14,by-10,bx+3+i*2,by+2+i*.62]);
  for(let i=0;i<15;i++){
    const k=cycle(t,1.1,i/15),h=hash(i);
    oval(c,bx+k*(48+70*h),by-31*Math.sin(k*Math.PI)+16*h,1.3+2*h,1.1,alpha('#e3b87b',.68*(1-k)));
  }
  sparkle(c,x+20,y-26,19,t*expose+.5);
};

const tested: ScenePainter = (c, t, e) => {
  const advance = after(e, 1, 7), x = lerp(646,526,advance), y = 472 - 12*advance;
  const tip = 18*wave(t,1.55);
  shadow(c,x,y+45,98,.62);
  for(let i=0;i<6;i++) flame(c,445+i*25,408+8*wave(t,2.2,i),17+10*hash(i),t,i);
  glow(c,486,405,244,'#f88743',.48+.13*wave(t,2.65));
  handArm(c,825+tip,529,.83,3.36,'#66574a','#be8f70',.72);
  stroke(c,'#625143',8,[815+tip,507,x+46,y+6,x+12,y-14]);
  stroke(c,'#8d7760',5,[815+tip,514,x+58,y+23,x+14,y+11]);
  facet(c,x,y,40,t*.65,'clear');
  sparkle(c,x-2,y-14,19,t);
  for(let i=0;i<19;i++){
    const k=cycle(t,2.1,i/19);
    const sx=426+129*hash(i)+42*k*wave(t,.8,i);
    oval(c,sx,428-137*k,1.4+2.1*hash(i+8),1.6,alpha('#ffac5d',.75*(1-k)));
  }
};

function lane(c: C, t: number, e: number, seat: boolean) {
  const meets = after(e, 1, 8);
  const a = lerp(seat ? 583 : 284, seat ? 472 : 415, meets), b = seat ? 654 : 590;
  if (seat) {
    const move = 19 * wave(t,1.2) * (1-meets);
    stool(c, lerp(566,660,meets) + move, 568, 1.06);
  }
  const giver=person(c,a,577,1.53,listener,{
    ...walking(t*4.1,.65*(1-meets)),lean:.10,head:.13,
    armR:[-1.12-.50*meets,.44+.38*wave(t,1.36)],
  },t,4);
  const q=person(c,b,565,1.45,neighbour,{
    sit:seat?.83*meets:0,lean:-.06-.05*wave(t,1.33),head:.19-.27*meets+.14*wave(t,1.53),
    armR:[-.50-.72*meets,.70+.35*wave(t,1.36)],
  },t,6,-1);
  if(!seat){
    const transfer=after(e,6.8,2.3);
    const x=lerp(giver.right[0],q.right[0],transfer),
      y=lerp(giver.right[1],q.right[1],transfer)+8;
    blob(c,'#94754d',[x-30,y,x+32,y,x+28,y+32,x-24,y+33]);
    curve(c,'#5f4a38',3.5,x-19,y+3,x,y-28,x+22,y+3);
    for(let i=0;i<4;i++) stroke(c,'#c5a17a',1.3,[x-23,y+6+i*6,x+26,y+6+i*6]);
  }
}

const door: ScenePainter = (c, t, e) => {
  const close=after(e,1.7,6.4),x=584;
  const leading=lerp(x-40,319,close),bottom=lerp(459,480,close),sway=3*wave(t,1.15)*(1-close);
  const top=lerp(176,113,close);
  poly(c,linear(c,leading,0,x+2,0,[[0,'#584434'],[.46,'#705237'],[1,'#40352e']]),
    [x,123,leading+sway,top,leading+sway,bottom,x,466]);
  for(let i=1;i<6;i++){
    const q=lerp(x,leading+sway,i/6);
    stroke(c,'#503a2f',Math.max(1.1,3.6*close),[q,lerp(123,top,i/6),q,lerp(466,bottom,i/6)]);
  }
  for (const y of [160,251,427]) stroke(c,alpha('#ad8756',.85),2.0,[leading+sway+7,y,x-9,y-9*(1-close)]);
  oval(c,leading+17+sway,336,5,7,'#957246');
  person(c,lerp(671,484,close),537,1.4,listener,
    {...walking(t*3.6,.69*(1-close)),armR:[-1.15-.59*close,.43+.2*wave(t,1.44)],head:.07},t,5,-1);
  for(let i=0;i<8;i++){
    const k=cycle(t,1.5,i/8);
    oval(c,375+90*k,430-45*Math.sin(k*Math.PI)+21*hash(i),3.3,2.0,alpha('#a28359',.7*(1-close)),k*TAU);
  }
};

const garden: ScenePainter = (c, t, e) => {
  const stoop=after(e,1,8);
  const x=544,y=564;
  shadow(c,x,y,91,.71);
  const tilt=.10+.19*stoop+.071*wave(t,1.01),flutter=13*wave(t,1.8);
  at(c,x,y,1,()=>{
    const wool=linear(c,-89,0,92,0,[[0,'#685344'],[.5,'#a19372'],[.82,'#887253'],[1,'#4e493d']]);
    blob(c,wool,[-28,-104,-58,-92,-71,-31,-85,1,-18+flutter,3,52,11,72,-11,49,-73,30,-107]);
    curve(c,alpha('#d2bd92',.56),3,-29,-94,-33,-50,-72+flutter,-3);
    curve(c,alpha('#564835',.48),3,7,-93,14,-54,19+flutter,3);
    const h=-128+11*stoop;
    oval(c,-11,h,29,35,linear(c,-33,h-17,17,h+22,[[0,'#4f4439'],[.52,'#6e5c47'],[1,'#4b4138']]),.22);
    for(let i=0;i<4;i++) curve(c,'#685846',1.8,-21+i*8,h-22,-26+i*10,h,-12+i*7,h+27);
    curve(c,'#ad9670',8,24,-87,67,-57,89,-42+10*wave(t,1.23));
    oval(c,90,-42+10*wave(t,1.23),8,6,'#b79a76');
  },tilt);
};

const smallest: ScenePainter = (c, t, e) => {
  const lift=after(e,1,7),x=462,y=479-67*lift;
  shadow(c,522,518,175);
  facet(c,585,485,64,t*.65,'clear');
  handArm(c,x-91,y+33,1.55,-.33,'#756653','#c59271',.46);
  facet(c,x,y,21,t,'blue');
  sparkle(c,x-1,y-8,21,t+1.2);
  sparkle(c,569,457,19,t+.4);
};

const prism: ScenePainter = (c, t, e) => {
  const x=525,y=465+9*wave(t,1.21),tilt=14*wave(t,1.45);
  const fire=after(e,.55,3);
  shadow(c,x,y+61,143,.59);
  poly(c,alpha('#f9e5b2',.18*fire),[218,238,x-79,y-16,x-56,y-52,240,225]);
  for(const [index,color] of ['#dfa781','#e8cb80','#a9bb91','#95b6c3','#b9a8be'].entries()){
    const n=index-2, dx=193+17*n,dy=tilt+n*21;
    poly(c,alpha(color,.37*fire),[x+25,y-10,x+34,y+7,x+dx,y+dy+9,x+dx+14,y+dy-12]);
  }
  handArm(c,x-123,y+64,1.34,-.50,'#85765e','#c29270',.56);
  facet(c,x,y,72,t,'clear');
  sparkle(c,x+20,y-28,31,t);
};

const breastplate: ScenePainter = (c, t, e) => {
  const sway=11*wave(t,1.12),lift=after(e,.5,5);
  const x=480+sway,y=329+24*(1-lift);
  const palette=['red','amber','green','blue','clear','red','amber','blue','green','clear','red','blue'] as const;
  glow(c,x,y,303,'#ebc285',.35+.10*wave(t,1.3));
  at(c,x,y,1,()=>{
    const cloth=linear(c,-211,-154,176,171,[[0,'#764249'],[.44,'#a76862'],[.74,'#7c4b51'],[1,'#473446']]);
    blob(c,cloth,[-156,-211,143,-196,187,113,129,211,-141,202,-187,136]);
    for(let i=0;i<13;i++) {
      const p=-152+i*24;
      curve(c,alpha('#d99a78',.49),1,p,-177,p+4*wave(t,1.3,i),29,p+16,179);
    }
    for(const d of [-1,1]){
      curve(c,'#ad8457',9,d*172,-182,d*150,-222,d*98,-277);
      for(let i=0;i<8;i++) oval(c,d*(170-i*9),-181-i*12.7,6,5,'#c59e67');
    }
    for(const [i,color] of palette.entries()){
      const px=-104+i%3*106,py=-127+Math.floor(i/3)*86;
      const shine=.25+.75*after(e,.7+i*.42,1.09);
      oval(c,px,py,39,32,'#704c37');
      oval(c,px,py-1,37,29,linear(c,px-37,py+13,px+37,py-13,
        [[0,'#8f6649'],[.5,'#e1bc79'],[1,'#886140']]));
      facet(c,px,py,27,t*.61+i*.5,color);
      sparkle(c,px-6,py-16,14*shine,t+i*.61);
    }
  },.045*wave(t,1.12));
};

export const jewelsAB: Record<number, ScenePainter> = {
  1: (c,t,e) => gathering(c,t,e,'initial'),
  2: writing,
  3: threePoints,
  4: market,
  5: lapidary,
  6: (c,t,e) => gathering(c,t,e,'welcome'),
  7: discovery,
  8: tested,
  9: (c,t,e) => lane(c,t,e,false),
  10: (c,t,e) => lane(c,t,e,true),
  11: (c,t,e) => gathering(c,t,e,'assembly'),
  101: breastplate,
  102: door,
  103: garden,
  104: smallest,
  105: prism,
};
