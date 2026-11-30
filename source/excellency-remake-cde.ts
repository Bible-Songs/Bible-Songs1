import {
  W, H, TAU, after, alpha, at, bird, blob, cloud, cross, cycle, finish, flame, glow, grass,
  ground, hash, haze, lerp, linear, motes, oval, person, poly, rain, rays, ridge, sheep, sky,
  stroke, tree, walking, wave,
} from './love-kit';
import type {C, Look, ScenePainter} from './love-kit';

const lightRobe: Look = {robe:'#cbb785',hair:'#3e3029',beard:true,light:-1};
const traveler: Look = {robe:'#476575',hood:'#344957',light:1};
const scholar: Look = {robe:'#73604a',beard:true,old:true,light:-1};
const witness: Look = {robe:'#774c44',hood:'#49374b',light:1};
const gold = '#ffce77';

function hills(c:C,t:number,night=false){
  sky(c,night?'#171c3b':'#384465',night?'#794851':'#b6715c',night?'#ce7754':'#eed7a5',380);
  ridge(c,285,29,210,5,'#6d627a');
  haze(c,294,110,'#eed3a0',t,.15);
  ridge(c,347,37,175,3,night?'#3e303b':'#574b4d');
  ground(c,347,night?'#1e2229':'#39342b',night?'#46343c':'#85694f');
}
function room(c:C,x:number,t:number,temple=false){
  const wall=temple?'#5b493e':'#473325';
  c.fillStyle=linear(c,0,0,W,H,[[0,'#191b22'],[.65,wall],[1,'#231d23']]);
  c.fillRect(0,0,W,H);
  for(let row=0;row<7;row++){
    const y=42+row*46;
    stroke(c,'#392e2d',2,[0,y,W,y]);
    for(let col=0;col<11;col++){
      const left=(col*99+row*49)%W;
      stroke(c,alpha('#241c20',.55),1,[left,y,left,y+45]);
    }
  }
  ground(c,357,'#211b1d','#604d3f');
  for(let i=-4;i<=4;i++)stroke(c,alpha('#211a1c',.4),2,[480+i*52,357,480+i*175,H]);
  oval(c,x,357,172,18,alpha(gold,.2));
  glow(c,x,278,220,gold,.38+.04*wave(t,.8));
}
function arch(c:C,x:number,y:number,r:number,fill:string|CanvasGradient){
  c.fillStyle=fill;
  c.beginPath();
  c.moveTo(x-r,y+145);
  c.lineTo(x-r,y);
  c.arc(x,y,r,Math.PI,0);
  c.lineTo(x+r,y+145);
  c.closePath();
  c.fill();
}
function parchment(c:C,x:number,y:number,w:number,h:number,t:number,tear=0){
  for(const side of [-1,1]){
    c.save();
    c.translate(x+side*tear*42,y+tear*(side+1)*10);
    c.rotate(side*(.022*wave(t,.9)+tear*.13));
    poly(c,linear(c,0,-h/2,0,h/2,[[0,'#efce8e'],[1,'#ae7b53']]),[0,-h/2,side*w/2,-h/2-7,side*w/2,h/2,0,h/2+side*6]);
    for(let i=0;i<5;i++){
      const yy=(i-2)*h*.14;
      stroke(c,alpha('#5f413b',.7),1,[side*8,yy,side*w*.39,yy+1.5*wave(t,.7,i)]);
    }
    c.restore();
  }
}
function cloth(c:C,x:number,y:number,w:number,h:number,t:number,fill:string){
  c.beginPath();
  c.moveTo(x,y);
  c.lineTo(x+w,y+2);
  for(let i=10;i>=0;i--){
    const q=i/10;
    c.lineTo(x+q*w,y+h+6*wave(t,1.5,i*.7)*q);
  }
  c.closePath();
  c.fillStyle=linear(c,x,y,x+w,y+h,[[0,fill],[.5,'#cfaa7d'],[1,fill]]);
  c.fill();
}
function throne(c:C,t:number,x:number,y:number,s=1){
  at(c,x,y,s,()=>{
    rays(c,0,-170,gold,t,9,1.25,330,.8);
    for(let step=3;step>=0;step--){
      const z=21*step;
      poly(c,linear(c,0,z,0,z+22,[[0,'#e1b77d'],[1,'#765144']]),[-85-z,z,85+z,z,105+z,z+21,-105-z,z+21]);
    }
    arch(c,0,-155,65,'#9e744e');
    arch(c,0,-153,55,linear(c,-48,-130,45,20,[[0,'#542f49'],[.5,'#976043'],[1,'#4e3543']]));
    for(const side of [-1,1]){
      stroke(c,'#d6ad73',5,[side*50,-146,side*50,-16]);
      oval(c,side*68,-38,13,11,'#c69a66');
    }
    poly(c,'#d7a569',[-67,-37,67,-37,55,-10,-55,-10]);
  });
}
const incarnation:ScenePainter=(c,t,e)=>{
  room(c,580,t);
  arch(c,557,116,57,'#bd956c');
  arch(c,557,116,49,'#64717a');
  const width=lerp(168,60,after(e,0,8));
  poly(c,linear(c,560,155,516,432,[[0,alpha('#fff5c8',.45)],[1,alpha(gold,.06)]]),
    [555-width*.18,138,558+width*.18,140,617+width,432,491-width,432]);
  const unfold=after(e,1,8),base=641-25*unfold;
  const pose={lean:.09+.085*wave(t,.64),armR:[-.65-.45*unfold,1.2] as const,armL:[-.4-.2*unfold,.62] as const};
  person(c,395,434,.94,witness,pose,t,2);
  poly(c,'#76543c',[511,350,719,350,692,414,538,414]);
  stroke(c,'#a4774f',9,[509,347,721,347]);
  stroke(c,'#795133',7,[537,413,524,440,714,440,694,414]);
  cloth(c,base-100*unfold,332,96+58*unfold,26,t,'#997151');
  glow(c,582,347,100,'#ffdc93',.25);
  motes(c,t,475,110,270,322,'#ffebbc',18,1.8,6);
  finish(c);
};
const manger:ScenePainter=(c,t,e)=>{
  room(c,693,t);
  arch(c,730,176,91,'#161827');
  const shadow=after(e,3,17);
  c.save();
  c.beginPath();
  c.rect(640,120,180,195);
  c.clip();
  const shadowX=694+118*shadow;
  blob(c,alpha('#281c2b',.9-.65*shadow),[shadowX-45,285,shadowX-45,244,shadowX-30,211,shadowX,201,shadowX+50,220,shadowX+31,292]);
  oval(c,shadowX-30,223,29,31,alpha('#281c2b',.83-.58*shadow));
  c.restore();
  const rock=9*wave(t,1.6);
  person(c,337,440,.98,witness,{kneel:.85,lean:.33+.085*wave(t,1.6),armR:[-.95-.18*wave(t,1.6),1.01]},t,1);
  at(c,492,365,1,()=>{
    poly(c,'#7b5334',[-98,-18,102,-18,70,46,-61,46]);
    oval(c,0,0,90,16,'#32272a');
    for(let i=0;i<21;i++)stroke(c,'#bc8d56',1.2,[-86+i*8,10,-64+i*6,25]);
    at(c,7,0,1,()=>{
      oval(c,25,-10,38,13,linear(c,0,-15,0,14,[[0,'#ffe4b9'],[1,'#be8c61']]));
      oval(c,-12,-14,13,13,'#d8a683');
      curveSwaddle(c);
    },rock*.014);
    stroke(c,'#765336',8,[-52,42,36,80,66,42]);
  });
  flame(c,211,307,8,t,2);
  glow(c,472,351,128,gold,.41+.04*wave(t,1.6));
  finish(c);
};
function curveSwaddle(c:C){
  stroke(c,'#bb926b',1.7,[2,-20,39,-3,61,-6]);
  stroke(c,'#b88960',1.5,[21,-21,50,-12]);
}
const gifts:ScenePainter=(c,t,e)=>{
  room(c,496,t);
  const reveal=after(e,0,8);
  arch(c,475,168,141,linear(c,475,15,475,340,[[0,'#ffe4a8'],[1,'#785349']]));
  person(c,488,382,.67,witness,{sit:.88,armL:[-.7,1.18]},t,1);
  const items=['#dcb166','#c78052','#e3c093'];
  for(let i=0;i<3;i++){
    const x=240+i*212+5*wave(t,1.2,i);
    const bow=after(e,i*2,5);
    const p=person(c,x,438,.81,i===1?traveler:scholar,
      {kneel:bow,head:.25+.2*bow+.06*wave(t,.8,i),lean:.1+.22*bow+.04*wave(t,1.2,i),armR:[-.6-.35*bow-.2*wave(t,1.2,i),.8]},t,i,x>480?-1:1);
    const [hx,hy]=p.right;
    const color=items[i]??gold;
    poly(c,color,[hx-22,hy-5,hx+16,hy-5,hx+21,hy+17,hx-19,hy+17]);
    stroke(c,'#98633d',4,[hx-23,hy-5,hx+19,hy-5-7*bow-5*wave(t,1.4,i)]);
    glow(c,hx,hy,42,color,.24+.09*wave(t,1.2,i));
  }
  cloth(c,95-220*reveal,-7,327,108,t,'#714b46');
  cloth(c,565+220*reveal,-7,315,104,t,'#714b46');
  motes(c,t,310,95,335,307,'#f8dcb0',18,1.7,5);
  finish(c);
};
const temple:ScenePainter=(c,t,e)=>{
  room(c,494,t,true);
  for(const x of [180,374,578,774])poly(c,linear(c,x,0,x+32,0,[[0,'#726659'],[.7,'#c3ab82'],[1,'#7b5e4b']]),[x,19,x+31,19,x+42,349,x-7,349]);
  const lift=after(e,2,4);
  person(c,487,406,.96,{robe:'#b79c69',child:true},{head:.09*wave(t,1.2),armR:[-1.18-.48*wave(t,1.35),.74],armL:[-.4,.4]},t,0);
  person(c,359,418,.78,scholar,{sit:1,lean:.14+.2*lift+.095*wave(t,1),armR:[-.4,.4]},t,1);
  person(c,626,420,.76,scholar,{sit:1,lean:.09+.14*lift+.04*wave(t,1.2),armR:[-.83,.61]},t,2,-1);
  oval(c,498,380,154,31,'#775942');
  at(c,505,370,1,()=>parchment(c,0,0,154,65,t),.105*wave(t,1.6));
  glow(c,502,327,146,'#f8ce84',.35+.07*wave(t,.86));
  finish(c);
};
const reproach:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const step=after(e,0,8);
  const x=750-110*step;
  arch(c,x,207,100,'#4f3a36');
  arch(c,x,207,82,'#322a2c');
  for(let i=0;i<5;i++){
    const stride=cycle(t,3.4,i*.2);
    const p=person(c,86+i*64+32*stride,423+i%2*34,.82+i%2*.06,i%2?scholar:witness,
      {lean:.15+.11*step,head:.18*wave(t,1.3,i),armR:[-.8-.3*wave(t,1.5,i),.45]},t,i);
    glow(c,p.right[0]-3,p.right[1],36,'#e6a76f',.15);
  }
  person(c,571,426,1.03,lightRobe,{lean:.06+.03*wave(t,.72),armR:[-.84-.24*after(e,3,7),.57],armL:[-.59,.8]},t,2,-1);
  haze(c,356,71,'#ffd4a1',t,.2);
  finish(c);
};
const healing:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const rise=after(e,1,11),steady=wave(t,1.2);
  tree(c,125,411,.97,t,'#4c3f38','#5a6439',1,2);
  grass(c,t,0,W,H,'#5c6537',18,4);
  person(c,332,423,.93,lightRobe,{lean:.12,armR:[-1.03,.37+.2*rise]},t,1);
  const healed=person(c,500+48*rise,424,.92,traveler,{kneel:.95*(1-rise),lean:.38*(1-rise)+.03*steady,head:.33*(1-rise),armR:[-.78-.28*rise,.72]},t,2);
  stroke(c,'#6b4b33',7,[445,423,474-31*rise,330+82*rise]);
  person(c,650,431,.9,witness,{lean:.16+.1*rise,armR:[-.73-.4*rise,.62]},t,4,-1);
  glow(c,healed.head[0]+7,healed.head[1],81,'#ffe2a8',.23+.26*rise);
  person(c,736,446,.88,{robe:'#9a7853',child:true},{armR:[-.74,.7],lean:.06+.04*steady},t,3,-1);
  finish(c);
};
const storm:ScenePainter=(c,t,e)=>{
  const peace=after(e,4,21);
  hills(c,t,true);
  cloud(c,173,71,1.4,'#614d70','#2c3048',t,4,17);
  cloud(c,720,80,1.7,'#80606e','#3a344d',t,3,10);
  const horizon=293;
  c.fillStyle=linear(c,0,horizon,0,H,[[0,'#485768'],[1,'#1f3445']]);
  c.fillRect(0,horizon,W,H-horizon);
  for(let row=0;row<6;row++){
    const y=308+row*29;
    c.beginPath();c.moveTo(0,y);
    for(let x=0;x<=W;x+=12)c.lineTo(x,y+wave(t*(1.5-.7*peace),1,x*.013+row*.55)*(23-19*peace)*(.4+row*.12));
    c.lineTo(W,H);c.lineTo(0,H);c.closePath();
    c.fillStyle=linear(c,0,y-10,0,y+45,[[0,row%2?'#5d7283':'#4b6175'],[1,'#243748']]);c.fill();
  }
  at(c,480,350+11*wave(t,1.4)*(1-peace),1,()=>{
    blob(c,linear(c,0,-15,0,48,[[0,'#b17f56'],[1,'#4a3638']]),[-210,-11,197,-16,146,40,-150,44]);
    stroke(c,'#d4a372',5,[-207,-12,192,-16]);
    stroke(c,'#6f5144',6,[9,-14,9,-210]);
    const sail=lerp(135,38,peace);
    blob(c,linear(c,-110,-205,0,-42,[[0,'#ead5b0'],[1,'#a48977']]),[3,-203,-sail,-66+8*wave(t,1.5),3,-42]);
    person(c,95,-16,.83,lightRobe,{armR:[-1.42,.5],lean:.04*wave(t,1.4)},t,0);
    person(c,-99,-10,.67,traveler,{kneel:.65*(1-peace),armR:[-.4,.6]},t,5);
    person(c,150,-13,.6,scholar,{kneel:.8*(1-peace),armL:[-.6,.6]},t,7,-1);
  },.15*(1-peace)*wave(t,1.4)+.024*wave(t,1.1));
  c.save();c.globalAlpha=1-peace;rain(c,t,'#d9e4f0',68,.35,630,19);c.restore();
  glow(c,757,219,226,'#ffe4ae',.48*peace);
  finish(c,'#a3bbce',.08);
};
const mountain:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const radiance=after(e,1,12);
  const summit=[190,367,373,314,481,266,607,296,774,378,960,455,0,455];
  poly(c,'#51445b',summit);
  glow(c,485,186,255,gold,.24+.63*radiance);
  rays(c,485,183,'#fff1c1',t,10,1.28,445,.3+.65*radiance);
  person(c,485,271,.95,{robe:'#fff2c8',light:1},{armR:[-.72,.42],armL:[-.72,.42],lean:.03*wave(t,.72)},t,0);
  for(let i=0;i<3;i++){
    const x=245+i*225;
    person(c,x,427-i%2*40,.9,i%2?scholar:traveler,{kneel:.25+.7*radiance,head:.16+.36*radiance,lean:.18+.15*radiance,armR:[-1.18,1.32]},t,i,x>485?-1:1);
  }
  haze(c,296,78,'#f3d1a7',t,.27);
  motes(c,t,230,50,500,340,'#fff8d3',21,2,9);
  finish(c);
};

function lambHill(c:C,t:number,e:number,scene:'approach'|'eclipse'|'mercy'|'path'){
  const timing=after(e,1,14),dark=scene==='eclipse',approach=scene==='approach';
  hills(c,t,dark||approach);
  cloud(c,175,95,1.4,'#8b737e','#4a415a',t,2,13);
  cloud(c,727,76,1.6,'#94697a','#4c3c53',t,5,14);
  const x=scene==='mercy'?718:scene==='path'?230:505;
  glow(c,x,182,235,gold,.34+timing*.38);
  ridge(c,369,71,184,11,'#40313b');
  poly(c,'#49343b',[x-198,384,x-90,302,x,266,x+103,311,x+193,393]);
  if(scene==='path'){
    poly(c,linear(c,x,275,575,H,[[0,'#dcb075'],[1,'#866846']]),[x-14,282,x+11,281,x+89,373,680,H,485,H,x+57,381]);
  }
  cross(c,x,277,.46,t,.26,'#2b202a');
  if(dark){
    for(const delta of [-89,86])cross(c,x+delta,313,.32,t,.06,'#262133');
    oval(c,690,103,23,23,'#b86f57');
    oval(c,671+24*timing,103,25,25,'#493c58');
  }
  if(approach){
    c.save();c.globalAlpha=1-.5*timing;
    for(let i=0;i<10;i++){
      const px=95+i*46;
      stroke(c,'#5c4439',6,[px,346,px-2,430]);
      stroke(c,'#916b4c',1,[px-2,353,px-4,425]);
    }
    stroke(c,'#674d42',7,[90,383,475,383]);
    sheep(c,155+188*timing+9*wave(t,1.3),419,1.45,t);
    c.restore();
  }else if(scene==='path'){
    for(let i=0;i<3;i++){
      person(c,733-i*117-56*timing,456-i*25,.67-i*.07,traveler,walking(t*2.8+i,.72),t,i,-1);
    }
  }else{
    for(let i=0;i<5;i++){
      const bow=after(e,2+i,9);
      person(c,211+i*119,457-i%2*22,.84-i%2*.15,i===3?scholar:witness,
        {kneel:bow*.62,head:.16+.27*bow,lean:.09+.13*bow+.06*wave(t,1.1,i),armR:[-.65+.35*bow,.81]},t,i);
      if(i%2===0)flame(c,156+i*126,348-i%3*15,6,t,i);
    }
  }
  grass(c,t,0,W,H,'#54403e',21,3,1.3);
  haze(c,342,54,'#f6a878',t,.19);
  finish(c,dark?'#a68a9b':'#edb97e',.085);
}
const sacrifice:ScenePainter=(c,t,e)=>lambHill(c,t,e,'approach');
const eclipse:ScenePainter=(c,t,e)=>lambHill(c,t,e,'eclipse');
const mercyHill:ScenePainter=(c,t,e)=>lambHill(c,t,e,'mercy');
const victoryPath:ScenePainter=(c,t,e)=>lambHill(c,t,e,'path');

const justice:ScenePainter=(c,t,e)=>{
  room(c,302,t);
  const swap=after(e,3,11),pivotX=290,pivotY=146;
  stroke(c,'#c89857',12,[pivotX,140,pivotX,395]);
  poly(c,'#97704c',[239,399,337,399,314,378,266,378]);
  at(c,pivotX,pivotY,1,()=>{
    stroke(c,'#bc8b54',10,[-186,0,183,0]);
    for(const x of [-172,172]){
      stroke(c,'#ae8c64',2,[x,0,x-45,119,x+45,119,x,0]);
      oval(c,x,118,45,9,'#e2b571');
      poly(c,'#a8754c',[x-44,121,x+44,121,x+26,140,x-27,140]);
      if(x<0)for(let i=0;i<6;i++)oval(c,x-27+i*11,111-i%2*6,9,8,'#63504a');
      else parchment(c,x,100,44,35,t);
    }
  },.115*(1-swap)+.028*wave(t,1.15));
  person(c,677-146*swap,435,.83,traveler,
    {kneel:.83*(1-swap),lean:.18+.08*wave(t,1.4),head:.32*(1-swap)},t,2);
  person(c,802-127*swap,440,.94,lightRobe,walking((1-swap)*t*3.2,.55),t,3,-1);
  flame(c,542,249,7,t,2);
  glow(c,682,273,141,gold,.24+.22*swap);
  finish(c);
};

function accusation(c:C,t:number,e:number,outside:boolean){
  const closing=after(e,2,10),x=outside?520:417;
  if(outside){
    hills(c,t,true);
    cloud(c,172,142,1.4,'#67526c','#382e48',t,7,19);
    tree(c,870,420,1.5,t,'#392e38','#4b4b43',1,14,1.7);
  }else{
    room(c,x,t,true);
    for(const col of [225,700,872]){
      poly(c,'#654c44',[col,22,col+34,23,col+40,370,col-5,370]);
      stroke(c,'#a17b5d',3,[col+26,22,col+31,355]);
    }
  }
  for(let i=0;i<6;i++){
    const left=i%2===0,sign=left?1:-1,size=.68+.08*(i%3);
    const px=x+sign*(175+i*42-67*closing)+13*wave(t,.61,i);
    const p=person(c,px,400+i%3*15,size,i%2?witness:scholar,
      {lean:.11+.08*wave(t,1.8,i),armR:[-.72-.33*wave(t,1.1,i),.72]},t,i,-sign);
    if(i%3!==0){
      const [hx,hy]=p.right;
      stroke(c,'#594135',5,[hx,hy+17,hx+2,hy-34]);
      flame(c,hx+2,hy-36,6,t,i);
    }
    if(!outside){
      const mid=px+(x-px)*closing*.61;
      poly(c,alpha('#261a2b',.26),[px-17,410,px+20,410,mid+25,478,mid-27,478]);
    }
  }
  const p=person(c,x,427,.97,lightRobe,
    {lean:.065+.024*wave(t,.86),head:.18,armR:[-.39,.53],armL:[-.28,.61]},t,2);
  stroke(c,'#927454',4,[p.right[0],p.right[1],p.left[0],p.left[1]]);
  glow(c,x,p.head[1]+24,142,gold,.28+.1*wave(t,.9));
  finish(c,'#eeb18b');
}
const torchArrest:ScenePainter=(c,t,e)=>accusation(c,t,e,true);
const courtShadows:ScenePainter=(c,t,e)=>accusation(c,t,e,false);

const release:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const open=after(e,1,12);
  arch(c,224,196,131,'#684b46');
  arch(c,224,196,105,'#28232e');
  for(let i=0;i<7;i++){
    const x=136+i*29-104*open;
    stroke(c,'#544751',8,[x,157,x-7,360]);
  }
  poly(c,linear(c,742,278,522,H,[[0,'#d9a46e'],[1,'#785d4c']]),[731,285,754,285,648,376,664,H,410,H,620,370]);
  cross(c,747,284,.46,t,.2);
  person(c,240+125*open,430,.95,traveler,walking(e*3.8,.75),t,3);
  person(c,533+108*open,435,.87,lightRobe,walking(e*3.5,.68),t,2);
  for(let i=0;i<10;i++){
    const fall=after(e,2+i*.12,4);
    oval(c,312+i*7,lerp(300+i*3,439-i%3*3,fall),9,4,'#84777a',i+fall*2);
  }
  glow(c,721,293,142,gold,.52);
  finish(c);
};
const exalted:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const ascent=after(e,0,17);
  ridge(c,391,54,210,9,'#332d3d');
  cloud(c,437,111,1.29,'#b09191','#6f596f',t,9,12);
  rays(c,525,78,'#ffe0a0',t,10,1.2,497,.38+.35*ascent);
  cross(c,305,358,.48,t,.12);
  glow(c,305,258,181,gold,.32+.18*wave(t,.82));
  throne(c,t,642,259,.88);
  for(let i=0;i<8;i++){
    const x=395+i*60;
    person(c,x,443-i%2*12,.55,witness,{kneel:.22+.68*after(e,1+i,8),head:.26+.15*ascent},t,i);
  }
  motes(c,t,315,85,433,281,'#ffe5ad',23,1.8,9);
  finish(c);
};
const peter:ScenePainter=(c,t,e)=>{
  hills(c,t);
  cross(c,198,280,.35,t,.13);
  ridge(c,367,36,136,16,'#635347');
  poly(c,'#6b5346',[572,371,757,359,789,405,554,426]);
  const turn=after(e,1,10);
  person(c,661,385,1.05,scholar,{lean:.16+.05*wave(t,.94),armL:[-.87-.28*wave(t,1.25),.51]},t,1,-1);
  for(let i=0;i<6;i++){
    person(c,169+i*82,437+i%2*17,.73, i%2?witness:traveler,
      {head:.28*(1-turn)+.09*wave(t,1.21,i),lean:.06+.14*turn,armR:[-.33,.41+.31*turn]},t,i);
  }
  glow(c,567,281,196,'#f3d796',.32+.2*turn);
  finish(c);
};
const bindings:ScenePainter=(c,t,e)=>{
  const close=after(e,0,6),loose=after(e,4,17);
  room(c,478,t,true);
  arch(c,481,192,145,'#6c4d49');
  arch(c,481,192,132,linear(c,482,70,482,337,[[0,'#956f63'],[1,'#e7bc7c']]));
  for(const side of [-1,1]){
    const x=481+side*(145-85*close);
    poly(c,'#50394a',[x-side*59,151,x+side*58,148,x+side*60,349,x-side*61,352]);
    for(let i=0;i<6;i++)stroke(c,'#856057',3,[x-50+i*18,154,x-50+i*18,350]);
  }
  person(c,477,436,1.0,lightRobe,{head:.15,armL:[-.15-.2*wave(t,1.6),.36+.17*loose+.28*wave(t,1.6)],armR:[-.26-.12*loose-.14*wave(t,1.6),.31]},t,0);
  for(let i=0;i<15;i++){
    const q=i/14;
    oval(c,405+q*142+14*loose*(q-.5),321+q*14+80*loose*q+11*wave(t,1.9,i),8,4,'#8d7773',q*4+loose*2);
  }
  flame(c,278,268,8,t,0);flame(c,681,248,8,t,3);
  glow(c,487,276,178,gold,.24+.34*loose);
  finish(c);
};
const tornScroll:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const tear=after(e,3,12);
  ridge(c,388,48,120,10,'#504052');
  cross(c,622,403,1.3,t,.5,'#583845');
  glow(c,588,186,235,'#efb372',.29+.4*tear);
  at(c,542,264,1,()=>parchment(c,0,0,206,122,t,tear),.08*tear*wave(t,1.6));
  for(let i=0;i<10;i++){
    const phase=cycle(t,6,i*.08),s=1+3*hash(i);
    at(c,478+i*13-42*phase,285+phase*148,s,()=>poly(c,alpha('#e7bf8e',tear*(1-phase)),[0,0,2,1,1,4]),phase*3+i);
  }
  c.fillStyle=linear(c,0,190,443,280,[[0,alpha('#27243a',.78)],[1,alpha('#27243a',0)]]);
  c.fillRect(0,62,440*(1-.62*tear),342);
  grass(c,t,10,W,H,'#4d4147',22,3.4,1.8);
  finish(c);
};

const welcomeSeat:ScenePainter=(c,t,e)=>{
  room(c,514,t,true);
  const lean=after(e,2,10);
  throne(c,t,510,277,1);
  person(c,510+24*lean,276,.96,lightRobe,
    {sit:.78,lean:.04+.28*lean+.11*wave(t,1.15),head:.15+.19*lean,armR:[-.66-.37*lean-.21*wave(t,1.65),.75]},t,1);
  person(c,733-108*lean+5*wave(t,1.32),426,.9,traveler,
    {...walking((1-lean)*e*3.7,.6),head:.22-.14*lean+.13*wave(t,1.2),armR:[-.69-.32*lean-.18*wave(t,1.65),.68]},t,2,-1);
  for(const x of [239,784]){
    stroke(c,'#a47a53',7,[x,396,x,264]);
    flame(c,x,253,10,t,x);
  }
  motes(c,t,330,55,356,341,'#ffe5b1',22,1.7,8);
  finish(c);
};
const travelerHelp:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const rise=after(e,0,13);
  tree(c,175,395,1.1,t,'#4f453b','#535735',1,4,1.5);
  poly(c,linear(c,644,312,320,H,[[0,'#a68a64'],[1,'#c1a279']]),[635,316,667,315,605,382,716,H,202,H,492,397]);
  person(c,494+70*rise,438,.96,traveler,{kneel:.9*(1-rise),lean:.37*(1-rise)+.055*wave(t,1.1),head:.27,armR:[-1.04,.66]},t,4);
  person(c,661+6*rise,431,.99,lightRobe,{lean:.18+.16*(1-rise),armR:[-1.1,.82]},t,2,-1);
  stroke(c,'#866644',6,[445-41*rise,446,456-70*rise,337+83*rise]);
  for(let i=0;i<4;i++)bird(c,((t*24+i*259)%(W+80))-40,154+i%2*31,.7,t,'#54404b',i);
  grass(c,t,0,263,H,'#68643d',24,3.8,1.5);
  grass(c,t,719,W,H,'#6e6a41',23,3.8,1.5);
  finish(c);
};
const lambScroll:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  throne(c,t,525,232,.69);
  const unroll=after(e,1,15);
  glow(c,515,212,263,gold,.54);
  sheep(c,303+78*unroll+6*wave(t,.93),387,1.75,t);
  parchment(c,582,366,175+112*unroll,99,t);
  for(let i=0;i<7;i++){
    const x=582+(i-3)*(22+9*unroll);
    const y=408+13*after(e,10+i,6)+4*wave(t,1.3,i);
    stroke(c,'#b17c4d',2,[x,395,x-1,y]);
    oval(c,x,y,8,8,'#855947');
    oval(c,x-2,y-2,3,3,'#c48b64');
  }
  for(let i=0;i<4;i++)person(c,81+i*43,449-i*9,.52,scholar,{kneel:.2+.6*unroll,head:.23},t,i);
  motes(c,t,365,53,430,325,'#ffe8b5',29,1.9,7);
  finish(c);
};
function lion(c:C,t:number,x:number,y:number,s:number){
  at(c,x,y,s,()=>{
    const breathe=wave(t,1.5);
    blob(c,linear(c,0,-68,0,19,[[0,'#b78051'],[1,'#725147']]),[-107,-10,-100,-53,-37,-61,27,-56,50,-26,25,5,-54,12]);
    for(const x0 of [-88,-54,8,30]){
      const flex=wave(t,1.4,x0)*2;
      stroke(c,'#7d5650',15,[x0,-4,x0+flex,23,x0+flex+7,29]);
    }
    c.strokeStyle='#8b5b54';c.lineWidth=8;c.beginPath();c.moveTo(-103,-27);
    c.bezierCurveTo(-139,-24,-160,-70+8*wave(t,1.8),-140,-85+11*wave(t,1.8));
    c.stroke();
    oval(c,-140,-85+11*wave(t,1.8),11,10,'#603c47');
    for(let i=0;i<19;i++){
      const a=i/19*TAU;
      oval(c,45+Math.cos(a)*33,Math.sin(a)*41-50,17,22,i%2?'#a5684b':'#8e5948',a+.1*breathe);
    }
    oval(c,61,-57+breathe,35,33,'#c89259');
    oval(c,50,-86,10,9,'#9b6249',.9+.1*breathe);
    oval(c,87,-51,18,13,'#e2b070');
    oval(c,101,-55,7,5,'#573a3e');
    oval(c,77,-65,4,4,'#3b2f39');
  });
}
const judgment:ScenePainter=(c,t,e)=>{
  const open=after(e,1,17),shake=wave(t,8)*(1-.58*open);
  hills(c,t,true);
  rays(c,493,98,'#ffe4b0',t,12,1.16,490,.23+.7*open);
  glow(c,480,236,272,gold,.24+.65*open);
  cloud(c,446-240*open,112,1.6,'#a0787c','#5c4d69',t,6,16);
  cloud(c,505+267*open,91,1.7,'#b17a78','#66516b',t,4,16);
  ridge(c,373+6*shake,58,134,20,'#61516d',6*shake);
  ridge(c,419-5*shake,46,137,27,'#3e344b',-7*shake);
  lion(c,t,493,383,1.47);
  for(let i=0;i<4;i++)bird(c,225+i*164+17*wave(t,.9,i),87+i%2*30,.74,t,'#5c4056',i);
  grass(c,t,0,W,H,'#4f4354',23,3.5,1.6);
  finish(c);
};
const receive:ScenePainter=(c,t,e)=>{
  room(c,454,t,true);
  const opening=after(e,1,13);
  arch(c,490,165,148,'#997652');
  arch(c,490,165,119,linear(c,490,45,490,327,[[0,'#ffe1a7'],[1,'#a57459']]));
  for(const side of [-1,1]){
    const x=490+side*(55+63*opening);
    poly(c,'#6b4850',[x-side*(59-30*opening),110,x+side*51,134,x+side*53,354,x-side*(59-31*opening),366]);
    stroke(c,'#98705d',4,[x,138,x,356]);
  }
  person(c,490,396,.84,lightRobe,{armL:[-.9-.31*opening-.14*wave(t,1.3),.72],armR:[-.9-.31*opening-.2*wave(t,1.3),.72],lean:.04*wave(t,1.14)},t,0);
  for(let i=0;i<4;i++){
    const side=i%2?1:-1;
    person(c,490+side*(315-98*opening+37*(i%3)),448-i*5,.81-(i%2)*.12,i%2?traveler:witness,
      walking((1-opening)*e*3.9+i,.68),t,i,-side);
  }
  glow(c,482,242,235,gold,.46+.31*opening);
  motes(c,t,342,112,309,288,'#ffe9b9',21,1.9,7);
  finish(c);
};


const humbleStable:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const travel=after(e,1,18);
  for(const x of [60,274,765])tree(c,x,408,.87,t,'#514047','#4b514b',1,x,1.9);
  poly(c,'#5d413e',[513,226,752,208,873,302,484,303]);
  poly(c,'#745139',[514,303,839,303,839,412,514,419]);
  arch(c,650,317,71,linear(c,650,250,650,420,[[0,'#b9814f'],[1,'#e8b879']]));
  stroke(c,'#926344',6,[514,303,839,303]);
  for(let i=0;i<12;i++)stroke(c,'#63483d',1,[519+i*27,310,520+i*27,418]);
  person(c,277+189*travel,454,.97,witness,walking(t*2.7,.7),t,2);
  const guide=person(c,409+144*travel,445,.92,scholar,walking(t*2.7+1,.62),t,4);
  const [x,y]=guide.right;
  flame(c,x,y+12,8,t,2);
  glow(c,650,357,146,gold,.56);
  grass(c,t,0,W,H,'#52433b',19,4,1.3);
  finish(c);
};
const passover:ScenePainter=(c,t,e)=>{
  room(c,523,t,true);
  const approach=after(e,1,16);
  for(const x of [170,720]){
    arch(c,x,174,72,'#7a5b48');
    arch(c,x,174,62,'#3d2d3b');
  }
  for(let i=0;i<12;i++){
    const x=250+i*35;
    stroke(c,'#826050',5,[x,326,x-7,430]);
  }
  stroke(c,'#9a7660',5,[251,377,636,377]);
  sheep(c,253+240*approach+26*wave(t,1.4),407,1.5,t);
  person(c,699,428,.84,scholar,{head:.22+.17*approach+.14*wave(t,1.2),armR:[-.38-.25*wave(t,1.2),.45]},t,1,-1);
  for(const x of [417,582]){stroke(c,'#8c684a',5,[x,265,x,349]);flame(c,x,254,8,t,x);}
  glow(c,494,349,174,gold,.27+.28*approach);
  finish(c);
};
const jonah:ScenePainter=(c,t,e)=>{
  const dive=after(e,5,18);
  sky(c,'#171d30','#495268','#be9f8b',333);
  cloud(c,190,100,1.4,'#79738e','#4c4862',t,17,17);
  cloud(c,708,81,1.4,'#9d8293','#625676',t,9,11);
  c.fillStyle=linear(c,0,218,0,H,[[0,'#4f6b79'],[1,'#1d3248']]);
  c.fillRect(0,218,W,262);
  const x=270+360*after(e,0,29),y=310+114*dive+12*wave(t,.8);
  at(c,x,y,1.3,()=>{
    blob(c,'#283447',[-180,-7,-115,-51,-20,-62,88,-29,109,-3,64,16,-69,24]);
    blob(c,'#283447',[-163,1,-227,-3,-262,-40-19*wave(t,1.25),-251,5,-276,33+10*wave(t,1.25),-225,23]);
    oval(c,80,-12,3,3,'#748693');
  },.13*dive+.06*wave(t,1.02));
  for(let i=0;i<58;i++){
    const a=cycle(t,3.3,hash(i)),yy=227+hash(i+5)*234;
    const xx=(hash(i+14)*W+a*85)%W;
    stroke(c,alpha('#d9e5d9',.23*(1-a)),1.8,[xx,yy,xx+28+11*wave(t,1.2,i),yy+3.8*wave(t,1.2,i)]);
  }
  haze(c,236,54,'#8da9b0',t,.23);
  finish(c,'#aabcce');
};
const honey:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const honeyFlow=after(e,3,12);
  tree(c,205,418,1.3,t,'#57423b','#626341',1,5,1.4);
  blob(c,linear(c,450,235,744,424,[[0,'#826c57'],[1,'#51443d']]),[424,409,447,311,519,264,651,250,740,319,769,403,653,453,494,445]);
  oval(c,595,348,102,55,'#30292c',-.15);
  for(let i=0;i<25;i++){
    const x=538+i%8*16,y=333+Math.floor(i/8)*12;
    oval(c,x,y,7,6,i%2?'#c18b53':'#dda45b');
  }
  stroke(c,linear(c,584,352,582,415,[[0,'#e3ae58'],[1,'#a76e42']]),7,[585,350,582+7*wave(t,1.1),358+71*honeyFlow]);
  const hand=person(c,372+70*honeyFlow,443,1.02,traveler,{lean:.22,armR:[-.78-.24*honeyFlow,.68]},t,3);
  const [hx,hy]=hand.right;
  oval(c,hx+12,hy-4,24,10,'#bd9663');
  for(let i=0;i<6;i++){
    const a=t*(1.2+i*.08)+i,x=591+Math.cos(a)*(43+i*8),y=315+Math.sin(a)*(31+i*2);
    oval(c,x,y,4,2.5,'#956042',a);
    oval(c,x-2,y-3,4,1.7,alpha('#ffe4b7',.55+.28*wave(t,26,i)),a);
  }
  glow(c,590,343,144,gold,.36);
  finish(c);
};
const flock:ScenePainter=(c,t,e)=>{
  hills(c,t);
  const advance=after(e,0,23);
  tree(c,775,412,1.35,t,'#615345','#615b43',1,9);
  poly(c,linear(c,627,308,513,H,[[0,'#7c969a'],[1,'#a8b7a8']]),[620,310,665,308,631,372,687,H,495,H,591,371]);
  for(let i=0;i<23;i++){
    const a=cycle(t,3,hash(i)),y=318+a*143,x=614-(y-318)*.4+hash(i+9)*(43+a*49);
    stroke(c,alpha('#f6e0bb',.21*a),1.7,[x,y,x+12+24*a,y+1]);
  }
  for(let i=0;i<6;i++)sheep(c,126+i*73+107*advance+8*wave(t,1.3,i),444-i%3*25,.81+i*.035,t,i);
  sheep(c,612+58*advance+8*wave(t,1.5),378,1.52,t,1);
  glow(c,670,284,141,gold,.31);
  grass(c,t,0,478,H,'#5f5c3f',21,4,1.6);
  finish(c);
};
const enemiesMercy:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const open=after(e,1,14);
  ridge(c,344,57,170,14,'#463744');
  cross(c,454,292,.36,t,.24);
  for(let i=0;i<5;i++){
    const side=i%2?1:-1,x=462+side*(137+i*50+15*open);
    const opponent=person(c,x,454-i%3*10,.86+i%2*.1,i%2?witness:scholar,
      {lean:.06+.13*(1-open)+.05*wave(t,1.25,i),head:.19+.23*open,armR:[-.93+.64*open,.87]},t,i,-side);
    if(i%2===1){
      const [hx,hy]=opponent.right;
      stroke(c,'#71503e',5,[hx,hy+15,hx+12,hy-39]);
      flame(c,hx+12,hy-39,6,t,i);
    }
  }
  glow(c,454,240,207,gold,.34+.37*open);
  grass(c,t,0,W,H,'#4d443f',21,3.1,1.2);
  finish(c);
};


const poorOffering:ScenePainter=(c,t,e)=>{
  room(c,466,t,true);
  const arrival=after(e,0,15);
  for(const x of [172,468,773])arch(c,x,169,61,'#755a4a');
  const p=person(c,219+142*arrival,435,.98,witness,{lean:.12+.05*wave(t,1),armR:[-1.06,.88]},t,1);
  person(c,600,438,1.04,scholar,{lean:.08+.18*arrival,armL:[-.59-.34*arrival,.71]},t,2,-1);
  const [hx,hy]=p.right;
  oval(c,hx+13,hy+5,35,15,'#9e7959');
  for(const side of [-1,1])bird(c,hx+13+side*17+8*wave(t,1.6,side),hy-9+8*wave(t,1.8,side),.63,t,'#e1ceb0',side);
  glow(c,486,298,147,gold,.38);
  finish(c);
};
const eyewitness:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const bow=after(e,1,13);
  const p=person(c,371,464,1.28,traveler,{kneel:.9*bow,lean:.12+.17*bow,armR:[-.98-.31*bow,1.15]},t,2);
  person(c,655,279,.63,lightRobe,{lean:.04*wave(t,1)},t,1);
  const [hx,hy]=p.right;
  glow(c,648,155,245,'#f9d297',.62);
  rays(c,647,166,'#ffe5a9',t,11,1.28,500,.65);
  poly(c,alpha('#d1b080',.28),[645,179,hx+18,hy-1,hx+77,hy+37]);
  grass(c,t,0,W,H,'#685244',20,4);
  finish(c);
};
const carpenter:ScenePainter=(c,t,e)=>{
  room(c,407,t);
  const push=wave(t,2.5),visit=after(e,2,11);
  arch(c,267,158,74,'#849098');
  const p=person(c,530,418,.97,lightRobe,{lean:.24+.07*push,armR:[-.86-.33*push,.52]},t,1,-1);
  person(c,183+63*visit,432,.92,witness,{lean:.06+.04*wave(t,1.3),armR:[-.85,.68]},t,2);
  const [hx,hy]=p.right;
  poly(c,'#805a42',[313,345,693,345,670,370,327,370]);
  stroke(c,'#ab8058',8,[323,346,687,346]);
  for(const x of [344,662])stroke(c,'#825e43',12,[x,365,x-10,435]);
  oval(c,hx-4,345,21,7,'#513a32');
  stroke(c,'#a68061',5,[hx-5,344,hx-2,hy]);
  for(let i=0;i<11;i++){
    const drift=cycle(t,2.2,hash(i));
    const x=hx-15-49*drift,y=343+89*drift*drift;
    stroke(c,alpha('#e1b575',.87*(1-drift)),2,[x,y,x-9,y-5*wave(t,2.4,i)]);
  }
  glow(c,413,338,163,gold,.49);
  finish(c);
};
const heavenlySong:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const rising=after(e,0,19);
  throne(c,t,480,235,.78);
  sheep(c,476,389,1.42,t);
  for(let i=0;i<9;i++){
    const x=102+i*94,reach=.52+.25*wave(t,1.2,i);
    person(c,x,449-i%3*13,.73,{robe:i%2?'#ad8c71':'#8a7881',light:1},
      {kneel:.23+.65*rising,head:.23,armL:[-reach,.61],armR:[-reach,.6]},t,i);
  }
  rays(c,479,107,'#ffd991',t,11,1.15,410,.7);
  motes(c,t,113,66,746,308,'#ffe1a4',30,1.9,11);
  finish(c);
};
const sorrow:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const lean=after(e,1,14);
  tree(c,98,410,1.37,t,'#594644','#4f5142',1,2,1.5);
  tree(c,852,425,1.31,t,'#544047','#3e4850',1,9,1.35);
  const p=person(c,465,446,1.23,lightRobe,{kneel:.82,lean:.17+.32*lean+.031*wave(t,.87),head:.19+.26*lean,armR:[-.86,.86]},t,3);
  oval(c,629,427,41,8,'#6f5541');
  poly(c,linear(c,604,382,642,427,[[0,'#d4aa75'],[1,'#715044']]),[607,380,636,380,628,409,625,424,618,424,617,408]);
  glow(c,p.head[0]+18,p.head[1]-25,168,gold,.26+.12*lean);
  grass(c,t,200,758,H,'#665444',27,4,1.5);
  finish(c);
};
const burdenJustice:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const move=after(e,0,22);
  ridge(c,336,54,139,8,'#57424e');
  const x=676-116*move;
  cross(c,271,290,.35,t,.16);
  const p=person(c,x,444,1.11,lightRobe,{...walking(t*2.6,.66),lean:.32+.08*wave(t,1.1)},t,2,-1);
  stroke(c,'#584342',15,[p.head[0]-119,p.head[1]-43,p.head[0]+84,p.head[1]+32]);
  stroke(c,'#9a7359',4,[p.head[0]-119,p.head[1]-47,p.head[0]+84,p.head[1]+28]);
  glow(c,273,274,182,gold,.42);
  for(let i=0;i<3;i++)bird(c,110+i*151+46*wave(t,.6,i),156+i*24,.68,t,'#463444',i);
  grass(c,t,0,W,H,'#654f49',22,3.4,1.5);
  finish(c);
};
const arrestClose:ScenePainter=(c,t,e)=>{
  room(c,442,t);
  const bind=after(e,1,13);
  const p=person(c,436,449,1.22,lightRobe,{lean:.12+.04*wave(t,1.1),armR:[-.4,.45],armL:[-.44,.69]},t,1);
  const q=person(c,738-145*bind,435,1.13,scholar,{lean:.2+.08*wave(t,1),armR:[-1.12,.61]},t,2,-1);
  const hx=p.right[0],hy=p.right[1];
  const gx=q.right[0],gy=q.right[1];
  stroke(c,'#8e6e58',5,[gx,gy,(gx+hx)*.5+9*wave(t,1.3),hy+43*(1-bind),hx,hy]);
  for(let i=0;i<4;i++)oval(c,hx+(i-1.5)*4,hy+i*2,11,3,'#ad9370',.45);
  for(const x of [244,786]){stroke(c,'#634935',5,[x,329,x,230]);flame(c,x,217,9,t,x);}
  glow(c,493,295,138,gold,.29);
  finish(c);
};
const disciples:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const approach=after(e,5,18);
  tree(c,255,412,1.56,t,'#583f43','#504d46',1,5,1.3);
  tree(c,780,420,1.33,t,'#503b47','#4b4e44',1,4,1.6);
  for(let i=0;i<3;i++)person(c,260+i*131,441+i%2*18,.82,i%2?traveler:witness,{sit:1,lean:.44+.035*wave(t,.94,i),head:.5},t,i);
  person(c,682,424,.92,lightRobe,{kneel:.84,lean:.23,head:.35+.06*wave(t,.9),armR:[-.91,.86]},t,3,-1);
  for(let i=0;i<4;i++)flame(c,943-117*approach-i*32,291+i%2*17,5.5,t,i);
  glow(c,862-85*approach,299,108,gold,.39);
  finish(c,'#b7a3a5');
};
const dagon:ScenePainter=(c,t,e)=>{
  room(c,485,t,true);
  const fall=after(e,4,15);
  for(const x of [144,266,660,816]){
    const local=fall*(x%3*.12+.17);
    at(c,x,389,1,()=>{
      poly(c,'#856c59',[-31,0,31,0,22,-278,-21,-278]);
      stroke(c,'#b29776',3,[-15,-275,-17,0]);
    },x>485?local:-local);
  }
  at(c,521+8*fall*wave(t,1.3),387,1.02,()=>{
    blob(c,'#9a785e',[-75,-20,-65,-110,-32,-175,42,-175,73,-86,84,-20]);
    oval(c,-1,-202,37,42,'#a88a68');
    stroke(c,'#8a6b56',22,[-46,-135,-87,-83,-101,-39]);
    stroke(c,'#8a6b56',20,[49,-132,89,-100,112,-71]);
  },.8*fall+.033*wave(t,1.7));
  poly(c,'#a67a50',[158,350,335,350,320,396,171,396]);
  stroke(c,'#d3ae73',7,[155,351,338,351]);
  glow(c,246,354,163,gold,.55);
  motes(c,t,280,125,457,299,'#f0cda0',31,2,10);
  finish(c);
};
const victoriousLion:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const reveal=after(e,0,21);
  ridge(c,374,43,165,3,'#534151');
  glow(c,477,254,237,gold,.29+.47*reveal);
  lion(c,t,588-38*reveal+8*wave(t,1.1),383+3*wave(t,1.1),1.25);
  sheep(c,297+53*reveal+9*wave(t,1.2),407,1.2,t);
  for(let i=0;i<3;i++)bird(c,87+i*283+53*wave(t,.62,i),162+i%2*28,.71,t,'#513b52');
  grass(c,t,0,W,H,'#614b4d',24,3.8,1.5);
  finish(c);
};
const refugeRocks:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const hide=after(e,0,22),shake=3*wave(t,7);
  const shelf=linear(c,522,155,898,455,[[0,'#6e5262'],[1,'#382a42']]);
  poly(c,shelf,[548,329,625,237+shake,718,157,769,178,827,123-shake,884,177,959,244,960,H,561,H]);
  blob(c,'#252235',[668,447,682,359,719,307,794,295,851,342,865,447]);
  for(let i=0;i<4;i++){
    person(c,371+i*91+132*hide,446-i%2*15,.81, i%2?scholar:witness,
      {...walking(t*4.4+i,.86),lean:.28,head:.24,armR:[-.92,.71]},t,i);
  }
  rays(c,308,93,'#e2af8a',t,9,1.23,422,.6);
  cloud(c,198,96,1.62,'#8f7287','#564457',t,3,15);
  grass(c,t,0,618,H,'#6a4e4c',17,3.4,1.9);
  finish(c);
};


const stormCommand:ScenePainter=(c,t,e)=>{
  sky(c,'#191d3b','#554a65','#9a7c85',300);
  const still=after(e,2,10);
  cloud(c,145,88,1.6,'#756784','#484559',t,2,12);
  cloud(c,752,87,1.7,'#7b647b','#3d405b',t,7,13);
  for(let i=0;i<6;i++){
    const y=237+i*55;
    c.beginPath();c.moveTo(0,y);
    for(let x=0;x<=W;x+=10)c.lineTo(x,y+(23-15*still)*wave(t,1.5,x*.015+i));
    c.lineTo(W,H);c.lineTo(0,H);c.closePath();
    c.fillStyle=linear(c,0,y-15,0,y+66,[[0,i%2?'#5e7385':'#53687c'],[1,'#23354c']]);c.fill();
  }
  at(c,467,461,1,()=>{
    blob(c,'#644a48',[-334,-24,-253,-74,239,-65,333,-19,285,52,-261,48]);
    stroke(c,'#bd946e',8,[-284,-17,274,-15]);
    person(c,46,-30,1.39,lightRobe,{armL:[-.6,.41],armR:[-1.15-.52*still,.34],lean:.025*wave(t,.81)},t,2);
    person(c,-177,-8,1.0,traveler,{kneel:.38+.34*(1-still),lean:.45-.29*still,armR:[-1.04,.38]},t,1);
    person(c,171,-11,1.0,scholar,{kneel:.8-.36*still,head:.38-.3*still},t,3,-1);
  },.04*(1-still)*wave(t,1.5)+.016*wave(t,1.1));
  c.save();c.globalAlpha=.53*(1-still);rain(c,t,'#ccdeeb',45,.27,579,15);c.restore();
  glow(c,524,226,220,'#f3c589',.35+.27*still);
  finish(c,'#adbdca',.09);
};
const hourDark:ScenePainter=(c,t,e)=>{
  hills(c,t,true);
  const arrive=after(e,1,15);
  tree(c,105,453,1.59,t,'#51404b','#40484d',1,2,1.7);
  tree(c,847,449,1.41,t,'#463b4a','#42474a',1,9,1.6);
  poly(c,linear(c,508,293,455,H,[[0,'#ba8e73'],[1,'#584557']]),[486,294,537,298,672,H,219,H]);
  person(c,495,416,1.0,lightRobe,{lean:.09,head:.20,armR:[-.5,.39]},t,1,-1);
  for(let i=0;i<4;i++){
    const side=i<2?-1:1,x=490+side*(246+i%2*77-63*arrive),y=465+i%2*14;
    const p=person(c,x,y,1.06,i%2?scholar:witness,
      {lean:.16+.08*wave(t,1.09,i),armR:[-.77-.33*arrive,.61]},t,i,-side);
    const [hx,hy]=p.right;
    stroke(c,'#795449',5,[hx,hy+18,hx+6,hy-42]);flame(c,hx+6,hy-43,9,t,i);
  }
  glow(c,495,283,203,'#e4ac7d',.29+.27*arrive);
  grass(c,t,0,W,H,'#5e4e4a',28,4.4,1.7);
  finish(c,'#bf9b9b',.1);
};
export const paintExcellencyCDE: Readonly<Record<number, ScenePainter>> = {
  137:incarnation,138:poorOffering,142:humbleStable,146:manger,149:gifts,151:temple,153:reproach,156:healing,159:stormCommand,160:storm,166:mountain,167:eyewitness,
  170:sacrifice,172:passover,176:carpenter,178:eclipse,180:heavenlySong,182:mercyHill,185:sorrow,188:justice,191:burdenJustice,195:torchArrest,198:arrestClose,200:courtShadows,202:release,
  207:exalted,209:enemiesMercy,213:disciples,215:peter,217:bindings,220:hourDark,222:tornScroll,225:jonah,227:honey,228:dagon,230:victoriousLion,231:victoryPath,
  235:welcomeSeat,237:flock,240:travelerHelp,243:lambScroll,245:judgment,247:refugeRocks,249:receive,
};
