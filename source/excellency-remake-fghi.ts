import {
  W, H, TAU, after, at, blob, clamp, cloud, curve, cycle, finish, flame, glow, grass, ground, hand,
  hash, lerp, linear, motes, orb, oval, person, poly, radial, rain, rays, ridge, sheep, sky, stroke, tree, walking, water, wave,
} from './love-kit';
import type {C, Look, ScenePainter} from './love-kit';

const traveler: Look = {robe:'#62768a', hair:'#352821', sash:'#9b7954'};
const companion: Look = {robe:'#cb9a6f', hair:'#503526', sash:'#814f39', beard:true};
const host: Look = {robe:'#ede0be', hair:'#664832', sash:'#b78d52', beard:true};
const child: Look = {robe:'#a56e61', hair:'#523526', sash:'#a48358'};
const warm = '#f5c989';

function hills(c:C,t:number,storm=false) {
  sky(c,storm?'#172330':'#343442',storm?'#454f60':'#a8705f',storm?'#83889b':'#e7b487',350);
  for(let i=0;i<3;i++) cloud(c,120+i*370,75+hash(i)*85,1.1,storm?'#697687':'#d3a18b',storm?'#343b4c':'#826277',t,i+2,storm?17:5);
  ridge(c,312,32,156,8,'#68596b');
  ridge(c,347,42,124,2,'#504751');
  ground(c,351,'#292a32','#5f5046');
  grass(c,t,0,W,442,'#484331',17,13,storm?2.1:.7);
}

const plaster = {
  amber: ['#3a2930','#705040','#211a23'],
  clay: ['#56404a','#886352','#30252f'],
  blue: ['#243343','#55616a','#202733'],
  olive: ['#39443e','#6f6d52','#242d2a'],
} as const;

function room(c:C,t:number,lightX:number,vault=false,tone:keyof typeof plaster='amber') {
  const [top, wall, base]=plaster[tone];
  const stone=linear(c,0,0,0,H,[[0,top],[.73,wall],[1,base]]);
  c.fillStyle=stone;c.fillRect(0,0,W,H);
  for(let r=0;r<8;r++) {
    const y=r*47;
    stroke(c,'rgba(28,20,24,.34)',1,[0,y,W,y]);
    for(let col=0;col<9;col++) {
      const x=col*122+(r%2)*61;
      stroke(c,'rgba(28,20,24,.24)',1,[x,y,x,y+47]);
    }
  }
  c.fillStyle=linear(c,0,350,0,H,[[0,'#574139'],[1,'#271c22']]);c.fillRect(0,350,W,130);
  for(let i=-4;i<=4;i++) stroke(c,'rgba(18,14,19,.35)',2,[W/2+i*49,351,W/2+i*170,H]);
  for(const y of [374,410,459]) stroke(c,'rgba(20,13,19,.33)',2,[0,y,W,y]);
  if(vault) for(const x of [140,480,820]) {
    curve(c,'rgba(216,155,104,.4)',5,x-164,187,x,2,x+164,187);
    stroke(c,'rgba(17,14,20,.46)',11,[x-164,185,x-164,352]);
    stroke(c,'rgba(191,127,86,.38)',4,[x+164,186,x+164,352]);
  }
  glow(c,lightX,211,328,'#cf8755',.42+.08*wave(t,.9));
}

function arch(c:C,x:number,y:number,w:number,h:number,t:number,open=1) {
  const left=x-w/2,right=x+w/2,shoulder=y-h+w/2;
  c.save();
  c.beginPath();c.moveTo(left,y);c.lineTo(left,shoulder);c.arc(x,shoulder,w/2,Math.PI,TAU);c.lineTo(right,y);c.closePath();
  c.fillStyle=linear(c,x,y-h,x,y,[[0,'#fff0ad'],[.55,'#d89c60'],[1,'#6d4a42']]);c.fill();
  c.strokeStyle='#44302f';c.lineWidth=10;c.stroke();c.clip();
  if(open<1) {
    const width=w*(1-open*.92);
    poly(c,linear(c,left,0,left+width,0,[[0,'#4b2e2b'],[1,'#87533a']]),[left,y,left+width,y-14*open,left+width,y-h+17*open,left,y-h]);
    for(let i=1;i<6;i++) stroke(c,'rgba(36,24,27,.45)',2,[left+width*i/6,y-h,left+width*i/6,y]);
    oval(c,left+width*.81,y-h*.42,6,8,'#e6b06d');
  }
  motes(c,t,left,y-h,w,h,'#f3cf9a',15,1.6,3);
  c.restore();
  const channel=lerp(left+w*.91,left+.18*w,open);
  poly(c,linear(c,x,y,x,H,[[0,'rgba(252,202,131,.42)'],[1,'rgba(232,154,90,0)']]),[channel,y,right,y,right+101*open,H,channel-86*open,H]);
}

function table(c:C,x:number,y:number,w:number,depth:number) {
  poly(c,'#2e2224',[x-w*.43,y,x-w*.36,y,x-w*.39,y+depth,x-w*.45,y+depth]);
  poly(c,'#332523',[x+w*.37,y,x+w*.43,y,x+w*.45,y+depth,x+w*.39,y+depth]);
  poly(c,linear(c,0,y-17,0,y+12,[[0,'#bb8966'],[1,'#654338']]),[x-w/2,y-19,x+w/2,y-19,x+w*.55,y+8,x-w*.55,y+8]);
  stroke(c,'#c89365',2,[x-w*.54,y+7,x+w*.54,y+7]);
}

function lamp(c:C,x:number,y:number,t:number,size=1) {
  at(c,x,y,size,()=>{
    glow(c,0,-14,88,'#ffd194',.45+.12*wave(t,3));
    oval(c,0,2,21,5,'#815837');oval(c,0,-1,17,6,'#ba8450');
    stroke(c,'#5c391f',2,[-3,0,5,-9]);flame(c,5,-7,14,t);
  });
}

function vessel(c:C,x:number,y:number,s:number,tilt=0) {
  at(c,x,y,s,()=>{
    oval(c,10,-3,14,18,'#654735');
    oval(c,11,-4,9,13,'#a77c58');
    blob(c,linear(c,-17,0,24,0,[[0,'#63483a'],[.48,'#daa778'],[1,'#87634b']]),[-12,-32,12,-32,23,-4,15,18,-16,18,-25,-6]);
    oval(c,0,-32,12,4,'#4d3934');
    stroke(c,'#e3b286',2,[-10,-22,-15,-6,-13,9]);
  },tilt);
}

function lion(c:C,x:number,y:number,s:number,t:number,face:number) {
  at(c,x,y,s,()=>{
    const breath=2*wave(t,1.21), whisk=wave(t,3.1);
    oval(c,0,4,125,13,'rgba(22,17,22,.44)');
    curve(c,'#ad784c',10,-68,-63,-134,-72,-118,-102+11*wave(t,1.8));
    oval(c,-115,-102+11*wave(t,1.8),15,8,'#685040',-.47);
    for(const sx of [-60,52]) {
      const bend=4*wave(t,1.6,sx);
      blob(c,'#815a40',[sx-18,-68,sx+14,-70,sx+11,-24,sx+20+bend,0,sx-13+bend,0,sx-18,-31]);
      oval(c,sx+9+bend,0,24,7,'#a87951');
    }
    oval(c,-9,-68,82,39+breath,linear(c,0,-108,0,-30,[[0,'#e4ad68'],[1,'#996447']]));
    const nod=4*wave(t,.85);
    for(let i=0;i<12;i++) {
      const angle=i*TAU/12;
      const r=32+8*hash(i);
      oval(c,68+Math.cos(angle)*r,-84+nod+Math.sin(angle)*r,19+3*hash(i+2),13,'#785044',angle+.16*wave(t,2,i));
    }
    oval(c,74,-88+nod,45,42,radial(c,82,-109+nod,5,60,[[0,'#b68056'],[1,'#684436']]));
    oval(c,91,-123+nod+2*whisk,12,10,'#815541',-.5);
    oval(c,95,-86+nod,28,18,'#c49869');
    oval(c,114,-81+nod,14,9,'#d6ae7c');
    oval(c,121,-82+nod,6,4,'#503735');
    oval(c,96,-95+nod,4,2.5,'#2b2022');
    for(let i=0;i<3;i++) stroke(c,'rgba(230,194,154,.65)',.8,[107,-78+nod+i*3,133,-84+nod+i*6]);
  },0,face<0);
}

function foliage(c:C,t:number,x:number,y:number,progress:number) {
  for(let i=0;i<11;i++) {
    const stem=i/10, sx=x+stem*430, sy=y-stem*115+36*wave(stem,5);
    const bloom=after(progress,stem*.65,.33);
    const flip=i%2===0?1:-1, offset=7*wave(t,1.8,i);
    curve(c,'#658251',4,sx,sy,sx-16,sy-30*flip,sx+13+offset,sy-43*flip);
    if(bloom>.03) at(c,sx+14+offset,sy-43*flip,bloom,()=>{
      blob(c,linear(c,-21,10,24,-28,[[0,'#334d3c'],[1,'#b3bb72']]),[-26,11,0,-11,20,-24,18,-6,4,15]);
      stroke(c,'#c1bb82',1,[-21,10,15,-18]);
    },.14*wave(t,1.4,i),flip<0);
  }
}

function wheat(c:C,t:number,x:number,y:number,s:number) {
  at(c,x,y,s,()=>{
    for(let i=0;i<8;i++) {
      const base=(i-3.5)*3, tip=(i-3.5)*12+7*wave(t,1.9,i*.4), h=80+16*hash(i);
      curve(c,'#c6a671',2,base,0,base,-h*.7,tip,-h);
      for(let n=0;n<5;n++) {
        oval(c,tip-4,-h+n*5,2.5,6,'#e4b873',-.54);
        oval(c,tip+4,-h+n*5+2,2.5,6,'#bc945d',.56);
      }
    }
    stroke(c,'#775044',4,[-15,-7,15,-7]);
  });
}

function book(c:C,x:number,y:number,t:number,k:number) {
  at(c,x,y,1,()=>{
    poly(c,'#513839',[-157,-18,0,6,157,-18,157,61,0,82,-157,61]);
    for(const sign of [-1,1]) {
      poly(c,linear(c,0,-30,0,55,[[0,'#f2d4a3'],[1,'#b39268']]),[0,-2,sign*145,-30,sign*146,52,0,74]);
      for(let row=0;row<5;row++) stroke(c,'rgba(98,72,59,.45)',1.3,[sign*20,9+row*10,sign*(132-row*5),row*10-10]);
    }
    const curl=Math.sin(k*Math.PI), edge=126*Math.cos(k*Math.PI);
    blob(c,linear(c,0,-40,0,60,[[0,'#fff0bb'],[1,'#b28158']]),[0,0,edge,-27-48*curl,edge,53-18*curl,0,73]);
    oval(c,edge*.55,17-27*curl,13,13,'#98705a');
    glow(c,-83,-18,100,warm,.22+.05*wave(t,2));
  });
}

function kneel(c:C,x:number,y:number,s:number,t:number,weight:number) {
  return person(c,x,y,s,traveler,{kneel:weight,lean:.13+.25*weight,head:.22,armR:[-.7-.24*weight,1.3],armL:[-.52,.82]},t,7);
}

function duskWindow(c:C,x:number,y:number,t:number) {
  arch(c,x,y,112,191,t);
  stroke(c,'#553d3a',5,[x,y-184,x,y]);
  stroke(c,'#553d3a',5,[x-55,y-100,x+55,y-100]);
}

const names:ScenePainter=(c,t,e)=>{
  room(c,t,240,true,'blue');duskWindow(c,242,303,t);
  table(c,495,331,563,119);
  const k=after(e,1.8,3.4), repeat=.5+.5*wave(t,.62);
  book(c,504,284,t,clamp(k*.68+repeat*.27));
  const p=person(c,265,433,1.25,traveler,{sit:.65,lean:.13,armR:[-1.54,.47+.2*repeat],armL:[-.35,1.1]},t,3);
  curve(c,'#65788a',16,p.right[0]-3,p.right[1],375,284,401+110*k+9*repeat,296-35*repeat);
  at(c,407+110*k+9*repeat,298-35*repeat,.67,()=>hand(c,'#bf8d6c',.45,.55),-1.2);
  lamp(c,680,299,t,1.12);finish(c);
};

const root:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const wet=after(e,2,8),front=lerp(-120,905,wet);
  blob(c,linear(c,0,285,0,H,[[0,'#a27a58'],[1,'#503d38']]),[-10,325,292,303,555,321,W,310,W,H,0,H]);
  for(let i=0;i<17;i++) {
    const x=hash(i)*W,y=355+hash(i+40)*105,j=6*wave(t,2,i)*wet;
    stroke(c,'#47342c',1.5,[x-21,y-8,x,y,x-5+j,y+12,x+20,y+16]);
  }
  blob(c,'#678383',[-20,470,front*.42,449,front,386,front-24,371,front*.34,433,0,455]);
  for(let i=0;i<14;i++) if(front>i*69) stroke(c,'rgba(238,221,168,.64)',1.4,[i*69+14*wave(t,1.8,i),463-i*4.3,i*69+20,459-i*4.3]);
  tree(c,619,385,1.46,t,'#744b37','#809360',.22+.78*wet,9,1.9);
  grass(c,t,45,W-20,451,'#85935c',25*wet,13,2);glow(c,664,181,265,warm,.43);finish(c);
};

const strength:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const wind=after(e,1,8);
  rayOverPass(c,t,wind);
  lion(c,462,379,1.56,t,-1);
  kneel(c,229,408,1.16,t,.38+.13*wave(t,1));
  rain(c,t,'rgba(192,201,213,.45)',106,.31,460,24);
  finish(c,'#b8cad7',.06);
};

function rayOverPass(c:C,t:number,k:number) {
  glow(c,748,184,269,'#e6b78d',.37+.23*k);
  rays(c,754,182,warm,t,6,.44,360,.26+.1*k);
  blob(c,'#524a4b',[0,H,40,422,411,387,728,350,909,340,960,350,752,378,525,431,481,H]);
}

const shelter:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const go=after(e,1,8);
  arch(c,708,385,161,226,t,.68+.21*go);
  poly(c,'#423538',[569,181,704,121,842,184,824,199,705,143,585,196]);
  const px=lerp(332,483,go);
  person(c,px,403,1.45,traveler,{...walking(t*2,.4+.42*go,true),lean:.31-.2*go},t,5);
  oval(c,px-38,300+34*go+3*wave(t,2),31,41,'#685044',-.4);
  rain(c,t,'rgba(171,193,210,.34)',84,.27,360,18);
  finish(c);
};

const lionLamb:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const approach=after(e,.5,11);
  glow(c,446,196,282,warm,.53);
  lion(c,709+7*wave(t,.45),373,1.37,t,1);
  sheep(c,lerp(395,525,approach)+13*wave(t,.91),397,1.36,t,2,1);
  person(c,319,412,1.21,traveler,{kneel:.46,head:-.12,armR:[-1.18,.12+.39*wave(t,1.3)]},t,4);
  grass(c,t,260,690,423,'#928657',21,12,1.5);
  finish(c);
};

const unclench:ScenePainter=(c,t,e)=>{
  hills(c,t,true);rayOverPass(c,t,1);
  const reach=after(e,1,6), grip=1-.8*reach+.13*wave(t,1.22);
  blob(c,linear(c,20,460,460,265,[[0,'#243148'],[1,'#8992a4']]),[-20,H,400,292,473,325,147,H]);
  at(c,437,297-27*reach+8*wave(t,1.12),3.1,()=>hand(c,'#c29475',.12+.23*reach,grip),-.26+.42*reach);
  motes(c,t,545,186,415,272,warm,24,2,7);
  finish(c);
};

const twinLights:ScenePainter=(c,t,e)=>{
  room(c,t,480,true,'clay');
  const k=after(e,1,6), flicker=.77+.13*wave(t,1.6);
  arch(c,290,375,164,248,t,k);arch(c,673,375,164,248,t,k);
  glow(c,480,131,256,'#ffe0a4',flicker);
  rays(c,480,136,'#ffd5a1',t,8,.85,406,.45*k);
  poly(c,'rgba(243,185,110,.19)',[244,374,708,374,845,465,118,465]);
  person(c,480+79*wave(t,.27),420,1.03,traveler,walking(t*2,.48),t,5);
  finish(c);
};

const support:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const aid=after(e,1,7);
  for(let i=0;i<5;i++) poly(c,i%2?'#8a6965':'#765e60',[38+i*84,221,106+i*84,221,106+i*84,296,38+i*84,296]);
  poly(c,'#5d505d',[13,218,249,127,504,218]);
  poly(c,'#806b61',[0,341,345,291,414,310,381,328,304,347,335,368,274,398,304,416,213,467,0,H]);
  const standing=person(c,519,410,1.45,companion,{lean:-.22*aid,armL:[-1.2,.55+.2*wave(t,1.8)],armR:[-.3,1]},t,1,-1);
  const rising=kneel(c,657,424,1.48,t,.78-.56*aid+.08*wave(t,1.2));
  curve(c,'#c49472',8,standing.left[0],standing.left[1],591,306,rising.right[0],rising.right[1]);
  glow(c,646,218,232,warm,.52);finish(c);
};

const vine:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const grow=after(e,.5,13), sway=9*wave(t,1.4);
  glow(c,656,166,320,warm,.55);
  curve(c,'#665140',16,283,418,358,299,506,284);
  curve(c,'#8b7655',13,506,284,593+sway,261,741,220);
  oval(c,507,283,15,11,'#ac8d61',-.23);
  curve(c,'#728457',8,507,285,574,330-36*grow,691,292-71*grow);
  foliage(c,t,308,381,grow);
  grass(c,t,0,W,421,'#6c7b54',26,13,.8);
  finish(c);
};

const cord:ScenePainter=(c,t,e)=>{
  room(c,t,740,false,'blue');
  arch(c,735,377,209,255,t);
  const go=after(e,1,7), px=lerp(271,453,go);
  const p=person(c,px,417,1.46,traveler,{...walking(t*2,.4*go),armR:[-1+.4*go,1]},t,2);
  const [rx,ry]=p.right;
  curve(c,'#e0bc91',3,rx,ry,rx+65,ry+82+9*wave(t,2.4),rx+118-37*go,404);
  oval(c,rx+119-37*go,406,10,4,'#c39c65');
  lamp(c,710,354,t,.72);finish(c);
};

function basin(c:C,x:number,y:number,w:number,t:number,intensity=1) {
  oval(c,x,y+19,w*.9,w*.27,'#433a44');
  oval(c,x,y,w,w*.29,linear(c,x,y-38,x,y+33,[[0,'#c3ada0'],[1,'#6c6566']]));
  oval(c,x,y-7,w*.89,w*.2,'#65777c');
  const glint=x+22*wave(t,1.1);
  glow(c,glint,y-9,w*.73,'#ffe0a0',.71*intensity);
  for(let i=0;i<13;i++){
    const k=cycle(t,3.4,i/13), dy=(i-6)*3;
    oval(c,glint+42*wave(t,.67,i),y+dy,lerp(7,w*.44,k),1.1,'rgba(249,228,184,'+(.47*(1-k)*intensity)+')');
  }
}

const freePitcher:ScenePainter=(c,t,e)=>{
  hills(c,t);water(c,t,359,'#324957','#87a3a2');
  basin(c,585,356,185,t);
  const meet=after(e,1,6), x=lerp(710,498,meet)+5*wave(t,1.1);
  vessel(c,x,285,1.65,-.17*meet);
  stroke(c,'#b88e70',23,[W,245,x+38,267,x+21,277]);
  at(c,x+23,278,.91,()=>hand(c,'#b98b6b',.17,.84),1.5);
  stroke(c,'#667688',37,[0,411,223,334,318+128*meet,310]);
  at(c,326+128*meet,306,1.58,()=>hand(c,'#c59778',.23,.33+.2*wave(t,1.4)),-1.62);
  finish(c);
};

const covenant:ScenePainter=(c,t,e)=>{
  room(c,t,611,false,'olive'); duskWindow(c,683,290,t);
  const k=after(e,1,8), chair=lerp(733,619,k)+7*wave(t,.75);
  stroke(c,'#ad7951',12,[chair-32,405,chair-26,295,chair+26,295,chair+33,405]);
  stroke(c,'#70523e',12,[chair-25,358,chair+31,358]);
  table(c,461,323,382,120);book(c,477,270,t,.18+.12*wave(t,.72));lamp(c,593,301,t);
  person(c,232,430,1.46,traveler,{head:lerp(.34,-.35,k)+.11*wave(t,1.45),lean:.11,armR:[-.9,.86]},t,6);
  person(c,779,422,1.23,host,{armL:[-.91-.17*wave(t,1.6),.48],armR:[-1.22,.32]},t,2,-1);
  finish(c);
};

const yoke:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const off=after(e,1,7), bx=lerp(396,506,off), by=lerp(257,345,off)+4*wave(t,1.6);
  table(c,581,382,328,56);
  const p=kneel(c,359,424,1.48,t,.81-.62*off);
  const q=person(c,645,421,1.44,companion,{lean:-.15,armL:[-1.26,.57],armR:[-1.43,.39+.21*wave(t,1.4)]},t,2,-1);
  curve(c,'#9e6946',18,bx-85,by+8,bx,by-51,bx+103,by+9);
  stroke(c,'#d1a17a',3,[bx-85,by+4,bx-48,by-13,bx+37,by-13,bx+103,by+5]);
  curve(c,'#9e765e',14,p.right[0],p.right[1],bx-78,by+17,bx-70,by+5);
  curve(c,'#ae8260',14,q.left[0],q.left[1],bx+97,by+23,bx+88,by+7);
  finish(c);
};

const knock:ScenePainter=(c,t,e)=>{
  room(c,t,473,true,'blue');
  const open=after(e,4,6), tapping=.5+.5*wave(t,4.3);
  const hx=310+46*tapping*(1-open)-69*open;
  const hy=287+102*open+17*open*wave(t,1.8);
  arch(c,523,396,290,338,t,open*.95);
  c.save();c.globalAlpha=open;
  table(c,552,348,198,48);lamp(c,607,319,t,.82);
  person(c,573,362,.91,host,{sit:.69,lean:.15,armL:[-1.4+.26*wave(t,1.9),.67],armR:[-.78,.86]},t,4,-1);
  oval(c,535+23*wave(t,1.6),327,17,5,'#c18e63');
  c.restore();
  stroke(c,'#615c6e',31,[29,408,207-44*open,316+65*open,hx,hy]);
  at(c,hx,hy,1.13,()=>hand(c,'#c19171',.03,1-open*.56),-.8);
  const latch=622-open*140;
  stroke(c,'#daaf79',5,[latch-22,288,latch+7,288-19*open]);
  oval(c,latch-22,288,7,7,'#d1a071');
  finish(c);
};

const freeWater:ScenePainter=(c,t,e)=>{
  hills(c,t);water(c,t,346,'#354d62','#8d9f99');
  basin(c,492,359,232,t,1.12);
  const k=after(e,.6,5), lift=19*wave(t,1.3)*k;
  for(const side of [-1,1]) {
    const hx=480+side*lerp(276,83,k);
    stroke(c,'#626d82',32,[480+side*501,428,480+side*244,359,hx,lift+286]);
    at(c,hx,lift+286,1.8,()=>hand(c,'#ca9b79',.06,.74+.1*wave(t,1.2)),.44*side,side<0);
  }
  for(let i=0;i<28;i++){
    const q=cycle(t,1.4,i/28), x=480+wave(t,1.2,i)*q*47;
    stroke(c,'rgba(215,239,224,.68)',1.6,[x,176+q*180,x+2,190+q*180]);
  }
  finish(c);
};

const guard:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  poly(c,'#66616b',[0,255,83,255,83,221,149,221,149,254,230,254,230,211,299,211,299,251,960,250,960,397,0,397]);
  arch(c,682,396,187,238,t);
  const go=after(e,1,10);
  person(c,lerp(451,682,go),416-32*go,lerp(1.14,.86,go),traveler,walking(t*2.6,.64),t,6);
  lion(c,318,395,1.52,t,-1);
  rain(c,t,'rgba(185,202,217,.25)',61,.35,300,19);
  finish(c);
};

const closeSeat:ScenePainter=(c,t,e)=>{
  room(c,t,580,true,'olive');
  const go=after(e,1,8), sway=.5+.5*wave(t,1.36);
  arch(c,548,381,201,281,t);
  table(c,619,365,226,67);
  const seat=lerp(527,461,go);
  stroke(c,'#7e5641',11,[seat-33,414,seat-32,315,seat+22,320,seat+32,414]);
  stroke(c,'#b67f55',10,[seat-34,370,seat+29,371]);
  person(c,601,379,1.43,host,{sit:.7,lean:.14*sway,armR:[-1.15-.45*sway,.33+.52*sway]},t,5,-1);
  person(c,lerp(295,455,go),414,1.31,traveler,{...walking(t*2,.64*(1-go)),sit:.65*go,head:lerp(.37,-.16,go)+.21*sway,armR:[-.64-.48*sway,.95]},t,4);
  person(c,742+57*go,406,1.01,companion,walking(t*1.6,.34),t,2);
  lamp(c,689,342,t);finish(c);
};

const cup:ScenePainter=(c,t,e)=>{
  room(c,t,400,false,'clay');duskWindow(c,737,287,t);
  const offer=after(e,1,6), share=.5+.5*wave(t,1.42);
  table(c,566,376,479,90);
  const king=person(c,371,430,1.54,host,{lean:.06+.16*share,armR:[-1.3-.43*offer,.38+.45*share]},t,1);
  poly(c,'#d6ab65',[king.head[0]-23,king.head[1]-20,king.head[0]-31,king.head[1]-52,king.head[0]-9,king.head[1]-41,king.head[0],king.head[1]-59,king.head[0]+15,king.head[1]-43,king.head[0]+31,king.head[1]-53,king.head[0]+23,king.head[1]-20]);
  const recipient=person(c,659,438,1.42,traveler,{sit:.71,lean:-.17*share,head:-.16+.17*wave(t,1.1),
    armL:[-1.1-.35*share,.5+.32*offer]},t,6,-1);
  const x=lerp(king.right[0]+12,recipient.left[0]-15,offer*.62);
  const y=lerp(king.right[1]+12,recipient.left[1]+8,offer*.62);
  vessel(c,x,y,.79,-.12*wave(t,1.2));
  finish(c);
};

function road(c:C,t:number,farX:number) {
  hills(c,t);
  blob(c,linear(c,0,328,0,H,[[0,'#a58b75'],[1,'#716054']]),[145,H,349,410,559,376,farX,327,farX+35,329,621,394,482,436,452,H]);
  for(let i=0;i<13;i++) oval(c,178+hash(i)*413,379+hash(i+13)*108,4+5*hash(i+31),1.5,'#a59179');
  for(const x of [79,865]) tree(c,x,419,.73,t,'#655248','#777c5c',1,x,1.3);
}

const samePace:ScenePainter=(c,t,e)=>{
  road(c,t,714);
  const go=after(e,1,14), x=lerp(246,430,go);
  person(c,x,414,1.31,traveler,{...walking(t*2.2,.63),lean:.19},t,4);
  person(c,x+158-58*go,409,1.44,companion,walking(t*2.2+1.7,.6- .11*go),t,3);
  grass(c,t,0,W,444,'#8b835c',25,11,1.3);
  finish(c);
};

const oneHome:ScenePainter=(c,t,e)=>{
  road(c,t,531);
  const go=clamp(e/24);
  for(const x of [134,798]) blob(c,'#a18a72',[x-85,H,x-12,418,531,339,552,343,x+73,426,x+113,H]);
  poly(c,'#715347',[399,264,542,187,685,262,667,278,542,211,415,279]);
  poly(c,'#896958',[416,270,667,270,667,351,416,351]);
  arch(c,542,354,93,110,t);
  for(const [i,x] of [155,423,756].entries()){
    person(c,lerp(x,520+i*25,go),lerp(442,358,go),lerp(1.1,.59,go),i===1?traveler:companion,walking(t*2+i,.7),t,i,i===2?-1:1);
  }
  finish(c);
};

const unguarded:ScenePainter=(c,t,e)=>{
  room(c,t,744,true,'clay');
  const opening=after(e,.6,7),x=lerp(194,373,after(e,1.5,12));
  arch(c,690,387,247,313,t,opening);
  person(c,749,397,1.16,companion,{head:-.12,armR:[-1.35,.41+.25*wave(t,1.5)]},t,3,-1);
  person(c,x,433,1.34,traveler,walking(t*2,.7),t,5);
  const stretch=19*wave(t,1.7);
  poly(c,'rgba(54,32,38,.39)',[579,386,579+68*opening,387,359+190*opening+stretch,H,303+127*opening,H]);
  finish(c);
};

const reflection:ScenePainter=(c,t,e)=>{
  room(c,t,724,false,'blue');
  const tip=after(e,1,9), glance=.5+.5*wave(t,1.5),disk=637-68*tip;
  duskWindow(c,746,331,t);
  orb(c,756,117,35,'#fff3c7',warm,t);
  basin(c,disk,359,225,t,1.1);
  glow(c,disk+67*wave(t,1.8),349,145,'#ffe0a0',.45+.38*glance);
  rays(c,747,118,warm,t,7,.5,389,.31);
  const p=person(c,211,436,1.48,traveler,{lean:.08+.18*tip+.14*glance,head:lerp(-.3,.3,tip)+.34*glance,armR:[-1.19-.31*glance,.63+.46*wave(t,1.7)]},t,3);
  curve(c,'rgba(255,222,162,.44)',1.5,disk,349,375,310,p.head[0]+12,p.head[1]+8);
  finish(c);
};

const bench:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const easeDown=after(e,1.3,8);
  basin(c,707,389,141,t,.79);table(c,398,393,426,46);
  person(c,283,406,1.42,traveler,{sit:.71,head:-.11,armR:[-1.22,.5+.19*wave(t,1.6)]},t,7);
  person(c,lerp(598,440,easeDown),411,1.44,companion,{...walking(t*2,.49*(1-easeDown)),sit:.71*easeDown,head:.13*wave(t,1.4)},t,2,-1);
  lamp(c,520,363,t,.7);finish(c);
};

const threshold:ScenePainter=(c,t,e)=>{
  room(c,t,505,true,'clay');
  const go=after(e,1,12);
  arch(c,481,393,308,330,t,.48+.49*go);
  for(const x of [120,819]) lamp(c,x,365,t,.89);
  person(c,603,402,1.31,host,{armL:[-1.52,.31+.19*wave(t,1.7)],armR:[-.61,.65]},t,4,-1);
  person(c,lerp(226,466,go),lerp(439,405,go),lerp(1.48,1.18,go),traveler,walking(t*2.4,.57),t,8);
  finish(c);
};

const supper:ScenePainter=(c,t,e)=>{
  room(c,t,420,true,'olive');duskWindow(c,748,310,t);
  const close=after(e,1,8), pass=.5+.5*wave(t,1.45);
  person(c,532,383,1.54,host,{sit:.65,armR:[-1.26,.5+.19*pass]},t,3);
  person(c,lerp(385,467,close),392,1.33,traveler,{sit:.71,lean:.32*close,head:.34*close},t,4);
  person(c,687,401,1.19,companion,{sit:.62,armL:[-1.3,.3+.4*pass]},t,9,-1);
  table(c,497,353,638,109);
  oval(c,lerp(589,483,pass),327,37,11,'#ba8e61');
  for(const x of [228,740]) lamp(c,x,324-16*pass,t,1);
  finish(c);
};

const harvest:ScenePainter=(c,t,e)=>{
  hills(c,t);orb(c,720,137,43,'#ffe4af',warm,t);
  const rise=after(e,1,9);
  for(let i=0;i<11;i++){
    const x=66+i*83,y=405+26*wave(i,1.37)-after(e,2+i*.7,6)*82;
    wheat(c,t,x,y,1.03+hash(i)*.37);
  }
  wheat(c,t,489,353-149*rise,1.71);
  grass(c,t,25,W,450,'#947c52',25,9,1.9);
  finish(c);
};

const welcome:ScenePainter=(c,t,e)=>{
  road(c,t,651);orb(c,639,153,49,'#ffdaa3',warm,t);
  const k=after(e,1,12);
  person(c,616,405,1.51,host,{armR:[-1.52,.6+.21*wave(t,1.6)],armL:[-1.2,.66]},t,1,-1);
  for(const [i,x] of [155,283,396].entries()){
    person(c,lerp(x,429+i*49,k),426-15*k,1.1+i*.06,i===1?traveler:companion,{...walking(t*2+i,.62),armR:[-.69,.45+.27*k]},t,i+6);
  }
  tree(c,840,410,1.06,t,'#695746','#9b9065',1,14,1.3);
  finish(c);
};

const canopy:ScenePainter=(c,t,e)=>{
  room(c,t,480,true);arch(c,480,367,253,295,t);
  const reach=after(e,1,9), spotlight=392+75*reach;
  rays(c,481,82,warm,t,9,.98,430,.63);
  glow(c,480,122,341,'#ffe5b5',.63);
  person(c,spotlight,414,lerp(.9,1.39,reach),host,{...walking(t*2,.51*(1-reach)),armR:[-1.4,.51+.27*wave(t,1.45)]},t,8);
  for(const [i,x] of [194,290,683,779].entries()){
    person(c,x,433,1.17,i===2?traveler:companion,{head:-.32+.16*wave(t,1.2,i),armR:[-.43-.23*reach,.68]},t,i,x>480?-1:1);
  }
  finish(c);
};

const familyCircle:ScenePainter=(c,t,e)=>{
  room(c,t,395,true,'clay');duskWindow(c,247,304,t);
  const invite=after(e,1,10), px=lerp(794,604,invite);
  table(c,451,351,467,115);
  person(c,319,414,1.39,companion,{sit:.52,armR:[-1.21,.47+.15*wave(t,1.9)]},t,4);
  const greeting=.5+.5*wave(t,1.68);
  person(c,553,404,1.39,host,{sit:.49,lean:-.18*greeting,armL:[-1.2-.54*greeting,.48+.29*invite]},t,2,-1);
  person(c,px,426,.88,child,{...walking(t*2.8,.61*(1-invite)),lean:.23*greeting,head:-.25+.42*greeting,
    armR:[-.81-.67*greeting,.64],armL:[-.65,1.02-.51*greeting]},t,7,-1);
  lamp(c,434,320,t,1);finish(c);
};

const lamps:ScenePainter=(c,t,e)=>{
  room(c,t,480,true);
  table(c,480,355,621,104);
  lamp(c,480,314,t,1.39);
  for(const [i,x] of [208,301,391,563,663,742].entries()){
    const fed=after(e,1+i*1.35,3.4), ph=cycle(t,5,i*.16);
    person(c,x,409,1.0,i%2===0?traveler:companion,{sit:.56,armR:[-1.31,.46+.21*wave(t,1.7,i)]},t,i,x>=480?-1:1);
    if(fed>.03) lamp(c,lerp(480,x,fed),315-27*fed-6*ph,t,.7+.17*fed);
  }
  finish(c);
};

const ascent:ScenePainter=(c,t,e)=>{
  road(c,t,722);
  for(let i=0;i<10;i++){
    const x=230+i*45,y=454-i*13;
    poly(c,i%2===0?'#957962':'#826c5b',[x,y,x+169-i*8,y,x+176-i*8,y+16,x-13,y+16]);
  }
  arch(c,736,345,171,197,t);
  const go=clamp(e/23), x=lerp(251,657,go),y=lerp(444,355,go);
  person(c,x-46,y,lerp(1.22,.82,go),traveler,walking(t*2.5,.71),t,9);
  person(c,x+57,y-17,lerp(1.29,.88,go),companion,walking(t*2.5+1.02,.65),t,1);
  rays(c,727,187,warm,t,7,.67,346,.37);
  finish(c);
};

const household:ScenePainter=(c,t,e)=>{
  room(c,t,480,true,'olive');
  const k=after(e,1,14), pass=.5+.5*wave(t,1.38);
  arch(c,480,379,221,294,t,.88-.42*k);
  table(c,480,359,631,114);
  for(const [i,x] of [213,319,430,538,652,743].entries()){
    const waveIn=after(e,.7+i*.4,6);
    person(c,x+(i<3?-1:1)*(1-waveIn)*61,399+i%2*6,1.08,i===3?host:i===1?child:i===2?traveler:companion,{sit:.74*waveIn,lean:.18*wave(t,1.38,i),head:.23*wave(t,1.38,i+2),armR:[-1.21-.49*wave(t,1.38,i),.49+.49*wave(t,1.38,i+1)]},t,i,i>3?-1:1);
  }
  for(const x of [190,774]) lamp(c,x,338,t,.83);
  at(c,480,340,.46,()=>book(c,0,-29,t,.49-.35*k));
  oval(c,lerp(374,444,pass),335,24,7,'#bd8d60');
  vessel(c,557,332,.61,-.1*wave(t,1.38));
  for(const [i,x] of [348,605].entries()) {
    oval(c,x,162,37,40,'#8e654b');oval(c,x,162,32,35,'#bb9066');
    at(c,x,176,.21,()=>{if(i===0) lion(c,0,0,1,t,1);else sheep(c,0,0,1.28,t);});
  }
  glow(c,480,282,278,warm,.33);finish(c);
};

const morningStar:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const dawn=after(e,1,12), x=563+39*dawn, y=166-55*dawn;
  orb(c,x,y,9+2*wave(t,2.7),'#fff3d3','#f1ac8e',t);
  rays(c,x,y,warm,t,7,.9,305,.38+.31*dawn);
  for(let i=0;i<25;i++) oval(c,hash(i)*W,36+hash(i+71)*194,1+hash(i+4)*1.4,1.5,
    'rgba(238,218,202,'+(.08+.41*(1-dawn)*(.5+.5*wave(t,1.1,i)))+')');
  glow(c,673,303,270,warm,.44+.3*dawn);
  finish(c);
};

const palaceAid:ScenePainter=(c,t,e)=>{
  room(c,t,640,true);
  arch(c,660,253,205,210,t);
  for(let i=0;i<7;i++){
    const y=254+i*25;
    poly(c,i%2===0?'#977a66':'#72574e',[574-i*66,y,749+i*17,y,755+i*17,y+22,563-i*66,y+22]);
  }
  const k=after(e,1,12);
  const p=kneel(c,293,429,1.42,t,.73-.13*k);
  const q=person(c,lerp(651,465,k),lerp(273,429,k),lerp(.94,1.47,k),host,
    {...walking(t*2,.6*(1-k)),lean:-.29*k,armL:[-1.31,.63+.29*wave(t,1.6)]},t,4,-1);
  if(k>.74) curve(c,'#bd997c',11,q.left[0],q.left[1],402,334,p.right[0],p.right[1]);
  finish(c);
};

const livingFountain:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const enter=after(e,.5,9);
  tree(c,122,411,1.23,t,'#765944','#929966',1,17,1.6);
  tree(c,858,411,1.1,t,'#765944','#879160',1,15,1.5);
  table(c,684,370,257,75);lamp(c,704,342,t,.93);
  person(c,lerp(621,671,enter),414,1.34,companion,{head:-.12,armR:[-1.25,.55+.2*wave(t,1.3)]},t,1);
  person(c,lerp(816,755,enter),429,1.14,traveler,walking(t*2.4,.47),t,4,-1);
  basin(c,343,375,152,t,.84);
  for(let i=0;i<20;i++){
    const k=cycle(t,1.8,i/20),side=i%2===0?1:-1,n=k*116;
    oval(c,343+side*n,367-290*k*(1-k),2.3,4.6,'rgba(219,232,210,.59)',side*.37);
  }
  finish(c);
};

const adoption:ScenePainter=(c,t,e)=>{
  room(c,t,644,false,'clay');duskWindow(c,697,321,t);
  table(c,411,374,464,96);
  const unfold=after(e,1,10), response=.5+.5*wave(t,1.72);
  const p=person(c,355,420,1.36,companion,{sit:.55,lean:.11+.17*response,head:.2*response,
    armR:[-1.21-.46*response,.42+.51*response]},t,3);
  const q=person(c,lerp(725,520,unfold),426,lerp(.77,1.04,unfold),child,{...walking(t*2.6,.52*(1-unfold)),
    head:-.14+.37*response,armL:[-1.03-.43*response,.61+.24*wave(t,1.4)]},t,4,-1);
  if(unfold>.81) curve(c,'#b98767',9,p.right[0],p.right[1],480,324+18*response,q.left[0],q.left[1]);
  at(c,508,341,.55,()=>book(c,0,-26,t,.66*unfold+.17*response));
  lamp(c,687,345,t);
  finish(c);
};

const emblems:ScenePainter=(c,t,e)=>{
  room(c,t,480,true,'blue');
  const k=after(e,1,8);
  for(const [i,x] of [232,480,728].entries()){
    const y=266+8*wave(t,1.2,i);
    oval(c,x,y,90,82,radial(c,x,y-22,6,90,[[0,'#bd9578'],[1,'#58464a']]));
    glow(c,x-12,y-52,96,'#f3c089',.3+.18*wave(t,1.4,i));
    if(i===0) lion(c,x,y+24,.54,t,1);
    else if(i===1) sheep(c,x,y+28,1.46,t,1);
    else {
      blob(c,'#64575a',[x-62,y+25,x-50,y-12,x-12,y-38,x+39,y-6,x+59,y+25]);
      orb(c,x+20,y-16-15*k,16,'#f7e3bd','#edb89a',t);
    }
  }
  lamp(c,478,390,t,1.3);finish(c);
};

const treasure:ScenePainter=(c,t,e)=>{
  hills(c,t);
  poly(c,'#59504d',[0,H,0,236,122,203,213,222,280,172,388,136,602,132,742,190,W,220,W,H]);
  const offer=after(e,1,9), x=340+32*offer;
  arch(c,514,383,154,211,t,.7+.26*offer);
  lamp(c,544,340,t,1.1);
  poly(c,'#907765',[96,421,252,395,642,400,858,435,820,455,145,454]);
  person(c,x,440,1.35,traveler,{kneel:.52-.26*offer,lean:.16,armR:[-1.29,.81+.29*wave(t,1.4)]},t,3);
  motes(c,t,415,136,221,265,warm,26,2,12);
  finish(c);
};

const farCross:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const k=after(e,1,6);
  blob(c,'#333341',[365,349,439,306,593,285,730,299,861,355,902,398,350,399]);
  const glowX=623+14*wave(t,.64);
  glow(c,glowX,220,205,'#e7a878',.38+.22*k);
  for(const [x,y,s] of [[530,326,.78],[625,314,1],[712,331,.65]]){
    if(x===undefined||y===undefined||s===undefined) continue;
    stroke(c,'#382f34',9*s,[x,y,x,y-97*s]);
    stroke(c,'#382f34',7*s,[x-26*s,y-73*s,x+27*s,y-73*s]);
  }
  person(c,242,435,1.31,traveler,{kneel:.34+.32*k,head:-.15+.12*wave(t,1.5)},t,7);
  rain(c,t,'rgba(197,200,210,.29)',63,.28,385,21);finish(c);
};

const waterside:ScenePainter=(c,t,e)=>{
  hills(c,t);
  water(c,t,363,'#3a5063','#9daca5');basin(c,223,375,157,t);
  table(c,683,372,241,73);
  for(const [i,x] of [609,667,724].entries()) vessel(c,x,337,.74+.13*i,.07*wave(t,1,i));
  const k=after(e,1,10);
  person(c,lerp(439,555,k),423,1.3,traveler,{...walking(t*2,.5*(1-k)),armR:[-.98,.71+.36*wave(t,1.53)]},t,3);
  person(c,787,412,1.33,companion,{armL:[-1.2-.32*wave(t,1.6),.58]},t,2,-1);
  oval(c,663+23*wave(t,1.4),350,23,7,'#c29263');
  finish(c);
};

const restWithLamb:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const settle=after(e,1,7);
  tree(c,736,424,1.25,t,'#765743','#81936a',1,9,1.5);
  blob(c,'#949184',[169,423,251,366,343,350,409,389,403,423]);
  person(c,345,426,1.25,traveler,{sit:.79*settle,lean:.14-.24*settle,head:.14*wave(t,1.5),armR:[-1.13,.7+.32*wave(t,1.4)]},t,2);
  sheep(c,lerp(633,479,settle)+17*wave(t,.8),425,1.34,t,4,-1);
  grass(c,t,140,799,440,'#8c976d',23,11,1.37);
  finish(c);
};

const court:ScenePainter=(c,t,e)=>{
  room(c,t,718,true,'olive');
  arch(c,715,331,215,228,t);
  const enter=after(e,1,8);
  for(let i=0;i<4;i++){
    const x=491+i*100;
    person(c,x,409+i*2,.9,companion,{head:.18*wave(t,1.3,i),armR:[-.63,.51+.2*wave(t,1.5,i)]},t,i,-1);
  }
  const noble=person(c,696,386,1.31,host,{armR:[-1.35,.55+.19*wave(t,1.4)],lean:.15*enter},t,8,-1);
  oval(c,noble.head[0],noble.head[1]-25,17,6,'#d2a969');
  person(c,lerp(224,433,enter),422,1.26,{robe:'#a36e72',hair:'#583929',dress:true},
    {...walking(t*2.1,.62*(1-enter)),armL:[-1.1,.49+.24*wave(t,1.57)]},t,2);
  lamp(c,835,348,t);finish(c);
};

const gold:ScenePainter=(c,t,e)=>{
  room(c,t,490,false,'clay');table(c,483,379,584,99);
  lamp(c,702,343,t,1.2);
  const s=after(e,1,7), arm=16*wave(t,1.3), x=lerp(303,439,s);
  stroke(c,'#a58b6c',35,[0,450,210,337,x,283+arm]);
  at(c,x,283+arm,1.4,()=>hand(c,'#c79c79',.15,.87),-1.45);
  for(const [i,px] of [x+35,568].entries()){
    const py=i===0?297+arm:346, w=i===0?27:60;
    poly(c,linear(c,px-w,py,px+w,py+21,[[0,'#856034'],[.52,'#edbf73'],[1,'#a57740']]),
      [px-w,py+w*.28,px-w*.76,py-w*.26,px+w*.71,py-w*.26,px+w,py+w*.28]);
    glow(c,px,py,94,warm,.19+.13*wave(t,1.9,i));
  }
  finish(c);
};

const siblings:ScenePainter=(c,t,e)=>{
  road(c,t,544);
  const here=after(e,1,9);
  tree(c,223,411,1.15,t,'#765443','#808661',1,4,1.3);
  person(c,lerp(458,526,here),423,1.29,{robe:'#a67675',hair:'#694933',dress:true},
    {head:.14*wave(t,1.23),armR:[-1.25,.47+.27*wave(t,1.61)]},t,4);
  person(c,lerp(749,619,here),421,1.38,companion,{...walking(t*2.2,.52*(1-here)),
    lean:-.15*here,armL:[-1.31,.39+.26*wave(t,1.51)]},t,8,-1);
  lamp(c,742,364,t,.76);finish(c);
};

const peace:ScenePainter=(c,t,e)=>{
  hills(c,t);
  for(let i=0;i<6;i++) poly(c,i%2?'#73626a':'#9a776c',[61+i*148,266,129+i*148,224,203+i*148,269,203+i*148,362,68+i*148,362]);
  arch(c,502,383,203,248,t);
  const draw=after(e,1,11);
  person(c,483+67*wave(t,.44),431,1.42,companion,{...walking(t*2,.39),armR:[-1.24,.54+.26*wave(t,1.2)]},t,1);
  for(const [i,x] of [190,331,737].entries()) person(c,lerp(x,x+31*(i<2?1:-1),draw),426,1.14,i===1?traveler:child,
    {head:.16*wave(t,1.3,i),armL:[-.79-.49*draw,.62+.21*wave(t,1.4,i)]},t,i,x>480?-1:1);
  finish(c);
};

const closeTalk:ScenePainter=(c,t,e)=>{
  room(c,t,378,false,'blue');duskWindow(c,713,321,t);
  const lean=after(e,1,7), respond=.5+.5*wave(t,1.56);
  table(c,464,378,345,96);lamp(c,480,345,t,1);
  for(const [i,x] of [278,404,557,659].entries()){
    person(c,x,415,i===0?.87:1.24,i===2?host:i===0?child:i===3?companion:traveler,
      {sit:.61,lean:lerp(0,i<2?.22:-.2,lean)+.13*wave(t,1.7,i),
       head:.16*wave(t,1.8,i),armR:[-.91-.49*respond,.55+.26*wave(t,1.38,i)]},t,i,x>480?-1:1);
  }
  finish(c);
};

const banquet:ScenePainter=(c,t,e)=>{
  room(c,t,504,true,'clay');
  arch(c,511,326,193,226,t);
  const serve=after(e,1,6);
  table(c,520,378,697,93);
  for(const [i,x] of [231,361,491,621,751].entries()){
    person(c,x,399,1.05,i===2?host:i%2===0?traveler:companion,{sit:.71,head:.18*wave(t,1.44,i),
      armR:[-1.06-.46*wave(t,1.43,i),.59+.23*wave(t,1.2,i)]},t,i,x>530?-1:1);
    if(i%2===0) lamp(c,x+29,348,t,.81);
  }
  vessel(c,lerp(763,654,serve),338+12*wave(t,1.45),.93,-.15*serve);
  oval(c,400+19*wave(t,1.56),353,46,9,'#bd8860');
  finish(c);
};

const abundance:ScenePainter=(c,t,e)=>{
  room(c,t,751,false,'olive');
  const pour=after(e,1,7), x=583+38*wave(t,.88),y=234+12*wave(t,1.6);
  table(c,481,379,756,100);
  for(const [i,px] of [236,396,525,657].entries()){
    oval(c,px,351,45,8,'#d0a57f');
    oval(c,px+14,346,24,7,'#966454');
    for(let j=0;j<7;j++) oval(c,px-15+13*hash(j+i),343+6*hash(j+4),5,4,'#b87c62');
  }
  stroke(c,'#ceac86',35,[960,241,732,216,x+28,y]);
  at(c,x+21,y,1.22,()=>hand(c,'#c09273',.16,.69),1.5);
  vessel(c,x,y,1.28,-.53*pour);
  for(let i=0;i<15;i++){
    const k=cycle(t,1,i/15);
    stroke(c,'rgba(193,108,88,.78)',1.9,[x-29-k*(x-554),y+20+k*91,x-30-k*(x-554),y+24+k*94]);
  }
  lamp(c,369,310,t,1.6);finish(c);
};

const sharedLight:ScenePainter=(c,t,e)=>{
  room(c,t,482,true,'blue');
  const k=after(e,1,13);
  glow(c,480,114,317,'#ffe1aa',.49+.25*k);
  rays(c,481,111,warm,t,9,1.2,445,.45*k);
  for(const [i,x] of [274,394,551,681].entries()) {
    const y=426;
    person(c,lerp(x,x+39*(i<2?1:-1),k),y,1.17,i===2?host:i===1?traveler:companion,
      {head:-.24+.25*wave(t,1.36,i),armR:[-1.1-.4*wave(t,1.38,i),.65]},t,i,x>480?-1:1);
    lamp(c,x+23*wave(t,1.38,i),y-107-12*wave(t,1.42,i),t,.69+.23*k);
  }
  finish(c);
};

export const paintExcellencyFGHI: Readonly<Record<number, ScenePainter>> = {
  253:names, 257:morningStar, 259:emblems, 262:root, 266:strength, 271:shelter, 272:treasure, 275:lionLamb, 281:unclench, 283:farCross, 285:twinLights, 290:support, 294:vine, 298:cord,
  301:waterside, 303:freePitcher, 306:covenant, 310:yoke, 315:restWithLamb, 317:knock, 322:freeWater, 326:guard,
  329:closeSeat, 333:court, 335:cup, 339:gold, 340:palaceAid, 344:samePace, 348:siblings, 349:oneHome, 352:peace, 353:unguarded, 358:reflection, 361:bench,
  365:threshold, 369:closeTalk, 370:supper, 375:harvest, 379:welcome, 384:banquet, 385:livingFountain, 389:canopy, 391:abundance, 393:familyCircle, 395:adoption, 397:lamps, 404:sharedLight, 409:ascent, 413:household,
};
