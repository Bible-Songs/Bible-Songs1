// Immeasurable Love scenes C: the Son's road and the reluctant parents — carpenter's shop, Calvary, the quay,
// the dawn cross, Eden's promise, the altars, the mother, the chapel's gift and the fountain.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,poly,blob,stroke,curve,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,ground,grass,tree,bird,sheep,flame,water,person,walking,cross,finish} from './love-kit';
import type {C,Arm,Look,ScenePainter} from './love-kit';

// ---------- helpers ----------
/** Arm angles that put a person's hand on (tx,ty). side 1 = near (right) arm, -1 = far (left) arm. */
function reach(x:number,y:number,s:number,face:number,side:1|-1,tx:number,ty:number,lean=0,hip=-92):Arm{
 let lx=(tx-x)/(s*face),ly=(ty-y)/s;
 const ca=Math.cos(-lean),sa=Math.sin(-lean);[lx,ly]=[lx*ca-ly*sa,lx*sa+ly*ca];
 const dx=lx-21*side,dy=ly-(hip-60),d=clamp(Math.hypot(dx,dy),8,87.5);
 const a0=Math.atan2(dx,dy);
 const al=Math.acos(clamp((46*46+d*d-42*42)/(2*46*d),-1,1)),ga=Math.acos(clamp((46*46+42*42-d*d)/(2*46*42),-1,1));
 const a=a0-al,bn=Math.PI-ga;
 return side>0?[.05-a,-bn]:[-a-.05,-bn];
}
/** Small, cheap figure for crowds (about 66 px tall at s=1). Returns the two hand positions. */
function folk(c:C,x:number,y:number,s:number,robe:string,skin:string,t:number,ph:number,liftL=0,liftR=0,look=0,wind=0,hood='',rim=''):[number,number,number,number]{
 const X=(u:number)=>x+u*s,Y=(v:number)=>y+v*s;
 oval(c,x,y+s,15*s,3*s,'rgba(0,0,0,.25)');
 const b=1.1*wave(t,1.5,ph),w=wind*(4+3*noise(t*1.4+ph));
 blob(c,linear(c,X(-14),0,X(14),0,[[0,mix(robe,'#0a0810',.4)],[.6,robe],[1,mix(robe,'#fff1d6',.18)]]),
  [X(-10),Y(-50+b),X(-14-w),Y(-24),X(-17-w*1.6),Y(0),X(0),Y(2),X(15-w*.4),Y(0),X(13),Y(-24),X(10),Y(-50+b),X(0),Y(-54+b)]);
 const hx=X(look*2),hy=Y(-59+b+Math.abs(look)*1.5);
 if(hood)blob(c,mix(hood,'#0a0810',.2),[hx-9*s,hy+8*s,hx-10*s-w*s*.6,hy-3*s,hx-3*s,hy-11*s,hx+6*s,hy-9*s,hx+9*s,hy+6*s]);
 oval(c,hx,hy,6.5*s,7.5*s,radial(c,hx+2*s,hy-2*s,1,9*s,[[0,mix(skin,'#ffe9d0',.3)],[1,mix(skin,'#4a2c20',.3)]]));
 if(!hood)blob(c,mix(skin,'#1d1410',.75),[hx-7*s,hy,hx-6*s,hy-6*s,hx,hy-9*s,hx+6*s,hy-6*s,hx+5*s,hy-3*s,hx-2*s,hy-4*s]);
 if(rim)stroke(c,alpha(rim,.5),1.4*s,[X(10),Y(-48+b),X(13),Y(-24),X(14),Y(-2)]);
 const arm=(side:number,lift:number)=>{
  const a=lerp(.22,2.75,lift)+.12*wave(t,1.7,ph+side)*lift,sx=X(side*8),sy=Y(-45+b);
  const ex=sx+side*Math.sin(a)*15*s,ey=sy+Math.cos(a)*15*s,hx2=sx+side*Math.sin(a*1.05)*29*s,hy2=sy+Math.cos(a*1.05)*29*s;
  stroke(c,mix(robe,'#0a0810',.25),5*s,[sx,sy,ex,ey,hx2,hy2]);oval(c,hx2,hy2,2.4*s,2.7*s,skin);return [hx2,hy2] as const;};
 const l=arm(-1,liftL),r=arm(1,liftR);
 return [l[0],l[1],r[0],r[1]];
}
/** Mix two #rrggbb colours into a #rrggbb colour (so alpha() can take it). */
function hexMix(a:string,b:string,k:number){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);let o=0;
 for(const sh of [16,8,0])o|=Math.round(lerp(x>>sh&255,y>>sh&255,clamp(k)))<<sh;
 return '#'+o.toString(16).padStart(6,'0');
}
/** Soft, edge-less cloud mass: lit puffs on top, shaded puffs beneath. */
function mist(c:C,x:number,y:number,w:number,h:number,top:string,bottom:string,seed:number,t:number,a=1,n=13){
 for(const layer of [0,1])for(let i=0;i<n;i++){
  const u=hash(seed*5+i)-.5,v=hash(seed*7+i)-.5;if((v>0)!==(layer===0))continue;
  const px=x+u*w*(1-v*v)+12*noise(t*.12+i+seed),py=y+v*h*.7,r=(.38+.32*hash(seed*3+i))*h*(1-.5*Math.abs(u));
  const col=layer===0?bottom:top;
  c.fillStyle=radial(c,px,py-r*.25,r*.05,r,[[0,alpha(col,.92*a)],[.55,alpha(col,.7*a)],[1,alpha(col,0)]]);c.fillRect(px-r,py-r,2*r,2*r);}
}
/** A flat-top stone (stack of shaded rocks). */
function stones(c:C,x:number,y:number,w:number,h:number,seed:number,tone='#8a7c6a'){
 const rows=3;
 for(let r=0;r<rows;r++){const n=4-r,rw=w*(1-r*.18)/n,yy=y-r*h/rows;
  for(let i=0;i<n;i++){const sx=x-w*(1-r*.18)/2+i*rw+rw/2,k=hash(seed+r*7+i);
   blob(c,radial(c,sx-rw*.2,yy-h/rows*.8,2,rw,[[0,mix(tone,'#fff3dc',.3)],[1,mix(tone,'#1d1612',.45+.2*k)]]),
    [sx-rw*.5,yy,sx-rw*.52,yy-h/rows*.7,sx-rw*.2,yy-h/rows*1.05,sx+rw*.3,yy-h/rows*(1+.1*k),sx+rw*.52,yy-h/rows*.6,sx+rw*.48,yy]);}}
}
/** Tall rising smoke column. */
function column(c:C,x:number,y:number,t:number,color:string,height=260,width=1,count=14,lean=30,op=.26){
 for(let i=0;i<count;i++){const k=cycle(t,7,i/count),px=x+lean*k*k+16*noise(t*.35+i*1.7)*k,py=y-k*height,r=(6+k*42)*width;
  oval(c,px,py,r,r*.75,alpha(color,op*(1-k)*Math.min(1,k*6)));}
}
/** Galleried chapel interior (shared by the giving scene). */
function chapel(c:C,t:number){
 c.fillStyle=linear(c,0,0,0,H,[[0,'#24181e'],[.5,'#4f342c'],[1,'#1b1216']]);c.fillRect(0,0,W,H);
 for(const [y,s,shade] of [[96,.5,'#352326'],[190,.62,'#432b28']] as const){
  c.fillStyle=shade;c.beginPath();c.moveTo(0,y+40);c.quadraticCurveTo(W/2,y-30,W,y+40);c.lineTo(W,y+70);c.quadraticCurveTo(W/2,y,0,y+70);c.fill();
  for(let i=0;i<44;i++){const u=i/43,x=u*W,yy=y+40-70*(1-Math.pow(2*u-1,2))*.5,lean=2*noise(t*.4+i+y);
   oval(c,x+lean,yy-6*s,12*s,15*s,mix('#c99a7c','#2a1c1c',.3+.4*hash(i+y)));oval(c,x+lean,yy+10*s,19*s,14*s,mix('#2b2533','#5a3a32',hash(i+3+y)));}
  stroke(c,linear(c,0,0,W,0,[[0,'#7a5432'],[.5,'#e0b46e'],[1,'#7a5432']]),5,[0,y+42,W/2,y+8,W,y+42]);
 }
 for(let i=0;i<6;i++){const x=80+i*160;glow(c,x,84,60,'#ffcf80',.5+.15*noise(t*2+i));oval(c,x,84,3.5,5,'#fff2c4');}
}

// ---------- 1. the carpenter's shop ----------
const jesus:Look={robe:'#d6c4a0',hair:'#3a271b',sash:'#86613c',skin:'#c48f6a',light:1};
function curl(c:C,x:number,y:number,s:number,rot:number,a=1){
 at(c,x,y,s,()=>{
  c.fillStyle=linear(c,-10,-4,10,4,[[0,alpha('#c8955a',a)],[.5,alpha('#f8e2b4',a)],[1,alpha('#b88448',a)]]);
  c.beginPath();c.moveTo(-11,0);c.bezierCurveTo(-6,-9,8,-9,11,-1);c.bezierCurveTo(7,-5,-4,-5,-8,2);c.closePath();c.fill();
  c.strokeStyle=alpha('#8a5a2a',a*.6);c.lineWidth=.8;c.beginPath();c.moveTo(-11,0);c.bezierCurveTo(-6,-9,8,-9,11,-1);c.stroke();},rot);
}
function wallTools(c:C,t:number){
 stroke(c,'#2e1d14',6,[250,150,940,150]);
 const sw=(i:number)=>.05*wave(t,1.1+.2*i,i*1.7);
 // hand saw
 at(c,300,150,1,()=>{poly(c,linear(c,-20,0,20,0,[[0,'#7c8088'],[.5,'#dfe3e8'],[1,'#8a8e96']]),[-6,10,16,10,8,120,-6,118]);
  for(let i=0;i<12;i++)poly(c,'#8a8e96',[-6,18+i*8,-10,22+i*8,-6,26+i*8]);
  poly(c,'#7a4a28',[-8,0,18,0,20,18,-8,18]);oval(c,6,9,6,4,'#2e1d14');},sw(0));
 // square
 at(c,370,152,1,()=>{stroke(c,'#a07444',6,[0,0,0,80,46,80]);},sw(1));
 // chisels
 for(let i=0;i<3;i++)at(c,420+i*20,152,1,()=>{poly(c,'#8a5a30',[-4,0,4,0,4,30,-4,30]);poly(c,'#b6bcc4',[-3,30,3,30,3+i,62+i*6,-3,62+i*6]);},sw(2+i));
 // mallet
 at(c,520,152,1,()=>{stroke(c,'#8a5a30',6,[0,0,0,60]);poly(c,linear(c,-18,0,18,0,[[0,'#6a3e20'],[1,'#b07a46']]),[-18,60,18,60,18,86,-18,86]);},sw(5));
 // bow drill
 at(c,600,152,1,()=>{curve(c,'#9a6a3a',4,-30,10,0,40,30,10);stroke(c,alpha('#e8dcc0',.8),1,[-30,10,30,10]);},sw(6));
 // adze
 at(c,700,152,1,()=>{stroke(c,'#8a5a30',6,[0,0,0,74]);poly(c,'#a8aeb6',[-4,70,24,72,26,80,-4,78]);},sw(7));
 // rope coil
 for(let i=0;i<4;i++){c.strokeStyle='#a68a5a';c.lineWidth=3;c.beginPath();c.ellipse(820,190+i*2,26-i*3,32-i*3,0,0,TAU);c.stroke();}
 // shelf with jars
 poly(c,'#3a2518',[780,262,940,262,940,270,780,270]);
 for(let i=0;i<4;i++){const x=800+i*38;oval(c,x,248,13,15,radial(c,x-4,244,2,18,[[0,'#c28a5a'],[1,'#6a3e24']]));poly(c,'#7a4a2c',[x-6,232,x+6,232,x+5,238,x-5,238]);}
}
const workshop:ScenePainter=(c,t,e)=>{
 // back wall with stone courses and roof beams
 c.fillStyle=linear(c,0,0,0,H,[[0,'#1e140f'],[.45,'#4a3224'],[1,'#24180f']]);c.fillRect(0,0,W,H);
 c.strokeStyle=alpha('#120b08',.35);c.lineWidth=1.5;c.beginPath();
 for(let r=0;r<9;r++)for(let i=0;i<10;i++)c.rect(i*112+(r%2)*56-30,46+r*42,112,42);c.stroke();
 for(let i=0;i<5;i++)poly(c,linear(c,0,0,0,40,[[0,'#120a06'],[1,'#3a2416']]),[i*220-20,0,i*220+40,0,i*220+30,40,i*220-10,40]);
 poly(c,linear(c,0,30,0,52,[[0,'#2e1c12'],[1,'#120a06']]),[0,30,W,30,W,50,0,50]);
 // doorway onto a sunny Nazareth street
 c.save();c.beginPath();c.rect(52,110,150,300);c.clip();
 sky(c,'#8fb8e0','#cfe0ea','#f6e2b4',300);
 glow(c,120,90,160,'#fff2c8',1);
 ridge(c,280,40,120,6,alpha('#a6a08a',.9));ridge(c,320,30,90,8,'#b9a47c');
 poly(c,'#ece2cc',[60,330,60,262,130,262,130,330]);poly(c,'#d6c8a8',[130,330,130,262,170,272,170,330]);poly(c,'#5a4632',[88,330,88,296,104,296,104,330]);
 tree(c,180,350,.55,t,'#5a4a36','#7d8a52',1,4,1.4);
 ground(c,330,'#c8a878','#e6cfa0');
 bird(c,60+cycle(t,9)*160,170+8*wave(t,.7),.6,t,'#4a4038');
 c.restore();
 poly(c,linear(c,40,0,60,0,[[0,'#2a1a10'],[1,'#6a4a30']]),[40,100,52,110,52,410,40,412]);
 poly(c,linear(c,200,0,216,0,[[0,'#6a4a30'],[1,'#24160e']]),[202,110,214,100,214,412,202,410]);
 poly(c,linear(c,0,92,0,112,[[0,'#7a5636'],[1,'#3a2416']]),[30,92,226,92,214,112,42,112]);
 // sunlight from the door: shaft and floor patch
 const fl=.85+.15*noise(t*.3);
 glowing(c,()=>{c.fillStyle=linear(c,120,120,560,480,[[0,alpha('#ffe3a6',.32*fl)],[1,alpha('#ffd890',0)]]);
  c.beginPath();c.moveTo(52,112);c.lineTo(202,112);c.lineTo(720,480);c.lineTo(250,480);c.closePath();c.fill();});
 wallTools(c,t);
 // floor
 c.fillStyle=linear(c,0,410,0,H,[[0,'#4e3626'],[1,'#22160f']]);c.fillRect(0,410,W,70);
 glowing(c,()=>{c.fillStyle=linear(c,200,410,700,480,[[0,alpha('#ffd9a0',.28*fl)],[1,alpha('#ffd9a0',.04)]]);c.beginPath();c.moveTo(202,410);c.lineTo(420,410);c.lineTo(700,480);c.lineTo(300,480);c.closePath();c.fill();});
 for(let i=0;i<26;i++)curl(c,260+hash(i)*420,430+hash(i+9)*40,1+.6*hash(i+3),(hash(i+5)-.5)*1.4,.9);
 c.save();c.translate(560,446);c.scale(1.2,1.2);c.translate(-560,-446);
 // the working cycle: plane (9 s), saw (6 s), hammer (6 s)
 const ph=cycle(e,21)*21,mode=ph<9?0:ph<15?1:2;
 const by=320,face=-1,s=1;
 let jx=660,lean=.2,armR:Arm=[-1,.3],armL:Arm=[-.5,.6];
 let tool=()=>{};
 if(mode===0){
  const u=cycle(ph,1.9),push=u<.58?ease(u/.58):1-ease((u-.58)/.42);
  jx=lerp(690,618,push);lean=lerp(.06,.3,push);
  const sx=jx-21*Math.cos(lean)-152*Math.sin(lean),px=sx-42;
  armR=reach(jx,438,s,face,1,px-4,302,lean);armL=reach(jx,438,s,face,-1,jx-62,318,lean);
  tool=()=>{
   // plane body, iron, tote and knob
   poly(c,linear(c,0,296,0,320,[[0,'#b07a44'],[1,'#5a3418']]),[px-64,by,px,by,px+2,by-14,px-60,by-16]);
   poly(c,'#6e4422',[px-60,by-16,px+2,by-14,px+2,by-18,px-58,by-20]);
   poly(c,'#9aa0a8',[px-30,by-18,px-22,by-18,px-26,by-34,px-33,by-32]);
   blob(c,'#7a4a24',[px-10,by-16,px-6,by-34,px+6,by-36,px+4,by-16]);oval(c,px-52,by-22,6,6,'#7a4a24');
   // a shaving curls up out of the mouth while pushing
   if(push>.05&&u<.58)curl(c,px-28,by-24-push*6,.6+push*1.1,push*4,.95);
  };
 }else if(mode===1){
  const u=cycle(ph,.8),off=22*Math.sin(u*TAU);
  jx=690;lean=.32+.03*Math.sin(u*TAU);
  const dx=-.42,dy=.91,hx=602+off*dx,hy=276+off*dy;
  armR=reach(jx,438,s,face,1,hx+2,hy,lean);armL=reach(jx,438,s,face,-1,618,316,lean);
  tool=()=>{
   const tx=hx+dx*104,ty=hy+dy*104,nx=-dy,ny=dx;
   poly(c,linear(c,hx,hy,hx+nx*22,hy+ny*22,[[0,'#d9dde2'],[1,'#7c8088']]),[hx,hy,tx,ty,tx+nx*8,ty+ny*8,hx+nx*26,hy+ny*26]);
   for(let i=1;i<14;i++){const q=i/14,ex=lerp(hx+nx*26,tx+nx*8,q),ey=lerp(hy+ny*26,ty+ny*8,q);poly(c,'#7c8088',[ex,ey,ex+nx*4+dx*3,ey+ny*4+dy*3,ex+dx*6,ey+dy*6]);}
   blob(c,'#7a4a24',[hx-8,hy-4,hx+10,hy-10,hx+16,hy+8,hx+4,hy+16,hx-4,hy+8]);
  };
 }else{
  const k=ph-15,u=cycle(k,1.2),sw=u<.72?ease(u/.72):1-Math.pow((u-.72)/.28,2),hits=Math.floor(k/1.2);
  const nh=Math.max(3,17-hits*3-(u>.97?3:0));
  jx=690;lean=.22-.05*sw;
  const th=lerp(2.75,4.05,sw),hx=lerp(624,646,sw),hy=lerp(296,236,sw);
  armR=reach(jx,438,s,face,1,hx,hy,lean);armL=reach(jx,438,s,face,-1,598,314,lean);
  tool=()=>{
   stroke(c,'#a8b0b8',2.5,[585,by-nh,585,by]);oval(c,585,by-nh,4,1.6,'#c8ccd2');
   const ex=hx+Math.cos(th)*40,ey=hy+Math.sin(th)*40;
   stroke(c,'#8a5a30',6,[hx,hy,ex,ey]);
   at(c,ex,ey,1,()=>{poly(c,linear(c,-6,-14,6,14,[[0,'#d6dbe0'],[1,'#5c6068']]),[-6,-16,6,-16,6,14,-6,14]);},th+Math.PI/2);
   if(u>.93||u<.06){const f=u>.93?(u-.93)/.07:1-u/.06;glow(c,585,by-nh,50,'#ffe8b0',.9*f);for(let i=0;i<5;i++)oval(c,585+Math.cos(i*1.3)*14*f,by-nh-Math.abs(Math.sin(i*1.3))*12*f,1.4,1.4,alpha('#fff2c8',f));}
  };
 }
 const p=person(c,jx,438,s,jesus,{lean,head:.3,armR,armL},t,0,face);
 glow(c,p.head[0],p.head[1],70,'#ffe6b0',.28+.06*wave(t,.8));
 // the bench, with the board overhanging its right end
 for(const lx of [290,540])poly(c,linear(c,lx,0,lx+16,0,[[0,'#3a2414'],[1,'#7a4c2a']]),[lx,330,lx+16,330,lx+14,436,lx+2,436]);
 stroke(c,'#4a2e18',6,[296,400,548,400]);
 poly(c,linear(c,0,330,0,350,[[0,'#8a5a32'],[1,'#3e2616']]),[270,330,570,330,566,350,274,350]);
 poly(c,linear(c,0,by,0,by+10,[[0,'#e2bd86'],[1,'#a07444']]),[300,by,624,by,624,by+10,300,by+10]);
 for(let i=0;i<4;i++)stroke(c,alpha('#8a5a30',.4),1,[310,by+3+i*2,618,by+3+i*2.2]);
 if(mode===1){poly(c,alpha('#2a180c',.8),[579,by,583,by,583,by+10,579,by+10]);}
 tool();
 // the plane's shavings and the saw's dust tumble to the floor
 if(mode===0)for(let i=0;i<10;i++){const k=cycle(t,2.3,i/10),x=470+hash(i)*130+k*20;curl(c,x,lerp(334,430,k*k),.8+.4*hash(i+2),k*6+i,1-k*.3);}
 if(mode===1)for(let i=0;i<22;i++){const k=cycle(t,1.1,i/22),x=585+(hash(i)-.5)*10+k*(hash(i+4)-.5)*40;oval(c,x,lerp(332,432,k*k),1.3,1.3,alpha('#f0d8a8',.9-k*.5));}
 c.restore();
 motes(c,t,80,110,560,370,'#ffe8b8',60,1.5,4);
 finish(c,'#ffcf9a',.09);
};

// ---------- 2. Calvary ----------
const calvary:ScenePainter=(c,t,e)=>{
 const dark=after(e,0,26),pulse=.5+.5*Math.sin(t*.9);
 sky(c,mix('#3a2a3a','#0d0a14',dark),mix('#8a4a34','#2a1820',dark),mix('#e0905a','#5a2a22',dark*.8),320);
 // the sun, covered as the clouds close
 const sx=640,sy=110,cover=after(e,1,16);
 orb(c,sx,sy,24,'#ffe0a0','#ff9a50',t);
 glow(c,sx,sy,120,'#ffb070',(.5+.3*pulse)*(1-cover*.6));
 const top=hexMix('#7a5a6a','#2a2030',dark),bot=hexMix('#3a2834','#0c080e',dark);
 const cl=(x0:number,x1:number,y:number,w:number,h:number,seed:number)=>mist(c,lerp(x0,x1,cover)+14*noise(t*.15+seed),y+6*wave(t,.2,seed),w,h,top,bot,seed,t);
 cl(-60,250,70,520,150,1);cl(1040,760,60,520,150,2);cl(120,420,150,420,110,3);cl(980,840,170,420,120,4);cl(sx-260,sx-40,sy+10,300,120,5);
 // wind-torn wisps racing across
 for(let i=0;i<5;i++){const x=((i*260+t*40)%(W+400))-200;mist(c,x,60+i*34,260,40,top,bot,20+i,t,.5,6);}
 glowing(c,()=>{c.strokeStyle=alpha('#ffb070',(.18+.2*pulse)*cover);c.lineWidth=3;c.beginPath();c.arc(sx,sy,34+4*pulse,0,TAU);c.stroke();});
 // Jerusalem far left, hills
 ridge(c,270,30,160,3,alpha('#3a2a36',.9));
 for(let i=0;i<9;i++){const x=20+i*26,h=24+20*hash(i+4);poly(c,'#2a1e28',[x,280,x,280-h,x+22,280-h,x+22,280]);}
 poly(c,'#2a1e28',[0,282,250,282,250,270,0,270]);
 haze(c,290,70,'#a0503a',t,.25*(1-dark*.5));
 // A low opening in the storm keeps the cross silhouettes legible after the sun is obscured.
 glow(c,512,185,172,'#c97856',dark*(.34+.04*pulse));
 // Golgotha with the three crosses at a reverent distance
 blob(c,linear(c,0,200,0,360,[[0,'#3a2a28'],[1,'#1a1214']]),[300,340,380,280,450,236,520,232,590,262,680,330,700,360,280,360]);
 const silhouette=(x:number,y:number,s:number)=>at(c,x,y,s,()=>{oval(c,0,-152,7,8,'#120a0e');poly(c,'#120a0e',[-50,-154,50,-154,40,-146,8,-140,6,-96,-6,-96,-8,-140,-40,-146]);poly(c,'#120a0e',[-6,-96,6,-96,3,-60,-3,-60]);});
 for(const [x,y,sc] of [[420,258,.34],[600,272,.32],[512,240,.44]] as const){cross(c,x,y,sc,t,x===512?.25+.2*pulse*(1-dark*.5):0,'#140c10');silhouette(x,y,sc);}
 // gloom that dims and pulses
 c.fillStyle=`rgba(10,6,12,${.12+.21*dark+.06*pulse})`;c.fillRect(0,0,W,H);
 ground(c,360,'#140e12','#2a1c1c');
 // the crowd below the hill: cloaks in the wind, torches flickering
 const wind=1.2+.6*noise(t*.4);
 for(let i=0;i<27;i++){const row=Math.floor(i/9),x=40+(i%9)*108+row*41+20*hash(i),y=376+row*22,sc=.62+row*.16;
  if(row===2&&x<380)continue;
  const robe=['#3a2a2a','#2a2a3a','#4a3426','#2e2a24'][i%4]??'#333',torch=i%4===1;
  const hands=folk(c,x+3*noise(t*.2+i),y,sc,robe,['#c48f6a','#9a6848','#d9a684'][i%3]??'#c48f6a',t,i,0,torch?.85:(i%5===0?.35:0),.6,wind,i%2?'#2a2230':'');
  if(torch){stroke(c,'#3a2414',2.4,[hands[2],hands[3]+4,hands[2]+2,hands[3]-16]);flame(c,hands[2]+2+2*wind,hands[3]-16,4.5,t,i);}}
 // near foreground: the women kneel and John stands with bowed head
 grass(c,t,0,W,H,'#1e1814',18,5,1.6);
 const bow=.5+.5*wave(t,1.7),comfort=.5+.5*wave(t,1.7,.6);
 person(c,170,470,.78,{robe:'#3a3a5a',dress:true,hood:'#2c2c48',light:1},
  {kneel:1,head:.2+.35*bow,lean:.08+.16*bow,armL:[-1.1,1.6],armR:[-.72-.35*comfort,1.2+.4*comfort]},t,1);
 person(c,250,472,.8,{robe:'#5a3a36',dress:true,hood:'#4a2c2c',light:1},
  {kneel:1,head:.25+.3*comfort,lean:.15+.11*comfort,armR:[-.9,1.9],armL:[-.55-.25*bow,1.35+.25*bow]},t,2);
 person(c,330,470,.84,{robe:'#4a4030',beard:false,hair:'#3a281c',light:1},
  {head:.24+.18*bow,armR:[-.2,1.4],armL:[-.3-.36*comfort,1.1+.46*comfort],lean:.04+.07*comfort},t,3);
 person(c,820,474,.82,{robe:'#2a2420',hat:'#1a1418',beard:true,light:-1},{head:-.2,armR:[.2,.2],armL:[-.2,.3]},t,4,-1);
 // dust in the wind
 for(let i=0;i<40;i++){const x=((hash(i)*W+t*(90+40*hash(i+3)))%(W+60))-30,y=330+hash(i+6)*150+6*wave(t,2,i);stroke(c,alpha('#a08070',.25),1,[x,y,x-10,y+1]);}
 finish(c,'#c88a7a',.06);
};

// ---------- 3. the quay ----------
function steamer(c:C,x:number,y:number,s:number,t:number,e:number){
 at(c,x,y,s,()=>{
  // wake
  for(let i=0;i<6;i++){const k=cycle(t,3,i/6);stroke(c,alpha('#f4efe2',.35*(1-k)),2,[-180-k*120,6+k*14,-120-k*60,4+k*6]);}
  poly(c,linear(c,0,-40,0,10,[[0,'#2a2a30'],[1,'#0e0e12']]),[-180,-34,190,-38,212,-40,190,0,170,10,-160,10,-182,-10]);
  poly(c,'#7a1e1a',[-176,2,186,2,172,10,-160,10]);
  stroke(c,'#e8e2d0',2,[-178,-26,198,-30]);
  for(let i=0;i<14;i++)oval(c,-150+i*22,-16,2.2,2.2,alpha('#f6e6b0',.7));
  poly(c,linear(c,0,-62,0,-38,[[0,'#f2eee2'],[1,'#b8b2a2']]),[-90,-38,80,-38,76,-58,-86,-58]);
  for(let i=0;i<10;i++)poly(c,'#3a3a44',[-80+i*16,-52,-72+i*16,-52,-72+i*16,-44,-80+i*16,-44]);
  poly(c,linear(c,-14,0,14,0,[[0,'#1a1a1e'],[.5,'#3a3a40'],[1,'#141418']]),[-14,-58,14,-58,12,-126,-12,-126]);
  poly(c,'#a62a20',[-13,-112,13,-112,13,-104,-13,-104]);
  for(const mx of [-130,120]){stroke(c,'#2a2420',3,[mx,-36,mx,-170]);stroke(c,'#2a2420',2,[mx-26,-140,mx+26,-140]);}
  stroke(c,alpha('#2a2420',.7),1,[-130,-170,-182,-30]);stroke(c,alpha('#2a2420',.7),1,[120,-170,206,-38]);stroke(c,alpha('#2a2420',.7),1,[-130,-170,120,-170]);
  // passengers at the stern rail; the son waves back
  for(let i=0;i<6;i++){const px=-168+i*14;oval(c,px,-48,3.2,3.6,'#d9a684');poly(c,['#2a2a3a','#4a3a2a','#3a2a30'][i%3]??'#333',[px-4,-44,px+4,-44,px+5,-30,px-5,-30]);}
  const wv=Math.sin(e*4)*.6;stroke(c,'#2a2a3a',2.4,[-140,-44,-140+Math.sin(2.6+wv)*12,-44+Math.cos(2.6+wv)*12]);
  oval(c,-140+Math.sin(2.6+wv)*12,-44+Math.cos(2.6+wv)*12-3,4,3,'#fffdf4');
 },.012*wave(t,.9));
}
const quay:ScenePainter=(c,t,e)=>{
 sky(c,'#6f7a92','#c4b4a2','#f0d2a4',260);
 glow(c,760,170,240,'#ffe0a8',.7);
 cloud(c,300,70,1.3,'#d8ccc4','#6a6476',t,7,4);cloud(c,820,50,1,'#e4d8cc','#6a6476',t,9,5);
 // sullen patch over the far hill with the gallows
 c.fillStyle=radial(c,150,170,10,190,[[0,alpha('#5a2a2a',.55)],[1,alpha('#5a2a2a',0)]]);c.fillRect(0,0,360,330);
 blob(c,linear(c,0,170,0,260,[[0,'#3a3438'],[1,'#2a262c']]),[-20,262,30,220,110,186,190,180,270,206,340,262]);
 at(c,180,184,1,()=>{stroke(c,'#100c10',5,[0,0,0,-56]);stroke(c,'#100c10',5,[-4,-54,34,-54]);stroke(c,'#100c10',3,[0,-36,16,-54]);
  const sway=3*wave(t,.8);stroke(c,'#100c10',1.6,[28,-54,28+sway,-34]);c.strokeStyle='#100c10';c.lineWidth=1.6;c.beginPath();c.ellipse(28+sway,-30,3,4,0,0,TAU);c.stroke();});
 // far bank: a dome, spires, chimneys and their smoke
 ridge(c,262,6,80,2,'#6a6270');
 for(let i=0;i<16;i++){const x=360+i*38,h=14+20*hash(i+2);poly(c,'#5c5664',[x,262,x,262-h,x+34,262-h,x+34,262]);}
 oval(c,690,224,30,26,'#5c5664');poly(c,'#5c5664',[656,262,656,226,724,226,724,262]);stroke(c,'#5c5664',3,[690,198,690,180]);
 for(const x of [480,560,840]){poly(c,'#5c5664',[x,262,x,212,x+8,212,x+8,262]);column(c,x+4,212,t,'#8a8090',80,.5,6,40);}
 haze(c,262,40,'#f0d8b8',t,.35);
 // the river
 water(c,t,262,'#2a3440','#8a8c8e','#fff0d0',.8);
 // the steamer leaving, smoke trailing back
 const go=after(e,0,58),shx=lerp(600,800,go),ss=lerp(.9,.55,go),shy=318-go*30+2*wave(t,1.1);
 for(let i=0;i<16;i++){const k=cycle(t,5,i/16),px=shx-k*260*ss-30*k,py=shy-126*ss-k*80+10*noise(t*.4+i),r=(8+k*34)*ss;
  oval(c,px,py,r,r*.75,alpha(mix('#2a2628','#8a8488',k),.5*(1-k)));}
 steamer(c,shx,shy,ss,t,e);
 // gulls wheeling
 for(let i=0;i<7;i++){const a=t*(.35+.05*i)+i*1.9,x=520+i*40+150*Math.cos(a),y=120+30*Math.sin(a*1.3)+i*8;bird(c,x,y,.55+.1*(i%3),t*(i%2?1:.4),i%3?'#3a3a46':'#f6f2ea',i);}
 // the stone quay
 poly(c,linear(c,0,330,0,H,[[0,'#7a6e62'],[1,'#3a322c']]),[0,350,440,350,620,H,0,H]);
 poly(c,linear(c,0,350,0,H,[[0,'#2a2420'],[1,'#141012']]),[440,350,452,350,636,H,620,H]);
 c.strokeStyle=alpha('#2a221c',.4);c.lineWidth=1.2;c.beginPath();for(let i=1;i<6;i++){const y=350+i*24;c.moveTo(0,y);c.lineTo(440+(y-350)*1.4,y);}c.stroke();
 for(const [x,y] of [[400,372],[470,440]] as const){oval(c,x,y,12,4,'#141012');poly(c,'#1e1a1a',[x-9,y,x+9,y,x+7,y-24,x-7,y-24]);oval(c,x,y-24,9,3,'#3a3436');}
 stroke(c,'#6a5a40',3,[400,360,470,428]);
 // trunk and crates
 poly(c,linear(c,0,380,0,420,[[0,'#7a4a2a'],[1,'#3a2214']]),[40,420,120,420,120,384,40,384]);stroke(c,'#2a1a10',3,[40,396,120,396]);
 poly(c,'#6a5232',[130,424,190,424,190,374,130,374]);stroke(c,'#3a2a1a',2,[130,374,190,424]);
 // a lamp post
 stroke(c,'#1a181c',5,[220,420,220,300]);poly(c,'#2a282e',[210,300,230,300,226,284,214,284]);glow(c,220,292,40,'#ffd890',.4);
 // the mother weeps into her handkerchief
 const mx=250,my=444;
 const mp=person(c,mx,my,.98,{robe:'#3a2a3a',dress:true,hood:'#2a2030',light:1},{lean:.1,head:.4,armR:reach(mx,my,.98,1,1,mx+22,my-176,.1),armL:[-.8,1.4]},t,2);
 blob(c,'#f2eee4',[mp.right[0]-4,mp.right[1]-4,mp.right[0]+5,mp.right[1]-3,mp.right[0]+6,mp.right[1]+8,mp.right[0]+1,mp.right[1]+12,mp.right[0]-4,mp.right[1]+6]);
 // the father: waves the son off, glances back at the gallows, then turns away with his face covered
 const k=cycle(e,15)*15,fx=350,fy=446,fs=1.05;
 const look:Look={robe:'#23222a',hat:'#121116',beard:true,hair:'#5a4636',light:1};
 if(k<9.5){
  const wv=Math.sin(e*5.2);
  const p=person(c,fx,fy,fs,look,{lean:-.04,head:-.12,armR:[-2.65+.25*wv,-.3+.2*wv],armL:[-.2,.4]},t,1);
  const [hx,hy]=p.right,fl=wave(t,9);
  blob(c,'#fbf8ee',[hx,hy,hx+8,hy-6+fl*2,hx+22,hy-2+fl*4,hx+26,hy+12+fl*3,hx+12,hy+16,hx+2,hy+8]);
 }else if(k<11.2){
  person(c,fx,fy,fs,look,{lean:.02,head:-.1,armR:[-.3,.5],armL:[-.2,.4]},t,1,-1);
 }else{
  const cov=after(k,11.2,1);
  person(c,fx,fy,fs,look,{lean:.14*cov,head:.35*cov,armR:reach(fx,fy,fs,1,1,fx+26,fy-176,.14*cov),armL:[-.3,.7]},t,1);
 }
 finish(c,'#ffd2a0',.07);
};

// ---------- 4. the dawn cross ----------
const dawnCross:ScenePainter=(c,t,e)=>{
 const L=after(e,0,10),open=after(e,1,14);
 sky(c,mix('#2a2450','#6a7ab8',L),mix('#8a5a78','#f0b890',L),mix('#e8a070','#ffe2b0',L),330);
 const cx=480,cy=150;
 glow(c,cx,cy,380,'#fff0c8',.25+.2*L);
 // sweeping rays
 glowing(c,()=>{for(let i=0;i<14;i++){const a=i/14*TAU+t*.04+.15*Math.sin(t*.2+i),w=.05+.03*hash(i),len=760,k=(.045+.04*Math.abs(wave(t,.5,i)))*(.3+.6*L);
  c.fillStyle=linear(c,cx,cy,cx+Math.cos(a)*len,cy+Math.sin(a)*len,[[0,alpha('#fff4d0',k)],[1,alpha('#ffe0a0',0)]]);
  c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a-w)*len,cy+Math.sin(a-w)*len);c.lineTo(cx+Math.cos(a+w)*len,cy+Math.sin(a+w)*len);c.closePath();c.fill();}});
 // cloud banks part
 const cc=hexMix('#5a4a6a','#ffe2c0',L),cs=hexMix('#241a30','#b07a78',L);
 for(let i=0;i<3;i++){const d=lerp(30,300,open)+i*90+10*noise(t*.1+i);
  mist(c,cx-d-120,80+i*46,380-i*60,120-i*20,cc,cs,i+1,t);mist(c,cx+d+120,74+i*48,380-i*60,120-i*20,cc,cs,i+7,t);}
 // the rim of each bank catches fire with light
 glowing(c,()=>{for(const sd of [-1,1]){const d=lerp(30,300,open);c.fillStyle=radial(c,cx+sd*(d+20),130,4,120,[[0,alpha('#fff0c0',.35*L)],[1,alpha('#fff0c0',0)]]);c.fillRect(cx+sd*(d+20)-120,10,240,240);}});
 // far land in light
 ridge(c,300,36,170,5,alpha(mix('#5a5878','#b0a0b0',L),.9),t*1.5);
 haze(c,300,90,'#ffe0b8',t,.4*L+.1);
 ridge(c,340,40,130,6,mix('#3a3a40','#7a8a5a',L));
 // the hill and the cross
 blob(c,linear(c,0,250,0,400,[[0,mix('#3a3030','#8a7a50',L)],[1,mix('#1a1618','#4a4a2a',L)]]),[300,400,380,320,440,290,520,290,590,320,680,400]);
 cross(c,cx,300,1,t,.45+.4*L,'#3a2418');
 // light pours down the hill
 glowing(c,()=>{c.fillStyle=linear(c,0,280,0,H,[[0,alpha('#fff0c0',.35*L)],[1,alpha('#ffd890',0)]]);c.beginPath();c.moveTo(cx-40,290);c.lineTo(cx+40,290);c.lineTo(cx+120+500*open,H);c.lineTo(cx-120-500*open,H);c.closePath();c.fill();});
 ground(c,400,mix('#1a1a18','#5a5a30',L),mix('#2a2a28','#8a8a50',L));
 // the gathered world: rows of people look up; arms lift in waves
 const skins=['#d9a684','#8a5a3e','#c48f6a','#5e3a28','#e8c0a0','#a06a48'];
 const robes=['#6a3a3a','#3a4a6a','#5a6a3a','#7a5a2a','#4a3a5a','#2a5a5a','#8a6a4a'];
 for(let r=0;r<3;r++){const n=14+r*2,y=392+r*30,s=.42+r*.18;
  for(let i=0;i<n;i++){const x=(i+.5)/n*W+(r%2)*20+6*hash(i+r*30)-3;if(Math.abs(x-cx)<70+r*20&&r<2)continue;
   const ph=i*.7+r*2,lift=clamp(.4+.7*Math.sin(t*.7-Math.abs(x-cx)*.01-r*.6))*L;
   folk(c,x,y,s,robes[(i+r)%robes.length]??'#555',skins[(i*3+r)%skins.length]??'#c48f6a',t,ph,lift*(i%3===0?.6:1),lift,x<cx?1:-1,0,i%4===0?'#5a4a3a':'','#ffe8b0');}}
 for(let i=0;i<6;i++){const k=cycle(t,14,i/6);bird(c,lerp(-40,cx-30+i*10,k),lerp(260-i*20,170,k)+6*wave(t,.6,i),.6,t,'#4a3a40',i);}
 motes(c,t,180,60,600,360,'#fff2c8',50,1.8,7);
 finish(c,'#ffe0a8',.1);
};

// ---------- 5. Eden ----------
function serpent(c:C,t:number,e:number,hx:number,hy:number,crush:number){
 const pts:number[]=[];const n=36,amp=crush>0?7*Math.exp(-Math.max(0,e-8.2)*.35)*Math.sin(t*9)+2.2*Math.sin(t*1.3):0;
 for(let i=0;i<=n;i++){const q=i/n;
  if(q<.72){const k=q/.72,a=k*TAU*1.6+t*.6*(1-crush);const r=lerp(30,10,k)*(1-crush*.4);
   pts.push(lerp(300,hx-60,k)+Math.cos(a)*r*(1-crush*.6)+crush*k*40,452-Math.abs(Math.sin(a))*r*.45*(1-crush)+amp*Math.sin(q*12));}
  else{const k=(q-.72)/.28;pts.push(lerp(hx-60+crush*40,hx,k),lerp(450,hy,ease(k))+amp*Math.sin(q*12)*(1-k));}}
 for(let i=0;i<n;i++){const w=lerp(4,13,Math.sin(Math.min(1,i/n*1.3)*Math.PI*.5+.2));
  stroke(c,'#1c2a14',w+2,[pts[i*2]??0,pts[i*2+1]??0,pts[i*2+2]??0,pts[i*2+3]??0]);}
 for(let i=0;i<n;i++){const w=lerp(2,8,i/n);stroke(c,i%3?'#4a6a24':'#7a8a30',w,[pts[i*2]??0,(pts[i*2+1]??0)-1,pts[i*2+2]??0,(pts[i*2+3]??0)-1]);}
 const ang=crush>0?.1:-.5+.25*Math.sin(t*1.3);
 at(c,hx,hy,1,()=>{
  blob(c,radial(c,4,-3,1,18,[[0,'#7a9a38'],[1,'#1c2a14']]),[-10,-6,6,-9,20,-4,22,2,8,6,-10,6]);
  oval(c,10,-5,2.2,2,crush>0?'#4a4a20':'#f0d040');
  if(crush<1&&cycle(t,2.2)<.25){stroke(c,'#c02a2a',1.4,[22,0,32,-1]);stroke(c,'#c02a2a',1,[32,-1,36,-4]);stroke(c,'#c02a2a',1,[32,-1,36,2]);}
 },ang);
}
const eden:ScenePainter=(c,t,e)=>{
 sky(c,'#4a5a7a','#c8a880','#f8e0a8',320);
 c.fillStyle=linear(c,480,0,W,0,[[0,'rgba(20,16,28,0)'],[1,'rgba(20,16,28,.5)']]);c.fillRect(0,0,W,H);
 // light from the garden behind (left)
 glow(c,120,240,380,'#fff0c0',1.1);
 rays(c,90,170,'#fff0c8',t,7,1.2,700,.8);
 ridge(c,320,40,150,7,alpha('#6a7088',.8));
 haze(c,320,80,'#ffe8c0',t,.35);
 // the garden: trees, flowering, behind a turning flame
 for(let i=0;i<4;i++)tree(c,40+i*80,350,.9+.2*hash(i),t,'#4a3a26',['#5a8a3a','#6a9a42','#4a7a34','#7aa04a'][i]??'#5a8a3a',1,i+2,1);
 ground(c,340,'#2e3a20','#5a6a34');
 // the tree of knowledge, with fruit
 tree(c,330,380,1.25,t,'#3e2c1c','#3e6a2c',1,11,1.2);
 for(let i=0;i<7;i++){const x=270+hash(i)*130,y=250+hash(i+5)*70+3*wave(t,1.3,i);oval(c,x,y,6,6,radial(c,x-2,y-2,1,7,[[0,'#ff9a7a'],[1,'#8a1a1a']]));}
 // the guarded way: a flaming sword turning at the gate
 const sa=t*1.6;glow(c,170,300,80,'#ffb060',.9);
 glowing(c,()=>{stroke(c,alpha('#ffd890',.9),5,[170-Math.cos(sa)*36,300-Math.sin(sa)*36,170+Math.cos(sa)*36,300+Math.sin(sa)*36]);});
 flame(c,170+Math.cos(sa)*30,300+Math.sin(sa)*30,6,t,1);flame(c,170-Math.cos(sa)*30,300-Math.sin(sa)*30,6,t,2);
 // thorny world to the right
 c.fillStyle=linear(c,600,0,W,0,[[0,'rgba(30,24,20,0)'],[1,'rgba(30,24,20,.55)']]);c.fillRect(600,330,360,150);
 for(let i=0;i<14;i++){const x=620+i*26+10*hash(i),y=420+hash(i)*50,h=30+hash(i+2)*50,sw=4*wave(t,1.3,i),bend=(hash(i+5)-.5)*40;c.strokeStyle='#241a14';c.lineWidth=2.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+bend*.3+sw*.5,y-h*.6,x+bend+sw,y-h);c.stroke();
  for(let j=1;j<5;j++){const q=j/5,px=x+(bend+sw)*q*q,py=y-h*q;stroke(c,'#241a14',1.3,[px,py,px+(j%2?6:-6),py-5]);}}
 grass(c,t,0,620,H,'#3a5a24',20,5,1);
 // Adam and Eve walk out, heads bowed, clothed in skins
 const walk=e*2.2,ex=lerp(690,850,clamp(e/60)),ax=ex-84;
 const eve:Look={robe:'#9a7650',dress:true,hair:'#4a2c1a',skin:'#d0a07a',light:-1};
 const adam:Look={robe:'#7a5a3c',beard:true,hair:'#3a2618',skin:'#c48f6a',sash:'#4a3020',light:-1};
 person(c,ax,456,.98,adam,{...walking(walk+1.2,.5),lean:.12,head:.38,armR:reach(ax,456,.98,1,1,ex-14,314,.12)},t,1);
 person(c,ex,450,.92,eve,{...walking(walk,.5),lean:.12,head:.42,armR:reach(ex,450,.92,1,1,ex+32,292,.12)},t,2);
 // the promise: a heel of light comes down on the serpent's head
 const down=after(e,5,2.6),up=after(e,11,2.5),crush=after(e,7.5,.3);
 const hx=crush>0?455:448+10*Math.sin(t*1.3),hy=crush>0?450:398+6*Math.sin(t*2);
 c.save();c.translate(380,452);c.scale(1.7,1.7);c.translate(-380,-452);serpent(c,t,e,hx,hy,crush);c.restore();
 if(down>0&&up<1){const fy=lerp(-60,434,down)-260*up,a=1-up;
  c.save();c.globalAlpha=a;
  glow(c,530,fy-60,190,'#fff2c8',.75);
  at(c,500,fy+12,1.55,()=>{
   poly(c,linear(c,0,-200,0,-40,[[0,'rgba(255,250,236,0)'],[1,'#fff8ea']]),[-14,-200,26,-200,24,-38,-12,-38]);
   blob(c,linear(c,0,-46,0,0,[[0,'#f2d4b4'],[1,'#b8805c']]),[-12,-48,22,-50,30,-26,62,-16,80,-8,78,-1,-6,0,-16,-14]);
   for(let i=0;i<5;i++)oval(c,70+i*3,-5-i*2,4.2-i*.5,3.4-i*.4,'#dca888');
   c.strokeStyle=alpha('#6a3a24',.6);c.lineWidth=1.4;c.beginPath();c.moveTo(-16,-14);c.bezierCurveTo(-14,-2,0,0,30,-1);c.lineTo(78,-1);c.stroke();});
  c.restore();}
 if(crush>0&&e<10.5){const q=clamp((e-7.5)/3);glow(c,505,446,80+260*q,'#fff0c0',1-q);
  c.strokeStyle=alpha('#fff4d0',.8*(1-q));c.lineWidth=3;c.beginPath();c.ellipse(505,448,40+300*q,10+70*q,0,0,TAU);c.stroke();}
 // leaves fall across the scene
 for(let i=0;i<22;i++){const k=cycle(t,8+hash(i)*5,hash(i+3)),x=hash(i+1)*W+40*Math.sin(t*.8+i)+k*60,y=lerp(160,470,k);
  at(c,x,y,1,()=>{oval(c,0,0,6,2.6,i%3?'#7a8a34':'#b08a3a');},t*2+i);}
 finish(c,'#ffd8a0',.08);
};

// ---------- 6. the altars through the ages ----------
function altarAbel(c:C,t:number){
 sky(c,'#6a8ac0','#f0c8a0','#ffe8c0',320);orb(c,780,240,24,'#ffe7b0','#ffb86a',t);
 ridge(c,300,40,160,2,alpha('#7a7a90',.8),t);haze(c,300,60,'#ffe0c0',t,.3);
 ridge(c,340,30,110,4,'#6a8a46');ground(c,340,'#4a6a2a','#7a9a50');
 for(let i=0;i<5;i++)sheep(c,640+i*50,330+(i%2)*10,.32,t,i,i%2?1:-1);
 stones(c,480,400,150,60,3);
 flame(c,458,346,16,t,1);flame(c,488,348,22,t,2);flame(c,516,347,14,t,3);
 column(c,488,330,t,'#8a8088',320,1.2,16,40,.42);
 const bw=.5+.5*Math.sin(t*.9);
 person(c,330,440,.95,{robe:'#8a6a40',hair:'#3a2618',sash:'#5a3a20',light:1},{kneel:1,lean:lerp(.5,-.08,bw),head:lerp(.55,-.3,bw),armR:[lerp(-1.2,-2.5,bw),lerp(1.2,.1,bw)],armL:[lerp(-1,-2.3,bw),lerp(1.3,.2,bw)]},t,1);
 sheep(c,600+8*Math.sin(t*.5),430,.7,t,1,-1);
 grass(c,t,0,W,H,'#3a5a24',18,5);
}
function altarNoah(c:C,t:number){
 sky(c,'#4a5a7a','#a8b8c8','#e8e0d0',320);
 glowing(c,()=>{for(let i=0;i<6;i++){c.strokeStyle=alpha(['#ff6a6a','#ffaa5a','#ffee6a','#7ae07a','#6aaaff','#aa7aff'][i]??'#fff',.22+.06*wave(t,.6,i));c.lineWidth=7;c.beginPath();c.arc(560,420,300-i*7,Math.PI*1.05,Math.PI*1.95);c.stroke();}});
 cloud(c,100,80,1.2,'#c8c8d4','#5a5a6a',t,3,5);
 blob(c,linear(c,0,140,0,330,[[0,'#6a6070'],[1,'#3a3a44']]),[600,330,700,190,760,150,820,170,900,250,980,330]);
 poly(c,'#4a3020',[730,166,820,166,810,182,740,182]);poly(c,'#5a3a24',[748,150,800,150,800,166,748,166]);
 ground(c,330,'#3a4a2a','#5a6a40');
 for(let i=0;i<14;i++){const x=hash(i)*W,y=340+hash(i+4)*120;oval(c,x,y,20+hash(i+2)*30,3,alpha('#c8d8e8',.3+.1*wave(t,1,i)));}
 stones(c,470,400,160,64,8,'#7a7470');
 flame(c,450,340,14,t,4);flame(c,478,342,18,t,5);flame(c,505,342,12,t,6);
 column(c,478,330,t,'#8a8492',320,1.2,16,-30,.42);
 person(c,320,442,.98,{robe:'#5a4a3a',old:true,beard:true,sash:'#8a6a40',light:1},{head:-.3,lean:-.06,armR:[-2.6+.35*wave(t,.9),-.1-.2*wave(t,.9)],armL:[-2.4+.35*wave(t,.9,1),0]},t,1);
 person(c,220,450,.8,{robe:'#6a4a4a',dress:true,hood:'#5a3a3a',light:1},{kneel:1,head:.2+.2*wave(t,.7),lean:.1+.12*wave(t,.7),armR:[-1.2,1.4],armL:[-1,1.5]},t,2);
 sheep(c,610+8*Math.sin(t*.5+1),432,.7,t,2,-1);
 for(let i=0;i<2;i++){const a=t*.5+i*3;bird(c,600+120*Math.cos(a),150+40*Math.sin(a),.8,t,'#f8f6f0',i);}
 grass(c,t,0,W,H,'#2e4a20',16,5);
}
function altarTabernacle(c:C,t:number){
 sky(c,'#5a7ab0','#e8c8a0','#f8e0b0',320);
 // pillar of cloud over the tent
 for(let i=0;i<8;i++){const y=60+i*30,r=40-i*2+4*wave(t,.6,i);oval(c,660+8*noise(t*.2+i),y,r,r*.7,alpha('#f8f4ee',.5));}
 glow(c,660,200,160,'#fff6e0',.6);
 ridge(c,330,24,140,9,'#c8a878');ground(c,330,'#a88a5a','#d8b886');
 for(let i=0;i<8;i++){const x=40+i*60+(i>3?520:0);if(x>W)continue;poly(c,'#6a4a3a',[x,330,x+22,300,x+44,330]);}
 // the courtyard linen and the tent
 poly(c,'#f4ecd8',[380,300,940,300,940,350,380,350]);
 for(let i=0;i<12;i++)stroke(c,'#8a6a3a',3,[380+i*50,296,380+i*50,352]);
 poly(c,linear(c,0,230,0,330,[[0,'#5a3a30'],[1,'#3a2420']]),[580,330,580,250,620,230,740,230,780,250,780,330]);
 poly(c,linear(c,600,0,760,0,[[0,'#3a4a8a'],[.5,'#8a3a5a'],[1,'#3a4a8a']]),[640,330,640,260,720,260,720,330]);
 // the bronze altar with horns
 const ax=470,ay=420;
 c.save();c.translate(ax,ay);c.scale(1.4,1.4);c.translate(-ax,-ay);
 poly(c,linear(c,ax-70,0,ax+70,0,[[0,'#6a4a20'],[.5,'#d8a050'],[1,'#7a5226']]),[ax-70,ay,ax+70,ay,ax+70,ay-60,ax-70,ay-60]);
 for(const hx of [-66,66])poly(c,'#b88a40',[ax+hx-6,ay-60,ax+hx+6,ay-60,ax+hx,ay-74]);
 stroke(c,'#5a3a14',3,[ax-70,ay-30,ax+70,ay-30]);
 flame(c,ax-28,ay-62,14,t,7);flame(c,ax+4,ay-62,19,t,8);flame(c,ax+32,ay-62,13,t,9);
 c.restore();
 column(c,ax,ay-110,t,'#8a8088',300,1.2,16,50,.42);
 const pr=person(c,330,446,.98,{robe:'#f2ecdc',hair:'#2a1e18',sash:'#5a3aa0',beard:true,light:1},{head:-.15+.2*Math.max(0,wave(t,.7)),lean:-.02+.1*Math.max(0,wave(t,.7)),armR:[-1.9+.5*wave(t,.7),.4],armL:[-1.6+.4*wave(t,.7,1),.5]},t,1);
 oval(c,pr.head[0]+1,pr.head[1]-12,18,11,radial(c,pr.head[0]+5,pr.head[1]-16,1,20,[[0,'#ffffff'],[1,'#cfc8b8']]));stroke(c,alpha('#b8b0a0',.8),1.2,[pr.head[0]-15,pr.head[1]-10,pr.head[0]+17,pr.head[1]-14]);
 sheep(c,640+8*Math.sin(t*.5+2),446,.7,t,3,-1);
 for(let i=0;i<3;i++)bird(c,((i*300+t*30)%(W+100))-50,90+i*30+8*wave(t,.6,i),.6,t,'#4a4050',i);
}
const altars:ScenePainter=(c,t,e)=>{
 const P=14,i=Math.floor(e/P),k=e-i*P,draw=[altarAbel,altarNoah,altarTabernacle];
 const cur=draw[i%3]??altarAbel,next=draw[(i+1)%3]??altarAbel;
 cur(c,t);
 const fade=clamp((k-(P-3))/3);
 if(fade>0){c.save();c.globalAlpha=ease(fade);next(c,t);c.restore();}
 finish(c,'#ffd8a0',.08);
};

// ---------- 7. the mother at the window ----------
const mother:ScenePainter=(c,t,e)=>{
 // the garden outside the window
 c.save();c.beginPath();c.rect(430,72,330,262);c.clip();
 sky(c,'#8ab0d8','#d8e4ea','#f0ead8',260);
 cloud(c,520,110,.7,'#ffffff','#a8b0c0',t,4,10);
 ridge(c,240,20,100,3,alpha('#8a9aa0',.8));
 tree(c,700,262,.8,t,'#4a3a2a','#5a8a40',1,5,1.4);tree(c,470,262,.6,t,'#4a3a2a','#6a9a48',1,6,1.4);
 ground(c,250,'#5a8a3a','#8ab060');
 stroke(c,'#e8e0d0',3,[430,268,760,268]);for(let i=0;i<12;i++)stroke(c,'#e8e0d0',3,[436+i*28,254,436+i*28,282]);
 // the boy rolls his hoop back and forth
 const loop=cycle(e,22)*22,out=1-after(loop,11.5,.8)+after(loop,20.4,.8);
 if(out>0){c.save();c.globalAlpha=clamp(out);
  const bx=595+115*Math.sin(t*.42),dir=Math.cos(t*.42)>=0?1:-1,hxp=bx+dir*34;
  person(c,bx,318,.62,{robe:'#2a3a6a',child:true,hair:'#7a5a30',light:1},{...walking(t*7,1),lean:.1,armR:[-1.1,.4]},t,3,dir);
  c.strokeStyle='#7a4a24';c.lineWidth=2.5;c.beginPath();c.arc(hxp,300,17,0,TAU);c.stroke();
  const ra=t*.42*115/17*Math.cos(t*.42);oval(c,hxp+Math.cos(ra)*17,300+Math.sin(ra)*17,2.4,2.4,'#e8c890');
  stroke(c,'#5a3a1a',1.6,[bx+dir*22,262,hxp-dir*4,292]);
  c.restore();}
 c.restore();
 // the parlour
 c.fillStyle=linear(c,0,0,0,H,[[0,'#2a2224'],[.6,'#4a3634'],[1,'#2a1e1e']]);
 c.beginPath();c.rect(0,0,W,H);c.rect(760,72,-330,262);c.fill('evenodd');
 c.strokeStyle=alpha('#6a4a40',.3);c.lineWidth=2;c.beginPath();for(let x=10;x<W;x+=36){if(x>420&&x<770)continue;c.moveTo(x,0);c.lineTo(x,330);}c.stroke();
 poly(c,linear(c,0,330,0,360,[[0,'#3a2418'],[1,'#20140e']]),[0,330,W,330,W,360,0,360]);
 // window frame and curtains stirring
 c.strokeStyle='#e8dcc4';c.lineWidth=10;c.strokeRect(430,72,330,262);c.lineWidth=5;c.beginPath();c.moveTo(595,72);c.lineTo(595,334);c.moveTo(430,180);c.lineTo(760,180);c.stroke();
 poly(c,'#d8ccb4',[418,334,772,334,776,346,414,346]);
 const cu=6*wave(t,.7);
 blob(c,linear(c,380,0,440,0,[[0,'#4a1a22'],[.5,'#8a2a36'],[1,'#4a1a22']]),[386,52,446,52,440+cu,200,454+cu*1.5,340,396,344,394,200]);
 blob(c,linear(c,750,0,810,0,[[0,'#4a1a22'],[.5,'#8a2a36'],[1,'#4a1a22']]),[744,52,804,52,806,200,800,344,742+cu,340,756+cu,200]);
 // light patch on the floor that dims as the cloud shadow passes
 const sh=cycle(t,8),band=Math.exp(-Math.pow((sh-.5)*5,2));
 glowing(c,()=>{c.fillStyle=alpha('#ffe8c0',.18*(1-band*.8));c.beginPath();c.moveTo(430,360);c.lineTo(760,360);c.lineTo(880,H);c.lineTo(470,H);c.closePath();c.fill();});
 ground(c,360,'#2a1a14','#4a3224');
 glowing(c,()=>{c.fillStyle=alpha('#ffe8c0',.12*(1-band*.8));c.beginPath();c.moveTo(440,362);c.lineTo(760,362);c.lineTo(860,H);c.lineTo(480,H);c.closePath();c.fill();});
 // the calendar: pages turn and fly away
 const cx=150,cy=130;
 poly(c,'#e8e0cc',[cx-46,cy,cx+46,cy,cx+46,cy+110,cx-46,cy+110]);poly(c,'#9a2a2a',[cx-46,cy,cx+46,cy,cx+46,cy+24,cx-46,cy+24]);
 for(let r=0;r<5;r++)for(let q=0;q<7;q++)poly(c,alpha('#6a5a4a',.5),[cx-40+q*12,cy+32+r*15,cx-32+q*12,cy+32+r*15,cx-32+q*12,cy+40+r*15,cx-40+q*12,cy+40+r*15]);
 oval(c,cx-4+16*Math.floor(hash(Math.floor(t/2.4))*4),cy+62,7,6,alpha('#9a2a2a',.7));
 for(let j=0;j<3;j++){const k=cycle(t,2.4,j/3);
  at(c,cx+20+k*240,cy+50-k*80+k*k*120,.55+.2*k,()=>{c.globalAlpha=1-k;poly(c,'#f2ecdc',[-46,-55,46,-55,46,55,-46,55]);poly(c,'#9a2a2a',[-46,-55,46,-55,46,-31,-46,-31]);c.globalAlpha=1;},k*5*(j%2?1:-1));}
 // the clock: pendulum swings, hands race
 const kx=880,ky=110;
 poly(c,linear(c,kx-30,0,kx+30,0,[[0,'#3a2214'],[.5,'#7a4a2a'],[1,'#3a2214']]),[kx-30,ky-40,kx+30,ky-40,kx+30,ky+170,kx-30,ky+170]);
 oval(c,kx,ky,22,22,'#f2ead6');
 stroke(c,'#2a1a10',2,[kx,ky,kx+Math.sin(t*1.3)*16,ky-Math.cos(t*1.3)*16]);stroke(c,'#2a1a10',3,[kx,ky,kx+Math.sin(t*.11)*10,ky-Math.cos(t*.11)*10]);
 const pa=.35*Math.sin(t*2.6);stroke(c,'#c8a050',2,[kx,ky+30,kx+Math.sin(pa)*100,ky+30+Math.cos(pa)*100]);oval(c,kx+Math.sin(pa)*100,ky+30+Math.cos(pa)*100,9,9,'#d8b060');
 // a chair and table
 poly(c,'#3a2214',[180,470,186,370,196,370,192,470]);poly(c,'#4a2c18',[170,380,250,380,248,392,172,392]);
 // the mother: watches at the window, and at moments draws the boy close
 const look:Look={robe:'#3c2a40',dress:true,hair:'#4a3024',light:1};
 const comeIn=after(loop,12,2),goOut=after(loop,19,2),hug=after(loop,13.6,1)*(1-after(loop,18.6,.8));
 const kneel=.7*hug,mx=360,my=462;
 if(loop>12&&loop<21.2){
  const bx=lerp(900,436,ease(comeIn))+lerp(0,470,ease(goOut));
  const moving=(comeIn>0&&comeIn<1)||(goOut>0&&goOut<1);
  c.save();c.globalAlpha=clamp(1-goOut*1.3);
  person(c,bx,my+4,1,{robe:'#2a3a6a',child:true,hair:'#7a5a30',light:-1},{...(moving?walking(t*7,1):{}),head:-.15*hug,lean:-.05*hug,armL:hug>0?[-1.5,.5]:[0,.2],armR:hug>0?[-1.3,.4]:[0,.2]},t,3,-1);
  c.restore();
  const ln=.05+.25*hug,hip=-92+kneel*38;
  person(c,mx,my,1.02,look,{kneel,lean:ln,head:.1+.35*hug,
   armR:hug>0?reach(mx,my,1.02,1,1,bx+4,my-86,ln,hip):reach(mx,my,1.02,1,1,428,252,.04),
   armL:hug>0?reach(mx,my,1.02,1,-1,bx-8,my-64,ln,hip):[-.9,1.6]},t,1);
 }else{
  person(c,mx,my,1.02,look,{head:.06+.04*wave(t,.3),lean:.04,armR:reach(mx,my,1.02,1,1,428,252,.04),armL:[-.9,1.6]},t,1);
 }
 // the cloud shadow passes over the room again and again
 const sx=-500+sh*(W+1000);
 c.fillStyle=linear(c,sx-350,0,sx+350,0,[[0,'rgba(10,10,24,0)'],[.5,'rgba(10,10,24,.45)'],[1,'rgba(10,10,24,0)']]);c.fillRect(0,0,W,H);
 finish(c,'#ffcf9a',.06);
};

// ---------- 8. the gift given to-night ----------
const giving:ScenePainter=(c,t,e)=>{
 chapel(c,t);
 // apse with the communion table and the cross above it
 const cx=480,top=330;
 poly(c,linear(c,0,170,0,330,[[0,'#3a2420'],[1,'#5a3a2c']]),[340,330,340,210,cx,160,620,210,620,330]);
 const open=after(e,0,6);
 cross(c,cx,300,.62,t,.45+.2*open+.1*wave(t,.6),'#4a2c1c');
 glow(c,cx,220,260,'#ffe6b0',.3+.25*open);
 poly(c,linear(c,0,top,0,top+40,[[0,'#fbf8f0'],[1,'#cfc4b0']]),[cx-110,top,cx+110,top,cx+116,top+44,cx-116,top+44]);
 poly(c,'#4a2c1b',[cx-100,top+44,cx-90,top+44,cx-92,top+80,cx-98,top+80]);poly(c,'#4a2c1b',[cx+90,top+44,cx+100,top+44,cx+98,top+80,cx+92,top+80]);
 // the light streams toward the people
 glowing(c,()=>{for(let i=0;i<11;i++){const a=Math.PI/2+(i/10-.5)*2.4+.05*noise(t*.2+i),w=.045,len=620,k=(.05+.04*Math.abs(wave(t,.7,i)))*(.4+.6*open);
  c.fillStyle=linear(c,cx,190,cx+Math.cos(a)*len,190+Math.sin(a)*len,[[0,alpha('#fff0c0',k)],[1,alpha('#ffe0a0',0)]]);
  c.beginPath();c.moveTo(cx,190);c.lineTo(cx+Math.cos(a-w)*len,190+Math.sin(a-w)*len);c.lineTo(cx+Math.cos(a+w)*len,190+Math.sin(a+w)*len);c.closePath();c.fill();}});
 // middle pews: many hands lift in waves
 const robes=['#3a3040','#4a3330','#2a3440','#45323e','#3a3a2a'];
 for(let i=0;i<18;i++){const x=30+i*53+(i%2)*8,lift=clamp(.35+.8*Math.sin(t*.9-Math.abs(x-cx)*.012))*(.4+.6*open);
  if(Math.abs(x-cx)<70)continue;
  const [lx,ly,rx,ry]=folk(c,x,384,.74,robes[i%5]??'#333',['#d9a684','#c48f6a','#e0b090'][i%3]??'#d9a684',t,i,lift*.85,lift,x<cx?1:-1,0,i%3===0?'#3b2f3a':'','#ffe0a8');
  if(lift>.5){glow(c,lx,ly,18,'#ffe8b0',(lift-.5)*1.6);glow(c,rx,ry,18,'#ffe8b0',(lift-.5)*1.6);}}
 // the front row, larger, reaching up to receive
 for(let i=0;i<7;i++){const x=70+i*136,face=x<cx?1:-1,lift=clamp(.3+.8*Math.sin(t*.9-.6-Math.abs(x-cx)*.012))*(.4+.6*open);
  const p=person(c,x,500,.78,{robe:mix('#2c2733','#5a3a32',hash(i)),dress:i%2===0,...(i%2===0?{hood:'#3b2f3a'}:{}),hair:'#2b211c',beard:i%3===1,light:face},
   {lean:-.1*lift,head:-.35*lift,armR:[lerp(-.1,-2.55,lift),lerp(.6,.1,lift)],armL:[lerp(-.2,-2.35,lift),lerp(.8,.2,lift)]},t,i,face);
  if(lift>.45){glow(c,p.right[0],p.right[1],28,'#ffe8b0',(lift-.45)*1.4);glow(c,p.left[0],p.left[1],24,'#ffe8b0',(lift-.45)*1.2);}}
 // sparks of light travel from the cross to the people
 glowing(c,()=>{for(let i=0;i<34;i++){const k=cycle(t,3.6,hash(i)),tx=hash(i+11)*W,ty=380+hash(i+7)*80;
  const x=lerp(cx,tx,k)+20*Math.sin(k*6+i),y=lerp(200,ty,k);oval(c,x,y,2.2,2.2,alpha('#fff2c8',.8*Math.sin(k*Math.PI)));}});
 finish(c,'#ffd09a',.08);
};

// ---------- 9. the fountain ----------
/** Point on a cubic Bezier. */
function bez(k:number,p:readonly number[]):[number,number]{
 const u=1-k,a=u*u*u,b=3*u*u*k,d=3*u*k*k,f=k*k*k;
 return [a*(p[0]??0)+b*(p[2]??0)+d*(p[4]??0)+f*(p[6]??0),a*(p[1]??0)+b*(p[3]??0)+d*(p[5]??0)+f*(p[7]??0)];
}
const fountain:ScenePainter=(c,t,e)=>{
 sky(c,'#6a9ad0','#c8e0ea','#fff0d0',300);
 orb(c,820,90,22,'#fff6d8','#ffe0a0',t);
 cloud(c,520,80,1,'#ffffff','#a8b8c8',t,2,6);
 ridge(c,280,50,170,4,alpha('#7a90a8',.8),t);haze(c,290,60,'#f0f4f0',t,.3);
 ridge(c,330,30,110,5,'#6a9a4a');ground(c,330,'#4a7a30','#86b058');
 tree(c,800,350,1,t,'#4a3a26','#4a8a3a',1,3,1);tree(c,910,360,.8,t,'#4a3a26','#5a9a42',1,8,1);
 // the craggy rock, mossy and fern-hung
 blob(c,linear(c,0,100,0,420,[[0,'#8a7c70'],[1,'#3a322e']]),[0,420,0,150,50,96,130,84,210,112,280,150,330,210,350,300,360,380,340,420]);
 blob(c,linear(c,60,100,240,300,[[0,'#c8baa8'],[1,'#7a6a5e']]),[40,140,110,100,190,112,230,150,200,200,120,190,60,210]);
 blob(c,linear(c,200,150,340,330,[[0,'#a8988a'],[1,'#5a4c44']]),[220,170,290,170,330,230,336,320,300,340,250,300,230,240]);
 blob(c,linear(c,0,240,0,420,[[0,'#7a6c60'],[1,'#2e2622']]),[0,260,90,230,170,260,220,330,200,420,0,420]);
 for(let i=0;i<9;i++){const x=20+i*36,y=150+hash(i)*220;stroke(c,alpha('#221a16',.35),2,[x,y,x+14+hash(i+3)*20,y+26,x+10,y+50]);}
 for(let i=0;i<8;i++)oval(c,30+i*40,100+hash(i+2)*30+i*14,26,8,alpha('#5a7a34',.7));
 for(let i=0;i<6;i++){const x=200+i*22,y=150+i*14,sw=4*wave(t,1.2,i);for(let j=0;j<5;j++)curve(c,'#4a7a2a',2,x,y,x+j*4-8,y+20,x+j*7-14+sw,y+34+j*3);}
 // the cleft and the spring bursting out
 const sx=318,sy=246;
 blob(c,'#16100e',[sx-10,sy-44,sx+4,sy-40,sx+8,sy+10,sx+2,sy+40,sx-8,sy+12]);
 glow(c,sx+20,sy,90,'#e8f6ff',.55);
 c.fillStyle=linear(c,0,sy,0,370,[[0,alpha('#e8f8ff',.95)],[1,alpha('#9ad0ea',.85)]]);
 c.beginPath();c.moveTo(sx,sy-26);c.bezierCurveTo(sx+40,sy-30,sx+70,sy+10,sx+92,360);c.lineTo(sx+30,364);c.bezierCurveTo(sx+30,sy+60,sx+10,sy+30,sx,sy+20);c.closePath();c.fill();
 c.lineCap='round';c.setLineDash([26,14]);
 for(let i=0;i<7;i++){const q=i/6;c.strokeStyle=alpha(i%2?'#ffffff':'#bfe6f8',.75);c.lineWidth=3;c.lineDashOffset=-t*170-i*11;
  c.beginPath();c.moveTo(sx+2,sy-22+q*40);c.bezierCurveTo(sx+40-q*10,sy-26+q*30,sx+64-q*30,sy+14+q*10,lerp(sx+90,sx+32,q),360);c.stroke();}
 c.setLineDash([]);
 for(let i=0;i<10;i++){const k=cycle(t,.9,i/10),a=-Math.PI*(.15+.7*hash(i));oval(c,sx+62+Math.cos(a)*k*40,360+Math.sin(a)*k*30+k*k*20,2.4*(1-k)+.6,2.4*(1-k)+.6,alpha('#ffffff',.9*(1-k)));}
 // the pool and the stream winding toward us
 c.fillStyle=linear(c,0,340,0,H,[[0,'#8ad0ec'],[1,'#2a6a92']]);c.beginPath();
 c.moveTo(330,372);c.bezierCurveTo(360,340,500,342,560,370);c.bezierCurveTo(620,398,660,424,700,440);c.bezierCurveTo(760,462,800,470,830,H);
 c.lineTo(620,H);c.bezierCurveTo(600,462,560,442,520,430);c.bezierCurveTo(450,412,330,404,330,372);c.fill();
 for(let i=0;i<5;i++){const k=cycle(t,1.8,i/5);c.strokeStyle=alpha('#ffffff',.6*(1-k));c.lineWidth=2;c.beginPath();c.ellipse(sx+62,366,12+k*50,3+k*10,0,0,TAU);c.stroke();}
 for(let i=0;i<8;i++)oval(c,sx+50+hash(i)*30,362-Math.abs(Math.sin(t*5+i))*14,3,3,alpha('#ffffff',.85));
 const mid=[400,378,560,388,640,446,724,480] as const;
 c.lineCap='round';
 for(let i=0;i<26;i++){const k=cycle(t,5,hash(i)),[x,y]=bez(k,mid),off=(hash(i+4)-.5)*(30+k*90);
  stroke(c,alpha('#ffffff',.55*Math.sin(k*Math.PI)),1.6+k*1.6,[x+off-8-k*10,y+off*.15,x+off+8+k*10,y+off*.15+1]);}
 glowing(c,()=>{for(let i=0;i<34;i++){const q=Math.abs(wave(t,2+hash(i)*2,i*3)),[x,y]=bez(hash(i+2),mid),off=(hash(i+9)-.5)*(30+hash(i+2)*90);oval(c,x+off,y+off*.15,2.2*q,2.2*q,alpha('#ffffff',.95*q*q));}});
 // the people: a woman fills her jar, a man drinks, one goes home with a full jar, a child runs up
 const wx=468,wy=468,wl=.32+.06*Math.sin(t*1.1);
 const pw=person(c,wx,wy,.9,{robe:'#7a3a4a',dress:true,hood:'#5a2a3a',light:-1},{kneel:1,lean:wl,head:.45,armR:reach(wx,wy,.9,1,1,546,438,wl,-54),armL:reach(wx,wy,.9,1,-1,540,430,wl,-54)},t,1);
 at(c,pw.right[0]+4,pw.right[1]+4,1,()=>{blob(c,radial(c,-4,-6,1,20,[[0,'#d89a6a'],[1,'#7a3e22']]),[-12,-12,12,-12,16,2,9,16,-9,16,-16,2]);poly(c,'#7a3e22',[-7,-12,7,-12,6,-20,-6,-20]);},-.7);
 for(let i=0;i<4;i++){const k=cycle(t,1.2,i/4);c.strokeStyle=alpha('#ffffff',.6*(1-k));c.lineWidth=1.5;c.beginPath();c.ellipse(pw.right[0]+8,pw.right[1]+14,6+k*26,2+k*6,0,0,TAU);c.stroke();}
 const dk=cycle(t,5),cup=dk<.5?ease(dk*2):1-ease((dk-.5)*2),mxp=736,myp=424,ml=lerp(.35,0,cup);
 person(c,mxp,myp,.76,{robe:'#3a5a6a',beard:true,hair:'#3a2a1c',light:1},{kneel:1,lean:ml,head:lerp(.45,-.05,cup),
  armR:reach(mxp,myp,.76,-1,1,lerp(672,mxp-24,cup),lerp(436,myp-100,cup),ml,-54),armL:reach(mxp,myp,.76,-1,-1,lerp(676,mxp-20,cup),lerp(438,myp-96,cup),ml,-54)},t,2,-1);
 if(cup<.3)for(let i=0;i<3;i++)oval(c,672+i*4,440-Math.abs(Math.sin(t*6+i))*6,1.8,1.8,alpha('#ffffff',.8));
 const wk=cycle(e,28,.15),gx=lerp(390,-80,wk);
 c.save();c.globalAlpha=clamp(wk*12);const pg=person(c,gx,478,.84,{robe:'#5a4a7a',dress:true,hood:'#4a3a6a',light:1},{...walking(e*4,1),armR:[-2.9,1.1],head:-.05},t,3,-1);
 blob(c,radial(c,pg.right[0],pg.right[1]-20,2,24,[[0,'#d89a6a'],[1,'#7a3e22']]),[pg.right[0]-14,pg.right[1]-6,pg.right[0]-12,pg.right[1]-28,pg.right[0],pg.right[1]-34,pg.right[0]+12,pg.right[1]-28,pg.right[0]+14,pg.right[1]-6]);c.restore();
 const ck=cycle(e,24,.3),chx=lerp(1000,880,ease(clamp(ck*2.2))),here=ck>.45;
 person(c,chx,478,.95,{robe:'#8a6a2a',child:true,hair:'#2a1a10',light:1},{...(here?{lean:.25,head:.3}:walking(e*7,1)),armR:here?[-1.2-.5*Math.sin(t*4),.3]:[-.3,.2],armL:here?[-.8,.4]:[.3,.2]},t,4,-1);
 if(here)for(let i=0;i<5;i++){const k=cycle(t,.5,i/5);oval(c,826+i*6,470-Math.sin(k*Math.PI)*24,2,2,alpha('#e8f8ff',.9*(1-k)));}
 grass(c,t,0,330,H,'#3a6a24',20,5);grass(c,t,850,W,H,'#3a6a24',20,5);
 for(let i=0;i<8;i++){const x=150+i*34+20*hash(i),y=472-hash(i+4)*8,sw=2*wave(t,1.4,i);stroke(c,'#3a6a24',2,[x,y,x+sw,y-12]);oval(c,x+sw,y-14,4,4,['#ffe060','#ffffff','#ff9ab0'][i%3]??'#fff');}
 for(let i=0;i<4;i++)bird(c,(i*230+t*26)%(W+100)-50,70+20*i+8*wave(t,.6,i),.6,t,'#3a4050',i);
 finish(c,'#ffe0a8',.07);
};

export const scenesC:Record<string,ScenePainter>={workshop,calvary,quay,dawnCross,eden,altars,mother,giving,fountain};
