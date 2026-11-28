// Immeasurable Love scenes B: the desert, the river of love, the ruins and the pit, the tempest, the alabaster box,
// the Father's gift, Moriah and the famine family.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,poly,blob,stroke,curve,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,rain,ground,grass,tree,bird,flame,sheep,person,walking,hand,finish} from './love-kit';
import type {C,Look,Pose,ScenePainter} from './love-kit';

type Pt=[number,number];
const bez=(a:number,b:number,c2:number,d:number,u:number)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*c2+u*u*u*d;};
const frac=(x:number)=>x-Math.floor(x);

// ---------- shared helpers ----------
/** Thorny, briar-like bush; every twig sways in the wind and carries small spikes. */
function thorns(c:C,x:number,y:number,s:number,t:number,seed:number,color:string,wind=1){
 const segs:number[][]=[[],[],[],[]],ticks:number[]=[];
 const br=(px:number,py:number,a:number,len:number,d:number,id:number)=>{
  const sw=wind*.07*(d+1)*noise(t*.8+id*.37+seed*3);
  const ex=px+Math.cos(a+sw)*len,ey=py+Math.sin(a+sw)*len;
  segs[d]?.push(px,py,ex,ey);
  for(let j=1;j<3;j++){const f=j/3,tx=lerp(px,ex,f),ty=lerp(py,ey,f),ta=a+sw+(j%2?1.1:-1.1);ticks.push(tx,ty,tx+Math.cos(ta)*5*s,ty+Math.sin(ta)*5*s);}
  if(d<3)for(let k=0;k<(d===0?3:2);k++)br(ex,ey,a+sw+(hash(id*5+k+seed)-.5)*1.5,len*.66,d+1,id*4+k);
 };
 for(let k=0;k<5;k++)br(x+(k-2)*4*s,y,-Math.PI/2+(k-2)*.42+(hash(seed+k)-.5)*.3,(26+16*hash(seed*3+k))*s,0,k+1+seed*10);
 c.strokeStyle=color;c.lineCap='round';
 const widths=[3.6,2.4,1.5,1];
 for(let d=0;d<4;d++){const sg=segs[d]??[];c.lineWidth=(widths[d]??1)*s;c.beginPath();
  for(let i=0;i<sg.length;i+=4){c.moveTo(sg[i]??0,sg[i+1]??0);c.lineTo(sg[i+2]??0,sg[i+3]??0);}c.stroke();}
 c.lineWidth=.9*s;c.beginPath();for(let i=0;i<ticks.length;i+=4){c.moveTo(ticks[i]??0,ticks[i+1]??0);c.lineTo(ticks[i+2]??0,ticks[i+3]??0);}c.stroke();
}

/** The throne: steps, canopy on golden posts, swaying curtains and a seat filled with light (no figure). */
function throne(c:C,t:number,x:number,y:number,s:number,light=1){
 glow(c,x,y-120*s,460*s,'#fff0c4',light);
 rays(c,x,y-110*s,'#fff4d0',t,14,TAU,760*s,.75*light);
 for(const sd of [-1,1]){
  const px=x+sd*92*s;
  poly(c,linear(c,px-6*s,0,px+6*s,0,[[0,'#7a5418'],[.5,'#ffe7a0'],[1,'#7a5418']]),[px-6*s,y-60*s,px+6*s,y-60*s,px+5*s,y-236*s,px-5*s,y-236*s]);
  const sw=7*s*wave(t,.6,sd*2)+4*s*noise(t*.4+sd);
  blob(c,linear(c,px,0,px+sd*40*s,0,[[0,'#f6ecd8'],[1,'#b9a27a']]),[px,y-238*s,px+sd*30*s+sw,y-170*s,px+sd*24*s+sw*1.6,y-80*s,px+sd*8*s+sw,y-70*s,px+sd*2*s,y-160*s]);
  blob(c,linear(c,px,0,px+sd*30*s,0,[[0,'#8a1e2a'],[1,'#c0404a']]),[px,y-238*s,px-sd*16*s+sw*.6,y-180*s,px-sd*20*s+sw,y-120*s,px-sd*6*s,y-130*s]);
 }
 blob(c,linear(c,0,y-310*s,0,y-226*s,[[0,'#fff6d4'],[.6,'#e8b85a'],[1,'#9a6a22']]),[x-112*s,y-228*s,x-76*s,y-280*s,x,y-308*s,x+76*s,y-280*s,x+112*s,y-228*s,x,y-240*s]);
 for(let i=0;i<11;i++){const tx=x-100*s+i*20*s,sw=2*s*wave(t,1.4,i);stroke(c,'#f3c96a',2*s,[tx,y-232*s,tx+sw,y-216*s]);oval(c,tx+sw,y-214*s,2.4*s,3*s,'#ffe7a0');}
 glowing(c,()=>oval(c,x,y-300*s,10*s,10*s,alpha('#ffffff',.7)));
 for(let i=0;i<5;i++){const w=(160-i*22)*s,yy=y-i*14*s;
  poly(c,linear(c,0,yy-14*s,0,yy,[[0,'#fffaf0'],[1,'#c9b896']]),[x-w,yy,x+w,yy,x+w-6*s,yy-14*s,x-w+6*s,yy-14*s]);
  stroke(c,alpha('#ffd97a',.9),1.6*s,[x-w+6*s,yy-14*s,x+w-6*s,yy-14*s]);}
 const sy=y-70*s,pulse=.85+.15*wave(t,1.1);
 blob(c,radial(c,x,sy-70*s,4*s,110*s,[[0,'#ffffff'],[.45,'#fff3c8'],[1,'#c8902e']]),[x-54*s,sy,x-58*s,sy-96*s,x-34*s,sy-140*s,x,sy-152*s,x+34*s,sy-140*s,x+58*s,sy-96*s,x+54*s,sy]);
 poly(c,linear(c,0,sy-30*s,0,sy,[[0,'#fff1c8'],[1,'#c89a40']]),[x-66*s,sy,x+66*s,sy,x+60*s,sy-34*s,x-60*s,sy-34*s]);
 glowing(c,()=>{oval(c,x,sy-64*s,50*s,80*s,alpha('#ffffff',.55*pulse*light));oval(c,x,sy-64*s,90*s,130*s,alpha('#fff0c0',.25*pulse*light));});
}

/** A flowing body of water along the centre line P(u) with width w(u); streaks run from u0 toward u1. */
function stream(c:C,t:number,P:(u:number)=>Pt,w:(u:number)=>number,u0:number,u1:number,deep:string,light:string,speed=.09,count=80,sparkle=36){
 const L:number[]=[],R:number[]=[];
 for(let i=0;i<=28;i++){const u=lerp(u0,u1,i/28),p=P(u),hw=w(u)/2,rip=1.5*wave(t,2,i);L.push(p[0]-hw-rip,p[1]);R.unshift(p[0]+hw+rip,p[1]);}
 const p0=P(u0),p1=P(u1);
 poly(c,linear(c,0,p0[1],0,p1[1],[[0,light],[.35,mix(light,deep,.4)],[1,deep]]),[...L,...R]);
 glowing(c,()=>{
  for(let i=0;i<count;i++){
   const k=frac(t*speed*(.7+.6*hash(i+3))+hash(i+9)),v=hash(i)*1.8-.9,u=lerp(u0,u1,k),u2=lerp(u0,u1,Math.min(1,k+.05));
   const pa=P(u),pb=P(u2),wa=w(u),wb=w(u2),a=.28*Math.sin(k*Math.PI);
   const bend=.08*noise(t*.6+i);
   stroke(c,alpha('#ffffff',a),.6+wa/160,[pa[0]+(v+bend)*wa/2,pa[1],pb[0]+(v+bend*1.4)*wb/2,pb[1]]);
  }
  for(let i=0;i<sparkle;i++){
   const k=frac(t*speed*.6+hash(i+40)),u=lerp(u0,u1,k),p=P(u),v=hash(i+70)*1.7-.85,r=(1+w(u)/220)*Math.max(0,wave(t,3+hash(i)*2,i*1.7));
   oval(c,p[0]+v*w(u)/2,p[1],r*2.4,r*.7,alpha('#fff8e0',.7));
  }
 });
}

/** A glowing measuring line between two points with knots that slide along it. */
function measure(c:C,t:number,x0:number,y0:number,x1:number,y1:number,sag:number,gap:number,slide:number,w0=1,w1=1){
 const mx=(x0+x1)/2,my=(y0+y1)/2+sag;
 glowing(c,()=>{curve(c,alpha('#ffc94a',.35),6*Math.max(w0,w1),x0,y0,mx,my,x1,y1);});
 curve(c,'#f6c84e',1.8*Math.max(w0,w1),x0,y0,mx,my,x1,y1);
 const L=Math.hypot(x1-x0,y1-y0),n=Math.ceil(L/gap)+1;
 glowing(c,()=>{for(let j=0;j<n;j++){
  const k=(j+frac(slide))/n;if(k>1)continue;const v=1-k;
  const px=v*v*x0+2*v*k*mx+k*k*x1,py=v*v*y0+2*v*k*my+k*k*y1,sz=lerp(w0,w1,k);
  const tw=.6+.4*Math.abs(wave(t,2.2,j));
  oval(c,px,py,3.6*sz,3.6*sz,alpha('#fff0b0',.85*tw));oval(c,px,py,9*sz,9*sz,alpha('#ffd060',.25*tw));
 }});
}

/** A great reaching hand of light, fingers downward, wrist at (x,y). */
function lightHand(c:C,t:number,x:number,y:number,s:number,curl:number,strength:number){
 // a sleeve of light reaching down out of the cloud
 glowing(c,()=>{c.fillStyle=linear(c,x-50*s,0,x+50*s,0,[[0,alpha('#fff2cc',0)],[.5,alpha('#fff2cc',.28*strength)],[1,alpha('#fff2cc',0)]]);c.fillRect(x-50*s,-40,100*s,y+50);});
 glow(c,x,y+60*s,170*s,'#ffe2a6',.6*strength);
 c.save();c.globalAlpha=clamp(strength);
 at(c,x,y,s,()=>{
  // Fade the upper arm into the same light that reveals the palm.
  const forearm=linear(c,-64,0,12,0,[[0,alpha('#fff3d5',0)],[.55,alpha('#f5c99a',.30)],[.84,'#e4bc93'],[1,'#e3ba92']]);
  blob(c,forearm,[-72,-22,-40,-16,-11,-12,9,-11,9,11,-11,11,-40,17,-72,22]);
  stroke(c,alpha('#fff5df',.34),1.8,[-32,-8,-14,-7,-3,-5,7,-4]);
  hand(c,'#eecda8',.22+.32*wave(t,.6),clamp(curl+.16+.14*wave(t,.6,.5)),true);
 },Math.PI/2+.15*wave(t,.5));
 c.restore();
 glow(c,x,y+40*s,90*s,'#fff6e0',.35*strength);
}

/** A jagged bolt from (x0,y0) to (x1,y1), traced to `prog` with forks. */
function bolt(c:C,x0:number,y0:number,x1:number,y1:number,seed:number,prog:number,bright:number,width=3){
 if(bright<=0)return;
 const n=16,pts:number[]=[],vert=Math.abs(y1-y0)>Math.abs(x1-x0);
 for(let i=0;i<=n;i++){const k=i/n,j=(i===0||i===n)?0:(hash(seed*31+i)-.5);
  pts.push(lerp(x0,x1,k)+j*(vert?46:14),lerp(y0,y1,k)+j*(vert?10:40));}
 const m=Math.max(2,Math.ceil(clamp(prog)*n)+1),seg=pts.slice(0,m*2);
 const branches:number[][]=[];
 for(let b=0;b<3;b++){const i=2+Math.floor(hash(seed+b*7)*(n-5));if(i>=m-1)continue;
  const bx=pts[i*2]??0,by=pts[i*2+1]??0,dir=vert?(hash(seed+b)>.5?1:-1):1;const br=[bx,by];
  for(let q=1;q<5;q++)br.push(bx+(vert?dir*q*14:q*16)+(hash(seed+b*5+q)-.5)*12,by+(vert?q*16:dir*(hash(seed+b)>.5?1:-1)*q*12)+(hash(seed+b*9+q)-.5)*10);
  branches.push(br);}
 glowing(c,()=>{
  stroke(c,alpha('#8fa8ff',.3*bright),width*6,seg);stroke(c,alpha('#dfe8ff',.8*bright),width*1.8,seg);stroke(c,alpha('#ffffff',bright),width*.7,seg);
  for(const br of branches){stroke(c,alpha('#a8bcff',.35*bright),width*2.4,br);stroke(c,alpha('#ffffff',.8*bright),width*.5,br);}
 });
}

// ---------- the desert world gathered by the light ----------
const desert:ScenePainter=(c,t,e)=>{
 const beam=after(e,1,3),reveal=after(e,3,7);
 sky(c,mix('#8b8f99','#6d7fa0',beam),'#dcc59a','#f4deb0',270);
 orb(c,840,62,14,'#fffbe8','#fff3c8',t);
 const part=beam*70;
 cloud(c,330-part+10*noise(t*.05),66,1.15,'#b7a68c','#6a5a4e',t,3,0);cloud(c,700+part+10*noise(t*.05+4),52,1.0,'#c2b296','#6a5a4e',t,6,0);
 cloud(c,90+12*noise(t*.04+2),120,.7,'#c9b79a','#7a6a5a',t,8,0);
 // far mesas and heat haze
 ridge(c,258,40,230,5,'#a98e76');
 poly(c,'#9a8068',[600,262,640,214,700,210,730,226,760,262]);poly(c,'#9f866e',[120,262,150,222,230,218,250,262]);
 haze(c,256,60,'#f6e2bb',t,.55);
 ground(c,262,'#80603e','#d4b68a');
 ridge(c,310,18,320,8,alpha('#b8946a',.8));
 // cracks in the hard ground
 c.strokeStyle=alpha('#5a4028',.35);c.lineWidth=1.2;c.beginPath();
 for(let i=0;i<26;i++){const x=hash(i*3)*W,y=300+hash(i*5)*170;let px=x,py=y;c.moveTo(px,py);
  for(let j=0;j<4;j++){px+=(hash(i*7+j)-.5)*50;py+=(hash(i*9+j)-.3)*10;c.lineTo(px,py);}}c.stroke();
 // the beam of light falling from the break in the clouds
 const bx=520,by=262;
 glowing(c,()=>{
  c.fillStyle=linear(c,0,0,0,by,[[0,alpha('#fff4d0',.55*beam)],[1,alpha('#ffe7a8',.3*beam)]]);
  c.beginPath();c.moveTo(bx-30,-10);c.lineTo(bx+34,-10);c.lineTo(bx+90,by);c.lineTo(bx-90,by);c.closePath();c.fill();
  c.fillStyle=linear(c,0,0,0,by,[[0,alpha('#ffffff',.6*beam)],[1,alpha('#fff6d8',.2*beam)]]);
  c.beginPath();c.moveTo(bx-8,-10);c.lineTo(bx+10,-10);c.lineTo(bx+30,by);c.lineTo(bx-30,by);c.closePath();c.fill();
 });
 rays(c,bx,-30,'#fff2c8',t,7,.22,320,beam);
 glow(c,bx,by,180,'#fff0c0',beam*(1+.15*wave(t,1.3)));
 // the path of light unrolling from the beam toward us
 const P=(u:number):Pt=>[bez(bx,640,250,420,u),bez(by,300,380,500,u)];
 const pw=(u:number)=>lerp(8,190,Math.pow(u,1.35));
 if(reveal>0){
  const Lp:number[]=[],Rp:number[]=[];
  for(let i=0;i<=30;i++){const u=reveal*i/30,p=P(u),hw=pw(u)/2;Lp.push(p[0]-hw,p[1]);Rp.unshift(p[0]+hw,p[1]);}
  const end=P(reveal);
  glowing(c,()=>{c.fillStyle=linear(c,0,by,0,end[1],[[0,alpha('#fff6da',.9)],[1,alpha('#ffd98a',.55)]]);path2(c,[...Lp,...Rp]);c.fill();
   for(let j=0;j<6;j++){const u=(1-cycle(t,7,j/6))*reveal,p=P(u);oval(c,p[0],p[1],pw(u)*.45,pw(u)*.1,alpha('#ffffff',.35*Math.sin(Math.PI*u/Math.max(.01,reveal))));}
  });
  const tip=P(reveal);if(reveal<1)glow(c,tip[0],tip[1],60,'#fff2c0',1);
  // flowers spring up along the edges where the light has passed
  for(let j=0;j<34;j++){const u=.06+.92*hash(j*13+2);if(u>reveal)continue;
   const p=P(u),side=j%2?1:-1,bloom=after(e,3+u*7+hash(j)*4,2.5),sc=.3+.9*u;
   const fx=p[0]+side*(pw(u)/2+6*sc+10*hash(j+5)*sc),fy=p[1]+4*hash(j+3),sw=2*wave(t,1.5,j)*sc;
   if(bloom<=0)continue;
   stroke(c,'#6c8a3a',1.6*sc,[fx,fy,fx+sw,fy-16*sc*bloom]);
   for(let q=0;q<5;q++){const a=q/5*TAU+t*.3;oval(c,fx+sw+Math.cos(a)*3.4*sc*bloom,fy-16*sc*bloom+Math.sin(a)*3.4*sc*bloom,2.6*sc*bloom,2.6*sc*bloom,j%3?'#fff2f0':'#ffd4dc');}
   oval(c,fx+sw,fy-16*sc*bloom,1.8*sc*bloom,1.8*sc*bloom,'#ffcf4a');
  }
 }
 // the gathered people stand together in the light, arms lifted in praise
 const gathered=clamp(Math.floor((e-8)/1.4),0,18);
 for(let j=0;j<gathered;j++){const gx=bx+((j%9)-4)*11+5*hash(j),gy=by+2+Math.floor(j/9)*5;
  const up=.5+.5*Math.abs(wave(t,.9,j));
  person(c,gx,gy,.1,{robe:mix('#e8d8b8','#a08060',hash(j+1)),...(j%3===0?{dress:true}:{})},{armL:[-2.6*up,.2],armR:[-2.6*up,-.2],head:-.3},t,j,j%2?1:-1);}
 // distant briars
 for(let i=0;i<9;i++){const x=hash(i*4+1)*W,y=280+hash(i*6+2)*50;if(Math.abs(x-P((y-262)/238)[0])<60)continue;thorns(c,x,y,.35+.3*hash(i),t,i+1,'#6a5040',.8);}
 // people wandering in the waste, then gathered along the path toward the light
 type Fig={x:number;y:number;pose:Pose;face:number;a:number;lit:number;i:number};
 const figs:Fig[]=[];
 for(let i=0;i<9;i++){
  const left=hash(i*7+1)<.5,sx=left?lerp(40,300,hash(i*3+2)):lerp(660,920,hash(i*3+2)),sy=lerp(310,465,hash(i*5+4));
  const uj=.45+.5*hash(i*11+3),J=P(uj),ts=5+i*1.9;
  let x=sx,y=sy,pose:Pose,face=left?1:-1,a=1,lit=0;
  if(e<ts||reveal<uj*.9&&e<ts+2){x+=8*noise(t*.15+i);pose={lean:.32,head:.4,armL:[.15,.3],armR:[-.2+.15*wave(t,.6,i),.5]};}
  else{const k=cycle(e-ts,20);
   if(k<.3){const q=ease(k/.3);x=lerp(sx,J[0],q);y=lerp(sy,J[1],q);face=J[0]>sx?1:-1;pose={...walking((e-ts)*4+i,.9),head:lerp(.2,-.1,q)};if(e-ts>20)a=clamp(k/.04);}
   else{const q=(k-.3)/.7,u=lerp(uj,.04,ease(q)),p=P(u),n=P(u-.02);x=p[0];y=p[1];face=n[0]>=p[0]?1:-1;
    pose={...walking((e-ts)*3.6+i,lerp(.9,.6,q)),head:-.2};lit=1;a=1-clamp((q-.88)/.12);}
  }
  figs.push({x,y,pose,face,a,lit,i});
 }
 figs.sort((p,q)=>p.y-q.y);
 for(const f of figs){
  const s=lerp(.12,.62,Math.pow(clamp((f.y-262)/218),1.1));
  if(f.lit)glow(c,f.x,f.y-60*s,120*s,'#fff0c0',.8*f.a);
  c.save();c.globalAlpha=f.a;
  person(c,f.x,f.y,s,{robe:['#5a4a44','#4a4a5a','#6a5040','#4a3c48'][f.i%4]??'#555',...(f.i%3===0?{dress:true,hood:'#5a4a50'}:{}),...(f.i%3===1?{beard:true}:{}),light:f.lit?-1:1},f.pose,t,f.i,f.face);
  c.restore();
 }
 // blowing sand
 c.strokeStyle=alpha('#f6e0b4',.35);c.lineWidth=1.2;c.beginPath();
 for(let i=0;i<46;i++){const x=(hash(i)*(W+300)+t*160*(.6+hash(i+2)))%(W+300)-150,y=280+hash(i+5)*200+6*noise(t+i);c.moveTo(x,y);c.lineTo(x+24+20*hash(i+8),y-2);}c.stroke();
 // near briars frame the waste
 thorns(c,70,495,2.3,t,11,'#3a281e');thorns(c,190,500,1.4,t,12,'#46301f');thorns(c,880,500,2.6,t,13,'#3a281e');thorns(c,770,498,1.2,t,14,'#4a3424');
 motes(c,t,bx-120,0,240,280,'#fff4d0',30,1.6,10);
 finish(c,'#ffd49a',.09);
};
function path2(c:C,pts:readonly number[]){c.beginPath();c.moveTo(pts[0]??0,pts[1]??0);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i]??0,pts[i+1]??0);c.closePath();}

// ---------- the spring beneath the throne ----------
const source:ScenePainter=(c,t,_e)=>{
 sky(c,'#20244e','#8a6a9a','#ffe0b0',300);
 for(let i=0;i<50;i++){const k=.3+.7*Math.abs(wave(t,.6+hash(i),i));oval(c,hash(i)*W,hash(i+30)*120,1,1,alpha('#fff8e8',k*.7));}
 cloud(c,140+8*noise(t*.05),90,1.2,'#f6dcc8','#9a7a9a',t,2,0);cloud(c,830+8*noise(t*.05+3),80,1.1,'#f6dcc8','#9a7a9a',t,4,0);
 // the infinite springs: falls of light pouring from beyond the sky into the stream
 const P=(u:number):Pt=>[480+70*Math.sin(u*2.6)*u,lerp(232,500,Math.pow(u,1.15))];
 const w=(u:number)=>lerp(26,620,Math.pow(u,1.5))*(1+.04*wave(t,.8,u*6));
 ridge(c,240,26,200,3,alpha('#a98ab0',.8));
 haze(c,236,50,'#ffe6c8',t,.5);
 throne(c,t,480,228,.62,1+.1*wave(t,.7));
 ground(c,236,'#2f4a2a','#8aa070');
 ridge(c,250,8,180,6,'#7a9466');
 // the infinite springs: tributaries of light come in from beyond both horizons and join the stream
 for(const side of [-1,1]){const J=P(.5),sx=480+side*560;
  const Q=(u:number):Pt=>[bez(sx,480+side*300,J[0]+side*200,J[0]+side*w(.5)*.2,u),bez(244,250,J[1]-30,J[1],u)];
  glow(c,480+side*470,246,140,'#fff6e0',.9+.1*wave(t,1.3,side));
  stream(c,t,Q,u=>lerp(6,w(.5)*.45,Math.pow(u,1.2)),0,1,'#3a7ab0','#ffffff',.16,36,14);}
 stream(c,t,P,w,0,1,'#2a6aa0','#e8f4ff',.11,90,40);
 // springs well up within the stream itself, so it keeps filling
 for(let j=0;j<9;j++){const k=cycle(t,2.6+hash(j),hash(j+4)),u=.15+.8*hash(j*3+1),p=P(u),x=p[0]+(hash(j+8)-.5)*w(u)*.7,r=(4+w(u)*.08)*k;
  c.strokeStyle=alpha('#ffffff',.5*(1-k));c.lineWidth=1+u*1.5;c.beginPath();c.ellipse(x,p[1],r,r*.3,0,0,TAU);c.stroke();
  glowing(c,()=>oval(c,x,p[1],3+u*5,1.5+u*2,alpha('#ffffff',.5*(1-k))));}
 // the spring wells up from beneath the steps: bubbling, leaping droplets
 const sp=P(0);
 glowing(c,()=>{
  for(let j=0;j<5;j++){const k=cycle(t,1.6,j/5);oval(c,sp[0]+(j-2)*9,sp[1]+2-k*6,4+k*12,2+k*4,alpha('#ffffff',.5*(1-k)));}
  for(let j=0;j<18;j++){const k=cycle(t,1.3+hash(j)*.6,hash(j+5)),vx=(hash(j+9)-.5)*60,x=sp[0]+vx*k,y=sp[1]-k*(1-k)*70*(.6+hash(j+2));oval(c,x,y,1.8,1.8,alpha('#f4fbff',.9*(1-k)));}
 });
 glow(c,sp[0],sp[1],80,'#e8f6ff',1);
 // banks: reeds, flowers and trees of life swaying
 tree(c,120,330,.9,t,'#4a3424','#4f8a3a',1,4,1.2);tree(c,850,350,1.0,t,'#4a3424','#4a8a40',1,7,1.2);
 for(let j=0;j<20;j++){const fx=hash(j*3)*W,fy=300+hash(j*5)*170,p=P(clamp((fy-232)/268));if(Math.abs(fx-p[0])<w(clamp((fy-232)/268))/2+10)continue;
  const sc=.5+fy/400,sw=2*wave(t,1.3,j);stroke(c,'#3f6a2a',1.4*sc,[fx,fy,fx+sw,fy-10*sc]);oval(c,fx+sw,fy-11*sc,3*sc,3*sc,j%2?'#fff4f8':'#ffe08a');}
 grass(c,t,0,250,H,'#3c6a2a',26,4,1.2);grass(c,t,720,W,H,'#3c6a2a',26,4,1.2);
 motes(c,t,0,40,W,420,'#fff4d0',60,1.6,7);
 for(let i=0;i<4;i++)bird(c,(i*240+t*24)%(W+100)-50,140+20*Math.sin(i*2)+10*wave(t,.5,i),.6,t,'#f8f0e0',i);
 finish(c,'#ffe0b0',.08);
};

// ---------- the river measured by the golden line ----------
const river:ScenePainter=(c,t,e)=>{
 sky(c,'#3a3a7a','#e8a87a','#fff0c8',170);
 const P=(u:number):Pt=>[480+220*Math.pow(u,1.25),lerp(150,500,Math.pow(u,1.25))];
 const swell=1+.12*after(e,0,10);
 const w=(u:number)=>lerp(18,1000,Math.pow(u,1.35))*swell;
 cloud(c,200+6*noise(t*.05),70,1,'#ffe8d0','#b08a8a',t,1,0);cloud(c,760+6*noise(t*.05+2),60,.9,'#ffe8d0','#b08a8a',t,5,0);
 ridge(c,160,20,160,2,alpha('#9a7aa0',.8));
 throne(c,t,480,150,.3,1.2);
 ground(c,160,'#3a5a30','#a0b080');
 haze(c,165,40,'#fff0d0',t,.5);
 stream(c,t,P,w,0,1,'#1d5a8a','#fff6e0',.13,110,46);
 // the far bank vanishes past the right edge; the near bank where the measurer stands
 blob(c,linear(c,0,330,0,H,[[0,'#5a6a3a'],[1,'#2a3418']]),[-40,300,120,330,210,400,250,H+20,-40,H+20]);
 grass(c,t,0,230,H,'#3e5a26',22,4,1.1);
 // the measurer pays out the golden line hand over hand; it runs past the right edge and never reaches the far bank
 const pay=cycle(e,1.6),pull=Math.sin(pay*Math.PI);
 const man=person(c,128,456,.95,{robe:'#e8dcc4',beard:true,hair:'#5a3a24',sash:'#c89a40',light:1},
  {lean:-.06+.04*pull,head:-.1,armR:[-1.5,.12],armL:[lerp(-.4,-1.3,pull),lerp(1.1,.3,pull)],legL:-.18,legR:.22},t,1);
 const rx=man.right[0],ry=man.right[1],lx=man.left[0],ly=man.left[1];
 // golden reed in the right hand, coil of line at his hip
 stroke(c,'#8a6418',5,[rx-30,ry+22,rx+60,ry-26]);stroke(c,'#ffe08a',2.2,[rx-30,ry+21,rx+60,ry-27]);
 const hipX=128+20,hipY=456-96;
 glowing(c,()=>{for(let r=0;r<4;r++){c.strokeStyle=alpha('#ffd060',.8);c.lineWidth=1.6;c.beginPath();c.ellipse(hipX,hipY+r*3,14-r,7,.3,0,TAU);c.stroke();}});
 curve(c,'#f6c84e',1.6,hipX+10,hipY,lerp(hipX,lx,.5),lerp(hipY,ly,.5)+10,lx,ly);
 curve(c,'#f6c84e',1.6,lx,ly,lerp(lx,rx+60,.5),lerp(ly,ry-26,.5)+6,rx+60,ry-26);
 const tipX=rx+60,tipY=ry-26,endX=tipX+Math.max(60,e*520);
 measure(c,t,tipX,tipY,endX,lerp(tipY,330,clamp((endX-tipX)/900)),22,52,e*.625+pull*.4,1,1.3);
 // the plummet at the far end flies on out of the picture
 if(endX<W+20)glowing(c,()=>oval(c,endX,lerp(tipY,330,clamp((endX-tipX)/900))+18,6,8,alpha('#fff2b0',.9)));
 // its reflection trembles on the water
 glowing(c,()=>{for(let j=0;j<16;j++){const x=tipX+60+((j*64+e*32)%(W-tipX)),y=lerp(tipY,330,clamp((x-tipX)/900))+40+.05*(x-tipX);if(x>endX)continue;
  oval(c,x,y+3*wave(t,2,j),20,2,alpha('#ffe08a',.22));}});
 // the river's breadth: distant markers along the far side keep sliding away
 glowing(c,()=>{for(let j=0;j<8;j++){const k=cycle(e,5,j/8),u=lerp(.08,.4,k),p=P(u);oval(c,p[0]+w(u)*.55,p[1],3*(1-k)+1,1.5,alpha('#ffe08a',.6*Math.sin(k*Math.PI)));}});
 motes(c,t,0,140,W,340,'#fff4d0',50,1.5,6);
 for(let i=0;i<3;i++)bird(c,(i*300+t*30)%(W+100)-50,90+20*i+8*wave(t,.6,i),.7,t,'#5a4a5a',i);
 finish(c,'#ffd9a0',.08);
};

// ---------- the ruins of humanity ----------
function ruinsBackdrop(c:C,t:number){
 sky(c,'#1d1730','#6a3446','#e47c48',300);
 orb(c,690,268,26,'#ffb070','#ff7a40',t);
 cloud(c,250+6*noise(t*.04),70,1.3,'#5a3446','#1d1424',t,3,0);cloud(c,760+6*noise(t*.04+5),110,1.1,'#7a4048','#2a1828',t,7,0);
 // far broken city
 for(let i=0;i<18;i++){const x=i*58-10+10*hash(i),h=60+80*hash(i+3),tw=26+20*hash(i+6),j=12*hash(i+9);
  poly(c,alpha('#3a2236',.85),[x,300,x,300-h,x+tw*.3,300-h-j,x+tw*.5,300-h+8,x+tw*.8,300-h-j*.5,x+tw,300-h+4,x+tw,300]);
  if(hash(i+12)>.6)poly(c,alpha('#ff9a5a',.25+.15*noise(t*.5+i)),[x+tw*.4,300-h*.5,x+tw*.6,300-h*.5,x+tw*.6,300-h*.5+10,x+tw*.4,300-h*.5+10]);}
 haze(c,290,70,'#e8885a',t,.45);
 ground(c,300,'#1c1218','#5a3438');
 // broken colonnade lit by the low sun
 for(let i=0;i<9;i++){const x=60+i*108,full=hash(i*5+2)>.45,h=full?190:60+90*hash(i+4),top=330-h;
  if(i===4)continue;
  poly(c,linear(c,x-16,0,x+16,0,[[0,'#2c1e26'],[.6,'#6a4a50'],[1,'#c08066']]),[x-15,330,x+15,330,x+14,top+6*hash(i),x+4,top-6,x-6,top+4,x-14,top+2]);
  for(let r=0;r<4;r++)stroke(c,alpha('#1a1016',.4),1,[x-10+r*7,330,x-10+r*7,top+10]);
  if(full)poly(c,'#4a3036',[x-22,top,x+22,top,x+20,top+10,x-20,top+10]);
 }
 poly(c,linear(c,0,140,0,170,[[0,'#8a5a50'],[1,'#3a2428']]),[160,152,390,140,394,162,250,174,164,170]);
 // toppled drums and rubble
 for(let i=0;i<7;i++){const x=40+i*140+20*hash(i),y=360+50*hash(i+2);oval(c,x,y,26+10*hash(i),14,linear(c,0,y-14,0,y+14,[[0,'#8a5a50'],[1,'#2a1a20']]));oval(c,x+22,y,6,13,'#a06a5a');}
}
function pit(c:C,t:number,x:number,y:number,rx:number,ry:number,lit=0){
 oval(c,x,y,rx+14,ry+8,'#2a1a1c');
 oval(c,x,y,rx,ry,radial(c,x,y+ry*.4,4,rx,[[0,'#000000'],[.6,'#0a0508'],[1,'#2a1218']]));
 glowing(c,()=>{oval(c,x,y+ry*.3,rx*.6,ry*.4,alpha('#6a1810',.25+.1*noise(t*.7)));});
 for(let i=0;i<5;i++){const k=cycle(t,6,i/5),px=x+(hash(i)-.5)*rx*1.2+10*noise(t*.3+i),py=y-k*80;oval(c,px,py,12+k*30,6+k*14,alpha('#0c0608',.35*(1-k)));}
 if(lit>0)glowing(c,()=>oval(c,x,y-ry*.2,rx*.9,ry*.7,alpha('#ffe6b0',.18*lit)));
 // near lip
 c.strokeStyle='#4a3034';c.lineWidth=5;c.beginPath();c.ellipse(x,y,rx,ry,0,.1,Math.PI-.1);c.stroke();
}

const ruins:ScenePainter=(c,t,e)=>{
 ruinsBackdrop(c,t);
 const px=480,py=410,rx=190,ry=44;
 const d=after(e,3,8);
 pit(c,t,px,py,rx,ry,d);
 // people stumble toward the pit's edge; when the hand comes they look up and lift their arms
 type Fig={x:number;y:number;s:number;pose:Pose;face:number;a:number;i:number};
 const figs:Fig[]=[];
 for(let i=0;i<7;i++){
  const left=i%2===0,sx=left?-40-30*hash(i):W+40+30*hash(i),sy=lerp(350,470,hash(i*3+1));
  const ang=left?Math.PI*(.85+.25*hash(i+4)):Math.PI*(.15-.25*hash(i+4)),ex=px+Math.cos(ang)*rx*.95,ey=py-Math.sin(ang)*ry*.5+14;
  const k=cycle(e+i*2.7,17,.08*i),saved=d>.6&&k>.62;
  const q=clamp(k/.62),qq=q+.025*Math.sin(q*40);
  let x=lerp(sx,ex,ease(qq)),y=lerp(sy,ey,qq),pose:Pose;
  const stumble=Math.max(0,Math.sin(q*9+i))*.6;
  if(!saved)pose={...walking(e*2.6+i,.7),lean:.28+.15*stumble,head:.35,armR:[-1.2-.3*stumble,.3],armL:[-.9,.5],kneel:k>.55&&d<.6?clamp((k-.55)*8):0};
  else{const r=ease(clamp((k-.62)/.15));x-=Math.cos(ang)*14*r;pose={lean:-.12*r,head:-.5*r,armL:[-2.7*r-.4,.1],armR:[-2.5*r-.6,-.1]};y-=6*r;}
  const a=k>.9?1-(k-.9)/.1:k<.04?k/.04:1;
  figs.push({x,y,s:lerp(.48,.62,clamp((y-350)/120)),pose,face:ex>sx?1:-1,a,i});
 }
 figs.sort((p,q)=>p.y-q.y);
 for(const f of figs){c.save();c.globalAlpha=f.a;
  person(c,f.x,f.y,f.s,{robe:['#4a3a4a','#5a3a30','#3a3a4a','#5a4a3a'][f.i%4]??'#444',...(f.i%3===0?{dress:true,hood:'#4a3040'}:{}),...(f.i%3===2?{beard:true}:{}),light:1},f.pose,t,f.i,f.face);c.restore();}
 // the rescuing hand of light reaches down from the clouds
 lightHand(c,t,px+20*noise(t*.1),lerp(-340,40,d)+10*wave(t,.6),3,lerp(.75,.1,d)+.1*wave(t,.5),d);
 rays(c,px,170,'#ffe6b8',t,7,.9,340,d*.9);
 motes(c,t,300,120,360,300,'#ffe8c0',34,1.6,-6);
 finish(c,'#ffb07a',.1);
};

// ---------- the ransom: lifted out of the pit ----------
const ransom:ScenePainter=(c,t,e)=>{
 sky(c,'#05050e','#141226','#2e2030',280);
 for(let i=0;i<80;i++){const k=.3+.7*Math.abs(wave(t,.5+hash(i),i));oval(c,hash(i)*W,hash(i+50)*200,1,1,alpha('#fff4e0',k*.7));}
 ridge(c,250,40,200,4,'#120e1a');
 ground(c,250,'#0c080c','#221822');
 const px=480,py=330,rx=270,ry=74,beam=after(e,.5,3);
 // the column of light that comes down as the ransom
 glowing(c,()=>{c.fillStyle=linear(c,px-110,0,px+110,0,[[0,alpha('#ffe6b0',0)],[.5,alpha('#fff2d0',.42*beam)],[1,alpha('#ffe6b0',0)]]);c.fillRect(px-110,-10,220,py+60);});
 rays(c,px,-40,'#fff0c8',t,9,.35,420,beam);
 // pit and its walls
 oval(c,px,py,rx+18,ry+10,'#2a1e24');
 oval(c,px,py,rx,ry,radial(c,px,py+ry*.6,6,rx,[[0,'#000000'],[.7,'#08050a'],[1,'#261a20']]));
 glowing(c,()=>{c.save();c.translate(px,py);c.scale(1,ry/rx);c.fillStyle=radial(c,0,0,0,rx,[[0,alpha('#fff0c0',.32*beam)],[1,alpha('#fff0c0',0)]]);c.fillRect(-rx,-rx,rx*2,rx*2);c.restore();});
 for(let i=0;i<6;i++){const k=cycle(t,7,i/6),x=px+(hash(i)-.5)*rx*1.3+16*noise(t*.3+i),y=py+20-k*60;oval(c,x,y,20+k*40,8+k*14,alpha('#1a1218',.4*(1-k)));}
 // the ransom: a bright light descends into the darkness, and as it goes down people rise
 const rk=cycle(e,12,.75),ry0=lerp(-20,py+80,ease(rk));
 glowing(c,()=>{oval(c,px,ry0,10,10,alpha('#ffffff',.95*Math.sin(rk*Math.PI)));});
 glow(c,px,ry0,120,'#fff2c8',Math.sin(rk*Math.PI));
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,py);c.lineTo(px+rx,py);c.ellipse(px,py,rx,ry,0,0,Math.PI,false);c.lineTo(0,py);c.closePath();c.clip();
 for(let i=0;i<5;i++){
  const k=cycle(e-1.5+i*2.4,12),side=i%2?1:-1,bx=px+(i-2)*70,near=py+ry*Math.sqrt(Math.max(0,1-((bx-px)/rx)**2));
  if(k<.55){const q=ease(k/.55),y=lerp(near+190,near-2,q);
   glow(c,bx,y-90,120,'#fff0c8',.3+.7*q);
   c.save();c.globalAlpha=clamp(.25+q);
   person(c,bx+6*noise(t*.4+i),y,.6,{robe:mix('#2a2430','#e0d0b8',q),...(i%2?{dress:true}:{beard:true}),light:-side},{armL:[-2.9,.15+.2*wave(t,1.4,i)],armR:[-2.7,-.1-.2*wave(t,1.4,i+1)],head:-.45,lean:0},t,i,side);
   c.restore();}
 }
 c.restore();
 // those lifted out step from the near rim onto firm ground and walk away in the light
 for(let i=0;i<5;i++){
  const k=cycle(e-1.5+i*2.4,12),side=i%2?1:-1,bx=px+(i-2)*70,near=py+ry*Math.sqrt(Math.max(0,1-((bx-px)/rx)**2));
  if(k<.55)continue;
  const q=(k-.55)/.45,x=bx+side*q*360,y=lerp(near-2,near+40,ease(q));
  c.save();c.globalAlpha=1-clamp((q-.75)/.25);
  glow(c,x,y-70,90,'#ffe8c0',.6);
  person(c,x,y,lerp(.6,.66,q),{robe:'#e0d0b8',...(i%2?{dress:true}:{beard:true}),light:-side},{...walking(e*3.4+i,.8),head:-.2,armL:[-.4,.4]},t,i,side);
  c.restore();
 }
 // near rim stones
 c.strokeStyle='#3a2a30';c.lineWidth=7;c.beginPath();c.ellipse(px,py,rx+4,ry+3,0,.05,Math.PI-.05);c.stroke();
 // men on the brink are drawn back by ribbons of light
 for(const [sx,side,off] of [[150,-1,0],[810,1,4.5]] as const){
  const k=cycle(e+off,10),toward=ease(clamp(k/.4)),back=ease(clamp((k-.5)/.3));
  const x=sx-side*(40*toward-40*back),lean=side*-1*(.32*toward*(1-back))+side*.12*back;
  const ribbon=Math.sin(clamp((k-.35)/.4)*Math.PI);
  if(ribbon>0)glowing(c,()=>{
   const cx=px+side*70,cy=py-150,ex=x+side*8,ey=py-30;
   const c1x=cx+side*60,c1y=cy-70+30*wave(t,.9),c2x=ex-side*90,c2y=ey-120+40*wave(t,1.1,1);
   const B=(u:number):Pt=>[bez(cx,c1x,c2x,ex,u),bez(cy,c1y,c2y,ey,u)];
   for(let strand=0;strand<3;strand++){
    const pts:number[]=[];
    for(let q=0;q<=28;q++){const u=q/28,p=B(u),p2=B(Math.min(1,u+.02)),dx=p2[0]-p[0],dy=p2[1]-p[1],l=Math.hypot(dx,dy)||1;
     const amp=(10+6*strand)*Math.sin(u*Math.PI)*ribbon,d=amp*Math.sin(u*9-t*5+strand*2.1);pts.push(p[0]-dy/l*d,p[1]+dx/l*d);}
    stroke(c,alpha('#ffe6b0',.1*ribbon),16,pts);stroke(c,alpha('#fff4d8',.35*ribbon),5,pts);stroke(c,alpha('#ffffff',.7*ribbon),1.5,pts);}
   // the ribbon loops round him
   c.strokeStyle=alpha('#fff4d8',.5*ribbon);c.lineWidth=3;c.beginPath();c.ellipse(x,py-34,30,9,.1*wave(t,2),0,TAU);c.stroke();
   for(let j=0;j<8;j++){const p=B(cycle(t,1.4,j/8));oval(c,p[0],p[1],2.2,2.2,alpha('#ffffff',.8*ribbon));}});
  glow(c,x,py-60,120,'#ffe8c0',back*.7+ribbon*.4);
  person(c,x,py+40,.7,{robe:side<0?'#4a3a5a':'#5a4030',beard:side<0,...(side>0?{hood:'#3a2a24'}:{}),light:-side},
   {lean:lean*(side<0?-1:1),head:lerp(.45,-.45,back),armR:[lerp(-.9,-2.5,back),lerp(.6,.1,back)],armL:[lerp(-.5,-2.2,back),.3],legL:.15*toward,legR:-.1*toward},t,side+3,-side);
 }
 motes(c,t,px-110,0,220,py,'#fff4d0',44,1.6,-14);
 finish(c,'#ffd9a0',.08);
};

// ---------- the tempest and the jet tablet ----------
/** Rolling banks of storm cloud with ragged edges, scrolling in layers and lit from within by the flashes. */
function stormDeck(c:C,t:number,flash:number,_seed:number){
 for(let layer=0;layer<4;layer++){
  const base=40+layer*48,speed=10+layer*9,col=mix(['#14151f','#1a1c28','#20222f','#181a24'][layer]??'#181a24','#6a7498',flash*(.25+.12*layer));
  for(let i=0;i<5;i++){const span=W+500,cx=((i*230+layer*97+t*speed)%span+span)%span-250,cy=base+18*hash(layer*9+i),r=110+50*hash(i+layer*5);
   const pts:number[]=[];
   for(let j=0;j<14;j++){const a=j/14*TAU,rr=r*(1+.22*noise(j*1.7+i*5+layer*11+t*.25));pts.push(cx+Math.cos(a)*rr*1.5,cy+Math.sin(a)*rr*(a>0&&a<Math.PI?.35:.55));}
   blob(c,linear(c,0,cy-r*.55,0,cy+r*.4,[[0,mix(col,'#8a94b8',.12+.3*flash)],[.6,col],[1,'#04050a']]),pts);}
 }
 c.fillStyle=linear(c,0,150,0,260,[[0,alpha('#05060c',0)],[1,alpha('#05060c',.6)]]);c.fillRect(0,150,W,110);
}
const storm:ScenePainter=(c,t,e)=>{
 const period=2.4,n=Math.floor(t/period),f=frac(t/period);
 const strikeBright=f<.16?1:Math.max(0,1-(f-.16)/.4),flick=.75+.25*Math.abs(wave(t,37));
 const flash=strikeBright*flick*(hash(n)>.2?1:.4);
 sky(c,mix('#05060c','#3a4060',flash*.6),mix('#0c0e18','#4a5070',flash*.5),mix('#141622','#3a3e50',flash*.4),H);
 // rolling black clouds
 stormDeck(c,t,flash,0);
 // lightning traces across the brow of the tempest
 const seed=n*7+3,horiz=n%3!==2;
 const x0=horiz?40+hash(seed)*200:120+hash(seed)*720,y0=horiz?60+hash(seed+1)*80:70;
 const x1=horiz?560+hash(seed+2)*360:x0+(hash(seed+3)-.5)*160,y1=horiz?70+hash(seed+4)*90:330;
 bolt(c,x0,y0,x1,y1,seed,f/.14,flash,horiz?2.6:3.4);
 glow(c,(x0+x1)/2,(y0+y1)/2,300,'#a8b8ff',flash*.7);
 // a second, fainter echo strike
 const f2=frac(t/period+.47),b2=f2<.1?1:Math.max(0,1-(f2-.1)/.25);
 bolt(c,700+120*hash(n+50),40,500+120*hash(n+51),130,n*5+90,f2/.1,b2*.5,1.6);
 ridge(c,330,34,160,7,mix('#0a0a12','#2a3048',flash*.6));
 ground(c,340,'#06060a',mix('#101018','#30344a',flash*.5));
 // puddles mirror the flashes
 for(let i=0;i<6;i++){const x=80+i*160+20*hash(i),y=410+40*hash(i+3);oval(c,x,y,60+20*hash(i+5),7,alpha(mix('#2a3040','#c8d4ff',flash),.5));
  for(let r=0;r<2;r++){const k=cycle(t,.9,hash(i*3+r)),rr=4+k*20;c.strokeStyle=alpha('#c0c8e0',.4*(1-k));c.lineWidth=1;c.beginPath();c.ellipse(x+(hash(i+r*7)-.5)*80,y,rr,rr*.25,0,0,TAU);c.stroke();}}
 // the jet tablet
 const tx=480,top=150,bot=440,tw=130;
 oval(c,tx+30,bot+6,200,18,'rgba(0,0,0,.5)');
 c.fillStyle=linear(c,tx-tw,0,tx+tw,0,[[0,'#020204'],[.35,mix('#0e0e16','#4a5070',flash*.5)],[.55,'#06060a'],[1,mix('#14141c','#606890',flash*.4)]]);
 c.beginPath();c.moveTo(tx-tw,bot);c.lineTo(tx-tw,top+60);c.quadraticCurveTo(tx-tw,top,tx,top-6);c.quadraticCurveTo(tx+tw,top,tx+tw,top+60);c.lineTo(tx+tw,bot);c.closePath();c.fill();
 stroke(c,alpha('#9aa4d0',.25+.5*flash),2,[tx-tw+6,bot-10,tx-tw+6,top+60]);
 c.strokeStyle=alpha('#b8c0e8',.15+.5*flash);c.lineWidth=2;c.beginPath();c.moveTo(tx-tw+4,top+60);c.quadraticCurveTo(tx-tw+4,top+4,tx,top-2);c.quadraticCurveTo(tx+tw-4,top+4,tx+tw-4,top+60);c.stroke();
 poly(c,linear(c,0,bot-6,0,bot+26,[[0,mix('#14141c','#4a5070',flash*.5)],[1,'#040406']]),[tx-tw-26,bot-4,tx+tw+26,bot-4,tx+tw+34,bot+24,tx-tw-34,bot+24]);
 for(let i=0;i<5;i++){const x=tx-tw-90+i*(tw*2+180)/4+20*hash(i),y=bot+14+6*hash(i+2);blob(c,mix('#0a0a10','#3a4058',flash*.5),[x-26,y,x-18,y-16,x+6,y-22,x+24,y-10,x+28,y]);}
 glowing(c,()=>{c.fillStyle=linear(c,tx-tw,top,tx+tw,bot,[[0,alpha('#ffffff',0)],[.3+.05*wave(t,.3),alpha('#c8d0ff',.06+.25*flash)],[.4,alpha('#ffffff',0)]]);c.fillRect(tx-tw,top,tw*2,bot-top);});
 // love inscribes the cross: a finger of lightning writes it, then it burns on
 const v=after(e,4.5,2.6),hz=after(e,7.4,2.2),cyT=top+50,cyB=bot-40,ch=top+120;
 if(e>4&&e<10){const tipX=hz>0?lerp(tx-70,tx+70,hz):tx,tipY=hz>0?ch:lerp(cyT,cyB,v);
  const wb=e<9?1:1-(e-9);bolt(c,tx+40*noise(t*3),-10,tipX,tipY,Math.floor(t*12),1,wb*(.7+.3*Math.abs(wave(t,31))),2.4);
  glow(c,tipX,tipY,70,'#fff0c0',wb);
  glowing(c,()=>{for(let j=0;j<10;j++){const k=cycle(t,.6,j/10),a=hash(j+Math.floor(t*2))*TAU;oval(c,tipX+Math.cos(a)*k*40,tipY+Math.sin(a)*k*30+k*k*30,1.6,1.6,alpha('#ffe0a0',1-k));}});}
 const burn=.8+.2*noise(t*1.5);
 const vs=[tx,cyT,tx,lerp(cyT,cyB,v)],hs=[tx-70,ch,lerp(tx-70,tx+70,hz),ch];
 stroke(c,'#000000',14,vs);if(hz>0)stroke(c,'#000000',14,hs);
 glowing(c,()=>{for(const [wd,col,a] of [[22,'#ff9a40',.25],[10,'#ffd27a',.7],[4,'#fffbe8',1]] as const){
  if(v>0)stroke(c,alpha(col,a*burn),wd,vs);if(hz>0)stroke(c,alpha(col,a*burn),wd,hs);}});
 if(v>.5)glow(c,tx,ch+20,220,'#ffcf80',v*burn*.8);
 rain(c,t,alpha('#a8b0d0',.32+.3*flash),240,.22,1100,24);
 // splashes on the tablet top and the ground
 glowing(c,()=>{for(let i=0;i<24;i++){const k=cycle(t,.5+.3*hash(i),hash(i+2)),x=i<8?tx-110+hash(i+4)*220:hash(i+4)*W,y=i<8?top+8+18*Math.abs(hash(i+4)-.5)*2:350+hash(i+6)*130;
  oval(c,x,y-k*6,2+k*6,1+k*2,alpha('#c8d0f0',.4*(1-k)));}});
 finish(c,'#b0b8ff',.04);
};

// ---------- the alabaster box ----------
function jar(c:C,x:number,y:number,s:number,rot:number,broken:boolean,t:number){
 at(c,x,y,s,()=>{
  blob(c,'#6a5a44',[-12,-32,-18,-14,-20,8,-13,24,0,28,13,24,20,8,18,-14,12,-32]);
  blob(c,linear(c,-18,0,18,0,[[0,'#cdbfa6'],[.4,'#fffaf0'],[1,'#b8a68a']]),[-10,-30,-16,-14,-18,8,-12,22,0,26,12,22,18,8,16,-14,10,-30]);
  for(const [a,b,cx,cy] of [[-12,-6,4,14],[-6,10,10,-10]] as const)curve(c,alpha('#b09070',.5),1,a,b,cx,cy,a+18,b+6);
  glowing(c,()=>oval(c,-6,-6,4,12,alpha('#ffffff',.25+.1*wave(t,1.5))));
  if(!broken){poly(c,linear(c,-6,0,6,0,[[0,'#cdbfa6'],[.5,'#fffaf0'],[1,'#b8a68a']]),[-6,-30,6,-30,5,-48,-5,-48]);oval(c,0,-49,7,2.5,'#e8dcc4');}
  else{poly(c,'#e8dcc4',[-7,-30,-3,-34,0,-31,3,-35,7,-30]);oval(c,0,-31,6,2,'#c8a040');}
 },rot);
}
const alabaster:ScenePainter=(c,t,e)=>{
 // interior: warm plaster, arch and lamp
 c.fillStyle=linear(c,0,0,0,H,[[0,'#2a1a18'],[.6,'#5a3a2a'],[1,'#1c1210']]);c.fillRect(0,0,W,H);
 for(const ax of [230,720]){poly(c,'#1c1212',[ax-80,330,ax-80,140,ax,80,ax+80,140,ax+80,330]);
  poly(c,linear(c,0,90,0,330,[[0,'#1c2a4a'],[1,'#3a3050']]),[ax-66,330,ax-66,146,ax,96,ax+66,146,ax+66,330]);
  for(let i=0;i<8;i++){const k=.4+.6*Math.abs(wave(t,.6+hash(i+ax),i));oval(c,ax-55+hash(i+ax)*110,110+hash(i+ax+3)*120,1,1,alpha('#fff4e0',k*.6));}}
 ground(c,330,'#1a100c','#4a3020');
 for(let i=0;i<9;i++)stroke(c,alpha('#2a1a12',.5),1.5,[i*120-40,330,i*150-200,H]);
 // oil lamp on its stand
 stroke(c,'#3a2618',6,[110,H,110,250]);poly(c,'#5a3a20',[86,250,134,250,124,240,96,240]);
 oval(c,110,238,22,8,linear(c,88,0,132,0,[[0,'#6a4020'],[1,'#c08040']]));flame(c,128,228,9,t,1);
 glow(c,128,220,360,'#ffb860',.8+.1*noise(t*3));
 // the unused water basin, ewer and folded towel
 const bx=250,byy=458;
 oval(c,bx,byy+4,70,12,'rgba(0,0,0,.35)');
 blob(c,linear(c,bx-60,0,bx+60,0,[[0,'#5a3a1a'],[.5,'#c08a40'],[1,'#5a3a1a']]),[bx-62,byy-30,bx-50,byy,bx,byy+8,bx+50,byy,bx+62,byy-30]);
 oval(c,bx,byy-30,62,12,'#7a5226');oval(c,bx,byy-29,56,9,linear(c,0,byy-38,0,byy-20,[[0,'#3a5a6a'],[1,'#1a2a34']]));
 glowing(c,()=>oval(c,bx-14+4*wave(t,.4),byy-31,16,2,alpha('#ffd9a0',.35)));
 poly(c,linear(c,bx-110,0,bx-80,0,[[0,'#5a3418'],[1,'#a06a30']]),[bx-112,byy,bx-82,byy,bx-84,byy-40,bx-92,byy-54,bx-102,byy-54,bx-110,byy-40]);
 poly(c,'#e8e0cc',[bx+70,byy+4,bx+120,byy+4,bx+118,byy-10,bx+72,byy-10]);stroke(c,alpha('#b8ac94',.8),1,[bx+72,byy-4,bx+118,byy-4]);
 // the Lord seated, his feet forward; robe in soft light
 const jx=790,jy=462,js=1.45;
 // a low couch under him
 poly(c,linear(c,0,jy-80,0,jy,[[0,'#6a4228'],[1,'#2a1810']]),[jx-30,jy-62,jx+90,jy-62,jx+90,jy,jx-20,jy]);
 poly(c,'#8a5a36',[jx-40,jy-66,jx+96,jy-66,jx+96,jy-56,jx-34,jy-56]);oval(c,jx+60,jy-74,34,12,'#a8623a');
 person(c,jx,jy,js,{robe:'#8090b0',hair:'#3a2a20',beard:true,sash:'#b04a3a',light:-1},{sit:1,head:.28+.04*wave(t,.4),armL:[-.5,1.3],armR:[-.35+.08*wave(t,.3),1.1],lean:-.05},t,2,-1);
 const feet:Pt[]=[[jx-38*js,jy-4],[jx-14*js,jy-2]];
 for(const [fx,fy] of feet){oval(c,fx,fy,20,8,radial(c,fx-4,fy-3,1,18,[[0,'#f0c8a8'],[1,'#a87458']]));for(let q=0;q<4;q++)oval(c,fx-14,fy-3+q*2.5,2.6,1.8,'#d8a888');}
 // the woman kneels; the jar is broken and the ointment poured out
 const brk=after(e,2,.6),pour=after(e,3.2,2.2),tilt=pour*(1.95+.25*wave(t,.55)),wx=545,wy=464,ws=1.45;
 const reach=after(e,2.6,1.6);
 const her=person(c,wx,wy,ws,{robe:'#7a3a4c',dress:true,hood:'#5a2a3c',light:1},{kneel:1,lean:lerp(.15,.42,reach)+.03*wave(t,.9),head:lerp(.15,.45,reach),armR:[lerp(-.9,-1.35,reach),lerp(1.1,.35,reach)],armL:[lerp(-1.2,-1.1,reach),lerp(1.4,.9,reach)]},t,1);
 const hx=her.right[0]+6,hy=her.right[1]-12;
 jar(c,hx,hy,1.5,tilt,brk>.5,t);
 if(brk<=.5)at(c,her.left[0],her.left[1],.9,()=>hand(c,'#d9a684',0,.8),-.6);
 // the broken neck tumbles to the floor
 if(e>2){const k=clamp((e-2)/1.1),nx=hx+30*k,ny=lerp(hy-60,wy-6,k*k);at(c,nx,ny,1.25,()=>{poly(c,'#efe4cc',[-6,0,6,0,5,-16,-5,-16]);oval(c,0,-17,7,2.5,'#e8dcc4');},k<1?k*5:1.4);}
 // the precious ointment pours and shimmers over the feet
 if(pour>0){const mx=hx+Math.sin(tilt)*70,my=hy-Math.cos(tilt)*70,fx=feet[0]?.[0]??jx,fy=(feet[0]?.[1]??jy)-6;
  const flow=pour*(.75+.25*wave(t,.55));
  c.strokeStyle=alpha('#e8b040',.9*flow);c.lineWidth=5*flow;c.lineCap='round';c.beginPath();c.moveTo(mx,my);c.quadraticCurveTo(mx+14,fy-30,fx+8,fy);c.stroke();
  glowing(c,()=>{for(let j=0;j<12;j++){const k=cycle(t,1.1,j/12),v=1-k,x=v*v*mx+2*v*k*(mx+14)+k*k*(fx+8),y=v*v*my+2*v*k*(fy-30)+k*k*fy;oval(c,x,y,2.4,3.4,alpha('#fff4c0',.8*flow));}
   for(const [px2,py2] of feet){oval(c,px2,py2-3,20*pour,8*pour,alpha('#ffc860',.3+.15*wave(t,2,px2)));
    for(let j=0;j<5;j++){const sx=px2-14+hash(j+px2)*28;oval(c,sx,py2-4,1.6,1.6,alpha('#ffffff',.9*Math.max(0,wave(t,3,j+px2))));}}});
  for(let j=0;j<3;j++){const k=cycle(t,1.6,j/3),d=feet[j%2]??[jx,jy];oval(c,d[0]+(j-1)*8,d[1]+k*14,2,3,alpha('#e8b040',.8*(1-k)));}
  oval(c,jx-30,jy+6,40*pour,6*pour,alpha('#c89030',.4));
  // fragrance rises and curls through the room
  glowing(c,()=>{for(let j=0;j<9;j++){const k=cycle(t,8,j/9),x0=jx-70+40*noise(j*3.1)-k*170,y0=jy-20-k*280;
   c.strokeStyle=alpha('#ffe0a0',.22*pour*Math.sin(k*Math.PI));c.lineWidth=1.5+k*2;c.beginPath();
   for(let q=0;q<=10;q++){const yy=y0-q*8,xx=x0+(6+k*16)*Math.sin(q*.35+t*.9+j)+k*40*Math.sin(j);if(q===0)c.moveTo(xx,yy);else c.lineTo(xx,yy);}c.stroke();}});
 }
 motes(c,t,450,60,420,380,'#ffe2a8',40,1.5,9);
 finish(c,'#ffc88a',.09);
};

// ---------- the Father gives the Son ----------
const fatherSon:ScenePainter=(c,t,e)=>{
 const open=after(e,1,12),fall=after(e,2.5,20);
 sky(c,'#0a0a24','#2a2250','#3a2a4a');
 for(let i=0;i<120;i++){const k=.3+.7*Math.abs(wave(t,.4+hash(i),i));oval(c,hash(i)*W,hash(i+70)*H,1,1,alpha('#fff6e8',k*.6));}
 // the great light above
 const gx=480,gy=60;
 glow(c,gx,gy,520,'#fff2d0',1.1);
 c.save();c.translate(gx,gy);c.rotate(t*.03);c.translate(-gx,-gy);rays(c,gx,gy,'#fff4d8',t,18,TAU,700,.9);c.restore();
 for(let r=0;r<3;r++){const k=cycle(t,6,r/3);c.strokeStyle=alpha('#fff0c8',.35*(1-k));c.lineWidth=2;c.beginPath();c.arc(gx,gy,40+k*260,0,TAU);c.stroke();}
 oval(c,gx,gy,46,46,radial(c,gx,gy,0,46,[[0,'#ffffff'],[.7,'#fff6dc'],[1,alpha('#ffe6b0',.6)]]));
 // the dark world below
 c.fillStyle=radial(c,480,1150,560,780,[[0,'#06060c'],[.85,'#0e1028'],[1,mix('#20244a','#4a4a80',fall)]]);c.beginPath();c.arc(480,1150,780,0,TAU);c.fill();
 glowing(c,()=>{c.strokeStyle=alpha('#9aa0e0',.25+.45*fall);c.lineWidth=4;c.beginPath();c.arc(480,1150,780,Math.PI*1.2,Math.PI*1.8);c.stroke();});
 c.save();c.beginPath();c.arc(480,1150,780,0,TAU);c.clip();
 ridge(c,400,22,140,4,'#0a0a16');ridge(c,430,14,90,7,'#05050c');
 c.restore();
 // lamps in the world kindle as the light draws near
 for(let i=0;i<30;i++){const x=hash(i*3)*W,y=420+hash(i*5)*55,on=clamp(fall*1.6-hash(i+9)*.8);if(on<=0)continue;
  glowing(c,()=>oval(c,x,y,2.2,2.2,alpha('#ffd890',on*(.5+.5*Math.abs(wave(t,1+hash(i),i))))));}
 // clouds part
 for(let i=0;i<4;i++){const side=i%2?1:-1,y=200+i*22;
  cloud(c,480+side*(130+20*i+360*open)+8*noise(t*.05+i),y,1.4-.1*i,'#4a4270','#151030',t,i+3,0);}
 // the Son: a smaller radiant light sent down
 const sx=480+30*Math.sin(fall*3)*(1-fall),sy=lerp(gy+20,350,ease(fall))+6*wave(t,.8);
 glowing(c,()=>{c.strokeStyle=linear(c,0,gy,0,sy,[[0,alpha('#fff4d8',.5)],[1,alpha('#fff4d8',.15)]]);c.lineWidth=5;c.beginPath();c.moveTo(gx,gy);c.quadraticCurveTo(gx,(gy+sy)/2,sx,sy);c.stroke();
  for(let j=0;j<16;j++){const k=cycle(t,2.6,j/16),py=lerp(gy,sy,k),px=lerp(gx,sx,k*k)+10*noise(t+j);oval(c,px,py,2,2,alpha('#ffffff',.7*(1-k)));}});
 glow(c,sx,sy,200,'#ffe8c0',1.1);
 rays(c,sx,sy,'#fff0d0',t,10,TAU,220,.7);
 oval(c,sx,sy,16+1.5*wave(t,2),16+1.5*wave(t,2),radial(c,sx,sy,0,18,[[0,'#ffffff'],[1,'#ffe6b0']]));
 for(let r=0;r<2;r++){const k=cycle(t,3,r/2);c.strokeStyle=alpha('#ffe8c0',.4*(1-k)*fall);c.lineWidth=1.5;c.beginPath();c.ellipse(sx,sy+40,30+k*300,8+k*60,0,0,TAU);c.stroke();}
 motes(c,t,0,100,W,380,'#fff0d0',40,1.4,-5);
 finish(c,'#ffe0b0',.06);
};

// ---------- Abraham and Isaac on Moriah ----------
const moriah:ScenePainter=(c,t,e)=>{
 const rise=clamp(e/54);
 sky(c,mix('#2a3466','#5a6aa0',rise),'#f0a070','#ffd9a0',330);
 orb(c,790,lerp(240,170,rise),28,'#fff0c0','#ffb060',t);
 rays(c,790,lerp(240,170,rise),'#ffe0a8',t,12,TAU,500,.6);
 cloud(c,260+8*noise(t*.05),80,1.1,'#ffd8c0','#a06a7a',t,1,0);cloud(c,620+8*noise(t*.05+2),60,.9,'#ffd8c0','#a06a7a',t,4,0);
 ridge(c,300,50,220,1,alpha('#8a7aa0',.85));
 haze(c,300,70,'#ffd0a0',t,.4);
 // Moriah
 blob(c,linear(c,0,170,0,340,[[0,'#7a6a6a'],[1,'#4a4048']]),[560,340,700,230,790,200,880,232,1000,330]);
 ridge(c,350,30,160,6,'#5a5a48');
 // the thicket near the top, where a ram is caught
 thorns(c,860,302,.9,t,5,'#3a3a28');
 at(c,0,0,1,()=>sheep(c,880,300,.45,t,0,-1));
 stroke(c,'#c8b898',2,[868,288,862,282,866,278]);
 // the slope they climb
 const ys=(x:number)=>478-.2*x;
 c.fillStyle=linear(c,0,280,0,H,[[0,'#a08050'],[1,'#4a3a22']]);c.beginPath();c.moveTo(0,ys(0)-10);for(let x=0;x<=W;x+=20)c.lineTo(x,ys(x)-10+6*noise(x*.02));c.lineTo(W,H);c.lineTo(0,H);c.fill();
 c.strokeStyle='#6a7a3a';c.lineWidth=1.3;c.beginPath();
 for(let x=0;x<W;x+=5){const y=ys(x)-8+5*noise(x*.02),h=8+10*hash(x),sw=-6-4*noise(t*.7+x*.01)-2*wave(t,2,x*.05);c.moveTo(x,y);c.quadraticCurveTo(x+sw*.4,y-h*.6,x+sw,y-h);}c.stroke();
 for(let i=0;i<8;i++){const x=40+i*120+30*hash(i),y=ys(x)+30+40*hash(i+2);oval(c,x,y,18+10*hash(i),8,'#6a5a40');oval(c,x-4,y-3,12,4,'#9a8a6a');}
 // they walk together, Isaac behind carrying the wood, Abraham with the fire and the knife
 const ax=lerp(360,600,rise),ix=ax-175,sa=1.08,si=.94;
 const pA=e*2.6,pI=e*2.6+1.2;
 // mantles streaming in the wind
 for(const [x,s,col,ph] of [[ix,si,'#3a5a7a',1],[ax,sa,'#6a3a30',2]] as const){const y=ys(x)-8,sh=y-150*s;
  const top:number[]=[],bottom:number[]=[];
  for(let j=0;j<=8;j++){const k=j/8,fl=(10*noise(t*1.6+ph+k*2)+7*wave(t,5,ph+k*4))*k*s,x0=x-8*s-k*90*s,y0=sh+6*s+k*26*s+fl,wd=lerp(10,30,k)*s;
   top.push(x0,y0-wd*.3);bottom.unshift(x0+4*s,y0+wd);}
  blob(c,linear(c,x,0,x-100*s,0,[[0,mix(col,'#000',.2)],[1,mix(col,'#ffd0a0',.25)]]),[...top,...bottom]);}
 const isaac=person(c,ix,ys(ix)-8,si,{robe:'#5a7a9a',hair:'#4a3020',sash:'#a08050',light:1},{...walking(pI,.85,true),lean:.14,head:-.1+.2*Math.max(0,wave(t,.25))},t,2);
 // the bundle of wood on Isaac's back
 const [hx,hy]=isaac.head;
 at(c,hx-34*si,hy+62*si,si,()=>{for(let j=0;j<7;j++){const o=(j-3)*5;stroke(c,j%2?'#7a5030':'#5a3a20',6,[-14+o,-70,14+o,62]);oval(c,-14+o,-70,3.2,3.2,'#c8a070');}
  stroke(c,'#c8b080',3,[-24,-30,22,-22]);stroke(c,'#c8b080',3,[-18,30,26,36]);},-.35);
 // Abraham with staff, fire pot and knife
 const ab=person(c,ax,ys(ax)-8,sa,{robe:'#8a6a4a',old:true,beard:true,sash:'#4a3020',light:1},{...walking(pA,.85),lean:.16,head:.05+.12*wave(t,.3),armR:[-.7+.12*Math.sin(pA),.7],armL:[-.6-.2*Math.sin(pA),.3]},t,1);
 const [lx,ly]=ab.left;const gy=ys(lx+30)-8;
 stroke(c,'#5a3a1a',5,[lx+30,gy,lx-(lx+30-lx)*.5,ly-(gy-ly)*.5]);
 stroke(c,'#2a1a14',5,[ax+14*sa,ys(ax)-8-96*sa,ax+30*sa,ys(ax)-8-66*sa]);stroke(c,'#c8c0b0',2,[ax+12*sa,ys(ax)-8-100*sa,ax+10*sa,ys(ax)-8-108*sa]);
 const [rx,ry]=ab.right,pot=Math.sin(pA)*.15;
 at(c,rx,ry+12,1,()=>{stroke(c,'#3a2a1a',1.5,[-8,-10,0,-16,8,-10]);blob(c,linear(c,-12,0,12,0,[[0,'#5a2a14'],[1,'#b06a30']]),[-11,-8,-12,6,-6,13,6,13,12,6,11,-8]);oval(c,0,-8,11,3,'#3a1a0a');},pot);
 flame(c,rx,ry+2,6,t,3);
 for(let i=0;i<12;i++){const k=cycle(t,3,i/12),x=rx-k*110+8*noise(t*.6+i),y=ry-6-k*60;oval(c,x,y,3+k*12,2+k*8,alpha('#d8c8c0',.3*(1-k)));}
 // dust kicked up by their steps, blowing back
 for(let i=0;i<14;i++){const k=cycle(t,1.8,i/14),src=i%2?ax:ix,x=src-k*70,y=ys(src)-10-k*14;oval(c,x,y,3+k*10,2+k*4,alpha('#d8b888',.25*(1-k)));}
 for(let i=0;i<4;i++)bird(c,(i*230+t*26)%(W+100)-50,110+20*Math.sin(i*2)+8*wave(t,.5,i),.7,t,'#4a3a4a',i);
 motes(c,t,500,80,460,260,'#ffe8c0',24,1.4,5);
 finish(c,'#ffc890',.1);
};

// ---------- the famine family ----------
function mudHouse(c:C,t:number,dust=1){
 c.fillStyle=linear(c,0,0,0,H,[[0,'#4a3222'],[.65,'#8a6440'],[1,'#3a2618']]);c.fillRect(0,0,W,H);
 for(let i=0;i<34;i++)oval(c,hash(i)*W,hash(i+1)*360,20+30*hash(i+2),8+14*hash(i+3),alpha(hash(i+4)>.5?'#a8805a':'#3a2618',.16));
 c.strokeStyle=alpha('#2a1a10',.55);c.lineWidth=1.3;c.beginPath();
 for(let i=0;i<7;i++){let x=260+hash(i*3)*640,y=60+hash(i*5)*200;c.moveTo(x,y);for(let j=0;j<5;j++){x+=(hash(i*7+j)-.5)*30;y+=10+12*hash(i*9+j);c.lineTo(x,y);}}c.stroke();
 // roof poles
 poly(c,'#2a1a10',[0,0,W,0,W,34,0,40]);
 for(let i=0;i<9;i++){const x=40+i*110;oval(c,x,30,12,11,'#4a3020');oval(c,x,30,7,6,'#6a4a2a');}
 // the doorway: harsh light and the cracked land outside
 const dx=60,dw=150,dt=120,db=384;
 c.fillStyle=linear(c,0,dt,0,db,[[0,'#fffaf0'],[.6,'#f4d8a0'],[1,'#d8a868']]);c.fillRect(dx,dt,dw,db-dt);
 poly(c,'#c89a62',[dx,300,dx+dw,292,dx+dw,db,dx,db]);
 stroke(c,'#6a4a2a',2.5,[dx+40,300,dx+50,250,dx+36,226]);stroke(c,'#6a4a2a',2,[dx+50,250,dx+70,236]);
 glow(c,dx+dw/2,dt+120,220,'#fff0c8',.6);
 poly(c,'#2a1a10',[dx-14,db,dx-14,dt-14,dx+dw+14,dt-14,dx+dw+14,db,dx+dw,db,dx+dw,dt,dx,dt,dx,db]);
 // high window and its shaft
 poly(c,'#fff0c8',[800,80,850,80,850,120,800,120]);stroke(c,'#2a1a10',4,[825,80,825,120]);
 glowing(c,()=>{c.fillStyle=linear(c,820,100,560,H,[[0,alpha('#ffe8b0',.28)],[1,alpha('#ffe8b0',0)]]);c.beginPath();c.moveTo(800,100);c.lineTo(850,100);c.lineTo(640,H);c.lineTo(520,H);c.closePath();c.fill();});
 ground(c,db,'#3a2616','#7a5634');
 glowing(c,()=>{c.fillStyle=linear(c,dx,db,dx+500,db,[[0,alpha('#fff0c8',.45)],[1,alpha('#fff0c8',0)]]);c.beginPath();c.moveTo(dx,db);c.lineTo(dx+dw,db);c.lineTo(dx+dw+420,H);c.lineTo(dx+80,H);c.closePath();c.fill();});
 // bare shelf: empty jars and an upturned bowl
 poly(c,'#3a2618',[870,250,950,250,950,258,870,258]);
 for(const [x,h] of [[884,30],[912,22],[936,26]] as const)blob(c,linear(c,x-10,0,x+10,0,[[0,'#6a3a1e'],[1,'#b0703a']]),[x-8,250,x-11,250-h*.5,x-5,250-h,x+5,250-h,x+11,250-h*.5,x+8,250]);
 oval(c,880,460,28,9,'#5a3420');oval(c,880,455,24,10,linear(c,0,446,0,462,[[0,'#8a5a30'],[1,'#4a2a14']]));
 // dust blows in through the door
 if(dust>0){glowing(c,()=>{for(let i=0;i<60;i++){const k=cycle(t,3.5+3*hash(i),hash(i+3)),x=dx+dw*.6+k*760,y=lerp(dt+60,db+60,hash(i+5))+30*noise(t*.5+i)+k*30;
   oval(c,x,y,1.4+hash(i)*1.6,1.4+hash(i)*1.6,alpha('#ffe8c0',.5*(1-k)*dust));}});
  c.strokeStyle=alpha('#e8c890',.22*dust);c.lineWidth=2;c.beginPath();
  for(let i=0;i<16;i++){const k=cycle(t,2.2+hash(i),hash(i+7)),x=dx+dw*.5+k*700,y=db-10+hash(i+9)*90-k*20;c.moveTo(x,y);c.quadraticCurveTo(x+20,y-4+6*noise(t+i),x+50,y);}c.stroke();}
}
const father:Look={robe:'#6a5a44',beard:true,hair:'#2a1d16',sash:'#4a3a28',light:-1};
const mother:Look={robe:'#7a4a3a',dress:true,hood:'#5a3a2e',light:-1};
const sonLooks:Look[]=[{robe:'#8a7a5a',hair:'#2a1d16',light:-1},{robe:'#6a6a7a',hair:'#2a1d16',light:-1},{robe:'#9a6a4a',hair:'#3a2416',child:true,light:-1},{robe:'#7a8a6a',hair:'#3a2416',child:true,light:-1}];
/** Draw a figure narrowed about its own centre: thin from hunger. */
function thin(c:C,x:number,k:number,draw:()=>void){c.save();c.translate(x,0);c.scale(k,1);c.translate(-x,0);draw();c.restore();}
/** The famine family: `close` 0..1 draws them together; `up` lifts every face toward the sky. */
function family(c:C,t:number,e:number,close:number,up:number){
 const focus=(e/3.4)%4,fi=Math.floor(focus),fk=focus-fi;
 const base=[440,525,610,680],tight=[440,500,560,610];
 const fx=lerp(310,370,close),mx=lerp(790,700,close);
 // a soft light rests on the son being looked upon
 const xs=base.map((b,i)=>lerp(b,tight[i]??b,close));
 const fxs=xs[fi]??480,nx=xs[(fi+1)%4]??480,lx=lerp(fxs,nx,ease(clamp((fk-.75)*4)));
 if(up<.5)glow(c,lx,330,130,'#ffe8b8',.7*(1-up*2));
 // the father: thin, his hand moving from one son to the next
 const reachTo=ease(clamp((fk-.75)*4)),idx=fi+reachTo;
 thin(c,fx,.8,()=>person(c,fx,452,1.02,father,{lean:.08+.03*wave(t,1),head:lerp(.15+.07*idx,-.4,up),armR:close>.5?[-1.45,lerp(.9,.6,up)]:[-.9-.18*idx,.5-.08*idx],armL:[-.3,.7]},t,1));
 // sons, eldest to youngest
 const scales=[.92,.84,1.18,1.0];
 for(let i=0;i<4;i++){const x=xs[i]??480,s=scales[i]??1,look=sonLooks[i]??father,focused=Math.abs(i-(fi+reachTo))<.6;
  const lift=focused?-.35:.18;
  thin(c,x,.84,()=>person(c,x,452,s,look,{head:lerp(lift+.06*wave(t,.5,i),-.45,up),lean:lerp(focused?-.05:.06,-.04,up)+close*(i<2?-.06:.06),armL:[-.3*close,.4],armR:i===3?[-1.2*close,.9]:[-.6*close,.5+.4*close]},t,i+3,i===3?1:-1));}
 // the mother kneels, holding the youngest close and rocking
 const rock=.05*wave(t,1.1);
 thin(c,mx,.82,()=>person(c,mx,452,1.02,mother,{kneel:1,lean:.18+rock,head:lerp(.3,-.35,up),armR:[-1.5,1.1],armL:[-1.2,1.3]},t,2,-1));
}
const famine:ScenePainter=(c,t,e)=>{
 mudHouse(c,t,1);
 family(c,t,e,after(e,15,5),0);
 motes(c,t,560,90,300,380,'#ffe8b8',36,1.4,4);
 finish(c,'#ffc890',.1);
};

// ---------- the family held together while the Son descends ----------
const descent:ScenePainter=(c,t,e)=>{
 const open=after(e,2,9),fall=after(e,6,22);
 // the sky beyond the house
 sky(c,'#0c0e2a','#3a2a5a','#e8a070',384);
 for(let i=0;i<90;i++){const k=.3+.7*Math.abs(wave(t,.5+hash(i),i));oval(c,hash(i)*W,hash(i+70)*300,1,1,alpha('#fff6e8',k*.7));}
 const gx=480,gy=-40,sx=480+20*noise(t*.2)*(1-fall),sy=lerp(-20,190,ease(fall));
 glow(c,gx,gy,500,'#fff0d0',.9*open);
 cloud(c,480-160-320*open+6*noise(t*.05),120,1.3,'#5a4a7a','#1a1430',t,2,0);cloud(c,480+160+320*open+6*noise(t*.05+2),100,1.2,'#5a4a7a','#1a1430',t,5,0);
 ridge(c,330,40,220,2,'#2a2040');
 haze(c,330,60,'#e8a080',t,.35);
 ridge(c,370,20,160,5,'#1a1424');
 // the descending light
 glowing(c,()=>{c.strokeStyle=alpha('#fff4d8',.3*open);c.lineWidth=4;c.beginPath();c.moveTo(gx,gy);c.lineTo(sx,sy);c.stroke();
  for(let j=0;j<12;j++){const k=cycle(t,2.4,j/12);oval(c,lerp(gx,sx,k)+8*noise(t+j),lerp(gy,sy,k),2,2,alpha('#ffffff',.7*(1-k)*open));}});
 glow(c,sx,sy,240,'#ffe8c0',open);
 rays(c,sx,sy,'#fff0d0',t,11,1.6,520,open*.9);
 oval(c,sx,sy,15*open+1,15*open+1,radial(c,sx,sy,0,18,[[0,'#ffffff'],[1,'#ffe6b0']]));
 // the walls and roof of the house draw back
 if(open<1){for(const side of [-1,1]){c.save();c.beginPath();if(side<0)c.rect(0,0,480,384);else c.rect(480,0,480,384);c.clip();
  c.translate(side*open*520,-open*40);mudHouse(c,t,1-open);c.restore();}}
 // floor stays: the family remains together
 c.fillStyle=linear(c,0,384,0,H,[[0,mix('#7a5634','#a07850',fall*.5)],[1,'#3a2616']]);c.fillRect(0,384,W,H-384);
 glowing(c,()=>{c.fillStyle=radial(c,560,430,10,360,[[0,alpha('#ffe8c0',.35*fall)],[1,alpha('#ffe8c0',0)]]);c.fillRect(200,300,720,180);});
 family(c,t,e+6,1,after(e,4,6));
 motes(c,t,300,120,500,330,'#fff0d0',40,1.5,-6);
 finish(c,'#ffd0a0',.08);
};

export const scenesB:Record<string,ScenePainter>={desert,source,river,ruins,ransom,storm,alabaster,fatherSon,moriah,famine,descent};
