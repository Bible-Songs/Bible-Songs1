// Immeasurable Love scenes A (PC Claude): the main plot — the hearer, the communion table and the hornbook.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,poly,blob,stroke,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,ground,grass,bird,flame,smoke,person,walking,hand,pointAt,cross,hornbook,finish} from './love-kit';
import type {C,Look,ScenePainter} from './love-kit';

const hearer:Look={robe:'#4b5a73',old:true,beard:true,sash:'#8a6a45'};
const hearerSeated=(c:C,x:number,y:number,s:number,t:number,reach=0)=>
 person(c,x,y,s,hearer,{sit:1,lean:.12,head:.12,armR:[-.9-reach*.5,1.1-reach*.6],armL:[-.5,1.3]},t,1,-1);

/** Interior wall of the Tabernacle: warm plaster, tall windows with moving light shafts. */
function hall(c:C,t:number,dim=0){
 c.fillStyle=linear(c,0,0,0,H,[[0,mix('#3b2a2c','#120e16',dim)],[.6,mix('#6d4a3a','#17111a',dim)],[1,mix('#2a1c1e','#0c090e',dim)]]);c.fillRect(0,0,W,H);
 for(const x of [70,330,590,850]){
  const g=linear(c,x,40,x,300,[[0,alpha('#ffe0a8',.75-dim*.5)],[1,alpha('#c88a55',.35-dim*.2)]]);
  poly(c,'#2b1d1f',[x-46,300,x-46,92,x,40,x+46,92,x+46,300]);
  poly(c,g,[x-38,296,x-38,96,x,50,x+38,96,x+38,296]);
  stroke(c,'#3a2624',4,[x,52,x,296]);stroke(c,'#3a2624',4,[x-38,170,x+38,170]);
  glowing(c,()=>{const k=.12+.05*noise(t*.2+x);c.fillStyle=linear(c,x,100,x+160,H,[[0,alpha('#ffdca0',k*(1-dim))],[1,alpha('#ffdca0',0)]]);
   c.beginPath();c.moveTo(x-38,110);c.lineTo(x+38,110);c.lineTo(x+250,H);c.lineTo(x+60,H);c.closePath();c.fill();});
 }
}
function table(c:C,t:number,x:number,y:number,clothDrop=1){
 oval(c,x,y+128,250,18,'rgba(0,0,0,.35)');
 for(const lx of [-200,200])poly(c,linear(c,x+lx-10,0,x+lx+10,0,[[0,'#3b2417'],[1,'#7a4a2c']]),[x+lx-10,y,x+lx+10,y,x+lx+8,y+126,x+lx-8,y+126]);
 poly(c,linear(c,0,y-8,0,y+10,[[0,'#8c5a34'],[1,'#4a2c1b']]),[x-232,y-8,x+232,y-8,x+226,y+12,x-226,y+12]);
 // the white linen cloth: falls into place, then breathes in the draught
 const k=ease(clothDrop),air=2.5*wave(t,.9);
 const top=y-10-70*(1-k),hang=y+60*k+air;
 c.fillStyle=linear(c,0,top,0,hang,[[0,'#fbf8f0'],[.5,'#ece4d4'],[1,'#cfc4b0']]);
 c.beginPath();c.moveTo(x-236,top);c.lineTo(x+236,top);
 c.bezierCurveTo(x+244,top+30,x+238+air,hang-20,x+232+air,hang);
 for(let i=8;i>=-8;i--){const px=x+i*29,py=hang+6*Math.sin(i*1.7+t*.9)+4*k;c.lineTo(px,py);}
 c.bezierCurveTo(x-238-air,hang-20,x-244,top+30,x-236,top);c.fill();
 for(let i=-7;i<=7;i+=2)stroke(c,alpha('#9e927e',.25*k),1.4,[x+i*29,top+12,x+i*29+air*.5,hang]);
 return top;
}
function breadAndCup(c:C,t:number,x:number,y:number,cup?:readonly [number,number]){
 oval(c,x-70,y-2,46,10,radial(c,x-80,y-8,4,50,[[0,'#f1ead8'],[1,'#a99a7e']]));
 blob(c,radial(c,x-76,y-16,2,34,[[0,'#e8b672'],[1,'#8b5428']]),[x-100,y-6,x-92,y-26,x-62,y-30,x-42,y-18,x-46,y-6]);
 stroke(c,alpha('#5c3214',.5),1.5,[x-86,y-20,x-80,y-12]);stroke(c,alpha('#5c3214',.5),1.5,[x-68,y-24,x-62,y-14]);
 const [cx,cy]=cup??[x+60,y];
 oval(c,x+60,y,24,6,alpha('#000000',.25*clamp(1-(y-cy)/80)));
 poly(c,linear(c,cx-20,0,cx+20,0,[[0,'#7a5a20'],[.5,'#f3cf6a'],[1,'#8a6420']]),[cx-6,cy-4,cx+6,cy-4,cx+3,cy-34,cx-3,cy-34]);
 oval(c,cx,cy-2,16,4,'#a07a2a');
 blob(c,linear(c,cx-22,0,cx+22,0,[[0,'#6d4c18'],[.45,'#ffe39a'],[1,'#7e5a1c']]),[cx-22,cy-64,cx+22,cy-64,cx+16,cy-40,cx+4,cy-33,cx-4,cy-33,cx-16,cy-40]);
 oval(c,cx,cy-64,22,5,radial(c,cx,cy-64,1,22,[[0,'#9a1c2e'],[1,'#4a0a14']]));
 glowing(c,()=>oval(c,cx-8+3*wave(t,.8),cy-65,6,1.5,alpha('#ffb3a0',.5)));
}
function candle(c:C,t:number,x:number,y:number,phase:number){
 poly(c,linear(c,x-8,0,x+8,0,[[0,'#d9cdb2'],[.5,'#fff9ea'],[1,'#cbbd9c']]),[x-7,y,x+7,y,x+7,y-70,x-7,y-70]);
 oval(c,x,y,14,4,'#9a7b4a');stroke(c,'#2a2020',1.5,[x,y-70,x,y-76]);
 flame(c,x,y-74,7,t,phase);
}

const title:ScenePainter=(c,t,e)=>{
 sky(c,'#0b0f22','#1d2142','#3d2f45',300);
 orb(c,780,78,18,'#f2ecd8','#9fb0d8',t);
 cloud(c,200,90,1.1,'#3b3f62','#141729',t,2,5);cloud(c,620,60,.8,'#45486c','#141729',t,5,7);
 for(let i=0;i<70;i++){const k=.4+.6*Math.abs(wave(t,.5+hash(i),i));oval(c,hash(i)*W,hash(i+40)*170,1,1,alpha('#fff8e8',k*.8));}
 // terrace of houses
 ridge(c,250,20,90,4,'#141220');
 for(let i=0;i<12;i++){const x=i*86-20,h=70+30*hash(i);poly(c,'#1b1826',[x,300,x,300-h,x+40,280-h,x+84,300-h,x+84,300]);
  for(let j=0;j<2;j++){const on=hash(i*3+j)>.4;poly(c,on?alpha('#ffcf7a',.6+.2*noise(t*.3+i)):'#25202f',[x+14+j*36,280-h*.5,x+30+j*36,280-h*.5,x+30+j*36,300-h*.5,x+14+j*36,300-h*.5]);}
  if(i%3===0)smoke(c,x+60,300-h-8,t+i,'#6a6478',3,50);}
 // the Tabernacle portico: six columns, pediment, lamplit doors
 const px=480,py=372;
 poly(c,linear(c,0,150,0,372,[[0,'#cfc2a8'],[1,'#7b6c5a']]),[px-240,py,px-240,190,px+240,190,px+240,py]);
 poly(c,linear(c,0,120,0,190,[[0,'#e4d8bd'],[1,'#9c8c72']]),[px-260,190,px,128,px+260,190]);
 poly(c,'#6f604f',[px-262,192,px+262,192,px+262,202,px-262,202]);
 for(let i=0;i<6;i++){const x=px-200+i*80;
  poly(c,linear(c,x-14,0,x+14,0,[[0,'#8d7d66'],[.45,'#f3e9d2'],[1,'#a6957a']]),[x-13,202,x+13,202,x+12,py-6,x-12,py-6]);
  poly(c,'#d9ccb0',[x-18,202,x+18,202,x+15,210,x-15,210]);}
 for(let i=0;i<3;i++){const x=px-120+i*120;
  poly(c,radial(c,x,330,4,60,[[0,'#ffe7a8'],[1,'#a3612a']]),[x-24,py-4,x-24,300,x,284,x+24,300,x+24,py-4]);}
 glow(c,px,330,240,'#ffc777',.8+.1*noise(t*.6));
 poly(c,linear(c,0,py,0,H,[[0,'#5b5248'],[1,'#22202a']]),[0,py,W,py,W,H,0,H]);
 for(let i=0;i<5;i++)poly(c,alpha('#cbbfa5',.35),[px-250+i*6,py+i*9,px+250-i*6,py+i*9,px+250-i*6,py+i*9+3,px-250+i*6,py+i*9+3]);
 // gas lamps
 for(const x of [120,840]){stroke(c,'#191820',5,[x,H,x,300]);poly(c,'#2b2a33',[x-10,300,x+10,300,x+6,284,x-6,284]);
  glow(c,x,292,90,'#ffcf80',.9+.2*noise(t*3+x));oval(c,x,292,6,8,'#fff2c4');}
 // people arriving, walking up the steps
 for(let i=0;i<7;i++){
  const k=cycle(e+i*7.3,52),x=i%2?lerp(-40,px-60+i*20,k):lerp(W+40,px+60-i*20,k),y=lerp(470,py+6,ease(k*1.2));
  const look:Look={robe:['#2c2a3a','#3a2e2a','#2a3440','#45323e'][i%4]??'#333',dress:i%3===0,...(i%3===0?{hood:'#3a3040'}:{}),...(i%3===1?{hat:'#16151c'}:{})};
  const s=lerp(.5,.36,k);if(k<.95)person(c,x,y,s,look,walking(e*4.2+i,1),t,i,i%2?1:-1);
 }
 finish(c,'#ffc98a',.06);
};

const pulpit:ScenePainter=(c,t,e)=>{
 c.fillStyle=linear(c,0,0,0,H,[[0,'#2a1d22'],[.5,'#5a3b30'],[1,'#20161a']]);c.fillRect(0,0,W,H);
 // two curved galleries packed with listeners
 for(const [y,s,shade] of [[120,.55,'#3a2628'],[230,.7,'#4a2f2b']] as const){
  c.fillStyle=shade;c.beginPath();c.moveTo(0,y+40);c.quadraticCurveTo(W/2,y-30,W,y+40);c.lineTo(W,y+70);c.quadraticCurveTo(W/2,y,0,y+70);c.fill();
  for(let i=0;i<46;i++){const u=i/45,x=u*W,yy=y+40-70*(1-Math.pow(2*u-1,2))*.5;const lean=2*noise(t*.4+i);
   oval(c,x+lean,yy-6*s,9*s*1.4,11*s*1.4,mix('#c99a7c','#2a1c1c',.3+.4*hash(i)));oval(c,x+lean,yy+10*s,14*s*1.4,10*s*1.4,mix('#2b2533','#5a3a32',hash(i+3)));}
  stroke(c,linear(c,0,0,W,0,[[0,'#7a5432'],[.5,'#e0b46e'],[1,'#7a5432']]),5,[0,y+42,W/2,y-28+36,W,y+42]);
 }
 // gas brackets
 for(let i=0;i<6;i++){const x=80+i*160;glow(c,x,100,70,'#ffcf80',.6+.15*noise(t*2+i));oval(c,x,100,4,6,'#fff2c4');}
 // platform and rail
 poly(c,linear(c,0,330,0,400,[[0,'#7c5233'],[1,'#3e2617']]),[300,330,660,330,690,400,270,400]);
 for(let i=0;i<14;i++){const x=310+i*26;stroke(c,'#5a3a22',4,[x,334,x,300]);}
 stroke(c,'#a97a48',6,[300,300,660,300]);
 // shaft of light onto the preacher, sweeping slightly
 rays(c,480+40*noise(t*.1),-20,'#ffe6b0',t,6,.32,420,.9);
 // the preacher: turning pages, then reaching out with the open hand, again and again
 const k=cycle(e,9),reach=ease(clamp((k-.25)*3))*(1-ease(clamp((k-.8)*5)));
 const p=person(c,480,330,.82,{robe:'#1f1c24',hair:'#2a1f1a',beard:true,light:1},{lean:.06*reach,head:-.12*reach,armR:[-1.4*reach-.2,.4-.3*reach],armL:[-.6,1.2]},t,0);
 // the open Bible on the rail with a lifting page
 at(c,p.left[0]+8,302,1,()=>{
  poly(c,'#3a1e1a',[-34,4,34,4,30,-6,-30,-6]);
  poly(c,'#f2e6c8',[-30,-4,0,-1,0,-14,-30,-18]);poly(c,'#e8d9b6',[0,-1,30,-4,30,-18,0,-14]);
  const turn=cycle(e,9)<.25?Math.sin(cycle(e,9)*4*Math.PI):0;
  poly(c,'#fff6dc',[0,-1,30-60*clamp(turn),-4-10*Math.abs(turn),30-60*clamp(turn),-18-12*Math.abs(turn),0,-14]);
 });
 // listeners seen from behind in the front pews; heads lift and lean toward him as he reaches out
 for(let row=0;row<2;row++){const y=430+row*38,s=1+row*.18;
  poly(c,linear(c,0,y,0,y+40,[[0,'#5a3a24'],[1,'#2a1a12']]),[0,y+14*s,W,y+14*s,W,y+48*s,0,y+48*s]);
  for(let i=0;i<11;i++){const x=30+i*90+row*45+6*hash(i+row*20),toward=(480-x)/480,nod=.5*wave(t,.5,i+row*7);
   const lean=toward*10*reach+nod,dress=hash(i*3+row)>.55;
   blob(c,linear(c,x-30,y,x+30,y,[[0,mix('#2a2430','#0d0b10',.3)],[1,mix('#3c3040','#6a4a3a',.3*hash(i))]]),[x-30*s,y+16*s,x-24*s,y-14*s,x+lean*.5,y-22*s,x+24*s,y-14*s,x+30*s,y+16*s]);
   oval(c,x+lean,y-34*s,13*s,15*s,dress?'#3b2f3a':mix('#3a2a22','#8a7a6a',hash(i+9)));
   if(dress)oval(c,x+lean,y-44*s,15*s,9*s,'#2f2432');
   glowing(c,()=>oval(c,x+lean+5,y-40*s,4*s,8*s,alpha('#ffd9a0',.18)));}
 }
 motes(c,t,380,0,200,330,'#ffe8b8',36,1.4,6);
 finish(c,'#ffc98a',.07);
};

const tableScene:ScenePainter=(c,t,e)=>{
 hall(c,t);
 ground(c,330,'#1d1418','#3a2620');
 const top=table(c,t,480,312,after(e,.3,3.5));
 // The setting comes down to the linen rather than popping into the frame.
 const setting=after(e,1.8,2.3);
 c.save();c.globalAlpha=setting;
 breadAndCup(c,t,480,top-22*(1-setting));
 candle(c,t,330,top-18*(1-setting),1);candle(c,t,630,top-14*(1-setting),2);
 c.restore();
 // the grey-haired hearer comes in and sits down at the right end of the table
 const walk=clamp(e/8),seated=after(e,8,2.4);
 if(seated<1){const x=lerp(1010,800,ease(walk));person(c,x,462,.95,hearer,{...walking(e*3.6,1-walk*.6),sit:seated},t,1,-1);}
 else hearerSeated(c,800,462,.95,t,.5+.5*Math.sin(e*.75));  // he reaches toward the bread and draws back, prayerfully
 poly(c,linear(c,0,400,0,470,[[0,'#5a3a26'],[1,'#2a1a12']]),[760,404,860,404,856,470,764,470]);
 motes(c,t,0,90,W,300,'#ffe8b8',46,1.5,5);
 finish(c);
};

const abc:ScenePainter=(c,t,e)=>{
 c.fillStyle=radial(c,480,200,40,700,[[0,'#6b4a35'],[1,'#120c10']]);c.fillRect(0,0,W,H);
 rays(c,120,-40,'#ffe2a6',t,5,.4,600,.7);
 // the hornbook held in old hands; a finger moves along the Christ-cross Row
 const tilt=.03*wave(t,.6);
 hornbook(c,480,250,1.35,t,0);
 c.save();c.translate(480,250);c.rotate(tilt);
 // left hand holding the handle, right forefinger tracing the rows letter by letter
 at(c,-30,196,2.1,()=>hand(c,'#dcae8c',0,1,true),-1.75);
 const row=cycle(e,7),line=Math.floor(e/7)%5,fx=lerp(-60,70,row),fy=-62+line*28+2*wave(t,6);
 pointAt(c,fx,fy,1.6,-2.3,'#4b5a73','#dcae8c',true);
 c.restore();
 motes(c,t,200,0,560,480,'#ffe8b8',50,1.6,4);
 finish(c);
};

const pathScene:ScenePainter=(c,t,e)=>{
 sky(c,'#5b78a8','#e9b98d','#ffd9a4',330);
 orb(c,700,250,30,'#ffe7b0','#ffb86a',t);
 cloud(c,150,90,1.2,'#fde6cf','#b88a8c',t,1,4);cloud(c,560,60,.9,'#fbe4d0','#b88a8c',t,3,5);
 ridge(c,300,40,180,1,alpha('#7d6f8a',.7),t*2);
 haze(c,300,80,'#ffd9b0',t,.35);
 ridge(c,330,50,140,2,'#6e7a55',t*4);
 // the hill of the cross in the distance
 blob(c,'#5f6b45',[560,330,640,250,700,228,760,250,840,330]);
 cross(c,700,236,.42,t,.9);
 ground(c,330,'#4c5a33','#788a52');
 // the winding path
 c.fillStyle=linear(c,0,330,0,H,[[0,'#d8c08e'],[1,'#a98a5c']]);c.beginPath();
 c.moveTo(220,H);c.bezierCurveTo(300,420,560,420,520,370);c.bezierCurveTo(500,350,640,340,690,330);c.lineTo(700,330);
 c.bezierCurveTo(660,345,560,356,580,372);c.bezierCurveTo(640,440,420,440,360,H);c.fill();
 grass(c,t,0,W,H,'#4a6a2e',22,5);grass(c,t,0,W,350,alpha('#6f8a48',.7),9,6,.6);
 // the hearer walks up the path toward the cross, the hornbook under his arm
 const k=clamp(e/55),x=lerp(300,560,ease(k)),y=lerp(470,385,ease(k)),s=lerp(.9,.55,k);
 person(c,x,y,s,hearer,walking(e*3.3,1,true),t,1);
 for(let i=0;i<5;i++)bird(c,(i*170+t*22)%(W+100)-50,80+20*Math.sin(i*2)+8*wave(t,.6,i),.7,t,'#3a3040',i);
 finish(c,'#ffcf9a',.09);
};

const burden:ScenePainter=(c,t,e)=>{
 const free=after(e,4,2.2),light=after(e,5,6);
 sky(c,mix('#5d5470','#f4c98a',light),mix('#a88a8a','#ffe3b0',light),'#ffefcf',360);
 cross(c,600,300,1,t,.4+.8*light);
 blob(c,linear(c,0,250,0,H,[[0,'#6a7a4a'],[1,'#2f3a22']]),[0,360,220,320,480,300,720,312,W,340,W,H,0,H]);
 grass(c,t,0,W,H,'#3e5226',20,5);grass(c,t,0,W,330,alpha('#86a05a',.7),10,7,.6);
 // the burden slips from his back and rolls away down the slope
 const roll=after(e,4.5,5),bx=lerp(390,-120,roll),by=lerp(330,430,roll)+(roll>0&&roll<1?-8*Math.abs(Math.sin(roll*14)):0);
 at(c,bx,by,1,()=>{blob(c,radial(c,-10,-10,4,50,[[0,'#8f7653'],[1,'#3f2f20']]),[-40,10,-44,-24,-12,-44,26,-38,42,-6,30,20,-6,28]);
  stroke(c,'#2c2014',4,[-34,-20,34,8]);stroke(c,'#2c2014',4,[-30,10,24,-34]);},roll*TAU*3);
 // the hearer straightens and lifts his face and hands
 const up=after(e,6,4);
 const lift=up*(.9+.1*wave(t,.8));
 person(c,430,410,1.02,hearer,{lean:lerp(.38,-.05,free),head:lerp(.4,-.35,up),armL:[lerp(-.2,-2.4,lift),lerp(1.1,.2,up)],armR:[lerp(.3,-2.2,lift),lerp(-1,-.2,up)],kneel:0},t,2);
 if(free<.2)blob(c,radial(c,380,300,4,50,[[0,'#8f7653'],[1,'#3f2f20']]),[350,330,345,290,380,270,420,285,425,320]);
 motes(c,t,420,60,360,320,'#fff0c8',44,1.8,9);
 for(let i=0;i<3;i++)bird(c,(i*260+t*30)%(W+100)-50,110+30*i+10*wave(t,.5,i),.8,t,'#3a3040',i);
 finish(c,'#ffd9a0',.1);
};

/** Communion table with the hornbook; `lit` lines glow, the newest one pulses. */
function lesson(lit:number):ScenePainter{
 return (c,t,e)=>{
  hall(c,t,.15);
  ground(c,330,'#1d1418','#3a2620');
  const top=table(c,t,420,312,1);
  candle(c,t,250,top,1);candle(c,t,600,top,2);breadAndCup(c,t,470,top);
  const grow=after(e,1,3);
  hornbook(c,760,270,.9,t,lit-1+grow,1);
  // the hearer's hand points to the newly lit line
  const fy=270+.9*(-62+(lit-1)*28),fx=760-40+40*cycle(e,6);
  pointAt(c,fx,fy,1.1,-2.4,hearer.robe,'#dcae8c',true);
  const names=['The gift','The plan','The persons','The deliverance','The possession'];
  glowing(c,()=>{c.font='italic 30px Georgia';c.fillStyle=alpha('#ffe3a8',.75*grow);c.textAlign='center';c.fillText(names[lit-1]??'',420,96);});
  motes(c,t,0,60,W,300,'#ffe8b8',40,1.5,5);
  finish(c);
 };
}

const communion:ScenePainter=(c,t,e)=>{
 hall(c,t,.05);
 ground(c,330,'#1d1418','#3a2620');
 // other believers seated behind the table
 for(let i=0;i<6;i++){if(i===3)continue;const x=180+i*120;person(c,x,330,.7,{robe:mix('#30293a','#5a3a32',hash(i+2)),dress:i%2===1,...(i%2===1?{hood:'#40303c'}:{}),beard:i%3===0},{sit:1,head:.05*wave(t,.3,i)},t,i);}
 // The hearer's fingertips follow the cup stem as he lifts it and sets it back.
 const phase=cycle(e,14),lift=ease(clamp((phase-.22)/.25))*(1-ease(clamp((phase-.52)/.22)));
 const grip=ease(clamp((phase-.10)/.12))*(1-ease(clamp((phase-.74)/.10)));
 const guestX=580,guestY=377,guestScale=1.05,topY=312;
 const cupX=540-3*lift,cupY=topY-52*lift;
 const gripX=lerp(566,cupX,grip),gripY=lerp(305,cupY-24,grip);
 const shoulder=-112+.36*wave(t,1.7,3);
 const dx=(guestX-gripX)/guestScale-21,dy=(gripY-guestY)/guestScale-shoulder;
 const bend=Math.acos(Math.max(-1,Math.min(1,(dx*dx+dy*dy-46*46-42*42)/(2*46*42))));
 const angle=Math.atan2(dx,dy)-Math.atan2(42*Math.sin(bend),46+42*Math.cos(bend));
 const guest=person(c,guestX,guestY,guestScale,hearer,{sit:1,head:.18+.10*lift,
  armR:[.05-angle,-bend],armL:[-.4,1.3]},t,3,-1);
 const top=table(c,t,480,322,1);
 candle(c,t,300,top,1);candle(c,t,660,top,2);
 breadAndCup(c,t,480,top,[cupX,cupY]);
 if(grip>.05)oval(c,guest.right[0]+1,guest.right[1],4.7,4,alpha('#d9aa86',grip));
 hornbook(c,140,300,.55,t,5,0);
 motes(c,t,0,60,W,300,'#ffe8b8',50,1.5,5);
 finish(c);
};

const heavens:ScenePainter=(c,t,e)=>{
 const open=after(e,1,8);
 sky(c,'#04061a','#14183c','#2c2348');
 // stars wheel about the pole
 c.save();c.translate(480,80);c.rotate(t*.02);
 for(let i=0;i<260;i++){const r=40+hash(i)*720,a=hash(i+300)*TAU,k=.3+.7*Math.abs(wave(t,.8+hash(i),i));oval(c,Math.cos(a)*r,Math.sin(a)*r,1.1,1.1,alpha('#fff6e0',k*(.4+.6*hash(i+7))));}
 c.restore();
 // sun and moon trace their arcs and pale beside the light of the cross
 const u=cycle(e,40);
 orb(c,lerp(80,880,u),280-180*Math.sin(u*Math.PI),16,'#f5ead0','#b9c4e8',t);
 orb(c,lerp(880,80,u),300-160*Math.sin(u*Math.PI),22,'#ffd79a','#ffb060',t);
 cross(c,480,300,1,t,1.2+.3*open);
 glow(c,480,180,520,'#ffe9b8',.6+.4*open);
 // the roof beams draw back to show the sky
 for(const side of [-1,1]){const x0=480+side*(80+400*open);
  poly(c,linear(c,x0,0,x0+side*400,0,[[0,'#3a2620'],[1,'#120c10']]),[x0,0,x0+side*600,0,x0+side*600,H,x0,H]);}
 // the hearer and the table in silhouette, looking up
 ground(c,420,'#0b0810','#1a1220');
 poly(c,'#120c12',[300,420,660,420,650,440,310,440]);
 person(c,560,440,.8,{...hearer,robe:'#1a1520'},{sit:1,head:-.45,armR:[-2,-.3],armL:[-.6,1]},t,1);
 motes(c,t,0,0,W,H,'#fff0c8',60,1.6,4);
 finish(c,'#ffe1a8',.08);
};

export const scenesA:Record<string,ScenePainter>={
 title,pulpit,table:tableScene,abc,path:pathScene,burden,communion,heavens,
 lesson1:lesson(1),lesson2:lesson(2),lesson3:lesson(3),lesson4:lesson(4),lesson5:lesson(5),
};
