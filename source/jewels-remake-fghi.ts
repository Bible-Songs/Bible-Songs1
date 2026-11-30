import {after, at, blob, cross, curve, cycle, flame, glow, hand, hash, lerp, linear, oval, person,
  pointAt, poly, radial, stroke, walking, wave} from './love-kit';
import type {C, Look, ScenePainter} from './love-kit';

const light = '#ffda98';
const skin = '#ab7a5c';
const coat = '#4c5a6e';
const pilgrim: Look = {robe:coat,hair:'#3e2c25',sash:'#89654f'};
const elder: Look = {robe:'#665445',hair:'#705748',sash:'#9f7955',beard:true,old:true};
const hostess: Look = {robe:'#8e665d',hair:'#452e27',dress:true,sash:'#9e7a58'};

type StoneTone = readonly [dark:string, body:string, flash:string];
const sapphire:StoneTone=['#172942','#446a9b','#b6e6ea'];
const glass:StoneTone=['#344b54','#62908d','#ccd5c2'];
const garnet:StoneTone=['#40272d','#995a5f','#e2a3a0'];

function gem(c:C,x:number,y:number,r:number,t:number,tone:StoneTone,turn=0) {
  const [dark,middle,bright]=tone;
  at(c,x,y,r/31,()=>{
    const illuminated=.5+.5*wave(t,1.9);
    oval(c,0,24,34,9,'rgba(23,18,27,.45)');
    poly(c,linear(c,-30,-15,27,16,[[0,bright],[.32,middle],[1,dark]]),[-30,-12,-16,-29,15,-29,29,-14,31,4,13,28,-11,29,-32,7]);
    poly(c,middle,[-15,-16,13,-16,20,-3,10,13,-11,14,-20,-2]);
    poly(c,bright,[-30,-12,-16,-29,-15,-16,-20,-2]);
    poly(c,dark,[20,-3,31,4,13,28,10,13]);
    poly(c,'rgba(251,247,224,'+(.16+.39*illuminated)+')',[13,-16,15,-29,29,-14,20,-3]);
    stroke(c,'rgba(250,244,219,.4)',1.1,[-16,-29,-15,-16,13,-16,20,-3,10,13,-11,14,-20,-2,-15,-16]);
  },turn);
}

function plainStone(c:C,x:number,y:number,r:number,t:number,turn=0) {
  at(c,x,y,r/39,()=>{
    const chalk=radial(c,-15,-13,3,57,[[0,'#c6a58c'],[.57,'#81786d'],[1,'#524b48']]);
    blob(c,chalk,[-37,7,-24,-19,4,-24,28,-10,37,4,22,20,-18,20]);
    for(let i=0;i<20;i++){
      const px=(hash(i+12)-.5)*58,py=(hash(i+21)-.5)*26;
      oval(c,px,py,1.6+hash(i)*2,1.1,'rgba(95,76,69,.43)');
    }
    curve(c,'rgba(212,190,157,.68)',1.7,-29,6,-10,-13,19,-12+2*wave(t,2));
  },turn);
}

function arm(c:C,x:number,y:number,s:number,angle:number,reach:number,curl:number,cloth=coat) {
  at(c,x,y,s,()=>{
    poly(c,linear(c,-150,-25,-150,25,[[0,'#34323e'],[.4,cloth],[1,'#27232d']]),[-180,-31,-76,-24,-8,-14,-8,17,-84,28,-180,41]);
    stroke(c,'rgba(194,169,147,.38)',2,[-172,-23,-65,-15,-12,-10]);
    stroke(c,'#9c8069',4,[-10,-14,-10,14]);
    hand(c,skin,reach,curl,true);
  },angle);
}

function lamp(c:C,x:number,y:number,t:number,s:number) {
  at(c,x,y,s,()=>{
    const shimmer=.51+.14*wave(t,4)+.11*wave(t,6.1,.4);
    glow(c,0,-21,108,light,shimmer);
    oval(c,0,0,25,6,'#77563d');
    oval(c,0,-4,22,8,'#b68757');
    curve(c,'#bb8856',3,14,-7,32,-16,27,-2);
    stroke(c,'#72523b',3,[-7,1,0,-12]);
    flame(c,0,-9,16,t);
  });
}

function openBook(c:C,x:number,y:number,s:number,turn:number) {
  at(c,x,y,s,()=>{
    poly(c,'#5f443a',[-103,-19,0,-2,103,-19,101,26,0,43,-101,27]);
    for(const side of [-1,1]){
      poly(c,'#d9c19b',[0,-6,side*98,-22,side*98,21,0,37]);
      for(let i=0;i<5;i++) curve(c,'rgba(111,80,65,.47)',1.3,side*13,-1+7*i,side*61,-8+7*i,side*87,-13+7*i);
    }
    const fold=99*Math.cos(Math.PI*turn),lift=32*Math.sin(Math.PI*turn);
    blob(c,linear(c,0,-25,fold,20,[[0,'#e3cca7'],[1,'#d5b68e']]),[0,-6,fold*.59,-17-lift,fold,-22-lift,fold,18-lift,0,37]);
    stroke(c,'rgba(254,227,180,.58)',1.7,[0,-5,fold*.57,-17-lift,fold,-22-lift]);
  });
}

function glints(c:C,x:number,y:number,rx:number,ry:number,t:number,blue=false) {
  for(let i=0;i<12;i++){
    const progress=cycle(t,3.2,i/12);
    const px=x+rx*(hash(i+57)-.5)*2,py=y+ry*(hash(i+36)-.5)*2;
    const shine=Math.pow(Math.sin(Math.PI*progress),7), len=3+13*shine;
    const tone=blue?'rgba(173,220,230,':'rgba(255,217,163,';
    stroke(c,tone+(.48*shine)+')',1.5,[px-len,py,px+len,py]);
    stroke(c,tone+(.46*shine)+')',1.2,[px,py-len*.58,px,py+len*.58]);
  }
}

function crown(c:C,x:number,y:number,s:number,t:number) {
  at(c,x,y,s,()=>{
    oval(c,0,49,133,30,'rgba(34,27,36,.42)');
    const metal=linear(c,-126,-49,116,50,[[0,'#886040'],[.31,'#e2b66f'],[.68,'#b3854a'],[1,'#78553c']]);
    poly(c,metal,[-107,34,-134,-40,-78,-20,-66,-65,-31,-31,0,-82,32,-33,66,-64,80,-18,134,-40,107,34,88,58,-88,58]);
    curve(c,'#e5ba72',8,-100,37,0,65,100,37);
    curve(c,'#765a44',5,-106,19,0,40,106,19);
    for(const [i,xx] of [-76,-38,0,38,76].entries()){
      gem(c,xx,38+11*(1-Math.abs(xx)/76),i===2?15:11,t+i, i%2===0?sapphire:garnet,xx*.002);
    }
    glints(c,0,3,113,53,t);
  });
}

function waterLines(c:C,x:number,y:number,span:number,t:number) {
  for(let i=0;i<21;i++){
    const k=cycle(t,5.5+hash(i)*2,i/21);
    const xx=x+(hash(i+7)-.5)*span*.7+81*k;
    const yy=y+(hash(i+23)-.5)*79+21*k;
    const strength=.17*Math.sin(k*Math.PI);
    curve(c,'rgba(230,224,188,'+strength+')',1.5,xx-24,yy,xx-2,yy-3,xx+27+20*k,yy+2);
  }
}

const collection:ScenePainter=(c,t,e)=>{
  const up=after(e,1,6), hover=.5+.5*wave(t,.91);
  const top=lerp(430,299,up);
  oval(c,486,486,243,51,'rgba(32,23,27,.5)');
  poly(c,linear(c,0,415,0,501,[[0,'#443239'],[.55,'#75503e'],[1,'#503636']]),[276,394,701,394,723,488,255,488]);
  poly(c,linear(c,0,top,0,410,[[0,'#a58062'],[.31,'#59423d'],[1,'#372b37']]),[277,404,701,404,664,top,305,top]);
  stroke(c,'#a47c59',4,[305,top,664,top,701,401]);
  poly(c,linear(c,0,402,0,475,[[0,'#212a3c'],[1,'#45445a']]),[293,408,681,408,704,469,272,469]);
  for(const [i,x] of [346,417,485,552,622].entries()){
    const yy=438+8*Math.abs(i-2);
    oval(c,x,yy,26,10,'#625266');
    gem(c,x,yy,18+3*(i%2),t+i,i%2===0?sapphire:garnet,.12*wave(t,.7,i));
  }
  arm(c,761-28*up,top+43+6*hover,1.28,2.94,.13,.67,'#675140');
  arm(c,258+19*hover,445-9*hover,1.12,-.17,.31,.62);
  const k=after(e,13,10);
  if(k>0){
    c.save();c.globalAlpha=k;
    openBook(c,677,511,.73,.5+.38*wave(t,.77));
    lamp(c,794,479,t,.83);
    c.restore();
  }
};

const compare:ScenePainter=(c,t,e)=>{
  const examine=after(e,1,5), sweep=.5+.5*wave(t,1.26);
  const leftX=lerp(276,367,examine)+16*sweep, rightX=lerp(692,586,examine)-16*sweep;
  const leftY=356-38*sweep,rightY=321+39*sweep;
  glow(c,480,282,244,light,.28+.09*sweep);
  const reflection=linear(c,leftX,leftY,leftX-35,561,[[0,'rgba(171,186,176,.44)'],[1,'rgba(171,186,176,0)']]);
  poly(c,reflection,[leftX-7,leftY,leftX+7,leftY,leftX+116*sweep,518,leftX-124,562]);
  const blueRay=linear(c,rightX,rightY,rightX+17,535,[[0,'rgba(130,188,223,.45)'],[1,'rgba(130,188,223,0)']]);
  poly(c,blueRay,[rightX-9,rightY,rightX+12,rightY,rightX+68-106*sweep,515,rightX+27-111*sweep,537]);
  arm(c,leftX-83,leftY+16,1.65,-.24,.07,.7);
  arm(c,rightX+79,rightY+31,1.65,3.25,.06,.7,'#786254');
  gem(c,leftX,leftY,44,t,glass,.42*wave(t,1.23));
  gem(c,rightX,rightY,46,t,sapphire,-.5*wave(t,1.31,.5));
  glints(c,rightX,rightY,44,26,t,true);
};

const prayer:ScenePainter=(c,t,e)=>{
  const quiet=after(e,.8,7);
  const breath=.5+.5*wave(t,1.36);
  const px=405,py=585;
  oval(c,px,py+4,106,17,'rgba(18,17,25,.43)');
  const p=person(c,px,py,1.54,pilgrim,{sit:.49,kneel:.26,lean:.21-.31*quiet+.09*breath,
    head:lerp(.43,.15,quiet)+.08*breath,armL:[-1.09-.46*quiet,.86+.32*breath],armR:[-.89-.55*quiet,.71+.33*breath]},t,2);
  at(c,p.left[0],p.left[1],.61,()=>hand(c,skin,.15,.8-.53*quiet),-.8+.35*breath,true);
  at(c,p.right[0],p.right[1],.67,()=>hand(c,skin,.15,.8-.53*quiet),-.43+.28*breath);
  lamp(c,642,478,t,1.1);
  glow(c,485,309,156,light,.23+.09*breath);
};

const safety:ScenePainter=(c,t,e)=>{
  const place=after(e,.8,7), withdraw=after(e,8,4), pulse=.5+.5*wave(t,1.61);
  const x=479,y=413;
  oval(c,x,y+67,195,51,'rgba(22,20,32,.62)');
  oval(c,x,y+39,163,59,radial(c,x-47,y+17,10,190,[[0,'#ba8252'],[1,'#4c3736']]));
  oval(c,x,y+16,118,47,linear(c,0,y-31,0,y+46,[[0,'#dcc38d'],[.6,'#a16c42'],[1,'#604139']]));
  oval(c,x,y+6,69,35,'#4a3542');
  oval(c,x,y+8,52,27,'#272936');
  const gx=lerp(633,479,place),gy=lerp(239,409,place)+3*pulse*(1-place);
  const wristX=gx+105+249*withdraw,wristY=gy-19-125*withdraw;
  arm(c,wristX,wristY,1.61,3.21,.13,.73,'#675343');
  stroke(c,'#d2b79a',5,[wristX-54,wristY-11,gx+13+159*withdraw,gy-7-89*withdraw]);
  stroke(c,'#8f7a73',3,[wristX-54,wristY-2,gx+13+159*withdraw,gy+8-89*withdraw]);
  const inspecting=1-withdraw;
  gem(c,gx,gy,49,t,sapphire,.26*wave(t,1.1)*(1-place));
  const sweepX=x-36+72*pulse;
  c.save();c.beginPath();c.ellipse(x,y+11,110,43,0,0,Math.PI*2);c.clip();
  const sweep=linear(c,sweepX-29,y,sweepX+29,y,[[0,'rgba(255,217,165,0)'],[.5,'rgba(255,225,172,.39)'],[1,'rgba(255,217,165,0)']]);
  c.fillStyle=sweep;c.fillRect(x-118,y-26,236,80);c.restore();
  curve(c,'rgba(231,212,184,.66)',2.4,gx-34+15*pulse,gy-17,gx-4+27*pulse,gy-22,gx+31,gy+4);
  if(inspecting<.02) glow(c,x+18*pulse,y-10,78,'#b3d5e6',.17+.3*pulse);
  for(const [i,px] of [x-57,x+56].entries()){
    curve(c,'#ae7c4e',8,px,y+22,px+11*(i===0?1:-1),y-9,px+21*(i===0?1:-1)*place,y-18);
    oval(c,px+21*(i===0?1:-1)*place,y-18,6,6,'#e1b77a');
  }
  glints(c,x,y,52,34,t,true);
};

const communion:ScenePainter=(c,t,e)=>{
  const arrive=after(e,2,15), k=.5+.5*wave(t,1.47);
  glow(c,505,239,291,light,.35+.14*wave(t,1));
  c.save();c.globalAlpha=.58-.25*arrive;
  crown(c,501,240,lerp(.91,.64,arrive),t);
  c.restore();
  for(const [i,start] of [188,329,648,783].entries()){
    const side=i<2?1:-1, walkIn=after(e,1+i*1.4,11), x=start+side*89*walkIn;
    const y=557-10*walkIn;
    person(c,x,y,1.05+hash(i)*.23,i===1?pilgrim:i%2===0?hostess:elder,
      {...walking(t*2.1+i,.48*(1-walkIn)),lean:.13*k*walkIn,head:.24*wave(t,1.23,i),
        armR:[-.69-.58*walkIn,.66+.26*wave(t,1.37,i)]},t,i+3,side);
  }
  lamp(c,496,516,t,1.12);
  for(const [i,px] of [365,436,553,618].entries()) lamp(c,px,526,t+i,.57);
};

const doubt:ScenePainter=(c,t,e)=>{
  const ponder=after(e,2,9), turn=.5+.5*wave(t,1.46);
  person(c,276,555,1.54,pilgrim,{kneel:.55,lean:.19-.22*ponder,
    head:lerp(.48,-.24,ponder)+.14*turn},t,4);
  const y=463-55*ponder+12*wave(t,1.23);
  const x=518+19*turn-21*ponder;
  oval(c,563,512,151,37,'rgba(40,29,28,.19)');
  arm(c,x-107,y+42,1.82,-.41-.21*ponder,.03,.7);
  plainStone(c,x,y,44,t,.58*wave(t,1.4));
  curve(c,'rgba(249,218,179,.42)',1.8,x-24,y-15,x-6,y-21,x+16,y-17);
};

const jordan:ScenePainter=(c,t,e)=>{
  const reveal=after(e,.8,8), flow=.5+.5*wave(t,1.49);
  waterLines(c,477,497,330,t);
  for(const [i,x] of [306,411,535,633].entries()){
    const y=536+15*wave(i,1.6),r=27+hash(i+42)*14;
    plainStone(c,x,y,r,t,.12*wave(i,1.4));
    const current=cycle(t,2.7,i*.23);
    curve(c,'rgba(246,224,185,'+(.42*Math.sin(current*Math.PI))+')',2,
      x-r-22,y+8,x+9,y+30+current*13,x+r+24,y+9);
    if(i===1||i===3) glow(c,x,y-11,r*1.7,'#a6d5d5',.1+.23*flow*reveal);
  }
  const hx=lerp(653,522,reveal)+16*flow,hy=496+8*flow;
  stroke(c,'#313a4a',35,[972,300,hx+269,hy-120,hx+194,hy-86]);
  stroke(c,coat,28,[972,297,hx+269,hy-124,hx+194,hy-90]);
  pointAt(c,hx,hy,1.3,2.72,coat,skin,true);
};

const calvary:ScenePainter=(c,t,e)=>{
  const place=after(e,1,6), look=after(e,4,10);
  const x=632,y=505-89*(1-place);
  cross(c,722,344,.82,t,.24,'#473837');
  waterLines(c,481,579,339,t);
  const body=person(c,345,561,1.68,pilgrim,{kneel:.56-.37*look,lean:lerp(.3,-.04,look),
    head:lerp(.5,-.21,look),armR:[-.95,.89+.26*wave(t,1.37)]},t,3);
  const hem=11*wave(t,2);
  blob(c,'rgba(68,73,88,.83)',[body.head[0]-16,body.head[1]+31,300,425,269+hem,501,316,487,344,424]);
  if(look<1){
    c.save();c.globalAlpha=1-look;
    arm(c,x-123-67*look,y+22+81*look,1.6,-.22,.05,.79-.43*place);
    c.restore();
  }
  plainStone(c,x,y,39,t,.26*(1-place));
  glow(c,710,264,182,light,.2+.09*wave(t,1.11));
};

const welcome:ScenePainter=(c,t,e)=>{
  const entry=after(e,1,12), join=after(e,9,7);
  const gesture=.5+.5*wave(t,1.38);
  glow(c,559,400,231,light,.27+.08*gesture);
  const guest=person(c,lerp(240,395,entry),612-24*entry,1.31,pilgrim,
    {...walking(t*2.3,.51*(1-entry)),sit:.55*join,lean:.12*gesture,
      head:.18*wave(t,1.33),armR:[-.84-.4*join,.56+.34*gesture]},t,6);
  person(c,651,583,1.34,elder,{sit:.59,lean:-.19*gesture,head:.12*wave(t,1.28),armR:[-1.17-.44*gesture,.62]},t,2,-1);
  // No stool here: the hostess stands so her dress reaches her feet.
  person(c,721,595,1.23,hostess,{lean:-.13*gesture,armL:[-1.24,.78+.29*wave(t,1.4,2)]},t,4,-1);
  person(c,495,622,1.13,elder,{sit:.52,lean:.11*gesture,head:.12*wave(t,1.46)},t,6);
  if(join>.27){
    const x=lerp(guest.right[0]+48,546,join);
    openBook(c,x,482,.68,.45+.34*gesture);
  }
  lamp(c,603,465,t,.88);
  plainStone(c,516,503,10,t);
};

export const jewelsFGHI: Readonly<Record<number,ScenePainter>> = {
  23:collection,24:compare,25:prayer,26:safety,27:communion,28:doubt,29:jordan,30:calvary,31:welcome,
};

