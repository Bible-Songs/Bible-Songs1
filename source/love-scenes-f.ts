// Immeasurable Love scenes F: kept safe (ship, swimmer, shepherd, vine, builder), the vital spark,
// Spurgeon's own testimony (littleChapel, rest, nextSunday), the soldier and the burning coal.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,path,poly,blob,stroke,curve,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,rain,snow,ground,grass,bird,sheep,flame,smoke,person,walking,hand,finish} from './love-kit';
import type {C,Look,Pose,ScenePainter} from './love-kit';

const hearer:Look={robe:'#4b5a73',old:true,beard:true,sash:'#8a6a45'};
const youth:Look={robe:'#23222d',hair:'#3a281c',skin:'#e2b294',sash:'#2f2c3a'};
const OLD_SKIN='#dcae8c';

/** Young Spurgeon: the figure plus a white collar and a dark coat lapel. */
function youngMan(c:C,x:number,y:number,s:number,pose:Pose,t:number,face=1){
 const p=person(c,x,y,s,youth,pose,t,2,face);
 const [hx,hy]=p.head;
 oval(c,hx-face*2*s,hy+25*s,8*s,4.5*s,'#f1ede4');
 stroke(c,'#15141c',2.2*s,[hx-face*2*s,hy+27*s,hx+face*4*s,hy+44*s]);
 return p;
}

/** Soft storm or glory cloud without a hard lower edge: shaded puffs, lit from above. */
function puffs(c:C,x:number,y:number,s:number,lit:string,shade:string,t:number,seed=1,drift=8,n=12){
 const dx=((x+250+t*drift)%(W+500)+W+500)%(W+500)-250;
 for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){const u=i/(n-1)-.5,px=dx+u*260*s+(hash(seed*9+i)-.5)*30*s,py=y-(1-4*u*u)*26*s*(.6+.6*hash(seed*3+i))+3*s*noise(t*.3+i),r=(20+20*hash(seed*7+i))*s*(1.2-Math.abs(u));
  if(pass===0)oval(c,px,py+r*.35,r*1.1,r*.7,alpha(shade,.5));
  else oval(c,px,py,r,r*.88,radial(c,px-r*.25,py-r*.5,r*.1,r*1.05,[[0,mix(lit,'#ffffff',.2)],[.55,lit],[1,mix(lit,shade,.7)]]));}
}

// ---------- the sea ----------
const sharp=(v:number)=>Math.pow((v+1)/2,1.7)*2-1;
function swell(x:number,t:number,amp:number,base:number,phase=0){
 return base-amp*(.6*sharp(Math.sin(x*.0105-t*1.05+phase))+.28*Math.sin(x*.027+t*1.6+phase*2+1)+.12*Math.sin(x*.061-t*2.7+2+phase));
}
function sea(c:C,t:number,base:number,amp:number,top:string,deep:string,foam:string,phase=0,caps=1){
 const ys:number[]=[];for(let x=-16;x<=W+16;x+=8)ys.push(swell(x,t,amp,base,phase));
 c.fillStyle=linear(c,0,base-amp,0,H,[[0,top],[1,deep]]);
 c.beginPath();c.moveTo(-16,H);ys.forEach((y,i)=>c.lineTo(-16+i*8,y));c.lineTo(W+16,H);c.closePath();c.fill();
 // foam streaks drifting down the wave faces
 c.save();c.lineCap='round';
 for(let r=1;r<=3;r++){c.setLineDash([18+r*10,40+r*16]);c.lineDashOffset=-t*(14+r*6)+r*30;c.strokeStyle=alpha(foam,.22/r);c.lineWidth=1.6;
  c.beginPath();ys.forEach((y,i)=>{const px=-16+i*8,py=y+r*amp*.32+4*Math.sin(i*.7+r);if(i)c.lineTo(px,py);else c.moveTo(px,py);});c.stroke();}
 c.restore();
 c.strokeStyle=alpha(foam,.4);c.lineWidth=2;c.beginPath();ys.forEach((y,i)=>{const px=-16+i*8;if(i)c.lineTo(px,y+1);else c.moveTo(px,y+1);});c.stroke();
 if(caps<=0)return;
 for(let i=1;i<ys.length-1;i++){const y=ys[i]??0;if(y<=(ys[i-1]??0)&&y<(ys[i+1]??0)&&y<base-amp*.15){
  const x=-16+i*8;
  for(let k=0;k<7;k++){const u=(k-3)/3,dx=u*amp*.9+3*noise(t*2+k+i),dy=-Math.abs(noise(t*2.6+k*1.3+i))*amp*.22;
   oval(c,x+dx,y+dy+3+Math.abs(u)*amp*.12,amp*.16*(1-Math.abs(u)*.6)*caps,amp*.07*caps,alpha('#f2f6f8',.6));}}}
}
/** A burst of spray from (x,y) repeating every `period` seconds. */
function spray(c:C,t:number,x:number,y:number,period:number,size:number,count=26,offset=0,dir=1){
 const k=cycle(t,period,offset);if(k>.55)return;const u=k/.55;
 glowing(c,()=>{for(let i=0;i<count;i++){
  const vx=(hash(i+offset*31)*1.4-.3)*dir,vy=.6+hash(i+9)*.9,px=x+vx*size*u*1.6,py=y-vy*size*u*1.8+size*2.2*u*u;
  const r=(1.2+2.4*hash(i+3))*(1-u*.5)*size/60;oval(c,px,py,r*1.4,r,alpha('#eef4f8',.55*(1-u)));}});
}

// ---------- 1. ship ----------
function drawShip(c:C,t:number){
 const flex=1+.18*noise(t*1.7)+.08*wave(t,3.1);
 // masts and rigging behind the sails
 stroke(c,'#2a2024',7,[-70,-55,-72,-310]);stroke(c,'#2a2024',7,[60,-60,58,-330]);
 stroke(c,'#2a2024',5,[180,-78,285,-128]);
 c.strokeStyle=alpha('#191418',.7);c.lineWidth=1.2;c.beginPath();
 for(const [mx,top] of [[-72,-310],[58,-330]] as const){c.moveTo(mx,top);c.lineTo(-175,-62);c.moveTo(mx,top);c.lineTo(190,-80);c.moveTo(mx,top+40);c.lineTo(mx-60,-60);c.moveTo(mx,top+40);c.lineTo(mx+60,-66);}
 c.moveTo(58,-330);c.lineTo(285,-128);c.stroke();
 // square sails bellying to leeward
 const sail=(x:number,top:number,bot:number,w:number,b:number)=>{
  const g=linear(c,x-w/2,0,x+w/2+b,0,[[0,'#f6ecd6'],[.55,'#e2d3b4'],[1,'#a8977c']]);
  c.fillStyle=g;c.beginPath();c.moveTo(x-w/2,top);c.quadraticCurveTo(x,top-8,x+w/2,top);
  c.quadraticCurveTo(x+w/2+b,(top+bot)/2,x+w/2*.92+b*.3,bot);c.quadraticCurveTo(x+b*.4,bot+b*.55,x-w/2*.92+b*.3,bot);
  c.quadraticCurveTo(x-w/2+b*.7,(top+bot)/2,x-w/2,top);c.fill();
  for(const u of [-.25,0,.25])curve(c,alpha('#7a6a55',.35),1.2,x+u*w,top+2,x+u*w+b*.75,(top+bot)/2,x+u*w*.92+b*.35,bot);
  stroke(c,'#2a2024',4,[x-w/2-6,top,x+w/2+6,top]);
 };
 for(const [x,ph] of [[-71,0],[59,1.3]] as const){const f=flex+.06*wave(t,2.3,ph);
  sail(x,x>0?-318:-298,x>0?-238:-222,x>0?96:104,16*f);sail(x,x>0?-228:-212,x>0?-118:-104,x>0?150:156,26*f);
  sail(x,x>0?-110:-98,-70,x>0?168:172,14*f);}
 // jib
 const jb=22*flex;c.fillStyle=linear(c,60,-300,280,-120,[[0,'#f3e8d0'],[1,'#b9a888']]);
 c.beginPath();c.moveTo(62,-318);c.quadraticCurveTo(190+jb,-230+jb,280,-130);c.lineTo(150,-96);c.quadraticCurveTo(110+jb*.5,-200,62,-318);c.fill();
 // pennant streaming from the main truck
 c.fillStyle='#9a2a26';c.beginPath();c.moveTo(-72,-310);
 for(let i=0;i<=8;i++){const u=i/8;c.lineTo(-72-u*70,-312+6*Math.sin(u*5-t*9)*u-u*4);}
 for(let i=8;i>=0;i--){const u=i/8;c.lineTo(-72-u*70,-300+6*Math.sin(u*5-t*9)*u-u*8+u*6);}c.fill();
}
function drawHull(c:C,t:number){
 c.fillStyle=linear(c,0,-80,0,40,[[0,'#4a3428'],[.35,'#24181a'],[1,'#0a080c']]);
 c.beginPath();c.moveTo(-178,-66);c.quadraticCurveTo(0,-44,192,-82);c.quadraticCurveTo(176,-14,122,20);c.quadraticCurveTo(0,40,-150,18);c.quadraticCurveTo(-182,-10,-178,-66);c.fill();
 // painted band with ports
 c.strokeStyle='#d8cdb4';c.lineWidth=6;c.beginPath();c.moveTo(-170,-46);c.quadraticCurveTo(0,-26,180,-62);c.stroke();
 for(let i=0;i<9;i++){const u=i/8,px=lerp(-140,150,u),py=-40+18*Math.sin(u*Math.PI)*-.4+(u*-22);oval(c,px,py+6,4,3,'#1a1416');}
 // rail
 c.strokeStyle='#6a4a32';c.lineWidth=4;c.beginPath();c.moveTo(-182,-80);c.quadraticCurveTo(0,-58,194,-96);c.stroke();
 for(let i=0;i<16;i++){const u=i/15,px=lerp(-176,186,u),py=lerp(-66,-82,u)-12*Math.sin(u*Math.PI)*-.3;stroke(c,'#4a3424',2,[px,py,px,py-14]);}
 // stern lantern
 oval(c,-184,-92,4,6,'#ffe2a0');glow(c,-184,-92,36,'#ffc870',.8+.2*noise(t*4));
 // wet highlight along the bow
 curve(c,alpha('#c9d6e0',.35),2,120,-70,170,-40,122,16);
}
const ship:ScenePainter=(c,t)=>{
 const fk=cycle(t,8.3),flash=fk<.04?1-fk/.04:(fk>.07&&fk<.1?.5:0);
 sky(c,mix('#141b29','#6c7896',flash*.7),mix('#2e3a4e','#8a96b0',flash*.5),'#5d6b80',H);
 // a break in the storm, light on the ship
 glow(c,700,30,360,'#ffe0a8',.8);
 rays(c,700,0,'#ffe6b8',t,7,.6,540,1);
 for(let i=0;i<5;i++)puffs(c,i*250-80,20+40*hash(i),1.4+.3*hash(i+2),'#465066','#0e121c',t,i+2,26);
 if(flash>.3){const n=Math.floor(t/8.3);let x=120+500*hash(n),y=0;const pts=[x,y];
  while(y<230){y+=20+18*hash(n+y);x+=(hash(n*3+y)-.5)*50;pts.push(x,y);}
  glowing(c,()=>{stroke(c,alpha('#cfd8ff',.5*flash),7,pts);stroke(c,alpha('#ffffff',flash),2,pts);});}
 sea(c,t*.8,236,9,'#4a5b70','#2a3a50','#c9d6e0',2,.5);
 haze(c,240,46,'#8d9bb0',t,.35);
 sea(c,t,300,46,'#33506a','#12202e','#e8f0f4',0,1);
 const sx=470+14*noise(t*.13),sy=swell(sx,t,46,300)+24,sl=(swell(sx+100,t,46,300)-swell(sx-100,t,46,300))/200;
 const rot=Math.atan(sl)*.9+.03*noise(t*.7),s=.84;
 at(c,sx,sy,s,()=>{
  drawShip(c,t);
  // the frightened passenger clutching the rail at the stern
  const fear=.5+.5*Math.abs(Math.sin(t*1.05));
  person(c,-118,-20,.44,{robe:'#3d3a4a',hat:'#1a1820',beard:true},{lean:-.1-.08*fear,head:.25+.15*fear,armR:[-.75-.1*fear,.35],armL:[-.55,.55]},t,3);
  drawHull(c,t);
 },rot);
 // the sea climbing the hull and sliding off again
 sea(c,t+.15,342,34,alpha('#2c4a60',.94),'#0d1824','#e8f0f4',.9,1);
 const bx=sx+Math.cos(rot)*200*s+Math.sin(rot)*80*s,by=sy+Math.sin(rot)*200*s-Math.cos(rot)*80*s;
 spray(c,t,bx,by+30,TAU/1.05,100,34,.15,1);spray(c,t,sx-150*s,sy+10,TAU/1.05,70,20,.62,-1);
 sea(c,t*1.08,448,56,'#1c3346','#060c14','#dfe9ef',2.4,1.4);
 spray(c,t,240,swell(240,t*1.08,56,448,2.4),4.7,80,24,.3,1);spray(c,t,760,swell(760,t*1.08,56,448,2.4),5.3,80,24,.7,-1);
 rain(c,t+.3,alpha('#dbe3ee',.22),70,.5,1300,30);
 finish(c,'#bcd0e6',.05);
};

// ---------- 2. swimmer ----------
function drawSwimmer(c:C,t:number,x:number,yw:number,s:number){
 oval(c,x-6*s,yw+20*s,46*s,12*s,'rgba(6,14,24,.35)');
 for(const side of [0,1]){
  const ph=t*2.3+side*Math.PI,up=Math.sin(ph),sx=x+(side?12:-8)*s,sy=yw;
  if(up>0){const k=up,fw=-Math.cos(ph);
   const ex=sx+fw*18*s-6*s,ey=sy-(8+k*34)*s,hx=sx+fw*54*s+10*s,hy=sy-(k*18-6)*s;
   stroke(c,mix('#d9a684','#5a3424',.25),11*s,[sx,sy,ex,ey,hx,hy]);stroke(c,'#e0b090',8*s,[sx,sy-1,ex,ey-1,hx,hy-1]);
   oval(c,hx,hy,6*s,5*s,'#e6b896');
   if(up<.25)spray(c,t,hx,yw,Math.PI*2/2.3,26*s,10,side*.5+.05,side?1:-1);}
  else stroke(c,alpha('#c08a6a',.25),9*s,[sx,sy+4*s,sx+Math.cos(ph)*40*s,sy+14*s]);
 }
 const turn=.25*wave(t,1.15),hx=x,hy=yw-15*s;
 at(c,hx,hy,s,()=>{
  oval(c,0,0,16,19,radial(c,6,-8,2,22,[[0,'#f3cdb0'],[1,'#a06a50']]));
  oval(c,12,1,3,4,'#b07858');oval(c,8,-3,1.8,2.2,'#2a1d1f');
  blob(c,'#2a2220',[-17,6,-18,-12,-6,-21,9,-20,16,-12,8,-13,-4,-8,-10,6]);
  glowing(c,()=>oval(c,4,-14,10,5,alpha('#fff0c0',.5)));
 },turn);
 c.strokeStyle=alpha('#eef5f8',.6);c.lineWidth=2*s;
 for(let i=0;i<2;i++){const k=cycle(t,2.2,i*.5);c.globalAlpha=1-k;c.beginPath();c.ellipse(x,yw+3*s,(22+40*k)*s,(5+8*k)*s,0,0,TAU);c.stroke();}
 c.globalAlpha=1;
 oval(c,x,yw+4*s,26*s,6*s,alpha('#3d6076',.9));
}
const swimmer:ScenePainter=(c,t,e)=>{
 const open=after(e,8,10),z=lerp(1.65,1,open);
 c.save();c.translate(480,330);c.scale(z,z);c.translate(-480,-330);
 sky(c,mix('#1e2738','#e9b878',open*.75),mix('#3d4a62','#ffe0a8',open*.7),mix('#5c6c82','#ffdca0',open*.45),H);
 // the Head in glory: light, not features
 const gx=480,gy=74,pul=.85+.15*wave(t,1.1);
 glow(c,gx,gy,460,'#fff0c0',.55+.7*open);
 rays(c,gx,gy,'#fff3cf',t,16,TAU*.98,640,.35+.85*open);
 // golden clouds of glory beneath the Head
 for(let i=0;i<4;i++)puffs(c,gx+(i-1.5)*170,gy+92+14*Math.abs(i-1.5),.9,mix('#7a7a90','#ffe6b8',open),mix('#3a4058','#e0a070',open),t,i+11,0,10);
 glowing(c,()=>{
  c.fillStyle=linear(c,0,gy,0,gy+150,[[0,alpha('#fff6dc',.5*open)],[1,alpha('#fff6dc',0)]]);
  c.beginPath();c.moveTo(gx-20,gy+24);c.quadraticCurveTo(gx-70,gy+60,gx-80,gy+150);c.lineTo(gx+80,gy+150);c.quadraticCurveTo(gx+70,gy+60,gx+20,gy+24);c.fill();
  // arms of light spread out over the sea below
  for(const side of [-1,1]){c.strokeStyle=alpha('#fff2c8',.22*open);c.lineCap='round';c.lineWidth=18;c.beginPath();c.moveTo(gx+side*20,gy+40);c.quadraticCurveTo(gx+side*150,gy+40+6*wave(t,.7,side),gx+side*230,gy+120);c.stroke();}
  oval(c,gx,gy,34*pul,40*pul,radial(c,gx,gy,0,44,[[0,'rgba(255,255,250,1)'],[.6,'rgba(255,240,200,.85)'],[1,'rgba(255,220,150,0)']]));
  c.strokeStyle=alpha('#fff2c8',.5);c.lineWidth=3;
  for(let i=0;i<3;i++){c.beginPath();c.arc(gx,gy,58+i*16+4*wave(t,1.4,i),0,TAU);c.stroke();}
 });
 // storm clouds part to either side
 for(const side of [-1,1])for(let i=0;i<3;i++)puffs(c,gx+side*(180+300*open+i*130),170+i*30,1.2-.15*i,mix('#4c5670','#d8b090',open*.8),mix('#151a28','#7a5060',open*.7),t,i+(side>0?5:1),side*3*open);
 // the beam from the Head to the swimmer
 const sx=480,yw=swell(sx,t,30,330);
 glowing(c,()=>{c.fillStyle=linear(c,0,gy,0,yw+40,[[0,alpha('#fff4d0',.5)],[1,alpha('#ffe6a8',.22)]]);
  c.beginPath();c.moveTo(gx-22,gy+30);c.lineTo(gx+22,gy+30);c.lineTo(sx+90,yw+40);c.lineTo(sx-90,yw+40);c.closePath();c.fill();});
 sea(c,t*.8,250,10,mix('#4a5b70','#c9a27a',open*.6),'#2a3a50','#d9e4ec',2,.5);
 sea(c,t,330,30,mix('#33506a','#6a7a80',open*.4),'#11202e','#eef4f8',0,1);
 glowing(c,()=>oval(c,sx,yw+6,150,22,radial(c,sx,yw+6,0,150,[[0,alpha('#ffe9b0',.55)],[1,alpha('#ffe9b0',0)]])));
 // the other members of the body, every one kept above the waves
 for(const [mx,ms,ph] of [[250,.5,1.7],[720,.55,3.1],[120,.38,4.6],[860,.4,.8]] as const){
  const my=swell(mx,t,30,330);
  glowing(c,()=>{stroke(c,alpha('#ffe6a8',.18*open),2,[gx,gy+30,mx,my-10]);});
  drawSwimmer(c,t+ph,mx,my,ms);}
 drawSwimmer(c,t,sx,yw,1);
 sea(c,t*1.05,420,34,'#203a4e','#050b12','#e8f0f4',2.2,1.2);
 c.restore();
 rain(c,t,alpha('#dbe3ee',.18*(1-open)),60,.4,1200,24);
 finish(c,'#ffd9a0',.06+.04*open);
};

// ---------- 3. shepherd ----------
function wolf(c:C,x:number,y:number,s:number,t:number,gait:number,crouch:number,face:number,lit:number){
 at(c,x,y,s,()=>{
  const bob=Math.abs(Math.cos(gait))*3,body=-50+crouch*14-bob,fur='#2b2c38',dark='#111118';
  oval(c,0,2,70,8,'rgba(0,0,0,.35)');
  const leg=(lx:number,ph:number,col:string)=>{const a=.5*Math.sin(gait+ph);stroke(c,col,8,[lx,body+10,lx+Math.sin(a)*16,body+30-crouch*6,lx+Math.sin(a)*26-3,-1]);};
  leg(-30,0,dark);leg(34,Math.PI,dark);
  c.strokeStyle=fur;c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(-50,body-4);c.quadraticCurveTo(-82,body+6+crouch*10,-94,body+30+crouch*10);c.stroke();
  blob(c,linear(c,0,body-24,0,body+18,[[0,'#545462'],[.5,fur],[1,dark]]),[-58,body,-44,body-20,6,body-22,40,body-28,56,body-12,46,body+14,4,body+14,-44,body+14]);
  const hx=60,hy=body-24+crouch*18+2*wave(t,1.3);
  blob(c,linear(c,hx,hy-14,hx,hy+12,[[0,'#4a4a58'],[1,dark]]),[38,body-22,hx-6,hy-12,hx+14,hy-14,hx+42,hy+2,hx+42,hy+9,hx+18,hy+13,42,body+8]);
  poly(c,fur,[hx-2,hy-11,hx+3,hy-30+crouch*12,hx+12,hy-12]);poly(c,dark,[hx+6,hy-11,hx+12,hy-27+crouch*12,hx+17,hy-11]);
  glowing(c,()=>{oval(c,hx+18,hy-4,3,2,'#ffd25a');oval(c,hx+18,hy-4,9,6,alpha('#ffb030',.35));});
  leg(-22,Math.PI*.5,fur);leg(42,Math.PI*1.5,fur);
  if(lit>0)curve(c,alpha('#ffcf8a',.55*lit),3,-40,body-21,10,body-30,hx+30,hy-8);
 },0,face<0);
}
/** The great cupped hand; `layer` 0 draws what is behind the sheep, 1 what is in front. */
function cuppedHand(c:C,t:number,close:number,layer:0|1){
 const skin='#d9a684',dark=mix(skin,'#4a2a1c',.45),light=mix(skin,'#fff2dc',.35);
 const finger=(bx:number,by:number,lens:readonly number[],a0:number,a1:number,curl:number,w:number)=>{
  let x=bx,y=by,a=lerp(a0,a1,close);const pts=[x,y];
  for(const l of lens){x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push(x,y);a+=curl*close;}
  // tapered: each joint a little narrower, outlined, lit from above
  for(let i=0;i+3<pts.length;i+=2){const k=1-i*.06,seg=[pts[i]??0,pts[i+1]??0,pts[i+2]??0,pts[i+3]??0];
   stroke(c,dark,w*k+5,seg);}
  for(let i=0;i+3<pts.length;i+=2){const k=1-i*.06,seg=[pts[i]??0,pts[i+1]??0,pts[i+2]??0,pts[i+3]??0];
   stroke(c,skin,w*k,seg);stroke(c,alpha(light,.45),w*k*.38,seg.map((v,j)=>j%2?v-w*k*.2:v+w*k*.06));}
  const ex=x-Math.cos(a-curl*close)*w*.22,ey=y-Math.sin(a-curl*close)*w*.22;
  oval(c,ex,ey,w*.26,w*.2,alpha('#ffe8dc',.75),a);
  for(let i=1;i<pts.length/2-1;i++){const jx=pts[i*2]??0,jy=pts[i*2+1]??0;curve(c,alpha('#7a4a34',.4),1.6,jx-w*.25,jy-2,jx,jy+3,jx+w*.25,jy-2);}
 };
 const breathe=.04*wave(t,.9);
 if(layer===0){
  // the shepherd's coat sleeve and the wrist, from the lower right
  stroke(c,dark,96,[236,10,330,40]);stroke(c,skin,88,[236,8,330,38]);
  stroke(c,'#2e2218',150,[700,420,460,170,300,52]);stroke(c,'#5c4630',136,[700,412,460,162,300,44]);
  for(let i=0;i<5;i++)curve(c,alpha('#2a1e14',.5),3,320+i*36,30+i*34,360+i*40,90+i*30,330+i*44,130+i*36);
  stroke(c,'#e8dcc4',14,[262,-18,300,96]);
  oval(c,0,0,214,52,radial(c,-20,-20,10,230,[[0,light],[.7,skin],[1,dark]]));
  // the far fingers
  oval(c,-10,-6,190,34,alpha('#7a4a34',.25));
  finger(-190,-26,[58,46,34],Math.PI+.15,TAU*.75-.2,.5+breathe,36);
  finger(-200,-6,[64,50,36],Math.PI+.1,TAU*.75-.12,.52+breathe,39);
  return;
 }
 c.fillStyle=linear(c,0,0,0,110,[[0,skin],[.6,mix(skin,'#7a4a34',.3)],[1,dark]]);
 c.beginPath();c.ellipse(0,0,214,52,0,0,Math.PI);c.lineTo(-196,36);c.quadraticCurveTo(-10,128,200,52);c.closePath();c.fill();
 curve(c,alpha('#fff0dc',.4),4,-180,22,0,72,190,24);
 for(let i=0;i<3;i++)curve(c,alpha('#7a4a34',.3),1.5,-60+i*50,60,-40+i*50,80,-20+i*50,74);
 finger(-196,14,[64,50,36],Math.PI+.05,TAU*.75-.02,.55+breathe,40);
 finger(-184,36,[56,44,32],Math.PI-.02,TAU*.75+.08,.58+breathe,36);
 // thumb rising in front
 finger(150,54,[62,48],Math.PI+.3,TAU*.75-.55,.45+breathe,42);
}
const shepherd:ScenePainter=(c,t,e)=>{
 sky(c,'#070a1c','#18204a','#3a3660',300);
 for(let i=0;i<90;i++){const k=.3+.7*Math.abs(wave(t,.6+hash(i),i));oval(c,hash(i)*W,hash(i+40)*230,1,1,alpha('#fff8e8',k*.8));}
 orb(c,150,80,16,'#f2ecd8','#9fb0d8',t);
 cloud(c,520,70,.8,'#2e3458','#0c0f22',t,4,4);
 ridge(c,250,30,160,3,'#151a33');haze(c,260,60,'#3a4070',t,.3);
 ridge(c,300,24,120,6,'#10142a');
 ground(c,300,'#0d120e','#1a2218');
 // the fold wall behind
 const lightK=.85+.1*noise(t*.5);
 glow(c,470,250,420,'#ffd48a',.8*lightK);
 rays(c,470,-40,'#ffe6b0',t,7,.45,420,.9);
 c.fillStyle=radial(c,470,380,40,360,[[0,alpha('#c9a466',.55)],[.6,alpha('#5a5a3a',.25)],[1,'rgba(0,0,0,0)']]);c.fillRect(0,250,W,H-250);
 for(let i=0;i<26;i++){const u=i/25,x=lerp(150,800,u),y=292-22*Math.sin(u*Math.PI);
  oval(c,x,y,22+6*hash(i),12+3*hash(i+3),radial(c,x-6,y-6,2,26,[[0,mix('#8f8670','#2a2a24',Math.abs(u-.5)*1.3)],[1,'#24231e']]));}
 grass(c,t,0,W,H,'#1f2a18',24,6,.8);
 // the hand closes around the flock and holds it
 const close=after(e,.8,6)*.9+.1,lift=-8*after(e,.8,6)+4*wave(t,.6);
 at(c,500,318+lift,.95,()=>{
  cuppedHand(c,t,close,0);
  for(const [x,y,s,ph,f] of [[-120,-4,1.05,0,1],[-40,-14,.95,1.3,-1],[50,-6,1.1,2.1,1],[-80,22,.9,3.3,1],[20,26,.85,4.2,-1]] as const)
   sheep(c,x+3*wave(t,.4,ph),y,s,t*.6+ph,ph,f);
  cuppedHand(c,t,close,1);
 });
 glowing(c,()=>oval(c,430,250,240,100,radial(c,430,250,0,240,[[0,alpha('#ffe0a0',.16)],[1,alpha('#ffe0a0',0)]])));
 // the wolf circles at the edge of the light, and slinks away again and again
 // (alternating a near pass and a far pass on the dark left side)
 const n=Math.floor((e+5)/12),k=cycle(e+5,12),far=n%2===1;
 const near=k<.42?ease(k/.42):k<.6?1:1-ease((k-.6)/.4);
 const wx=lerp(-120,far?200:150,near),wy=far?352:446,ws=far?.7:1.25;
 const leaving=k>=.6,face=leaving?-1:1,gaitRate=leaving?11:6;
 const crouch=k>.38&&k<.62?ease((k-.38)/.08)*.9:(leaving?.55:.15);
 wolf(c,wx,wy,ws,t,e*gaitRate*(k>.42&&k<.6?.12:1),crouch,face,clamp(near*1.2));
 motes(c,t,250,100,440,280,'#ffe8b8',30,1.5,4);
 finish(c,'#ffcf9a',.07);
};

// ---------- 4. vine ----------
function vineLeaf(c:C,x:number,y:number,r:number,rot:number,unf:number){
 if(r*unf<1)return;
 at(c,x,y,1,()=>{
  c.scale(.25+.75*unf,unf);
  const pts:number[]=[];for(let i=0;i<20;i++){const a=i/20*TAU,rad=r*(.72+.28*Math.abs(Math.cos(a*2.5)));pts.push(r+Math.cos(a)*rad,Math.sin(a)*rad*.92);}
  blob(c,radial(c,r*.7,-r*.4,r*.1,r*1.5,[[0,'#b8d872'],[.6,'#5e9a3a'],[1,'#2c5a24']]),pts);
  c.strokeStyle=alpha('#e8f6b0',.5);c.lineWidth=1.2;c.beginPath();
  for(const a of [0,-1.1,1.1,-2.1,2.1]){c.moveTo(r*.1,0);c.lineTo(r+Math.cos(a)*r*.8,Math.sin(a)*r*.75);}c.stroke();
 },rot-(1-unf)*1.2);
}
function tendril(c:C,x:number,y:number,a:number,len:number,curl:number,col:string){
 let px=x,py=y,ang=a;const pts=[px,py],n=22;
 for(let k=0;k<n;k++){px+=Math.cos(ang)*len/n;py+=Math.sin(ang)*len/n;pts.push(px,py);ang+=curl*(k/n)*.9;}
 stroke(c,col,1.6,pts);
}
function bramble(c:C,x:number,y:number,decay:number,t:number){
 const col=mix('#7a5a3c','#2a2220',decay);
 const br=(px:number,py:number,a:number,len:number,d:number,id:number)=>{
  const droop=decay*.5*(a<-Math.PI/2?-1:1),aa=a+droop+.03*wave(t,1.2,id);
  const ex=px+Math.cos(aa)*len,ey=py+Math.sin(aa)*len;
  stroke(c,col,Math.max(1.2,(5-d)*1.7),[px,py,(px+ex)/2+(hash(id)-.5)*10,(py+ey)/2,ex,ey]);
  for(let k=1;k<4;k++){const u=k/4,tx=lerp(px,ex,u),ty=lerp(py,ey,u),sd=k%2?1:-1,na=aa+sd*1.2;
   poly(c,col,[tx-2,ty,tx+Math.cos(na)*7,ty+Math.sin(na)*7,tx+2,ty]);}
  if(d<4){br(ex,ey,aa-.5-.35*hash(id),len*.74,d+1,id*2+1);br(ex,ey,aa+.45+.35*hash(id+3),len*.7,d+1,id*2+2);}
 };
 for(let i=0;i<4;i++)br(x+(i-1.5)*10,y,-Math.PI/2+(i-1.5)*.45,58-6*Math.abs(i-1.5),0,i+2);
}
const vine:ScenePainter=(c,t,e)=>{
 const g=clamp((e-3)/30),sunK=.7+.5*g;
 sky(c,'#425086','#e7a77c','#ffe1ae',360);
 orb(c,760,90,32,'#ffe9b8','#ffc070',t);glow(c,760,90,420,'#ffd79a',.5*sunK);
 rays(c,760,90,'#fff0c8',t,9,1.5,700,.7*sunK);
 cloud(c,160,80,1,'#fbe2cf','#b98a90',t,2,4);
 ridge(c,330,40,200,4,alpha('#8a7896',.75),t*1.5);haze(c,330,90,'#ffd9b0',t,.35);
 ridge(c,372,30,140,7,'#6a6a48',t*3);
 ground(c,380,'#3e2c1c','#6a5236');
 for(let i=0;i<30;i++){const x=hash(i)*W,y=388+hash(i+3)*90;oval(c,x,y,4+6*hash(i+5),2+2*hash(i+6),alpha('#2a1c12',.5));}
 // the old thorn-bush withers and crumbles into the ground
 const decay=after(e,1,8);
 if(decay<1){c.save();c.globalAlpha=1-decay;at(c,470,412,1-.55*decay,()=>bramble(c,0,0,decay,t));c.restore();}
 for(let i=0;i<22;i++){const k=clamp((e-1.5-hash(i)*6)/3.5);if(k<=0||k>=1)continue;
  const px=470+(hash(i+2)-.5)*200+k*40*(hash(i+5)-.5),py=lerp(300+hash(i+9)*90,415,k*k);
  at(c,px,py,1,()=>poly(c,alpha('#4a3424',1-k*.6),[-5,0,0,-2,6,1,0,3]),k*8+i);}
 // the rustic trellis it climbs
 for(const [x0,x1] of [[360,380],[620,640]] as const){stroke(c,'#4a3626',10,[x0,420,x1,70]);stroke(c,alpha('#c9a77a',.45),2.5,[x0+3,418,x1+3,72]);}
 for(const y of [130,220,310]){const u=(420-y)/350;stroke(c,'#5a4330',6,[lerp(360,380,u)-14,y+4,lerp(620,640,u)+14,y-4]);}
 c.strokeStyle=alpha('#6a5038',.8);c.lineWidth=2.5;c.beginPath();
 for(let i=0;i<5;i++){c.moveTo(366+i*60,410);c.lineTo(366+i*60+130,90);c.moveTo(626-i*60,410);c.lineTo(626-i*60-130,90);}c.stroke();
 // the new vine: main stem and side shoots that follow it
 const shoot=(P:(u:number)=>readonly [number,number],gg:number,width:number,leaves:number,seed:number,grapes:boolean)=>{
  if(gg<=0)return;const steps=Math.max(2,Math.ceil(gg*40));
  c.strokeStyle=mix('#3e5a24','#7aa840',.3);c.lineCap='round';
  for(let i=0;i<steps;i++){const u0=i/40,u1=Math.min(gg,(i+1)/40);if(u0>=gg)break;const [x0,y0]=P(u0),[x1,y1]=P(u1);
   stroke(c,mix('#4a3a22','#7aa840',Math.min(1,u0*2.5)),lerp(width,2.5,u0),[x0,y0,x1,y1]);}
  for(let i=0;i<leaves;i++){const u=.08+i*(.88/leaves);if(u>gg)break;const age=(gg-u)*30,un=ease(age/3),[x,y]=P(u),side=(i+seed)%2?1:-1;
   const a=(side>0?-.45:Math.PI+.45)+.16*wave(t,1.1,i+seed)+.08*noise(t*.6+i),r=(34-12*u)*(.85+.3*hash(i+seed));
   stroke(c,'#5a7a32',3,[x,y,x+Math.cos(a)*16*un,y+Math.sin(a)*16*un]);
   vineLeaf(c,x+Math.cos(a)*16*un,y+Math.sin(a)*16*un,r,a,un);
   if(i%2===0&&age>2){const ta=(side>0?-1.1:-2)+.25*wave(t,1.6,i),cu=ease((age-2)/4);tendril(c,x,y,ta,40*cu+3,(2.4+.6*wave(t,1.4,i))*cu*side,'#a8cc62');}
   if(grapes&&i%3===1&&e>22){const gk=after(e,22+i*.8,4);for(let j=0;j<9;j++){const row=Math.floor(j/3),gx=x-side*10+(j%3-1)*7*(1-row*.2),gy=y+16+row*8+2*wave(t,.9,i);
    oval(c,gx,gy,5*gk,5.6*gk,radial(c,gx-1.5,gy-2,.5,7,[[0,'#c8a8d8'],[1,'#3e2050']]));}}}
  if(gg<1){const [x,y]=P(gg);glow(c,x,y,46,'#fff2b0',.9);oval(c,x,y,5,6,'#d8f0a0');}
 };
 const main=(u:number)=>[lerp(490,560,u)+46*Math.sin(u*8.5)*(.3+.7*u)+5*wave(t,.8,u*4)*u,lerp(420,52,u)] as const;
 shoot(main,g,13,16,0,true);
 for(const [u0,dir,len,sd] of [[.3,-1,200,3],[.5,1,180,5],[.72,-1,170,7],[.82,1,150,9]] as const){
  const [ox,oy]=main(u0),gg=clamp((g-u0)*2.2);
  shoot(u=>[ox+dir*len*u,oy-30*Math.sin(u*Math.PI)-u*30+4*wave(t,.9,sd+u*3)*u] as const,gg,6,6,sd,false);}
 // butterflies around the new growth
 for(let i=0;i<2;i++){const bx=560+130*Math.sin(t*.35+i*2.5)+30*noise(t*.7+i),by=240+80*Math.sin(t*.52+i*1.7)-60*g,f=Math.abs(wave(t,14,i));
  oval(c,bx-5*f,by,7*f+1,5,alpha(i?'#fff2b0':'#f7c070',.9));oval(c,bx+5*f,by,7*f+1,5,alpha(i?'#fff2b0':'#f7c070',.9));stroke(c,'#3a2a20',1.5,[bx,by-3,bx,by+3]);}
 grass(c,t,0,W,H,'#4a6a2a',22,5,1);grass(c,t,0,W,400,alpha('#7a9a48',.6),9,6,.6);
 motes(c,t,420,60,400,360,'#fff2c8',40,1.6,7);
 finish(c,'#ffd9a0',.09);
};

// ---------- 5. builder ----------
const ARCH={cx:580,cy:318,ri:124,ro:174,n:11};
const ORDER=[0,10,1,9,2,8,3,7,4,6,5];
function stonePts(i:number){const {cx,cy,ri,ro,n}=ARCH,a0=Math.PI-i*Math.PI/n-.012,a1=Math.PI-(i+1)*Math.PI/n+.012;
 const key=i===5?12:0;
 return [cx+Math.cos(a0)*ri,cy-Math.sin(a0)*ri,cx+Math.cos(a0)*(ro+key),cy-Math.sin(a0)*(ro+key),cx+Math.cos(a1)*(ro+key),cy-Math.sin(a1)*(ro+key),cx+Math.cos(a1)*ri,cy-Math.sin(a1)*ri];}
function stone(c:C,pts:readonly number[],dx:number,dy:number,key:boolean){
 const q=pts.map((v,i)=>v+(i%2?dy:dx));
 const xs=q.filter((_,i)=>i%2===0),ys=q.filter((_,i)=>i%2===1);
 const mx=xs.reduce((a,b)=>a+b,0)/4,my=ys.reduce((a,b)=>a+b,0)/4;
 poly(c,linear(c,mx-30,my-30,mx+30,my+30,key?[[0,'#fff0c4'],[1,'#c89a5a']]:[[0,'#e8d4ac'],[.6,'#c2a478'],[1,'#8a6e4c']]),q);
 c.strokeStyle=alpha('#5a4430',.7);c.lineWidth=1.5;c.beginPath();c.moveTo(q[0]??0,q[1]??0);for(let i=2;i<8;i+=2)c.lineTo(q[i]??0,q[i+1]??0);c.closePath();c.stroke();
 return [mx,my] as const;
}
const builder:ScenePainter=(c,t,e)=>{
 sky(c,'#5a6fa0','#f2c08c','#ffe2b0',400);
 orb(c,840,150,26,'#fff0c0','#ffc070',t);
 cloud(c,180,90,1.2,'#fde6cf','#b88a8c',t,1,5);cloud(c,640,50,.9,'#fbe4d0','#b88a8c',t,3,6);
 ridge(c,360,50,220,2,alpha('#8a7a9a',.7),t*1.5);haze(c,360,80,'#ffd9b0',t,.4);
 // a finished city far off: towers, roofs and a dome in the haze
 const cityC=alpha('#9a8894',.55);
 for(let i=0;i<14;i++){const x=10+i*70+16*hash(i),h=24+34*hash(i+4),w=26+18*hash(i+7);
  poly(c,cityC,[x,382,x,382-h,x+w,382-h,x+w,382]);
  if(hash(i+9)>.5)poly(c,cityC,[x-3,382-h,x+w/2,382-h-22*hash(i+2)-8,x+w+3,382-h]);
  else poly(c,cityC,[x+w*.3,382-h,x+w*.3,382-h-30,x+w*.5,382-h-46,x+w*.7,382-h-30,x+w*.7,382-h]);}
 c.fillStyle=cityC;c.beginPath();c.arc(120,336,26,Math.PI,TAU);c.fill();
 haze(c,370,40,'#ffe2b8',t,.35);
 ground(c,380,'#6a5034','#b09068');
 for(let i=0;i<12;i++)stroke(c,alpha('#5a4228',.25),1.5,[0,390+i*8+i*i*.6,W,390+i*8+i*i*.6]);
 const {cx,cy,ri,ro}=ARCH;
 oval(c,cx,436,250,16,'rgba(40,24,14,.3)');
 // the piers, course by course
 for(const px of [cx-ro,cx+ri])for(let r=0;r<Math.round((430-cy)/28);r++){const y=430-r*28,w=ro-ri,off=r%2?6:0;
  poly(c,linear(c,px,y-28,px+w,y,[[0,'#e2cca2'],[1,'#9a7c56']]),[px,y,px+w,y,px+w,y-27,px,y-27]);
  stroke(c,alpha('#5a4430',.6),1.4,[px,y,px+w,y]);stroke(c,alpha('#5a4430',.5),1.2,[px+w*.5+off-3,y,px+w*.5+off-3,y-27]);}
 // wooden centering supports the arch until the keystone is in
 const strike=after(e,19.5,2.5);
 if(strike<1){c.save();c.globalAlpha=1-strike;c.translate(0,strike*40);
  c.strokeStyle='#6a4628';c.lineWidth=7;c.beginPath();c.arc(cx,cy,ri-4,Math.PI,TAU);c.stroke();
  for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4;stroke(c,'#5a3a20',4,[cx,cy+20,cx+Math.cos(a)*(ri-6),cy+Math.sin(a)*(ri-6)]);}
  stroke(c,'#5a3a20',6,[cx-ri,cy+4,cx+ri,cy+4]);stroke(c,'#5a3a20',6,[cx,cy+4,cx,430]);c.restore();}
 // the builder of light
 const step=1.6,j=Math.min(10,Math.max(0,Math.floor((e-.5)/step))),q=e>18.1?1:cycle(e-.5,step);
 const done=after(e,18.4,2),hymn=done*(.85+.15*wave(t,.9));
 const bend=q<.3?ease(q/.3):q<.5?1-ease((q-.3)/.2):0,raise=q>=.3&&q<.75?ease((q-.3)/.2)*(1-ease((q-.6)/.15)):0;
 const pose:Pose=done>0?{lean:-.05*hymn,head:-.3*hymn,armR:[-2.6*hymn-.2*(1-hymn),.2],armL:[-2.4*hymn,.3]}
  :{lean:.22*bend,kneel:.45*bend,head:.35*bend-.1*raise,armR:[lerp(lerp(-.4,-.7,bend),-2.5,raise),lerp(lerp(.6,.3,bend),.2,raise)],armL:[lerp(lerp(-.3,-.6,bend),-2.3,raise),lerp(lerp(.7,.4,bend),.2,raise)]};
 glow(c,250,280,200,'#fff0c0',.9);
 rays(c,250,120,'#fff6dc',t,8,TAU*.9,220,.5);
 const pile=10-Math.min(11,j+(q>.5?1:0));
 for(let i=0;i<pile;i++){const x=300+(i%4)*24,y=432-Math.floor(i/4)*16;poly(c,linear(c,x,y-16,x+22,y,[[0,'#e2cca2'],[1,'#8a6e4c']]),[x,y,x+22,y,x+20,y-15,x+2,y-15]);}
 const p=person(c,240,432,1.2,{robe:'#efe2c2',skin:'#f0d2b2',hood:'#f8f0dc',sash:'#d8a84a',light:1},pose,t,0);
 glowing(c,()=>{oval(c,240,310,80,140,radial(c,240,310,0,140,[[0,alpha('#fff4d8',.32)],[1,alpha('#fff4d8',0)]]));});
 // stones already set
 for(let k=0;k<11;k++){const i=ORDER[k]??0,land=1.3+k*step+.9;if(e<land)continue;
  const pts=stonePts(i);const [mx,my]=stone(c,pts,0,0,i===5);
  const flash=1-clamp((e-land)/1.2);if(flash>0){glow(c,mx,my,70,'#fff0c0',flash);smoke(c,mx,my+10,t,'#e8d8c0',4,30);}}
 // the stone in flight
 for(let k=0;k<11;k++){const fly=(e-(1.3+k*step))/.9;if(fly<=0||fly>=1)continue;
  const i=ORDER[k]??0,pts=stonePts(i),xs=pts.filter((_,n)=>n%2===0),ys=pts.filter((_,n)=>n%2===1);
  const mx=xs.reduce((a,b)=>a+b,0)/4,my=ys.reduce((a,b)=>a+b,0)/4,u=ease(fly);
  const sx=p.right[0],sy=p.right[1]-10,cxp=(sx+mx)/2,cyp=Math.min(sy,my)-120;
  const x=(1-u)*(1-u)*sx+2*(1-u)*u*cxp+u*u*mx,y=(1-u)*(1-u)*sy+2*(1-u)*u*cyp+u*u*my;
  glow(c,x,y,60,'#fff0c0',.8);
  at(c,x,y,1,()=>{stone(c,pts,-mx,-my,i===5);},(1-u)*.6);
  glowing(c,()=>stroke(c,alpha('#fff0c0',.3),3,[sx,sy,lerp(sx,x,.6),lerp(sy,y,.6)-20,x,y]));}
 // banners of victory raised over the finished arch
 const rise=after(e,21,3.5);
 if(rise>0)for(const [bx,col,ph] of [[cx-58,'#b02a2a',0],[cx+58,'#f2e2b0',1.3],[cx,'#d8a83a',2.4]] as const){
  const top=cy-ro-(bx===cx?18:-6),ph2=top-lerp(0,bx===cx?118:92,rise);
  stroke(c,'#4a3424',4,[bx,top+6,bx,ph2]);oval(c,bx,ph2-3,4,4,'#e8c870');
  const w=bx===cx?90:72,h=bx===cx?40:32;c.fillStyle=linear(c,bx,0,bx+w,0,[[0,col],[1,mix(col,'#3a1a14',.35)]]);c.beginPath();
  for(let i=0;i<=10;i++){const u=i/10,yy=ph2+4+9*Math.sin(u*4-t*5+ph)*u*rise;if(i)c.lineTo(bx+u*w*rise,yy);else c.moveTo(bx,yy);}
  for(let i=10;i>=0;i--){const u=i/10,yy=ph2+4+h-u*h*.3+9*Math.sin(u*4-t*5+ph+.4)*u*rise;c.lineTo(bx+u*w*rise,yy);}c.closePath();c.fill();
  glowing(c,()=>{c.fillStyle=alpha('#fff4d0',.18);c.fillRect(bx,ph2+4,w*rise*.5,h*.4);});}
 if(done>0){rays(c,cx,cy-ro,'#fff2c8',t,10,TAU*.9,380,done*.9);motes(c,t,cx-220,40,440,300,'#fff0c8',36,1.8,10);}
 for(let i=0;i<4;i++)bird(c,(i*240+t*26)%(W+100)-50,70+30*Math.sin(i*2.1)+8*wave(t,.6,i),.7,t,'#3a3040',i);
 finish(c,'#ffd9a0',.09);
};

// ---------- 6. spark ----------
const spark:ScenePainter=(c,t,e)=>{
 const storm=after(e,9,4),pour=storm*(.55+.45*Math.max(0,Math.sin(t*.7)));
 sky(c,mix('#070a1e','#10141f',storm),mix('#1a1f44','#252a36',storm),mix('#3a3456','#3a3a44',storm),360);
 for(let i=0;i<120;i++){const k=.3+.7*Math.abs(wave(t,.7+hash(i),i));oval(c,hash(i)*W,hash(i+40)*300,1.1,1.1,alpha('#fff8e8',k*(1-storm*.8)));}
 ridge(c,330,40,200,2,'#141632');
 // a sleeping village far off, one window lit
 for(let i=0;i<7;i++){const x=640+i*42,h=18+12*hash(i);poly(c,'#0e1026',[x,352,x,352-h,x+18,340-h,x+36,352-h,x+36,352]);if(hash(i+3)>.6)oval(c,x+18,348-h*.5,3,3,alpha('#ffcf7a',.7+.2*noise(t+i)));}
 ridge(c,370,30,140,5,'#0c0e20');
 ground(c,400,'#08080e','#14141e');
 // a bare tree bending in the wind on the left
 at(c,130,420,1,()=>{const w=.04*wave(t,.9)+.06*storm*noise(t*1.4);
  const br=(px:number,py:number,a:number,len:number,d:number,id:number)=>{const aa=a+w*d;const ex=px+Math.cos(aa)*len,ey=py+Math.sin(aa)*len;stroke(c,'#05050a',Math.max(1,(5-d)*3),[px,py,ex,ey]);
   if(d<4){br(ex,ey,aa-.5-.2*hash(id),len*.72,d+1,id*2+1);br(ex,ey,aa+.42+.2*hash(id+2),len*.7,d+1,id*2+2);}};
  br(0,0,-Math.PI/2-.1,90,0,1);});
 // the spark falls from heaven into his breast
 const fall=clamp((e-1.2)/3),inside=after(e,4.2,4);
 const flameK=inside*(1+.25*pour);
 const pose:Pose={lean:lerp(.14,-.02,inside),head:lerp(.45,-.2,inside)+.05*wave(t,.5),armR:[lerp(-.05,-.8,inside),lerp(.15,2.05,inside)],armL:[lerp(.1,-.6,inside),lerp(.2,1.8,inside)]};
 const hp=person(c,470,452,1.35,hearer,pose,t,1);
 const p0=[760,-30],p1=[600,60],chest=[hp.head[0]+2,hp.head[1]+82];
 glow(c,chest[0]??0,chest[1]??0,300,'#ffb050',flameK*.9);
 if(fall>0&&fall<1){const u=ease(fall),x=(1-u)*(1-u)*(p0[0]??0)+2*(1-u)*u*(p1[0]??0)+u*u*(chest[0]??0),y=(1-u)*(1-u)*(p0[1]??0)+2*(1-u)*u*(p1[1]??0)+u*u*(chest[1]??0);
  glowing(c,()=>{for(let i=1;i<14;i++){const v=Math.max(0,u-i*.025),tx=(1-v)*(1-v)*(p0[0]??0)+2*(1-v)*v*(p1[0]??0)+v*v*(chest[0]??0),ty=(1-v)*(1-v)*(p0[1]??0)+2*(1-v)*v*(p1[1]??0)+v*v*(chest[1]??0);
   oval(c,tx,ty,4-i*.25,4-i*.25,alpha('#ffe6a0',.6-i*.04));}});
  glow(c,x,y,70,'#fff0c0',1.2);oval(c,x,y,4,4,'#ffffff');}
 if(inside>0){
  glowing(c,()=>oval(c,chest[0]??0,(chest[1]??0)-6,40*flameK,48*flameK,radial(c,chest[0]??0,(chest[1]??0)-6,0,48*flameK+1,[[0,alpha('#ffd890',.6)],[1,alpha('#ffb050',0)]])));
  flame(c,chest[0]??0,(chest[1]??0)+10,17*flameK+.1,t,1);flame(c,(chest[0]??0)+4,(chest[1]??0)+8,9*flameK+.1,t,3.3);
  glowing(c,()=>{for(let i=0;i<10;i++){const k=cycle(t,1.8,i/10),x=(chest[0]??0)+10*noise(t+i)*k,y=(chest[1]??0)-20-k*70;oval(c,x,y,1.5,1.5,alpha('#ffd890',(1-k)*inside));}});
 }
 // the rain comes, poured down on him, and cannot quench it
 if(storm>0){
  c.save();c.globalAlpha=storm;
  for(let i=0;i<5;i++)puffs(c,i*220-40,30+20*hash(i),1.4,'#30344a','#06070c',t,i+1,10);
  rain(c,t,alpha('#b8c8de',.28+.25*pour),90+Math.round(80*pour),.15,1000,26);
  // a sheet of water poured from above
  const cxp=chest[0]??0,cyp=chest[1]??0;
  c.fillStyle=linear(c,0,60,0,cyp,[[0,alpha('#a8c0d8',.0)],[1,alpha('#b8d0e8',.35*pour)]]);
  c.beginPath();c.moveTo(cxp-70,60);c.lineTo(cxp+70,60);c.lineTo(cxp+40+6*wave(t,7),cyp);c.lineTo(cxp-40+6*wave(t,6),cyp);c.closePath();c.fill();
  for(let i=0;i<34;i++){const y=((hash(i)*(cyp-60)+t*560)%(cyp-60))+60,x=cxp-50+hash(i+4)*100*(1-.3*(y-60)/(cyp-60));stroke(c,alpha('#e0ecf8',.55*pour),1.8,[x,y,x-2,y+26]);}
  // the hiss of steam where it strikes the flame
  smoke(c,chest[0]??0,(chest[1]??0)-24,t,'#dfe6ee',8,110);
  for(let i=0;i<12;i++){const k=cycle(t,.9,i/12),x=(chest[0]??0)+(hash(i)-.5)*60*k*2,y=(chest[1]??0)-10-k*14+30*k*k;oval(c,x,y,2,1.4,alpha('#e8f2ff',.7*(1-k)));}
  for(let i=0;i<18;i++){const k=cycle(t,.6,hash(i)),x=hash(i+11)*W,y=420+hash(i+12)*50;c.strokeStyle=alpha('#c8d8ea',.4*(1-k));c.lineWidth=1;c.beginPath();c.ellipse(x,y,2+10*k,1+3*k,0,0,TAU);c.stroke();}
  c.restore();
  if(inside>0)flame(c,chest[0]??0,(chest[1]??0)+10,12*flameK,t,5);
 }
 finish(c,'#ffb870',.06);
};

// ---------- 7-9. the little chapel ----------
/** Exterior of the little whitewashed chapel in snow; (x,y) bottom centre of the front. */
function chapelOutside(c:C,t:number,x:number,y:number,s:number,door:number){
 at(c,x,y,s,()=>{
  oval(c,0,4,250,16,'rgba(40,46,70,.25)');
  // side wall in perspective and front gable
  poly(c,linear(c,120,0,330,0,[[0,'#c9cbd4'],[1,'#9a9cad']]),[120,0,330,-30,330,-150,120,-150]);
  poly(c,linear(c,-120,-200,120,0,[[0,'#f4f1ea'],[1,'#cfcac0']]),[-120,0,120,0,120,-150,0,-230,-120,-150]);
  // snowy roof
  poly(c,'#8a8ea2',[120,-150,330,-150,330,-170,0,-232,0,-230]);
  blob(c,linear(c,0,-250,0,-150,[[0,'#ffffff'],[1,'#d8dcea']]),[-132,-146,0,-242,140,-150,330,-176,336,-160,140,-138,0,-226,-128,-138]);
  // windows glowing
  for(const wx of [-70,70])for(const k of [0]){poly(c,'#3a3440',[wx-20,-60+k,wx+20,-60+k,wx+20,-118,wx,-132,wx-20,-118]);
   poly(c,radial(c,wx,-90,2,40,[[0,'#ffe2a0'],[1,'#c88a4a']]),[wx-16,-62,wx+16,-62,wx+16,-116,wx,-128,wx-16,-116]);
   stroke(c,'#3a3440',2,[wx,-62,wx,-128]);stroke(c,'#3a3440',2,[wx-16,-92,wx+16,-92]);
   glow(c,wx,-92,70,'#ffcf80',.7+.15*noise(t*1.3+wx));}
  for(const wx of [180,260]){poly(c,radial(c,wx,-90,2,30,[[0,'#ffdc98'],[1,'#a8784a']]),[wx-14,-64-wx*.05,wx+14,-66-wx*.06,wx+14,-118-wx*.06,wx-14,-116-wx*.05]);}
  // door: opens inward and lets warm light out
  poly(c,'#2a2026',[-26,0,26,0,26,-74,0,-86,-26,-74]);
  poly(c,radial(c,0,-30,2,80,[[0,'#ffe9b0'],[1,'#d08a40']]),[-22,0,22,0,22,-72,0,-82,-22,-72]);
  const dw=44*(1-door*.8);
  poly(c,linear(c,-22,0,-22+dw,0,[[0,'#5a3a28'],[1,'#3a2418']]),[-22,0,-22+dw,-door*4,-22+dw,-72-door*4,-22,-72]);
  if(door>0)glowing(c,()=>{c.fillStyle=linear(c,0,0,0,60,[[0,alpha('#ffd890',.4*door)],[1,alpha('#ffd890',0)]]);c.beginPath();c.moveTo(-22,0);c.lineTo(22,0);c.lineTo(60,60);c.lineTo(-60,60);c.fill();});
  // snow banked against the walls
  blob(c,'#eef0f8',[-140,6,-120,-14,-60,-8,-30,-4,30,-4,80,-10,140,-16,330,-40,340,-20,140,10]);
 });
}
function snowField(c:C,t:number,y:number){
 c.fillStyle=linear(c,0,y,0,H,[[0,'#cfd5e6'],[1,'#f4f6fc']]);c.fillRect(0,y,W,H-y);
 for(let i=0;i<8;i++){const x=hash(i)*W;oval(c,x,y+20+hash(i+2)*80,120+80*hash(i+3),10,alpha('#ffffff',.5));}
 glowing(c,()=>{for(let i=0;i<30;i++){const k=Math.abs(wave(t,2+hash(i)*3,i));oval(c,hash(i+20)*W,y+10+hash(i+30)*(H-y),1,1,alpha('#ffffff',.6*k));}});
}
function bareTree(c:C,x:number,y:number,s:number,t:number){
 const br=(px:number,py:number,a:number,len:number,d:number,id:number)=>{const aa=a+.03*wave(t,.8,id)*d;const ex=px+Math.cos(aa)*len,ey=py+Math.sin(aa)*len;
  stroke(c,'#3a3440',Math.max(1,(5-d)*2*s),[px,py,ex,ey]);if(d<4){br(ex,ey,aa-.45-.2*hash(id),len*.72,d+1,id*2+1);br(ex,ey,aa+.4+.2*hash(id+2),len*.7,d+1,id*2+2);}
  if(d===2)stroke(c,'#f4f6ff',2*s,[px,py-2,ex,ey-2]);};
 br(x,y,-Math.PI/2,70*s,0,1);
}
const coldSky=(c:C)=>sky(c,'#5a6680','#9aa4bc','#c9cedc',H);
function chapelExterior(c:C,t:number,door:number){
 coldSky(c);
 ridge(c,330,24,180,3,alpha('#8a92aa',.6));
 haze(c,320,90,'#e8ecf6',t,.4);
 bareTree(c,140,350,1.1,t);bareTree(c,820,340,.9,t);
 snowField(c,t,340);
 chapelOutside(c,t,480,372,1,door);
}
/** Interior of the chapel; `warm` 1 = the light meets him, 0 = a grey Sunday. */
function chapelInside(c:C,t:number,warm:number,preacher:()=>void){
 c.fillStyle=linear(c,0,0,0,H,[[0,mix('#b7b2a6','#e4ddcc',warm)],[.7,mix('#8e897e','#c7bca6',warm)],[1,'#5a4a3a']]);c.fillRect(0,0,W,H);
 // tall window on the right wall with snow outside
 const wx=800,wy=70;
 c.save();c.beginPath();c.moveTo(wx-50,wy+210);c.lineTo(wx-50,wy+40);c.quadraticCurveTo(wx,wy-20,wx+50,wy+40);c.lineTo(wx+50,wy+210);c.closePath();
 c.fillStyle=linear(c,0,wy,0,wy+210,[[0,'#8a96b4'],[1,'#d4dae8']]);c.fill();c.clip();
 for(let i=0;i<4;i++)stroke(c,alpha('#5a6070',.35),4,[wx-40+i*26,wy+210,wx-36+i*26,wy+150+20*hash(i)]);
 snow(c,t,60,'#ffffff');c.restore();
 c.strokeStyle='#6a5a48';c.lineWidth=6;c.beginPath();c.moveTo(wx-50,wy+210);c.lineTo(wx-50,wy+40);c.quadraticCurveTo(wx,wy-20,wx+50,wy+40);c.lineTo(wx+50,wy+210);c.closePath();c.stroke();
 stroke(c,'#6a5a48',3,[wx,wy+12,wx,wy+210]);stroke(c,'#6a5a48',3,[wx-50,wy+120,wx+50,wy+120]);
 oval(c,wx,wy+214,64,6,'#7a6a56');
 // plain wooden cross on the wall
 poly(c,'#5a4434',[640,60,650,60,650,150,640,150]);poly(c,'#5a4434',[616,84,674,84,674,94,616,94]);
 // floor
 c.fillStyle=linear(c,0,380,0,H,[[0,'#6a5038'],[1,'#3a2a1e']]);c.fillRect(0,380,W,H-380);
 for(let i=0;i<6;i++)stroke(c,alpha('#2a1c12',.4),1.5,[0,388+i*16,W,388+i*16]);
 // preacher behind the pulpit
 preacher();
 poly(c,linear(c,580,0,700,0,[[0,'#4a3222'],[1,'#7a5434']]),[580,250,700,250,692,400,588,400]);
 stroke(c,'#8a6440',6,[574,250,706,250]);
 // under the gallery: shadow, columns, gallery front
 c.fillStyle=alpha('#2a2018',.3);c.fillRect(0,190,540,210);
 for(const x of [110,300,500])poly(c,linear(c,x-8,0,x+8,0,[[0,'#3a2a1e'],[.5,'#7a5a40'],[1,'#3a2a1e']]),[x-7,190,x+7,190,x+7,400,x-7,400]);
 poly(c,linear(c,0,140,0,196,[[0,'#6a4a32'],[1,'#3a281c']]),[0,140,548,140,548,196,0,196]);
 for(let i=0;i<14;i++)stroke(c,alpha('#2a1a10',.5),2,[i*40+20,146,i*40+20,190]);
 stroke(c,'#8a6444',4,[0,140,548,140]);
 // a scattering of hearers (backs) in the pews
 for(let i=0;i<4;i++){const x=150+i*110;if(i===2)continue;
  person(c,x,402,.52,{robe:mix('#2c2a34','#4a3a32',hash(i+1)),...(i%2?{hood:'#3a3040'}:{hat:'#1c1a20'}),dress:i%2===1},{sit:1,head:.05*wave(t,.3,i)},t,i);}
 for(let i=0;i<5;i++)poly(c,linear(c,0,360,0,400,[[0,'#6a4a30'],[1,'#3a2618']]),[60+i*110,372,150+i*110,372,150+i*110,404,60+i*110,404]);
}
const littleChapel:ScenePainter=(c,t,e)=>{
 const inside=after(e,2.6,2.2);
 if(inside<1){
  c.save();const z=1+.25*ease(e/4);c.translate(480,320);c.scale(z,z);c.translate(-480,-320);
  chapelExterior(c,t,after(e,1,1.5));
  // the young man hurrying through the snow to the door
  youngMan(c,lerp(330,450,ease(e/3.2)),395,.5,walking(e*5,1),t,1);
  snow(c,t,140);c.restore();
 }
 if(inside>0){c.save();c.globalAlpha=inside;
  const meet=after(e,4.5,4);
  // the thin preacher points: "Look!"
  const exhort=.5+.5*wave(t,2.2),answer=.5+.5*wave(t,3.1,1.8);
  chapelInside(c,t,meet,()=>person(c,640,335,.78,{robe:'#1c1a22',hair:'#3a2a20'},{lean:lerp(-.22,.22,exhort),head:lerp(-.12,.17,exhort),armR:[lerp(-.68,-1.96,exhort),lerp(.94,.13,exhort)],armL:[lerp(-.22,-.92,answer),lerp(.5,1.24,answer)]},t,0,-1));
  // the light from the window comes down to meet him
  glowing(c,()=>{const b=.25+.75*meet,sh=.78+.18*wave(t,2.1)+.04*noise(t*.8);
   c.fillStyle=linear(c,800,120,330,300,[[0,alpha('#fff2c8',.36*b*sh)],[1,alpha('#ffe6a8',.22*b*sh)]]);
   c.beginPath();c.moveTo(765,110);c.lineTo(835,135);c.lineTo(lerp(470,400,meet),lerp(400,380,meet));c.lineTo(lerp(470,280,meet),lerp(400,250,meet));c.closePath();c.fill();});
  glow(c,335,310,200*meet+40,'#ffe6b0',meet);
  // the young man under the gallery looks up and is met
  const up=meet*(.78+.22*answer);
  youngMan(c,330,404,.72,{sit:1,lean:lerp(.24,-.18,up),head:lerp(.48,-.52,up)+.13*wave(t,.7),armL:[lerp(-.35,-.88,up),1.3],armR:[lerp(-.36,-1.42,up),lerp(1.35,.5,up)]},t,1);
  motes(c,t,300,120,480,280,'#fff2c8',40*meet+6,1.5,4);
  c.restore();}
 finish(c,'#ffd9a0',.07);
};

// ---------- 8. rest ----------
const rest:ScenePainter=(c,t,e)=>{
 const fl=.85+.1*noise(t*5)+.05*wave(t,13),lx=660,ly=262;
 // warm plaster room
 c.fillStyle=radial(c,lx,ly-40,30,760,[[0,mix('#d9b07a','#ffe0a8',fl-.85)],[.5,'#7a5434'],[1,'#20160f']]);c.fillRect(0,0,W,H);
 // window at left with snow falling in the night
 const wx=150,wy=110;
 c.save();c.beginPath();c.rect(wx-70,wy,140,170);c.fillStyle=linear(c,0,wy,0,wy+170,[[0,'#101a38'],[1,'#2a3a60']]);c.fill();c.clip();
 for(let i=0;i<20;i++){const k=.4+.6*Math.abs(wave(t,.6+hash(i),i));oval(c,wx-70+hash(i)*140,wy+hash(i+5)*80,1,1,alpha('#fff',k*.8));}
 poly(c,'#e8eef8',[wx-70,wy+170,wx-70,wy+150,wx-20,wy+140,wx+30,wy+146,wx+70,wy+136,wx+70,wy+170]);
 snow(c,t,70,'#ffffff');c.restore();
 c.strokeStyle='#4a3020';c.lineWidth=8;c.strokeRect(wx-70,wy,140,170);stroke(c,'#4a3020',4,[wx,wy,wx,wy+170]);stroke(c,'#4a3020',4,[wx-70,wy+85,wx+70,wy+85]);
 oval(c,wx,wy+176,86,7,'#5a3a26');
 // curtain stirring in the draught
 for(const side of [-1,1]){const sw=6*wave(t,.6,side);c.fillStyle=linear(c,wx+side*70,0,wx+side*100,0,[[0,'#7a2a2a'],[1,'#3a1414']]);
  c.beginPath();c.moveTo(wx+side*64,wy-14);c.lineTo(wx+side*104,wy-14);c.quadraticCurveTo(wx+side*(106+sw),wy+90,wx+side*(98+sw*1.5),wy+200);c.lineTo(wx+side*(76+sw),wy+200);c.quadraticCurveTo(wx+side*(70+sw),wy+100,wx+side*64,wy-14);c.fill();}
 // wall clock with a swinging pendulum
 const cx2=420,cy2=90,sw=.35*Math.sin(t*Math.PI);
 poly(c,linear(c,cx2-24,0,cx2+24,0,[[0,'#3a2216'],[1,'#7a4a2a']]),[cx2-24,cy2-30,cx2+24,cy2-30,cx2+20,cy2+110,cx2-20,cy2+110]);
 oval(c,cx2,cy2,19,19,'#f2e6c8');stroke(c,'#2a1a10',2,[cx2,cy2,cx2+8,cy2-10]);stroke(c,'#2a1a10',1.5,[cx2,cy2,cx2-3,cy2+13]);
 at(c,cx2,cy2+26,1,()=>{stroke(c,'#b08a40',2,[0,0,0,62]);oval(c,0,66,9,9,radial(c,-3,63,1,10,[[0,'#ffe8a0'],[1,'#8a6420']]));},sw);
 // his lamplit shadow on the wall, swaying with the flame
 const shx=330-14*noise(t*3),shy=150;
 c.save();c.globalAlpha=.2+.04*noise(t*5);
 oval(c,shx,shy,46,54,'#1a0e08');blob(c,'#1a0e08',[shx-120,shy+240,shx-90,shy+60,shx-30,shy+40,shx+40,shy+50,shx+70,shy+120,shx+60,shy+240]);
 c.restore();
 // floor and table
 c.fillStyle=linear(c,0,410,0,H,[[0,'#5a3a24'],[1,'#24160e']]);c.fillRect(0,410,W,H-410);
 poly(c,linear(c,0,330,0,348,[[0,'#9a6a3e'],[1,'#4a2c18']]),[500,332,860,332,872,348,488,348]);
 for(const x of [510,850])poly(c,linear(c,x-6,0,x+6,0,[[0,'#2a1810'],[1,'#5a3a24']]),[x-7,348,x+7,348,x+6,440,x-6,440]);
 oval(c,680,442,200,8,'rgba(0,0,0,.25)');
 // the chair he sits on
 const cx3=432;
 poly(c,linear(c,0,200,0,440,[[0,'#6a4228'],[1,'#3a2416']]),[cx3-52,440,cx3-44,440,cx3-40,250,cx3-50,246]);
 for(const y of [270,300,330])stroke(c,'#5a3820',5,[cx3-46,y,cx3-36,y+4]);
 // the lamp: brass base, glass chimney, living flame
 poly(c,linear(c,lx-22,0,lx+22,0,[[0,'#7a5420'],[.5,'#f0c870'],[1,'#7a5420']]),[lx-22,334,lx+22,334,lx+10,306,lx-10,306]);
 oval(c,lx,302,18,11,linear(c,lx-18,0,lx+18,0,[[0,'#8a6420'],[.5,'#ffe09a'],[1,'#8a6420']]));
 glow(c,lx,262,320*fl,'#ffc070',.95);
 flame(c,lx,280,10*fl,t,0);
 c.fillStyle=alpha('#fff8e8',.18);c.beginPath();c.moveTo(lx-10,296);c.quadraticCurveTo(lx-16,268,lx-8,236);c.lineTo(lx+8,236);c.quadraticCurveTo(lx+16,268,lx+10,296);c.fill();
 // young Spurgeon reading, glad and at rest; every few seconds he turns a page
 const pg=cycle(e,8),turn=pg>.75?ease((pg-.75)/.2):0,reach=pg>.68?Math.sin(clamp((pg-.68)/.3)*Math.PI):0;
 poly(c,linear(c,0,394,0,404,[[0,'#7a4e2e'],[1,'#3a2416']]),[cx3-56,396,cx3+30,396,cx3+30,406,cx3-56,406]);
 for(const x of [cx3-50,cx3+24])stroke(c,'#3a2416',6,[x,406,x,446]);
 const p=youngMan(c,cx3,446,1,{sit:1,lean:.2-.03*wave(t,.4),head:.32+.04*wave(t,.3),armR:[-1.25-.25*reach,.75-.35*reach],armL:[-1,1.1]},t,1);
 // the open Bible
 const bx=572,by=334;
 at(c,bx,by,1.25,()=>{
  poly(c,'#2a1410',[-46,2,46,2,42,-6,-42,-6]);
  poly(c,linear(c,-44,0,0,0,[[0,'#e8d8b0'],[1,'#fff6dc']]),[-44,-3,0,0,0,-12,-42,-17]);poly(c,linear(c,0,0,44,0,[[0,'#fff6dc'],[1,'#e2d2aa']]),[0,0,44,-3,42,-17,0,-12]);
  for(let i=0;i<5;i++){stroke(c,alpha('#8a7a60',.5),1,[-38,-13+i*2.2+i*.1,-6,-10+i*2.2]);stroke(c,alpha('#8a7a60',.5),1,[6,-10+i*2.2,38,-13+i*2.2]);}
  if(turn>0&&turn<1){const a=turn*Math.PI,px=Math.cos(a)*42,py=-12-Math.sin(a)*24;poly(c,alpha('#fffaf0',.95),[0,0,px,py+10*Math.sin(a)*.3,px*.98,py-5,0,-12]);}
  stroke(c,'#8a2020',1.5,[2,-2,4,14+2*wave(t,.8)]);
 });
 glowing(c,()=>oval(c,p.head[0]+10,p.head[1],40,40,radial(c,p.head[0]+10,p.head[1],0,40,[[0,alpha('#ffd890',.25*fl)],[1,alpha('#ffd890',0)]])));
 motes(c,t,480,120,300,200,'#ffe8b8',22,1.3,3);
 finish(c,'#ffc98a',.08);
};

// ---------- 9. next Sunday ----------
const nextSunday:ScenePainter=(c,t,e)=>{
 const out=after(e,10.5,2.5);
 if(out<1){
  // a different preacher, stout and wagging his finger
  const wag=.54*wave(t,2.4)+.26*wave(t,5.3,1),sway=wave(t,1.6,.8);
  chapelInside(c,t,.15,()=>person(c,640,338,.7,{robe:'#2a2026',hair:'#6a5a4a',beard:true},{lean:-.08+.19*sway,head:.17*wag,armR:[-2.05+.66*wag,.65+.28*sway],armL:[-.56+.36*sway,1.05+.32*wag]},t,0,-1));
  // the young man frowns, closes his Bible, rises and leaves
  const shut=after(e,1.5,1.3),rise=after(e,3,1.4),walk=clamp((e-4.4)/5);
  const door=after(e,8,1.5)*(1-after(e,10.5,1.2)),dx=40;
  // the door at the left
  poly(c,'#3a2a20',[dx-36,404,dx+36,404,dx+36,260,dx-36,260]);
  poly(c,linear(c,0,260,0,404,[[0,'#cfd8ea'],[1,'#f4f6fc']]),[dx-30,404,dx+30,404,dx+30,266,dx-30,266]);
  c.save();c.beginPath();c.rect(dx-30,266,60,138);c.clip();snow(c,t,40,'#ffffff');c.restore();
  const dw=60*(1-door*.85);poly(c,linear(c,dx-30,0,dx-30+dw,0,[[0,'#6a4a30'],[1,'#3a2618']]),[dx-30,404,dx-30+dw,404+door*6,dx-30+dw,266-door*6,dx-30,266]);
  if(door>0)glowing(c,()=>{c.fillStyle=linear(c,dx,0,dx+200,0,[[0,alpha('#c8d8f0',.35*door)],[1,alpha('#c8d8f0',0)]]);c.beginPath();c.moveTo(dx+30,266);c.lineTo(dx+30,404);c.lineTo(dx+230,470);c.lineTo(dx+200,330);c.fill();});
  if(walk<=0){
   const p=youngMan(c,330,404,.72,{sit:1-rise,lean:.18-.1*rise,head:lerp(.05,.4,shut)+.14*wave(t,1.3),armL:[-.6+.22*wave(t,1.7),1.3],armR:[-.85+.36*shut,1.2+.14*wave(t,1.3)]},t,-1);
   at(c,p.right[0]+6,p.right[1]-4,1,()=>{poly(c,'#2a1410',[-14,0,14,0,14,-4,-14,-4]);const a=shut*Math.PI*.95;poly(c,'#f2e6c8',[0,-3,Math.cos(a)*14,-3-Math.sin(a)*8,0,-6]);poly(c,'#3a1a14',[0,-4,Math.cos(a)*15,-4-Math.sin(a)*9,Math.cos(a)*15,-1-Math.sin(a)*9,0,-1]);});
   // the frown
   stroke(c,'#2a1a14',1.6,[p.head[0]+4,p.head[1]-8,p.head[0]+10,p.head[1]-6]);
  }else{
   const x=lerp(330,dx+10,ease(walk));
   const p=youngMan(c,x,404,.72,walking(e*5,1-.3*walk,true),t,-1);
   poly(c,'#2a1410',[p.left[0]-12,p.left[1]-4,p.left[0]+12,p.left[1]-4,p.left[0]+12,p.left[1]+4,p.left[0]-12,p.left[1]+4]);
  }
 }
 if(out>0){c.save();c.globalAlpha=out;
  coldSky(c);ridge(c,330,24,180,3,alpha('#8a92aa',.6));haze(c,320,90,'#e8ecf6',t,.4);
  bareTree(c,90,340,1,t);snowField(c,t,340);
  // the door swings in the wind behind him
  chapelOutside(c,t,700,372,.95,.55+.4*wave(t,1.1)*.5+.2*noise(t*.7));
  // he walks away into the snow, leaving footprints
  const k=clamp((e-11)/40),x=lerp(680,200,k),y=lerp(380,440,k),s=lerp(.55,.78,k);
  for(let i=0;i<40;i++){const u=i/40;if(u>k)break;const fx=lerp(680,200,u)+(i%2?6:-6),fy=lerp(382,442,u);oval(c,fx,fy,4*lerp(.6,1,u),1.6,alpha('#8a92a8',.6));}
  youngMan(c,x,y,s,walking(e*4.2,1,true),t,-1);
  snow(c,t,160);
  c.restore();}
 finish(c,'#c8d4ec',.05);
};

// ---------- 10. soldier ----------
const soldier:ScenePainter=(c,t,e)=>{
 sky(c,'#20162a','#7a3a3a','#e88a52',320);
 orb(c,700,300,30,'#ffd08a','#ff8a40',t);
 for(let i=0;i<4;i++)cloud(c,i*260,90+30*hash(i),1.3,'#5a3040','#1a0c18',t,i+4,12);
 ridge(c,300,30,220,1,alpha('#3a2a40',.9),t*1.2);haze(c,310,70,'#f0a070',t,.35);
 ridge(c,340,26,160,4,'#2a1a2a',t*2);
 // the plain beyond
 ground(c,330,'#2a1a20','#4a2a2a');
 const period=14.5,n=Math.floor(e/period),k=cycle(e,period);
 const adv=k<.33?ease(k/.33):1,gone=after(k,.33,.1),appear=after(k,.45,.12);
 // the enemies: a line of shadows advancing, driven back, and another beyond
 const line=(u:number,a:number,seed:number)=>{
  for(let i=0;i<7;i++){const s=lerp(.3,.72,u),x=lerp(800,540,u)+i*lerp(26,62,u)+12*noise(t*.5+i+seed),y=lerp(336,410,u)+6*hash(i+seed);
   c.save();c.globalAlpha=a*(.75-.1*hash(i));
   person(c,x,y,s,{robe:'#120a14',skin:'#120a14',hair:'#120a14',hood:'#0c060e'},{...walking(t*3+i,.5*(u<1?1:0)),armR:[-.6-.3*hash(i+seed),.4]},t,i,-1);
   c.restore();glowing(c,()=>oval(c,x-6*s,y-150*s,2.2,1.4,alpha('#ff5030',.7*a)));}
 };
 if(gone<1)line(adv,1-gone,n);
 if(gone>0){c.save();c.globalAlpha=1-gone;smoke(c,640,330,t,'#3a2a34',10,140);c.restore();}
 if(appear>0)line(0,appear*.8,n+1);
 // the ridge he holds
 blob(c,linear(c,0,330,0,H,[[0,'#3a2a2a'],[1,'#120a10']]),[-20,H+20,-20,390,120,370,260,350,380,344,520,372,620,410,700,H+20]);
 grass(c,t,0,620,400,'#2a1a1a',18,6,1.4);
 // he fights, kneels to pray, rises and watches
 const swing=k>.24&&k<.4?Math.sin(clamp((k-.24)/.16)*Math.PI):0;
 const kneel=k>.5&&k<.84?ease((k-.5)/.08)*(1-ease((k-.76)/.08)):0;
 const x=360,y=348;
 const cape=10*wave(t,2.2)+6*noise(t*1.3);
 c.fillStyle=linear(c,x-80,0,x,0,[[0,'#3a1418'],[1,'#7a2a2a']]);c.beginPath();c.moveTo(x-6,y-162+kneel*38);
 c.quadraticCurveTo(x-60-cape,y-110+kneel*30,x-90-cape*1.5,y-30+kneel*20);c.lineTo(x-40-cape,y-20+kneel*16);c.quadraticCurveTo(x-20,y-90,x+8,y-158+kneel*38);c.fill();
 const raise=k>.18&&k<.24?ease((k-.18)/.06):swing>0?1:0;
 const armR:readonly [number,number]=kneel>0?[lerp(-.6,-.55,kneel),lerp(.5,1.4,kneel)]:swing>0?[lerp(-2.8,-1.2,clamp((k-.24)/.16)),.15]:[lerp(-.9,-2.8,raise),lerp(.4,.2,raise)];
 const head=kneel*.45-.1*(1-kneel)+.03*wave(t,.7);
 const p=person(c,x,y,1,{robe:'#4a5260',hair:'#2a1e18',sash:'#8a2a2a',light:1},{lean:kneel*.05+swing*.15,head,armR,armL:kneel>0?[lerp(-.3,-.6,kneel),lerp(.4,1.3,kneel)]:[-.25,.5],kneel},t,1);
 // helmet with a crest that streams in the wind
 at(c,p.head[0],p.head[1],1,()=>{
  c.fillStyle=linear(c,-20,-30,20,0,[[0,'#d8dee6'],[.5,'#8a929e'],[1,'#3a3e48']]);c.beginPath();c.ellipse(0,-6,20,19,0,Math.PI,TAU);c.lineTo(20,-2);c.lineTo(-20,-2);c.fill();
  stroke(c,'#2a2e36',3,[-21,-3,21,-3]);stroke(c,'#5a606a',4,[10,-4,12,10]);
  c.fillStyle='#8a2026';c.beginPath();c.moveTo(-4,-25);for(let i=0;i<=6;i++){const u=i/6;c.lineTo(-4-u*36,-26+u*6+4*Math.sin(u*5-t*8)*u);}
  for(let i=6;i>=0;i--){const u=i/6;c.lineTo(-4-u*36,-18+u*8+4*Math.sin(u*5-t*8+.5)*u);}c.fill();
 },head);
 // the sword
 const [hx,hy]=p.right;
 const sa=kneel>0?lerp(-1.1,Math.PI/2,kneel):swing>0?lerp(-2.2,.4,clamp((k-.24)/.16)):lerp(-1.05,-2.3,raise);
 const len=118,tx=hx+Math.cos(sa)*len,ty=hy+Math.sin(sa)*len;
 stroke(c,'#2a2a30',7,[hx-Math.cos(sa)*12,hy-Math.sin(sa)*12,hx,hy]);
 stroke(c,'#b8c0cc',6,[hx,hy,tx,ty]);stroke(c,'#ffffff',1.6,[hx+Math.cos(sa)*6,hy+Math.sin(sa)*6-1,tx,ty-1]);
 stroke(c,'#c8a050',5,[hx+Math.cos(sa+Math.PI/2)*14,hy+Math.sin(sa+Math.PI/2)*14,hx-Math.cos(sa+Math.PI/2)*14,hy-Math.sin(sa+Math.PI/2)*14]);
 glowing(c,()=>{stroke(c,alpha('#ffd8a0',.08+.3*swing),8,[hx,hy,tx,ty]);
  if(swing>0)for(let i=1;i<6;i++){const a2=sa-i*.12;stroke(c,alpha('#ffe0b0',.12*swing*(6-i)/5),5,[hx+Math.cos(a2)*40,hy+Math.sin(a2)*40,hx+Math.cos(a2)*len,hy+Math.sin(a2)*len]);}});
 if(kneel>.5)glow(c,p.head[0],p.head[1]-30,160,'#ffe0a8',(kneel-.5)*1.4);
 motes(c,t,0,200,W,200,'#ffb870',26,1.4,-10);
 finish(c,'#ffb080',.08);
};

// ---------- 11. coal ----------
const coal:ScenePainter=(c,t,e)=>{
 const pulse=.8+.2*noise(t*1.3)+.08*wave(t,3.3);
 // fireplace: soot-dark brick lit orange from below
 c.fillStyle=radial(c,510,330,40,600,[[0,mix('#6a2e14','#9a4a1c',pulse-.8)],[.45,'#2a120a'],[1,'#080404']]);c.fillRect(0,0,W,H);
 c.strokeStyle=alpha('#080302',.55);c.lineWidth=2.5;
 for(let r=0;r<12;r++)for(let i=0;i<14;i++){const x=i*76+(r%2?38:0)-30,y=r*34;c.strokeRect(x,y,74,32);
  const k=clamp(1-Math.hypot(x+37-510,y+16-330)/420);if(k>0&&hash(r*14+i)>.4){c.fillStyle=alpha('#ffa060',.05*k*pulse);c.fillRect(x+2,y+2,70,28);}}
 // the stone arch of the fireplace opening
 c.fillStyle=alpha('#000000',.35);c.beginPath();c.moveTo(250,410);c.lineTo(250,170);c.quadraticCurveTo(510,90,770,170);c.lineTo(770,410);c.closePath();c.fill();
 // hearth stone
 poly(c,linear(c,0,410,0,H,[[0,'#5a4034'],[1,'#1a100c']]),[0,410,W,410,W,H,0,H]);
 stroke(c,alpha('#ffb070',.3*pulse),2,[0,410,W,410]);
 // grate
 for(let i=0;i<9;i++){const x=300+i*50;stroke(c,'#1a1416',8,[x,404,x,330]);}
 stroke(c,'#1a1416',10,[290,404,720,404]);stroke(c,'#241c1e',6,[290,340,720,340]);
 // bed of coals
 for(let i=0;i<20;i++){const x=310+hash(i)*390,y=372+hash(i+4)*28,r=14+12*hash(i+8),g=.5+.5*noise(t*.8+i);
  blob(c,radial(c,x,y,1,r*1.3,[[0,mix('#ffb050','#ff6a20',hash(i))],[.5,alpha('#a82a10',.9)],[1,'#1a0c0a']]),[x-r,y,x-r*.6,y-r*.8,x+r*.5,y-r*.9,x+r,y-r*.1,x+r*.6,y+r*.5,x-r*.5,y+r*.5]);
  glowing(c,()=>oval(c,x,y-2,r*.6,r*.4,alpha('#ffc070',.25*g)));}
 // the great coal: crusted, cracked, every crack alight
 const cx=510,cy=330;
 glow(c,cx,cy,300,'#ff8a3a',.9*pulse);
 // tongues of flame behind and around it
 const tongue=(x:number,y:number,h:number,w:number,ph:number)=>{
  const sway=12*noise(t*2.2+ph),hh=h*(.8+.3*noise(t*3+ph*2));
  c.fillStyle=linear(c,0,y,0,y-hh,[[0,alpha('#fff2b8',.95)],[.3,alpha('#ffb040',.85)],[.75,alpha('#f05a18',.45)],[1,alpha('#a01808',0)]]);
  c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*1.1,y-hh*.4,x-w*.3+sway*.5,y-hh*.7,x+sway,y-hh);
  c.bezierCurveTo(x+w*.4+sway*.5,y-hh*.6,x+w*1.1,y-hh*.35,x+w,y);c.closePath();c.fill();
 };
 glowing(c,()=>{for(let i=0;i<9;i++){const k=i/8;tongue(cx-110+k*220+8*noise(t+i),cy-20+30*Math.abs(k-.5),110+70*(1-Math.abs(k-.5)*2)*hash(i+3)+40,18+8*hash(i),i*1.7);}});
 const rock:number[]=[];for(let i=0;i<14;i++){const a=i/14*TAU,r=(i%2?82:96)*(.88+.2*hash(i+40));rock.push(cx+Math.cos(a)*r*1.15,cy-8+Math.sin(a)*r*.62);}
 poly(c,radial(c,cx-30,cy-40,6,130,[[0,'#4a2c22'],[.55,'#261614'],[1,'#0a0505']]),rock);
 // glowing under-edge where it sits in the fire
 c.save();path(c,rock);c.clip();
 c.fillStyle=linear(c,0,cy-20,0,cy+56,[[0,'rgba(255,120,40,0)'],[1,alpha('#ff9a3a',.85*pulse)]]);c.fillRect(cx-130,cy-20,260,80);
 // fissures: a branching network that breathes with the heat
 glowing(c,()=>{for(let i=0;i<7;i++){let x=cx+(hash(i)-.5)*120,y=cy-40+hash(i+1)*60,a=hash(i+2)*TAU;const pts=[x,y];
  for(let k=0;k<7;k++){a+=(hash(i*9+k)-.5)*1.4;x+=Math.cos(a)*14;y+=Math.sin(a)*9;pts.push(x,y);}
  const g=.55+.45*noise(t*1.4+i*2.3);
  stroke(c,alpha('#ff6a18',.45*g),7,pts);stroke(c,alpha('#ffd890',.9*g),2.2,pts);}});
 c.restore();
 stroke(c,alpha('#ffb070',.35),2,rock.slice(0,16));
 // smaller flames in front
 glowing(c,()=>{for(let i=0;i<5;i++){const k=i/4;tongue(cx-80+k*160,cy+44,40+20*hash(i+8),12,i*2.9+5);}});
 // sparks rising up the chimney
 glowing(c,()=>{for(let i=0;i<24;i++){const k=cycle(t,2.6+hash(i)*2,hash(i+3)),x=cx+(hash(i+7)-.5)*160+30*noise(t+i)*k,y=cy-60-k*300;oval(c,x,y,1.6,1.6,alpha('#ffd080',1-k));}});
 // ashes fall away, and every ash still holds the same glow
 for(let i=0;i<14;i++){const per=5+hash(i)*3,k=cycle(t,per,hash(i+20));
  const a=hash(i+1)*TAU,sx=cx+Math.cos(a)*80,sy=cy-10+Math.sin(a)*40,ex=cx+(hash(i+2)-.5)*420,ey=420+hash(i+3)*30;
  const x=lerp(sx,ex,k)+14*Math.sin(k*9+i),y=lerp(sy,ey,k*k);
  at(c,x,y,1,()=>{oval(c,0,0,5,3,'#7a6a62');glowing(c,()=>{oval(c,0,0,4,2.4,alpha('#ff9a40',.9));oval(c,0,0,11,8,alpha('#ff8030',.3));});},k*10+i);}
 for(let i=0;i<46;i++){const born=hash(i+60)*30;if(e<born)continue;const x=cx+(hash(i+61)-.5)*440,y=422+hash(i+62)*36,g=.6+.4*Math.abs(wave(t,1.4+hash(i),i));
  oval(c,x,y,5,2.6,'#6a5a52');glowing(c,()=>{oval(c,x,y,4,2,alpha('#ff9a40',.8*g));oval(c,x,y,12,6,alpha('#ff7a20',.25*g));});}
 // heat shimmer
 c.strokeStyle=alpha('#ffd8a0',.08);c.lineWidth=2;
 for(let i=0;i<6;i++){c.beginPath();for(let y=40;y<260;y+=10){const x=cx-60+i*24+6*Math.sin(y*.05-t*4+i);if(y===40)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
 // an old hand held out to the warmth
 const hk=after(e,.5,3),hx=lerp(-60,150,hk),hy=300+6*wave(t,.7);
 stroke(c,'#2e3a50',70,[-60,380,hx-30,hy+30]);stroke(c,hearer.robe,60,[-60,374,hx-32,hy+24]);
 at(c,hx,hy,2.4,()=>hand(c,OLD_SKIN,0,.2+.12*wave(t,.9),true),-.25+.04*wave(t,.6));
 glowing(c,()=>oval(c,hx+70,hy,80,50,radial(c,hx+70,hy,0,80,[[0,alpha('#ff9a50',.25*pulse)],[1,alpha('#ff9a50',0)]])));
 finish(c,'#ffb070',.07);
};

export const scenesF:Record<string,ScenePainter>={ship,swimmer,shepherd,vine,builder,spark,littleChapel,rest,nextSunday,soldier,coal};
