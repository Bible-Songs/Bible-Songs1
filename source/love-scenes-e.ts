// Immeasurable Love scenes E: the "whosoever" at the open door, little faith that grows, and the deliverance that keeps.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,poly,blob,stroke,curve,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,rain,ground,grass,tree,bird,flame,smoke,person,walking,hand,finish} from './love-kit';
import type {C,Look,Pose,ScenePainter} from './love-kit';

const hearer:Look={robe:'#4b5a73',old:true,beard:true,sash:'#8a6a45'};
/** 0..1 as elapsed goes from a to b (eased). */
const span=(v:number,a:number,b:number)=>ease((v-a)/(b-a));

function stars(c:C,t:number,n:number,h:number,k=1,seed=0){
 for(let i=0;i<n;i++){const tw=.35+.65*Math.abs(wave(t,.6+hash(i+seed),i)),r=.8+hash(i+seed+5)*.9;
  oval(c,hash(i+seed)*W,hash(i+seed+91)*h,r,r,alpha('#fff6e2',tw*k*(.35+.65*hash(i+seed+3))));}
}
/** A flattened pool of warm light on the ground. */
function pool(c:C,x:number,y:number,r:number,squash:number,k:number,color='#ffd690'){
 if(k<=0)return;
 glowing(c,()=>{c.save();c.translate(x,y);c.scale(1,squash);
  c.fillStyle=radial(c,0,0,0,r,[[0,alpha(color,.55*k)],[.45,alpha(color,.26*k)],[1,alpha(color,0)]]);c.fillRect(-r,-r,2*r,2*r);c.restore();});
}
/** Ashlar stone courses between y0 and y1, warmed near (lx,ly). */
function stones(c:C,y0:number,y1:number,rh:number,bw:number,base:string,dark:string,lx:number,ly:number,lr:number,lk:number,warm='#d9a670'){
 c.fillStyle=mix(dark,'#000000',.45);c.fillRect(0,y0,W,y1-y0);
 for(let r=0;y0+r*rh<y1;r++){const y=y0+r*rh,off=(r%2)*bw*.5;
  for(let x=-off;x<W;x+=bw){const id=r*41+Math.round((x+off)/bw),v=hash(id),near=clamp(1-Math.hypot(x+bw/2-lx,(y+rh/2-ly)*1.4)/lr);
   c.fillStyle=mix(mix(base,dark,v*.8),warm,near*near*lk);
   c.fillRect(x+1.5,y+1.5,bw-3-hash(id+3)*5,Math.min(rh-3,y1-y-1.5));}}
}

/** Night tree: dark branching silhouette with a ragged canopy that bends in the wind, rimmed by `rim` light. */
function nightTree(c:C,t:number,x:number,y:number,s:number,dark:string,rim:string,wind=1,seed=1){
 const bend=wind*(.05+.04*noise(t*.7+seed));
 const sway=(k:number)=>bend*k*k*120*s;
 stroke(c,dark,14*s,[x,y,x+sway(.5)*.5,y-60*s,x+sway(.8),y-110*s]);
 for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.45,k=.6+.15*hash(i+seed);stroke(c,dark,5*s,[x+sway(.6),y-90*s,x+Math.cos(a)*70*s*k+sway(1),y-110*s+Math.sin(a)*70*s*k]);}
 for(let i=0;i<16;i++){const a=hash(i+seed*7)*TAU,r=Math.sqrt(hash(i+seed*3)),px=x+Math.cos(a)*r*80*s+sway(1)+4*wave(t,1.6,i)*wind,py=y-140*s+Math.sin(a)*r*48*s,rr=(22+12*hash(i+seed))*s;
  oval(c,px,py,rr*1.2,rr*.85,dark,.3*hash(i));}
 if(rim!=='')glowing(c,()=>{for(let i=0;i<5;i++){const a=-2.2+i*.3;oval(c,x+Math.cos(a)*70*s+sway(1),y-150*s+Math.sin(a)*40*s,22*s,8*s,rim,a+Math.PI/2);}});
}
/** Long soft cloud bank lit from one side. */
function streak(c:C,t:number,x:number,y:number,w:number,h:number,col:string,lit:string,drift:number,seed=0){
 const dx=((x+t*drift)%(W+w*2)+W+w*2)%(W+w*2)-w;
 for(let i=0;i<5;i++){const ox=dx+(i-2)*w*.28+10*hash(i+seed),oy=y+(hash(i+seed+3)-.5)*h*.6,rx=w*(.3+.2*hash(i+seed+5)),ry=h*(.35+.25*hash(i+seed+8));
  oval(c,ox,oy,rx,ry,linear(c,0,oy-ry,0,oy+ry,[[0,alpha(lit,.55)],[.5,alpha(col,.5)],[1,alpha(col,0)]]));}
}
/** The recurring open door: stone wall, arched doorway full of light, door leaf swung open, lantern above. */
function doorway(c:C,t:number,dx:number,gy:number,s:number,bright=1,top=70,groundNear='#0f0b12',groundFar='#3a2e2a'){
 const hw=56*s,sh=150*s;
 stones(c,top,gy,26*s,54*s,'#665854','#332b36',dx,gy-100*s,430*s,.6*bright);
 poly(c,'#18131b',[0,top-12,W,top-12,W,top+5,0,top+5]);stroke(c,alpha('#a39388',.35),2,[0,top-12,W,top-12]);
 ground(c,gy,groundNear,groundFar);
 glow(c,dx,gy-100*s,320*s,'#ffc777',.6*bright);
 const arch=()=>{c.beginPath();c.moveTo(dx-hw,gy);c.lineTo(dx-hw,gy-sh);c.arc(dx,gy-sh,hw,Math.PI,0);c.lineTo(dx+hw,gy);};
 c.lineCap='butt';c.strokeStyle='#857262';c.lineWidth=24*s;arch();c.stroke();
 c.strokeStyle=alpha('#ffd9a0',.45*bright);c.lineWidth=3*s;arch();c.stroke();
 for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r0=hw-12*s,r1=hw+12*s;
  stroke(c,'#3a3036',1.6,[dx+Math.cos(a)*r0,gy-sh+Math.sin(a)*r0,dx+Math.cos(a)*r1,gy-sh+Math.sin(a)*r1]);}
 poly(c,'#9a8670',[dx-10*s,gy-sh-hw-14*s,dx+10*s,gy-sh-hw-14*s,dx+7*s,gy-sh-hw+12*s,dx-7*s,gy-sh-hw+12*s]);
 // the light-filled interior
 const p=.93+.07*noise(t*.7);
 c.fillStyle=radial(c,dx,gy-sh*.5,4,sh*1.15,[[0,'#fffdf0'],[.4,mix('#ffe7aa','#fff6d8',bright*.5)],[1,mix('#a85e2a','#f2a24c',clamp(bright))]]);arch();c.closePath();c.fill();
 poly(c,alpha('#fff8e4',.55*clamp(bright)),[dx-hw,gy,dx+hw,gy,dx+hw*.55,gy-26*s,dx-hw*.55,gy-26*s]);
 // the open door leaf, its inner face warmed by the light
 const lx=dx-hw-12*s,fx=lx-60*s,tl=gy-sh-hw*.7,tf=tl-24*s;
 poly(c,linear(c,fx,0,lx,0,[[0,'#24160e'],[.65,'#57381f'],[1,mix('#7a5030','#f0b070',.45*clamp(bright))]]),[lx,gy+2*s,lx,tl,fx,tf,fx,gy+18*s]);
 for(let i=1;i<4;i++){const k=i/4,px=lerp(lx,fx,k);stroke(c,alpha('#120a06',.6),1.5,[px,gy+2*s+16*s*k,px,tl-24*s*k]);}
 for(const k of [.14,.62])stroke(c,'#15110f',4*s,[lx,lerp(gy,tl,k),fx,lerp(gy+18*s,tf,k)]);
 oval(c,fx+9*s,gy-sh*.45,3*s,3*s,'#c9a050');
 // lantern on an iron bracket above the arch
 const hy=gy-sh-hw-58*s;
 stroke(c,'#141119',3.5*s,[dx-30*s,hy+16*s,dx-30*s,hy,dx,hy,dx,hy+4*s]);
 at(c,dx,hy+4*s,s,()=>{
  stroke(c,'#141119',2,[0,0,0,8]);poly(c,'#1d1a20',[-14,10,14,10,8,2,-8,2]);
  c.fillStyle=radial(c,0,24,1,18,[[0,'#fff6d2'],[1,'#e8a040']]);c.fillRect(-11,10,22,26);
  for(const x of [-11,0,11])stroke(c,'#1d1a20',2,[x,10,x,36]);
  poly(c,'#1d1a20',[-13,36,13,36,8,42,-8,42]);
 },.07*wave(t,1.1));
 glow(c,dx,hy+26*s,170*s,'#ffcf80',(.85+.15*noise(t*3))*Math.max(.55,bright));
 // light spilling forward over the ground
 glowing(c,()=>{c.fillStyle=linear(c,0,gy,0,H,[[0,alpha('#ffd690',.34*p*bright)],[1,alpha('#ffd690',0)]]);
  c.beginPath();c.moveTo(dx-hw,gy);c.lineTo(dx+hw,gy);c.lineTo(dx+hw+(H-gy)*1.5,H);c.lineTo(dx-hw-(H-gy)*1.5,H);c.closePath();c.fill();});
}
/** Draw a figure that fades into the light as it crosses the threshold (k 0..1 along its walk). */
function entering(c:C,k:number,x:number,y:number,s:number,draw:()=>void){
 const fade=1-span(k,.84,1);if(fade<=0)return;
 c.save();c.globalAlpha=fade;draw();c.restore();
 glow(c,x,y-90*s,110*s,'#ffe2a0',.25+.9*span(k,.55,.95));
}
/** A walker from (x0,y0) to the door at (x1,y1); returns position and scale. */
function approach(k:number,x0:number,y0:number,x1:number,y1:number,s0:number,s1:number){
 const u=ease(k);return {x:lerp(x0,x1,Math.pow(u,.85)),y:lerp(y0,y1,u),s:lerp(s0,s1,u)};
}
function duskSky(c:C,t:number,top:number,glowK=1){
 sky(c,'#0d1028','#2c2546',mix('#3f2f4a','#b87a62',glowK),top+40);
 stars(c,t,60,top,1);
 cloud(c,250,top-30,.7,'#4a3e5e','#171428',t,3,4);cloud(c,760,top-45,.55,'#55466a','#171428',t,8,3);
}
/** Roofs and a tree beyond the wall. */
function beyond(c:C,t:number,top:number){
 for(let i=0;i<9;i++){const x=i*120-30+40*hash(i),h=26+30*hash(i+5);
  poly(c,'#1b1624',[x,top,x,top-h,x+50,top-h-22,x+100,top-h,x+100,top]);
  if(hash(i+2)>.4)poly(c,alpha('#ffcf7a',.55+.25*noise(t*.3+i)),[x+40,top-h+6,x+54,top-h+6,x+54,top-h+18,x+40,top-h+18]);}
 nightTree(c,t,860,top+4,.8,'#110d16','',.6,5);
}

// ---------- 1. restitution ----------
function coin(c:C,x:number,y:number,r:number,spin:number,t:number,i:number){
 const w=Math.max(.15,Math.abs(Math.cos(spin)));
 oval(c,x,y,r*w,r,linear(c,x-r,y-r,x+r,y+r,[[0,'#fff1a8'],[.5,'#e0a832'],[1,'#8a5a14']]));
 const tw=Math.pow(Math.abs(wave(t,2.3+hash(i),i*1.7)),8)*(w>.8?1:.3);
 if(tw>.05)glowing(c,()=>{stroke(c,alpha('#fffbe0',tw),1.4,[x-r*2.2,y,x+r*2.2,y]);stroke(c,alpha('#fffbe0',tw),1.4,[x,y-r*2.2,x,y+r*2.2]);glow(c,x,y,r*4,'#ffe7a0',tw*.6);});
}
function moneyBag(c:C,x:number,y:number,s:number,rot=0){
 at(c,x,y,s,()=>{
  blob(c,radial(c,-6,10,2,30,[[0,'#d8bc86'],[1,'#7a5a34']]),[-4,-2,-20,8,-24,26,-12,38,12,38,24,26,20,8,4,-2]);
  stroke(c,'#5a3c1c',3,[-7,0,7,0]);blob(c,'#c4a470',[-6,-2,-10,-12,0,-8,10,-12,6,-2]);
  stroke(c,alpha('#4a3018',.4),1.4,[-8,14,-10,30]);
  oval(c,0,-11,6,2.4,'#f0c850');
 },rot);
}
const restitution:ScenePainter=(c,t,e)=>{
 sky(c,'#6d7fa6','#e8b48a','#ffd6a0',330);
 orb(c,770,232,26,'#ffe6b0','#ffb060',t);
 rays(c,770,232,'#ffd9a0',t,9,TAU*.55,620,.55);
 cloud(c,560,80,1,'#fde3cc','#b4868a',t,4,5);cloud(c,880,130,.7,'#fbe0c8','#b4868a',t,7,4);
 // the street receding into the low sun
 for(let i=0;i<10;i++){const x=400+i*62,h=110-8*i+30*hash(i+20);poly(c,alpha(mix('#8a6470','#d9a68a',i/10),.95),[x,340,x,340-h,x+31,322-h,x+62,340-h,x+62,340]);
  smoke(c,x+48,340-h-6,t+i*2,'#e8cfc0',3,40);}
 poly(c,'#9a7480',[880,340,880,190,892,140,904,190,904,340]);
 haze(c,320,110,'#ffd8b0',t,.45);
 // the counting-house front on the left
 poly(c,linear(c,0,40,0,360,[[0,'#7c5e52'],[1,'#4a342e']]),[0,40,390,40,390,365,0,365]);
 for(let y=62;y<360;y+=22)stroke(c,alpha('#2a1c18',.3),1,[0,y,390,y]);poly(c,'#3a2824',[0,30,400,30,400,44,0,44]);
 for(const x of [60,180,300]){poly(c,'#2a2026',[x,120,x+60,124,x+60,230,x,230]);
  poly(c,linear(c,x,124,x+60,230,[[0,alpha('#ffe2b0',.55)],[.5,alpha('#7a6a80',.4)],[1,alpha('#ffd090',.3)]]),[x+4,126,x+56,129,x+56,226,x+4,226]);
  stroke(c,'#2a2026',3,[x+30,124,x+30,230]);stroke(c,'#2a2026',3,[x,176,x+60,178]);}
 for(const x of [24,370])poly(c,linear(c,x-14,0,x+14,0,[[0,'#6a4e44'],[.5,'#c9a890'],[1,'#5a4038']]),[x-12,64,x+12,64,x+12,365,x-12,365]);
 poly(c,linear(c,0,360,0,380,[[0,'#8a7468'],[1,'#4a3a34']]),[0,362,400,362,410,380,0,380]);
 // cobbled street
 ground(c,340,'#3a2a26','#a88a72');
 poly(c,linear(c,0,360,0,H,[[0,'#6a5448'],[1,'#2a1e1c']]),[0,378,410,378,520,340,W,340,W,H,0,H]);
 c.strokeStyle=alpha('#1e1412',.35);c.lineWidth=1;c.beginPath();
 for(let r=0;r<12;r++){const y=344+Math.pow(r/11,1.5)*136,w=8+r*3.2;c.moveTo(0,y);c.lineTo(W,y);
  for(let x=(r%2)*w*.5;x<W;x+=w){c.moveTo(x,y);c.lineTo(x+(x-480)*.04,y+3+r*.9);}}c.stroke();
 glowing(c,()=>{c.fillStyle=linear(c,770,340,300,H,[[0,alpha('#ffcf8a',.35)],[1,alpha('#ffcf8a',0)]]);c.beginPath();c.moveTo(700,340);c.lineTo(840,340);c.lineTo(560,H);c.lineTo(160,H);c.closePath();c.fill();});
 // passers-by far down the street
 for(let i=0;i<3;i++){const k=cycle(t,30,i/3),x=lerp(520,900,k);person(c,x,348,.28,{robe:['#3a2e34','#2e3440','#4a3a30'][i]??'#333',...(i===1?{hat:'#16151c'}:{})},walking(t*4+i,1),t,i,1);}
 for(let i=0;i<4;i++)bird(c,(i*240+t*26)%(W+100)-50,70+30*hash(i)+8*wave(t,.6,i),.6,t,'#4a3a44',i);
 // open strongbox spilling coins
 const bx=420,by=448;
 oval(c,bx,by+4,70,10,'rgba(10,6,8,.35)');
 poly(c,linear(c,bx-60,0,bx+60,0,[[0,'#3a2418'],[.5,'#6a4228'],[1,'#3a2418']]),[bx-58,by,bx+58,by,bx+54,by-46,bx-54,by-46]);
 poly(c,'#2a1a12',[bx-56,by-46,bx+56,by-46,bx+50,by-92,bx-50,by-92]);
 stroke(c,'#8a8078',4,[bx-58,by-12,bx+58,by-12]);stroke(c,'#8a8078',4,[bx-30,by,bx-28,by-46]);stroke(c,'#8a8078',4,[bx+30,by,bx+28,by-46]);
 for(let i=0;i<14;i++){const cx=bx-44+hash(i)*88,cy=by-44-hash(i+4)*10;coin(c,cx,cy,6,.4+hash(i+8)*2,t,i);}
 moneyBag(c,bx-28,by-74,.9,-.2);
 for(let i=0;i<8;i++)coin(c,bx+70+hash(i+30)*240,by+6+hash(i+40)*22,5,1.4+hash(i)*.4,t,i+20);
 // one recipient after another: widow and child, old labourer, lame young man
 const period=8,idx=Math.floor(e/period)%3,p=cycle(e,period),slot=548;
 const homes=[612,720,836] as const;
 const looks:Look[]=[{robe:'#5c5058',dress:true,hood:'#463a44',light:-1},{robe:'#5a5040',beard:true,old:true,hat:'#3a3028',light:-1},{robe:'#4a4a56',hair:'#2a2020',light:-1}];
 const given=(i:number)=>i*period+4.9;
 const bend=clamp(p/.12)*(1-clamp((p-.2)/.12)),offer=span(p,.3,.45)*(1-span(p,.66,.78));
 const mPose:Pose={lean:.3*bend+.08*offer,head:.22*bend+.14*offer,armR:[lerp(lerp(-.25,-.05,bend),-1.35,offer),lerp(.25,.05,bend)+.05*offer],armL:[-.45,1.25]};
 const m=person(c,330,452,1,{robe:'#24212b',hat:'#141218',sash:'#c9a04a',hair:'#6a5a50',light:1},mPose,t,0,1);
 // child holds the widow's skirt
 const order=[2,1,0] as const;
 const hands:{left:[number,number];right:[number,number]}[]=[];
 for(const i of order){
  const cur=i===idx,app=cur?(p<.18?ease(p/.18):p<.8?1:1-ease((p-.8)/.2)):0,x=lerp(homes[i]??600,slot+i*6,app),moving=cur&&(p<.18||p>.8);
  const lifted=after(e,given(i)+.6,2.6),reach=cur?span(p,.28,.4)*(1-span(p,.74,.82)):0,thanks=lifted*(1-reach);
  const pose:Pose={...(moving?walking(e*5,.8):{}),lean:.18*(1-lifted)+.1*reach,head:lerp(.38,-.25,lifted)+.05*wave(t,.7,i),
   armR:[lerp(lerp(-.2,-.5,lifted),-1.25,reach),lerp(.3,.6,lifted)-.2*reach],armL:[lerp(lerp(-.1,-2.3-.15*wave(t,1.2,i),thanks),-1.1,reach),lerp(.2,-.2,thanks)+.4*reach]};
  if(i===0){const cx=x+44,lk=after(e,given(0)+1,2.5);person(c,cx,454,.9,{robe:'#6a5a4a',child:true,hair:'#4a3020',light:-1},{head:lerp(.3,-.35,lk),armR:[-1+.2*wave(t,2),.3],armL:[lerp(-.3,-2.4,lk),lerp(.3,-.1,lk)]},t,3,-1);}
  const h=person(c,x,456,i===1?.96:1,looks[i]??hearer,pose,t,i+1,-1);
  if(i===2)stroke(c,'#5a4028',5,[h.left[0],h.left[1]-6,h.left[0]+18,456]);
  hands[i]={left:h.left,right:h.right};
  if(e>given(i)+.3&&!(cur&&p>.3&&p<.74))moneyBag(c,h.right[0],h.right[1]+4,.72,.1*wave(t,1.3,i));
 }
 // the bag: lifted from the chest, tipped to pour coins, then given
 const r=hands[idx];
 if(r){const cup:[number,number]=[(r.left[0]+r.right[0])/2,(r.left[1]+r.right[1])/2];
  const tip=span(p,.45,.52)*(1-span(p,.62,.66)),give=span(p,.64,.72);
  if(p>.2&&p<.74){const bx2=lerp(m.right[0],cup[0],give),by2=lerp(m.right[1],cup[1],give);moneyBag(c,bx2,by2+6,.8,-1.7*tip);
   if(tip>.3)for(let j=0;j<9;j++){const q=cycle(e,.7,j/9),mx=bx2+16,my=by2-2;coin(c,lerp(mx,cup[0],q),lerp(my,cup[1]-6,q)-20*Math.sin(q*Math.PI),4.5,e*14+j,t,j+40);}}
  if(p>.5&&p<.76)for(let j=0;j<5;j++)coin(c,cup[0]-8+j*4,cup[1]-6-hash(j)*4,4.5,1.2+j,t,j+60);
  if(p>.46&&p<.7)for(let j=0;j<3;j++){const q=clamp((p-.48-j*.05)/.12);if(q>0&&q<1){const x=lerp(cup[0],cup[0]+20+j*24,q),y=lerp(cup[1],470,q*q)-30*Math.sin(q*Math.PI);coin(c,x,y,4.5,e*16+j,t,j+70);}}
 }
 motes(c,t,420,120,520,320,'#ffe0b0',30,1.6,6);
 finish(c,'#ffcf9a',.1);
};

// ---------- 2. prison ----------
function link(c:C,x:number,y:number,a:number,r:number,color:string){
 c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=color;c.lineWidth=r*.55;c.beginPath();c.ellipse(0,0,r,r*.55,0,0,TAU);c.stroke();c.restore();
}
function chainBetween(c:C,x0:number,y0:number,x1:number,y1:number,sag:number,n:number,r:number,t:number){
 for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u)+sag*4*u*(1-u),a=Math.atan2(y1-y0+sag*4*(1-2*u),x1-x0)+(i%2?Math.PI/2:0);
  link(c,x,y,a,r,i%2?'#5a5660':'#8a8690');
  if(i%3===0)glowing(c,()=>oval(c,x-1,y-1,1.4,1.4,alpha('#ffffff',.25+.25*Math.abs(wave(t,2,i)))));}
}
const prison:ScenePainter=(c,t,e)=>{
 const breakAt=9.3,lift=after(e,breakAt+.4,2.8),beam=after(e,breakAt-1,5);
 sky(c,'#7f9ac4','#d4dae0','#f0f0e8',130);
 cloud(c,420,64,.75,'#ffffff','#9aa4b8',t,3,6);cloud(c,760,40,.5,'#ffffff','#9aa4b8',t,6,4);
 // high walls on three sides
 poly(c,linear(c,0,40,0,330,[[0,'#77727a'],[1,'#3e3b44']]),[170,34,790,34,790,330,170,330]);
 c.strokeStyle=alpha('#252229',.45);c.lineWidth=1;c.beginPath();
 for(let y=48,r=0;y<330;y+=16,r++){c.moveTo(170,y);c.lineTo(790,y);for(let x=170+(r%2)*18;x<790;x+=36){c.moveTo(x,y);c.lineTo(x,y+16);}}c.stroke();
 poly(c,linear(c,0,0,170,0,[[0,'#2a2830'],[1,'#4e4a54']]),[0,0,170,34,170,330,0,430]);
 poly(c,linear(c,790,0,W,0,[[0,'#56525c'],[1,'#2e2c34']]),[W,0,790,34,790,330,W,430]);
 for(let i=0;i<4;i++)for(let r=0;r<2;r++){const x=230+i*150,y=80+r*90;poly(c,'#1c1a20',[x,y,x+34,y,x+34,y+44,x,y+44]);for(let b=1;b<4;b++)stroke(c,'#6a6670',2.5,[x+b*8.5,y,x+b*8.5,y+44]);}
 for(const [x0,x1] of [[30,120],[840,930]] as const)for(let r=0;r<3;r++){const y=90+r*90;poly(c,'#1c1a20',[x0,y+(x0<500?0:10),x1,y+(x0<500?10:0),x1,y+44+(x0<500?14:0),x0,y+44+(x0<500?0:14)]);}
 // the barred gate in the far wall
 poly(c,'#141218',[440,330,440,230,480,206,520,230,520,330]);for(let b=0;b<6;b++)stroke(c,'#5a5660',3,[446+b*14,330,446+b*14,224]);
 // flagstone yard
 poly(c,linear(c,0,330,0,H,[[0,'#6a6660'],[1,'#2e2c2c']]),[170,330,790,330,W,430,W,H,0,H,0,430]);
 c.strokeStyle=alpha('#1a181a',.45);c.lineWidth=1.3;c.beginPath();
 for(let i=0;i<=10;i++){const u=i/10;c.moveTo(lerp(170,790,u),330);c.lineTo(lerp(-300,W+300,u),H);}
 for(const y of [348,372,404,446])c.moveTo(0,y),c.lineTo(W,y);c.stroke();
 poly(c,alpha('#0a0a12',.35),[0,430,170,330,330,330,120,H,0,H]);
 // light from above, gathering on the listener
 rays(c,600,-60,'#fff2cc',t,7,.34+.1*(1-beam),620,.5+1.1*beam);
 glow(c,600,330,lerp(120,260,beam),'#fff0c0',.35+.6*beam);
 pool(c,600,452,lerp(70,150,beam),.25,.6+.6*beam,'#fff0c8');
 // benches and other prisoners
 poly(c,'#3a3028',[180,336,420,336,420,344,180,344]);poly(c,'#3a3028',[560,336,780,336,780,344,560,344]);
 const grey='#77716a',turn=after(e,breakAt+1,3);
 const others:[number,number,number,number,boolean][]=[[230,348,.6,1,true],[360,348,.6,1,true],[640,348,.6,-1,true],[730,348,.6,-1,true],[860,440,.9,-1,false],[130,420,.86,1,false]];
 for(const [i,[x,y,s,f,sat]] of others.entries()){
  const o=person(c,x,y,s,{robe:mix(grey,'#4a4640',hash(i)),hair:'#3a302a',beard:i%2===0,light:f},{...(sat?{sit:1}:{}),lean:.12-.1*turn,head:lerp(.35,-.05,turn)+.05*wave(t,.4,i),armL:[-.4,1.1],armR:[-.35,1]},t,i,f);
  chainBetween(c,o.left[0],o.left[1],o.right[0],o.right[1],5,4,3.2*s,t);
 }
 // a long chain shackling the prisoners at the back
 chainBetween(c,860,436,960,470,10,8,3.6,t);
 // the chaplain with the open Bible, pleading
 const g=.5+.5*Math.sin(e*.85);
 const ch=person(c,300,452,1.02,{robe:'#17151c',hair:'#bfb8ae',light:1},{lean:.04+.04*g,head:.12-.2*g,armL:[-.7,1.45],armR:[lerp(-.5,-1.5,g),lerp(.9,.05,g)]},t,0,1);
 at(c,ch.left[0]+14,ch.left[1]-4,1,()=>{
  poly(c,'#1a1010',[-30,6,30,6,28,-2,-28,-2]);
  poly(c,'#f4ead2',[-28,0,0,3,0,-12,-28,-18]);poly(c,'#e6d8b8',[0,3,28,0,28,-18,0,-12]);
  const f=Math.max(0,Math.sin(e*.6))*.6;poly(c,'#fff8e4',[0,3,28-40*f,0-6*f,28-40*f,-18-10*f,0,-12]);
  for(let i=0;i<4;i++){stroke(c,alpha('#7a6a50',.5),1,[-24,-12+i*3.5,-4,-9+i*3.5]);stroke(c,alpha('#7a6a50',.5),1,[4,-9+i*3.5,24,-12+i*3.5]);}
 },-.1);
 poly(c,'#f4f0e8',[ch.head[0]+2,ch.head[1]+24,ch.head[0]+8,ch.head[1]+24,ch.head[0]+7,ch.head[1]+36,ch.head[0]+3,ch.head[1]+36]);
 // the listener: wrists chained, head lifting; the chains fall and he lifts his hands
 const listen=after(e,1,7),sway=.22*wave(t,1.1)*lift;
 const pose:Pose={lean:lerp(.2-.08*listen,-.06,lift),head:lerp(.38-.3*listen,-.42,lift),
  armL:[lerp(-.55,-2.85+sway,lift),lerp(.95,.1,lift)],armR:[lerp(-.45,-2.6-sway,lift),lerp(.9,-.15,lift)]};
 const L=person(c,600,452,1.04,{robe:'#7a7468',hair:'#3a2a22',beard:true,light:1},pose,t,2,-1);
 if(lift>.05)glow(c,L.head[0],L.head[1]+40,140,'#fff2c8',.5*lift);
 const ankle:[number,number]=[586,446];
 if(e<breakAt){
  chainBetween(c,L.left[0],L.left[1],L.right[0],L.right[1],6,4,3.8,t);
  const mx=(L.left[0]+L.right[0])/2,my=(L.left[1]+L.right[1])/2;
  chainBetween(c,mx,my,ankle[0],ankle[1],18,12,3.8,t);
  for(const hp of [L.left,L.right])oval(c,hp[0],hp[1]+3,7,4,'#4a4650');
 }else{
  // pre-break wrists (pose at the moment the chains open)
  const w0:[number,number]=[548,370],w1:[number,number]=[556,372];
  const n=20;
  for(let i=0;i<=n;i++){
   const u=i/n,inWrist=i<5,sx=inWrist?lerp(w0[0],w1[0],i/4):lerp(552,ankle[0],(i-5)/(n-5)),sy=inWrist?lerp(w0[1],w1[1],i/4)+4:lerp(371,ankle[1],(i-5)/(n-5))+18*4*((i-5)/(n-5))*(1-(i-5)/(n-5));
   const tau=Math.max(0,e-breakAt-hash(i)*.25),gy=452-hash(i+9)*6;
   let y=sy+.5*1100*tau*tau,x=sx+(hash(i+3)-.5)*60*Math.min(tau,.5)+(i-n/2)*1.2*Math.min(tau,.5);
   if(y>=gy){const land=tau-Math.sqrt(2*(gy-sy)/1100);y=gy-14*Math.abs(Math.sin(land*9))*Math.exp(-land*5);}
   link(c,x,y,tau*7*(hash(i)-.5)+(i%2?Math.PI/2:0)+u,3.8,i%2?'#5a5660':'#8a8690');
  }
  glowing(c,()=>{for(let i=0;i<6;i++){const k=Math.pow(Math.abs(wave(t,1.6,i*2)),10);oval(c,560+i*12,450-hash(i)*5,2,2,alpha('#ffffff',k));}});
  // the open shackles
  for(const [x,y] of [[548,446],[624,448]] as const){c.strokeStyle='#5a5660';c.lineWidth=3;c.beginPath();c.arc(x,y,7,.6,TAU-.6);c.stroke();}
 }
 motes(c,t,480,0,240,440,'#fff4d8',40,1.5,-6);
 for(let i=0;i<3;i++)bird(c,(i*330+t*30)%(W+100)-50,30+20*hash(i)+6*wave(t,.6,i),.6,t,'#3a3a44',i);
 finish(c,'#ffd9a0',.07);
};

// ---------- 3. welcome ----------
type Walker={x:number;y:number;s:number;k:number;draw:()=>void};
const crowdLooks:Look[]=[
 {robe:'#3a2e3e',dress:true,hood:'#4a3a46'},{robe:'#2e3a44',hat:'#16151c'},{robe:'#4a3a2c',beard:true},
 {robe:'#5a3a3a',child:true,hair:'#4a2a18'},{robe:'#3a4038',old:true,beard:true},{robe:'#45324a',dress:true,hair:'#2a1a14'},
 {robe:'#2e2a36',hair:'#1a1210'},{robe:'#4e4434',dress:true,hood:'#5a4a3a',old:true}];
function stream(c:C,t:number,e:number,start:number,count:number,period:number,dx:number,gy:number,list:Walker[],withLamps=false,lampSizes:readonly number[]=[]){
 for(let i=0;i<count;i++){
  if(e<start+i*period/count)continue;
  const k=cycle(e-start,period,-i/count),side=i%2?1:-1,lane=hash(i+7);
  const a=approach(k,side>0?W+50:-50,lerp(440,478,lane),dx+side*(10+8*lane),gy+6,lerp(.8,.95,lane),.44);
  const look=crowdLooks[i%crowdLooks.length]??hearer,size=lampSizes[i%Math.max(1,lampSizes.length)]??3;
  list.push({...a,k,draw:()=>{
   const small=size<3,pose:Pose={...walking(e*4.4+i*1.3,.9),...(withLamps?{armR:[-1.05,.55] as const,...(small?{armL:[-1.3,.9] as const}:{})}:{})};
   const h=person(c,a.x,a.y,a.s,{...look,light:side},pose,t,i,-side);
   if(withLamps){const eq=span(k,.76,.95),sz=lerp(size,7,eq)*a.s,fl=small?(.75+.25*noise(t*7+i))*(1-eq)+eq:1;
    lampHeld(c,t,h.right[0],h.right[1],a.s,sz*fl,i);}
  }});
 }
}
function lampHeld(c:C,t:number,x:number,y:number,s:number,size:number,i:number){
 at(c,x,y,s,()=>{
  blob(c,linear(c,-14,0,14,0,[[0,'#6a3a20'],[.5,'#c88a58'],[1,'#5a3018']]),[-20,-6,-6,-14,14,-12,30,-17,20,2,0,6,-18,3]);
  oval(c,-2,-11,7,2.4,'#3a2010');
 });
 const fx=x+27*s,fy=y-17*s;
 glow(c,fx,fy-size,14+size*12,'#ffb860',.3+.07*size);
 flame(c,fx,fy,Math.max(.8,size*.7),t,i*3.1);
 pool(c,x,y+95*s,20+size*18,.3,.2+.05*size,'#ffc878');
}
function drawWalkers(c:C,list:Walker[]){list.sort((a,b)=>a.y-b.y);for(const w of list)entering(c,w.k,w.x,w.y,w.s,w.draw);}

const welcome:ScenePainter=(c,t,e)=>{
 const dx=480,gy=318,top=104,widen=after(e,5,12);
 duskSky(c,t,top);beyond(c,t,top);
 doorway(c,t,dx,gy,1.05,.8+.35*widen,top);
 pool(c,dx,gy+30,lerp(150,400,widen)+12*wave(t,.6),.27,.85+.25*widen);
 rays(c,dx,gy-120,'#ffe3a8',t,9,lerp(.6,1.2,widen),360,.35+.4*widen);
 const list:Walker[]=[];
 stream(c,t,e,11,7,21,dx,gy,list);
 // the trio: an old man with his stick, a boy, and a young woman
 const k=clamp(e/16);
 const trio:[Look,number,number][]=[[{robe:'#5a4a3a',old:true,beard:true,light:-1},-1,3.2],[{robe:'#7a4a34',child:true,hair:'#5a3418',light:-1},0,5.4],[{robe:'#3e5a6a',dress:true,hair:'#3a2216',light:-1},1,4.6]];
 for(const [look,lane,rate] of trio){
  const spread=lerp(64,12,ease(k)),a=approach(k,780+lane*spread*.6,452+lane*spread*.25,dx+lane*12,gy+6,.98,.46);
  const old=look.old===true;
  list.push({x:a.x,y:a.y,s:a.s,k,draw:()=>{
   const pose:Pose={...walking(e*rate,old?.6:.95),...(old?{lean:.14,armR:[-.75,.35] as const}:{}),...(lane===0?{armL:[.4,.2] as const,head:-.1}:{}),...(lane===1?{armR:[-.25,.2] as const,head:-.05}:{})};
   const h=person(c,a.x,a.y,a.s,look,pose,t,lane+2,-1);
   if(old){const plant=cycle(e*rate/TAU,1);stroke(c,'#3a2614',4.5*a.s,[h.right[0],h.right[1]-6*a.s,h.right[0]-lerp(26,6,plant)*a.s,a.y-2]);}
  }});
 }
 drawWalkers(c,list);
 motes(c,t,dx-200,gy-220,400,260,'#ffe8b8',36,1.5,4);
 finish(c,'#ffc98a',.08);
};

// ---------- 4. accusers ----------
function shade(c:C,t:number,x:number,y:number,h:number,i:number,tx:number,ty:number,k:number,rim:number,recoil:number){
 const sway=7*noise(t*.6+i*3)-recoil*Math.sign(x-480)*-10,top=y-h,dir=Math.sign(tx-x)||1;
 const pts:number[]=[x+sway,top,x+h*.14+sway*.8,top+h*.1,x+h*.2+sway*.5,top+h*.34,x+h*.27,y-h*.06];
 for(let j=0;j<=6;j++){const u=j/6;pts.push(lerp(x+h*.27,x-h*.27,u)+7*noise(t*1.4+i+j),y+9*noise(t*1.1+i*2+j*1.7));}
 pts.push(x-h*.2+sway*.5,top+h*.34,x-h*.14+sway*.8,top+h*.1);
 c.save();c.globalAlpha=k;
 for(let j=0;j<3;j++){const q=cycle(t,3.2,j/3+hash(i));oval(c,x+sway+10*noise(t+j+i),top-q*50,8+q*16,6+q*10,alpha('#0a0812',.4*(1-q)));}
 blob(c,linear(c,0,top,0,y+8,[[0,'rgba(34,26,46,.97)'],[.6,'rgba(22,17,32,.9)'],[1,'rgba(16,12,24,0)']]),pts);
 oval(c,x+sway+dir*h*.03,top+h*.16,h*.055,h*.075,'#050308');
 const sx=x+sway*.6+dir*h*.12,sy=top+h*.32,ang=Math.atan2(ty-sy,tx-sx),len=h*.5*(.82+.18*wave(t,2.4,i)),bend=.25*dir;
 const mx=sx+Math.cos(ang-bend)*len*.5,my=sy+Math.sin(ang-bend)*len*.5,ex=sx+Math.cos(ang)*len,ey=sy+Math.sin(ang)*len;
 const ac='rgba(40,31,54,.97)';stroke(c,ac,h*.085,[sx,sy,mx,my]);stroke(c,ac,h*.05,[mx,my,ex,ey]);
 stroke(c,ac,h*.018,[ex,ey,ex+Math.cos(ang)*h*.08,ey+Math.sin(ang)*h*.08]);
 {const side=x<520?1:-1,kk=.18+.3*rim;blob(c,linear(c,x-side*h*.3,0,x+side*h*.3,0,[[0,alpha('#ffc878',0)],[.7,alpha('#ffc878',0)],[1,alpha('#ffc878',kk)]]),pts);}
 c.restore();
}
const accusers:ScenePainter=(c,t,e)=>{
 const dx=520,gy=330,top=112,surge=after(e,5,5),enterK=clamp((e-7)/15);
 sky(c,'#05060f','#120f22','#2a1f34',top+40);stars(c,t,40,top,.7);
 cloud(c,300,top-40,.8,'#221c30','#08070e',t,5,6);
 beyond(c,t,top);
 doorway(c,t,dx,gy,1.05,.55+.75*surge,top,'#08060a','#241c22');
 glow(c,dx,gy-110,lerp(200,560,surge),'#ffd690',.3+.6*surge);
 rays(c,dx,gy-120,'#ffe3a8',t,12,TAU*.95,720,.15+.9*surge);
 pool(c,dx,gy+34,lerp(110,330,surge)+10*wave(t,.8),.28,.6+.6*surge);
 // the newcomer (the hearer): cowering, then walking to the door and in
 const a=approach(enterK,150,462,dx+6,gy+6,1,.46);
 const tx=a.x,ty=a.y-150*a.s;
 // the accusing shapes crowd the doorway, pointing; the light drives them back
 const base:[number,number,number][]=[[520,352,250],[430,346,232],[612,348,236],[372,372,250],[668,372,246],[470,392,260],[574,396,262],[330,410,240],[716,414,236]];
 for(const [i,[x,y,h]] of base.entries()){
  const side=x===520?(hash(i)>.5?1:-1):Math.sign(x-dx),strain=surge*(.88+.12*wave(t,.9,i)),
   px=x+side*strain*(230+60*hash(i)+(x===520?60:0)),py=y+strain*(20+30*hash(i+2)),hh=h*(1-.2*strain);
  shade(c,t,px,py,hh,i,tx,ty,.95-.35*surge,surge,strain);
 }
 const cower=1-span(e,6,9),walk=e>7&&enterK<1;
 const pose:Pose={...(walk?walking(e*3.4,.9):{}),lean:-.06*cower+.05,head:.4*cower-.05*(1-cower),
  ...(cower>.02?{armL:[lerp(-.4,-1.5,cower),lerp(.4,-1.5,cower)] as const,armR:[lerp(-.3,-1.2,cower),lerp(.4,-1.7,cower)] as const}:{})};
 entering(c,enterK,a.x,a.y,a.s,()=>{person(c,a.x+2*noise(t*9)*cower,a.y,a.s,{...hearer,light:1},pose,t,1,1);});
 motes(c,t,dx-260,gy-260,520,320,'#ffe8b8',40,1.6,5);
 finish(c,'#ffc98a',.07);
};

// ---------- 5. degrees ----------
const degrees:ScenePainter=(c,t,e)=>{
 const dx=480,gy=300,top=96;
 sky(c,'#060818','#18183a','#3a2a48',top+40);stars(c,t,70,top,1,9);
 beyond(c,t,top);
 doorway(c,t,dx,gy,.95,.8,top,'#07050a','#221a1e');
 c.fillStyle='rgba(6,4,12,.35)';c.fillRect(0,0,W,H);
 glow(c,dx,gy-80,200,'#ffd690',.8);
 pool(c,dx,gy+28,280+12*wave(t,.6),.26,.8);
 rays(c,dx,gy-110,'#ffe3a8',t,9,1.1,360,.45);
 const list:Walker[]=[];
 stream(c,t,e,-9,10,22,dx,gy,list,true,[1.3,10,2.4,5.5,1,13,3.4,7.5,1.8,4.5]);
 drawWalkers(c,list);
 motes(c,t,dx-220,gy-220,440,260,'#ffe8b8',30,1.4,4);
 finish(c,'#ffc98a',.07);
};

// ---------- 6. mustard ----------
function palm(c:C,x:number,y:number,s:number){
 at(c,x,y,s,()=>{
  const skin='#d6a585',dark=mix(skin,'#5a3424',.4),light=mix(skin,'#fff0dc',.35);
  stroke(c,'#3c4a62',120,[-260,250,-70,70]);stroke(c,'#4b5a73',104,[-262,244,-76,64]);
  oval(c,-86,78,64,40,'#d8cfc0',-.75);
  blob(c,radial(c,-10,-6,10,120,[[0,light],[.6,skin],[1,dark]]),[-78,52,-92,-6,-70,-62,-20,-84,40,-80,82,-48,86,6,52,48,-10,70]);
  const fingers:[number,number,number,number][]=[[-48,-74,-1.95,64],[-12,-86,-1.68,74],[26,-82,-1.4,70],[62,-60,-1.1,56]];
  for(const [fx,fy,a,len] of fingers){const mx=fx+Math.cos(a)*len*.55,my=fy+Math.sin(a)*len*.55,ex=fx+Math.cos(a+.25)*len,ey=fy+Math.sin(a+.25)*len;
   stroke(c,dark,27,[fx,fy,mx,my,ex,ey]);stroke(c,skin,22,[fx,fy-1,mx,my-1,ex,ey-1]);
   stroke(c,alpha('#6b3e2c',.35),1.4,[mx-7,my+1,mx+7,my-2]);oval(c,ex,ey,6,4,alpha('#f6d8c4',.7),a);}
  stroke(c,dark,30,[-80,10,-128,-26,-140,-62]);stroke(c,skin,25,[-81,8,-128,-28,-139,-62]);
  curve(c,alpha('#7a4632',.45),2,-60,-30,-10,-10,40,-50);curve(c,alpha('#7a4632',.4),2,-66,10,-6,20,50,-10);curve(c,alpha('#7a4632',.35),2,-40,40,-30,-10,10,-60);
  for(let i=0;i<5;i++)oval(c,-30+hash(i)*90,-40+hash(i+5)*80,2+hash(i+2)*2,1.6+hash(i+3)*1.5,alpha('#8a5a3a',.35));
 });
}
function seed(c:C,x:number,y:number,r:number,crack:number){
 oval(c,x+r*.3,y+r*.5,r*1.1,r*.5,'rgba(60,30,20,.35)');
 oval(c,x,y,r,r*.92,radial(c,x-r*.35,y-r*.35,r*.1,r*1.1,[[0,'#e8c070'],[.6,'#a86a2a'],[1,'#5a3010']]));
 if(crack>0){stroke(c,'#3a1a08',r*.12,[x-r*.4,y-r*.6,x,y-r*.1,x+r*.2,y-r*.7]);
  const g=crack;curve(c,'#7ab040',r*.28,x,y-r*.5,x-r*.1,y-r*(1+g),x+r*.4*g,y-r*(1.2+1.4*g));
  if(g>.5){oval(c,x+r*.4*g-r*.4,y-r*(1.2+1.4*g),r*.5*g,r*.25*g,'#8ac850',-.5);oval(c,x+r*.4*g+r*.4,y-r*(1.25+1.4*g),r*.5*g,r*.25*g,'#8ac850',.5);}}
}
function perchedBird(c:C,x:number,y:number,s:number,t:number,i:number){
 const b=1.5*Math.abs(wave(t,3+hash(i),i)),f=hash(i)>.5?1:-1;
 at(c,x,y-b,s,()=>{oval(c,0,0,9,6,'#3a3036');oval(c,7,-6,4.5,4.2,'#3a3036');poly(c,'#d8a040',[11,-6,16,-5,11,-4]);stroke(c,'#3a3036',2.4,[-8,0,-17,-4]);oval(c,-1,-1,5,3,alpha('#8a7a70',.6));},0,f<0);
}
const mustard:ScenePainter=(c,t,e)=>{
 const out=after(e,9,4.5);
 if(out<1){
  // close-up: spectacles over a tiny seed in an old palm
  c.fillStyle=radial(c,480,220,40,700,[[0,'#6a4a35'],[1,'#120c10']]);c.fillRect(0,0,W,H);
  rays(c,160,-60,'#ffe2a6',t,6,.45,640,.8);
  glow(c,160,60,260,'#ffd9a0',.5);
  palm(c,470,330,1.35);
  const sx=468,sy=322,crack=after(e,5.5,3);
  seed(c,sx,sy,5,crack);
  const lx=sx+4*wave(t,.5),ly=sy-80+6*wave(t,.7),r=66;
  // the wire spectacles, the left lens magnifying the seed and showing the tree within it
  c.save();c.beginPath();c.arc(lx,ly,r,0,TAU);c.clip();
  c.fillStyle=radial(c,lx,ly,4,r,[[0,'#e8b890'],[1,'#b8805e']]);c.fillRect(lx-r,ly-r,2*r,2*r);
  const vis=after(e,.2,3);
  if(vis>0){c.save();c.globalAlpha=.5*vis;glow(c,lx,ly-10,r,'#fff0b0',.8);tree(c,lx,ly+40,.42,t,'#a07a40','#e8d890',1,7,.5);c.restore();}
  seed(c,lx,ly+40,16,crack);
  c.restore();
  stroke(c,'#2a2018',4,[lx+r,ly-6,lx+r+38,ly-14]);
  c.strokeStyle='#8a7048';c.lineWidth=4.5;c.beginPath();c.arc(lx,ly,r,0,TAU);c.stroke();c.beginPath();c.arc(lx+r*2+38,ly-8,r,0,TAU);c.stroke();
  glowing(c,()=>{curve(c,alpha('#ffffff',.35),5,lx-r*.7,ly-r*.3,lx-r*.5,ly-r*.8,lx,ly-r*.85);curve(c,alpha('#ffffff',.3),4,lx+r*1.4+38,ly-r*.4,lx+r*1.6+38,ly-r*.85,lx+r*2+38,ly-r*.9);});
  stroke(c,'#8a7048',3.5,[lx-r,ly-6,lx-r-120,ly-30]);
  motes(c,t,200,0,560,480,'#ffe8b8',40,1.6,4);
  if(out>0){c.save();c.globalAlpha=out;}
 }
 if(out>0){
  // the seed in the ground grows into a broad tree; birds come and nest
  const grow=after(e,10,36),sEff=2.1*lerp(.22,1,grow),gx=480,gy=420,ns=sEff/2.1;
  sky(c,'#5a86c0','#bcd8e8','#fbe6c0',420);
  orb(c,140,130,24,'#fff4d8','#ffd890',t);rays(c,140,130,'#fff0c0',t,8,TAU*.5,700,.4);
  cloud(c,640,90,1,'#ffffff','#aab4c8',t,2,5);cloud(c,300,60,.7,'#ffffff','#aab4c8',t,9,4);
  ridge(c,360,40,200,3,alpha('#8aa0b8',.8),t*2);haze(c,360,90,'#fff0d8',t,.4);
  ridge(c,400,30,150,5,'#7a9a58',t*3);
  ground(c,410,'#4a5a2a','#86a050');
  oval(c,gx,gy+4,120*grow+20,12*grow+4,'rgba(30,40,10,.3)');
  if(grow<.12){seed(c,gx,gy-4,6,1);const g=span(grow,0,.12);curve(c,'#6aa038',3,gx,gy-6,gx-4,gy-20*g-8,gx+6*g,gy-50*g-8);oval(c,gx+6*g-8,gy-50*g-8,9*g,4*g,'#7ab848',-.5);oval(c,gx+6*g+8,gy-52*g-8,9*g,4*g,'#7ab848',.5);}
  else{tree(c,gx,gy,sEff,t,'#5a4030','#7a9c38',grow,7,1);if(grow>.5)tree(c,gx+4,gy,sEff*.92,t+1.3,'#5a4030','#8aae44',grow,11,1);}
  // mustard blossoms
  if(grow>.55){const bk=span(grow,.55,.8);glowing(c,()=>{for(let i=0;i<70;i++){const a=hash(i)*TAU,rr=Math.sqrt(hash(i+3)),bx=gx+Math.cos(a)*rr*240*ns,by=gy-250*ns+Math.sin(a)*rr*100*ns+3*wave(t,1.3,i);
   oval(c,bx,by,2.2,2.2,alpha('#ffe060',bk*(.5+.5*Math.abs(wave(t,1.5,i)))));}});}
  grass(c,t,0,W,H,'#3e5a24',22,5);grass(c,t,0,W,418,alpha('#7a9a48',.8),10,6,.6);
  // birds fly in, build nests and keep flitting
  const nests:[number,number][]=[[-150,-250],[120,-270],[-40,-320],[190,-200],[-210,-190]];
  for(const [i,[nx0,ny0]] of nests.entries()){const nx=gx+nx0*ns,ny=gy+ny0*ns;
   const arrive=26+i*3.5;if(e<arrive-5)continue;
   const build=after(e,arrive,8);
   if(build>0){oval(c,nx,ny+4,14*build,6*build,'#5a3a1c');stroke(c,'#7a5a30',1.4,[nx-12*build,ny+2,nx+12*build,ny+5]);stroke(c,'#3a2410',1.4,[nx-10*build,ny+6,nx+11*build,ny+1]);}
   if(e<arrive){const q=(e-arrive+5)/5,sx=i%2?W+40:-40;bird(c,lerp(sx,nx,q),lerp(40+hash(i)*60,ny-10,q)-50*Math.sin(q*Math.PI),.8,t,'#3a3036',i);continue;}
   const per=5+hash(i)*2,ph=cycle(e-arrive,per),fly=ph>.55;
   const ox=nx+(i%2?-1:1)*(90+40*hash(i+2)),oy=ny+40+60*hash(i+5)+ (i===3?110:0);
   if(fly){const q=(ph-.55)/.45,go=q<.5,u=go?q*2:(q-.5)*2,ax=go?nx:ox,ay=go?ny:oy,bx=go?ox:nx,by=go?oy:ny;
    bird(c,lerp(ax,bx,u),lerp(ay,by,u)-30*Math.sin(u*Math.PI),.75,t,'#3a3036',i);
    if(!go)stroke(c,'#7a5a30',1.5,[lerp(ax,bx,u)+4,lerp(ay,by,u)-30*Math.sin(u*Math.PI)+3,lerp(ax,bx,u)+12,lerp(ay,by,u)-30*Math.sin(u*Math.PI)+5]);}
   else perchedBird(c,nx,ny-2,.9,t,i);
  }
  for(let i=0;i<3;i++)bird(c,(i*300+t*28)%(W+100)-50,60+20*hash(i+8)+8*wave(t,.6,i),.55,t,'#4a4450',i+9);
  if(out<1)c.restore();
 }
 finish(c,'#ffcf9a',.08);
};

// ---------- 7. bowed ----------
const bowed:ScenePainter=(c,t,e)=>{
 const dx=760,gy=300,top=120,reachK=after(e,1,8),look=after(e,9,4),rise=after(e,13,2.5),step=after(e,14.5,4.5);
 sky(c,'#141432','#4a3458','#c07a5e',top+50);stars(c,t,40,top-20,.8,4);
 cloud(c,300,top-50,.9,'#6a4a6a','#241a30',t,4,4);cloud(c,640,top-70,.6,'#7a5470','#241a30',t,6,3);
 beyond(c,t,top);
 doorway(c,t,dx,gy,.88,.95+.15*look,top,'#0a0810','#2c2228');
 // a long road of light reaching over the ground toward the bowed figure
 const fx=lerp(260,350,step),fy=432,len=lerp(70,dx-fx+40,reachK);
 glowing(c,()=>{const ex=dx-len,ey=lerp(gy+6,fy,len/(dx-fx+40));
  c.fillStyle=linear(c,dx,gy,ex,ey,[[0,alpha('#ffd690',.5)],[.8,alpha('#ffd690',.22)],[1,alpha('#ffd690',0)]]);
  c.beginPath();c.moveTo(dx-50,gy);c.lineTo(dx+50,gy);c.lineTo(ex+60,ey+30);c.lineTo(ex-70,ey+10);c.closePath();c.fill();});
 pool(c,dx,gy+26,240,.27,.9);
 const touched=span(reachK,.85,1);
 pool(c,fx,fy,150,.3,.8*touched);
 grass(c,t,0,W,H,'#1a1a1c',22,5,1.4);
 // the bowed one: groaning on his knees, then looking up and rising to step toward the light
 const heave=.06*wave(t,1.3)*(1-look);
 const standing=rise>.5;
 const pose:Pose=standing?{...(step>0&&step<1?walking(e*3.6,.7*(1-Math.abs(step*2-1))+.3):{}),lean:lerp(.12,.02,step),head:lerp(-.15,-.25,step),armL:[lerp(-.4,-.9,step),.5],armR:[lerp(-.3,-1.1,step),lerp(.6,.2,step)]}
  :{kneel:1,lean:lerp(.32+heave,.08,look)+.1*rise,head:lerp(.6+heave,-.3,look),armL:[lerp(-.5,-.4,look),lerp(1.5,.9,look)],armR:[lerp(-.4,-.6,look),lerp(1.6,.6,look)]};
 const p=person(c,fx,fy,1.08,{robe:'#4a4650',hood:'#3a3642',light:1},pose,t,1,1);
 glow(c,p.head[0]+10,p.head[1]+40,130,'#ffd690',.45*touched);
 // breath clouds in the cold air with each groan
 if(look<1)for(let j=0;j<3;j++){const q=cycle(t,2.6,j/3);oval(c,p.head[0]+22+q*30,p.head[1]+10-q*16,4+q*12,3+q*8,alpha('#d8d4e8',.25*(1-q)*(1-look)));}
 motes(c,t,fx,gy-60,dx-fx,180,'#ffe8b8',36,1.5,3);
 finish(c,'#ffc98a',.08);
};

// ---------- 8. lamp ----------
function windFlame(c:C,x:number,y:number,size:number,t:number,lean:number,phase=0){
 const f=1+.16*noise(t*8+phase)+.08*wave(t,21,phase),h=size*2.3*f,tip=x+lean*h+size*.25*noise(t*5+phase);
 glow(c,x+lean*h*.4,y-h*.4,size*8,'#ffb347',.75);
 blob(c,radial(c,x+lean*h*.2,y-h*.3,0,h*.95,[[0,'#fff8d8'],[.4,'#ffc65a'],[1,'rgba(240,90,20,.12)']]),
  [x-size*.5,y,x-size*.5+lean*h*.35,y-h*.45,tip,y-h,x+size*.5+lean*h*.4,y-h*.45,x+size*.55,y,x,y+size*.25]);
 oval(c,x,y-size*.12,size*.3,size*.22,alpha('#7aa8ff',.65));
}
const lamp:ScenePainter=(c,t,e)=>{
 const shieldR=after(e,2.6,4),shieldL=after(e,11,4.5),calm=after(e,5.8,3),grow=after(e,7,12);
 sky(c,'#04050e','#0e1430','#1a2242',360);
 stars(c,t,40,200,.5,3);
 orb(c,780,86,13,'#d8dcf0','#6a7ab0',t);
 for(let i=0;i<5;i++)streak(c,t,200+i*220,50+40*hash(i),260,40,'#121830','#3a4470',-70-20*i,i*7);
 haze(c,120,160,'#141a34',t,.7);
 // distant hills and trees bending in the wind
 ridge(c,330,40,180,7,'#0a0c18');
 nightTree(c,t,110,352,1.5,'#05060c',alpha('#8a94c0',.35),3.5,4);nightTree(c,t,880,358,1.2,'#05060c',alpha('#8a94c0',.35),3.5,8);
 rain(c,t,alpha('#a8b8d8',.32),140,-.55,700,16);
 // the stone ledge
 const LS=1.7,lx=400,ly=372,size=lerp(4.2+1.2*noise(t*3)-3.3*Math.max(0,1-Math.abs(e-4.6)/1.1)*(1-calm),14+1*wave(t,1.2),grow);
 const fx=lx+60*LS,fy=ly-23*LS;
 stones(c,368,H,30,64,'#4a4450','#1e1a24',fx,fy,lerp(120,460,grow),.45+.35*grow,'#e8a860');
 poly(c,linear(c,0,362,0,378,[[0,mix('#6a6070','#d8a070',.35*grow)],[1,'#2a2430']]),[0,362,W,362,W,376,0,376]);
 // leaves torn past by the gusts (they swerve around the sheltering hands)
 for(let i=0;i<18;i++){const q=cycle(t,2.2+hash(i)*1.8,hash(i+3)),x=W+40-q*(W+120);let y=50+hash(i+6)*300+40*Math.sin(q*6+i);
  if(shieldR>.5&&Math.abs(x-fx-90)<140&&y>200)y-=120*(1-Math.abs(x-fx-90)/140);
  at(c,x,y,1.2,()=>{blob(c,mix('#6a5a2a','#2a2418',hash(i)),[-7,0,0,-4,7,0,0,4]);stroke(c,'#2a2010',1,[-7,0,7,0]);},t*8+i);}
 const glowK=.35+.65*grow;
 glow(c,fx,fy-20,lerp(180,480,grow),'#ffb860',.75*glowK+.15);
 // the clay oil lamp
 at(c,lx,ly,LS,()=>{
  oval(c,10,8,70,8,'rgba(0,0,0,.4)');
  blob(c,radial(c,30,-20,4,70,[[0,mix('#b47a4a','#ffd090',.5*glowK)],[1,'#3a1e10']]),[-56,0,-58,-18,-30,-34,20,-32,46,-24,62,-22,62,-12,44,-6,20,4,-30,6]);
  oval(c,-8,-28,16,5,'#2a160c');oval(c,-8,-29,12,3,alpha('#c8a050',.5));oval(c,58,-19,6,4,'#3a1e10');
  curve(c,'#5a3018',7,-52,-14,-82,-36,-60,-48);
  for(let i=0;i<5;i++)oval(c,-30+i*12,-16,2.4,2.4,alpha('#2a140a',.6));
 });
 const lean=lerp(-1.1-.45*noise(t*2.2),-.04+.1*noise(t*1.3),calm);
 windFlame(c,fx,fy,size,t,lean);
 // the hands that shield it
 const wxR=lerp(1060,fx+64,shieldR),wyR=lerp(540,fy+66,shieldR);
 stroke(c,'#cfc6b8',60,[wxR+90,wyR+160,wxR+10,wyR+16]);stroke(c,'#ece4d4',50,[wxR+92,wyR+156,wxR+12,wyR+14]);
 at(c,wxR,wyR,2.5,()=>hand(c,'#d8a888',0,.42,false),-Math.PI/2-.32);
 if(shieldL>0){const wxL=lerp(-100,fx-62,shieldL),wyL=lerp(560,fy+70,shieldL);
  stroke(c,'#cfc6b8',60,[wxL-90,wyL+160,wxL-10,wyL+16]);stroke(c,'#ece4d4',50,[wxL-92,wyL+156,wxL-12,wyL+14]);
  at(c,wxL,wyL,2.3,()=>hand(c,'#d8a888',0,.42,false),Math.PI/2+.32,true);}
 // warm light on the inner side of the hands
 glowing(c,()=>{c.fillStyle=radial(c,fx,fy-20,4,lerp(80,240,grow),[[0,alpha('#ffc878',.5*glowK)],[1,alpha('#ffc878',0)]]);c.fillRect(fx-260,fy-280,520,420);});
 motes(c,t,fx-120,fy-200,240,190,'#ffd8a0',Math.round(8+22*grow),1.4,12);
 finish(c,'#ffc98a',.07);
};

// ---------- 9. mountain ----------
const road=[60,486,470,436,250,368,560,322,380,268,640,222,560,176,760,128] as const;
function roadPoint(d:number){
 let left=d;
 for(let i=0;i+3<road.length;i+=2){const x0=road[i]??0,y0=road[i+1]??0,x1=road[i+2]??0,y1=road[i+3]??0,l=Math.hypot(x1-x0,y1-y0);
  if(left<=l||i+4>=road.length){const u=clamp(left/l);return {x:lerp(x0,x1,u),y:lerp(y0,y1,u),dir:Math.sign(x1-x0)||1};}left-=l;}
 return {x:0,y:0,dir:1};
}
const mountain:ScenePainter=(c,t,e)=>{
 const st=ease(.5+.5*Math.sin(e*TAU/15+.9)),sun=1-st;
 sky(c,mix('#5a86c4','#1c2030',st),mix('#c8d8e8','#3a3c4a',st),mix('#ffe2b0','#5a5660',st),300);
 c.save();c.globalAlpha=sun;orb(c,170,90,26,'#fff4d0','#ffd890',t);rays(c,170,90,'#fff0c0',t,9,TAU*.6,720,.7);c.restore();
 // far ranges
 ridge(c,250,90,160,11,mix('#8a9ab8','#3a3e4c',st));haze(c,240,100,mix('#ffe8d0','#5a5a68',st),t,.4);
 // the lit city on the heights: walls, towers and domes shining through every weather
 const cx=800,cy=118;
 blob(c,linear(c,0,110,0,300,[[0,mix('#8a90a8','#3a3e4c',st)],[1,mix('#5a6478','#22262f',st)]]),[620,280,690,180,750,130,810,118,880,138,940,210,W,270,W,300]);
 glow(c,cx,cy-30,340,'#ffe2a0',1+.1*wave(t,.5));rays(c,cx,cy-30,'#fff0c0',t,13,TAU*.95,560,.75);
 const towers:[number,number,number,number][]=[[-96,16,34,0],[-74,14,52,1],[-52,20,40,2],[-30,16,70,1],[-12,26,96,2],[16,16,62,1],[34,20,48,0],[56,14,76,1],[74,20,40,2],[96,14,30,0]];
 for(const [i,[ox,w,h,roof]] of towers.entries()){const x=cx+ox-w/2,y=cy+14;
  poly(c,linear(c,x,0,x+w,0,[[0,'#e8c070'],[.5,'#fff4cc'],[1,'#d8a050']]),[x,y,x,y-h,x+w,y-h,x+w,y]);
  if(roof===1)poly(c,'#f8dc90',[x-2,y-h,x+w/2,y-h-w*.9,x+w+2,y-h]);
  else if(roof===2)oval(c,x+w/2,y-h,w*.55,w*.5,radial(c,x+w/2-3,y-h-4,1,w*.6,[[0,'#ffffff'],[1,'#f0c060']]));
  else for(let k=0;k<3;k++)poly(c,'#f0d090',[x+k*w/3,y-h,x+k*w/3+w/5,y-h,x+k*w/3+w/5,y-h-5,x+k*w/3,y-h-5]);
  glowing(c,()=>{for(let r=0;r<Math.floor(h/16);r++)oval(c,x+w/2,y-h+12+r*15,2.2,3.4,alpha('#ffffff',.55+.35*noise(t*.8+i+r)));});}
 poly(c,linear(c,0,cy,0,cy+24,[[0,'#ffe8a8'],[1,'#c89848']]),[cx-118,cy+26,cx+118,cy+26,cx+116,cy+8,cx-116,cy+8]);
 for(let k=0;k<20;k++)poly(c,'#f0d090',[cx-116+k*12,cy+8,cx-110+k*12,cy+8,cx-110+k*12,cy+3,cx-116+k*12,cy+3]);
 poly(c,'#fff8dc',[cx-10,cy+26,cx-10,cy+12,cx,cy+6,cx+10,cy+12,cx+10,cy+26]);
 // dark storm clouds and bright fair-weather clouds trade places
 c.save();c.globalAlpha=sun;cloud(c,420,70,1,'#ffffff','#a8b0c0',t,3,8);cloud(c,80,150,.7,'#ffffff','#a8b0c0',t,6,6);c.restore();
 if(st>.05){c.save();c.globalAlpha=st*.6;for(let i=0;i<4;i++)cloud(c,i*260,30+20*hash(i),1.3,'#4a4a5a','#141420',t,i+11,30);c.restore();
  c.save();c.globalAlpha=st;for(let i=0;i<4;i++)streak(c,t,i*280,70+25*hash(i+4),360,60,'#202230','#5a5c70',34,i*5);c.restore();
  c.fillStyle=linear(c,0,0,0,240,[[0,alpha('#10121a',.75*st)],[1,alpha('#10121a',0)]]);c.fillRect(0,0,W,240);
  c.save();c.globalAlpha=.6*st;for(let i=0;i<3;i++){const x=(i*340+t*30)%(W+300)-150;c.fillStyle=linear(c,x,60,x-60,330,[[0,'rgba(60,64,80,.5)'],[1,'rgba(60,64,80,0)']]);c.beginPath();c.moveTo(x-50,60);c.lineTo(x+60,60);c.lineTo(x-20,330);c.lineTo(x-140,330);c.closePath();c.fill();}c.restore();}
 // mid slopes and the switchback road
 ridge(c,330,70,120,4,mix('#6a7a4a','#2c3428',st));
 ridge(c,420,60,140,8,mix('#5a6a3a','#222a20',st));
 for(let i=road.length-4;i>=0;i-=2){const x0=road[i]??0,y0=road[i+1]??0,x1=road[i+2]??0,y1=road[i+3]??0,w=lerp(8,64,(y0-120)/370);
  stroke(c,mix('#5a4a34','#1e1a16',st),w+6,[x0,y0,x1,y1]);stroke(c,mix('#d8c090','#6a6050',st),w,[x0,y0,x1,y1]);
  stroke(c,alpha(mix('#fff0c8','#9a9aa8',st),.35),w*.25,[x0,y0-w*.18,x1,y1-w*.18]);stroke(c,alpha('#3a2a1a',.25),1.2,[x0,y0+w*.12,x1,y1+w*.12]);}
 grass(c,t,0,W,H,mix('#3a5222','#1a2414',st),26,5,1+2*st);
 // the pilgrim walks on, leaning into the storm, staff in hand
 const pt=roadPoint(30+e*14),s=lerp(.3,1,clamp((pt.y-120)/366));
 const pose:Pose={...walking(e*3.4,.9),lean:.08+.14*st,head:.05+.12*st,armR:[-.7,.25]};
 const h=person(c,pt.x,pt.y,s,{...hearer,light:-1},pose,t,1,pt.dir);
 stroke(c,'#4a3218',5*s,[h.right[0],h.right[1]-30*s,h.right[0]+pt.dir*14*s,pt.y]);
 // rain and lightning
 if(st>.1)rain(c,t,alpha('#c8d0e0',.4*st),Math.round(190*st),.3,950,20);
 const flash=st>.7?Math.max(0,1-cycle(t,3.7)*14):0;
 if(flash>0){c.fillStyle=alpha('#e8ecff',.3*flash);c.fillRect(0,0,W,H);
  const bx=300+200*hash(Math.floor(t/3.7));stroke(c,alpha('#ffffff',flash),3,[bx,0,bx+20,60,bx-10,110,bx+30,170,bx+10,220]);}
 if(sun>.5)for(let i=0;i<3;i++)bird(c,(i*300+t*30)%(W+100)-50,180+30*hash(i)+8*wave(t,.6,i),.6,t,'#3a3040',i);
 finish(c,'#ffd9a0',.08);
};

// ---------- 10. nights ----------
const nights:ScenePainter=(c,t,e)=>{
 const dawn=after(e,37,9),u=cycle(e,11),moonUp=Math.sin(u*Math.PI),night=Math.floor(e/11);
 sky(c,mix('#040718','#6a80c0',dawn),mix('#0e1836','#f4b46e',dawn),mix('#22284a','#ffe0a0',dawn),400);
 // stars and the Milky Way wheel around the pole, night after night
 if(dawn<1){c.save();c.translate(700,40);c.rotate(e*.07);
  glowing(c,()=>{for(let i=0;i<9;i++){const r=lerp(-500,500,i/8);glow(c,r,r*.35+40*noise(i*.7),150,'#9aa8e0',.22*(1-dawn));}});
  for(let i=0;i<240;i++){const r=20+hash(i)*800,a=hash(i+300)*TAU,k=(.3+.7*Math.abs(wave(t,.8+hash(i),i)))*(1-dawn),big=hash(i+11)>.93;
   oval(c,Math.cos(a)*r,Math.sin(a)*r,big?1.8:1,big?1.8:1,alpha('#fff6e0',k*(.4+.6*hash(i+7))));}
  c.restore();
  const sh=cycle(t,8.5);if(sh<.14){const q=sh/.14,x0=150+hash(Math.floor(t/8.5))*500,x=x0+q*260,y=50+q*90;stroke(c,alpha('#ffffff',(1-q)*.85*(1-dawn)),2,[x,y,x-46,y-16]);}
 }
 // the moon rises and sets each night
 const mx=lerp(30,930,u),my=370-310*moonUp;
 if(dawn<.95){c.save();c.globalAlpha=(1-dawn)*clamp(moonUp*3);orb(c,mx,my,20,'#f2ecd8','#9fb0d8',t);
  oval(c,mx-6,my-4,4,3,alpha('#b8b0a0',.5));oval(c,mx+5,my+5,5,3.5,alpha('#b8b0a0',.4));c.restore();}
 // the dawn that the last night opens into
 if(dawn>0){const sy=lerp(430,290,dawn);glow(c,770,sy,lerp(200,700,dawn),'#ffd890',dawn);orb(c,770,sy,lerp(14,32,dawn),'#ffe8b0','#ffb060',t);rays(c,770,sy,'#ffe8b0',t,13,TAU*.9,900,1.3*dawn);}
 const lit=mix('#2a3050','#ffe0c0',dawn);
 streak(c,t,260,120,300,34,mix('#141a34','#e8a888',dawn),mix(mix(lit,'#aab4e0',.5*moonUp*(1-dawn)),'#fff0d0',dawn),9,1);
 streak(c,t,700,170,240,26,mix('#141a34','#e8a888',dawn),mix(mix(lit,'#aab4e0',.5*moonUp*(1-dawn)),'#fff0d0',dawn),6,5);
 ridge(c,320,40,200,6,mix('#141a30','#8a7a98',dawn));haze(c,320,70,mix('#2a3050','#ffd8b0',dawn),t,.3);
 ridge(c,370,40,150,9,mix('#0c1020','#4a5a38',dawn));
 const ml=(1-dawn)*moonUp;
 blob(c,linear(c,0,330,0,H,[[0,mix(mix('#121a2c','#1e2a40',ml),'#6a7a42',dawn)],[1,mix('#05070e','#2a3418',dawn)]]),[0,400,160,356,420,340,700,350,W,380,W,H,0,H]);
 // pond with the moon and the window light reflected
 c.save();c.beginPath();c.ellipse(720,432,190,30,0,0,TAU);c.clip();
 c.fillStyle=linear(c,0,402,0,462,[[0,mix('#0c1428','#c8a888',dawn)],[1,mix('#060a16','#8a7a78',dawn)]]);c.fillRect(520,400,400,64);
 glowing(c,()=>{for(let r=0;r<7;r++){const y=410+r*7,x=mx+8*noise(t*.8+r);stroke(c,alpha('#e8ecff',(.35-.04*r)*ml),2,[x-22+r*2,y,x+22-r*2,y]);}
  for(let r=0;r<6;r++){const y=414+r*7;stroke(c,alpha('#ffc070',.25-.03*r),2,[560+6*wave(t,1.2,r),y,600+6*wave(t,1.2,r),y]);}
  for(let r=0;r<5;r++){const y=408+r*9,x=((r*170+t*12)%380)+530;stroke(c,alpha('#ffffff',.12),1,[x,y,x+30,y]);}});
 c.restore();
 // cottage
 const hx=360,hy=372,S=1.35;
 at(c,hx,hy,S,()=>{
  oval(c,20,6,150,12,'rgba(0,0,0,.35)');
  poly(c,linear(c,-110,0,110,0,[[0,mix('#2a2430','#9a8070',dawn)],[1,mix(mix('#1e1a24','#d8c0a0',dawn),'#4a4a62',.35*ml)]]),[-110,0,-110,-80,110,-80,110,0]);
  for(let r=0;r<5;r++)stroke(c,alpha('#000000',.15),1,[-110,-16*r-8,110,-16*r-8]);
  poly(c,linear(c,0,-150,0,-70,[[0,mix(mix('#2a2018','#a08050',dawn),'#6a6a80',.4*ml)],[1,mix('#140e10','#5a3a22',dawn)]]),[-128,-74,0,-152,128,-74]);
  for(let i=0;i<10;i++)stroke(c,alpha('#000000',.2),1.2,[-120+i*26,-78,-50+i*12,-140]);
  poly(c,mix('#221c22','#7a5a4a',dawn),[56,-118,78,-118,78,-152,56,-152]);
  poly(c,mix('#1e1418','#5a3a22',dawn),[-18,0,-18,-48,8,-48,8,0]);
 });
 smoke(c,hx+67*S,hy-158*S,t,mix('#6a6a88','#f0e0d0',dawn),8,120);
 // the window light that never goes out
 const fl=.9+.1*noise(t*2.4);
 for(const wx of [-74,40]){const x=hx+wx*S,y=hy-64*S,w=32*S,h=32*S;glow(c,x+w/2,y+h/2,150,'#ffc060',.95*fl);
  poly(c,radial(c,x+w/2,y+h/2,2,w,[[0,'#fff4c8'],[1,'#e8902c']]),[x,y,x+w,y,x+w,y+h,x,y+h]);
  if(wx>0)at(c,x+w*.62,y+h*.72,S,()=>{oval(c,0,-8+1.5*wave(t,.5),5,6,alpha('#3a2418',.75));oval(c,0,4,9,5,alpha('#3a2418',.65));poly(c,alpha('#f8f0dc',.8),[-10,2,0,0,10,2,10,-2,0,-4,-10,-2]);});
  stroke(c,'#2a1c18',3,[x+w/2,y,x+w/2,y+h]);stroke(c,'#2a1c18',3,[x,y+h/2,x+w,y+h/2]);
  glowing(c,()=>{c.fillStyle=linear(c,0,hy,0,hy+70,[[0,alpha('#ffc878',.35*fl)],[1,alpha('#ffc878',0)]]);c.beginPath();c.moveTo(x,hy);c.lineTo(x+w,hy);c.lineTo(x+w+40,hy+70);c.lineTo(x-40,hy+70);c.closePath();c.fill();});}
 if(dawn<.5)nightTree(c,t,hx+230,hy+6,1.3,'#070910',alpha('#aab4e0',.45*ml),1,6);
 else tree(c,hx+230,hy+6,1.05,t,'#4a3a2a','#5a7a3a',1,6,1);
 if(dawn>0&&dawn<.5){c.save();c.globalAlpha=dawn*2;tree(c,hx+230,hy+6,1.05,t,'#4a3a2a','#5a7a3a',1,6,1);c.restore();}
 // fence and path
 for(let i=0;i<7;i++){const x=20+i*44,y=hy+56+i*3;stroke(c,mix('#1a1418','#5a4630',dawn),5,[x,y,x,y-34]);}
 stroke(c,mix('#1a1418','#5a4630',dawn),3,[20,hy+36,284,hy+46]);stroke(c,mix('#1a1418','#5a4630',dawn),3,[20,hy+48,284,hy+58]);
 grass(c,t,0,W,H,mix('#0a1016','#3a5222',dawn),24,5);
 // fireflies in the dark garden; an owl crosses once each night
 if(dawn<1){motes(c,t,100,hy-60,700,120,'#d8ffa0',Math.round(26*(1-dawn)),1.8,3);
  const q=cycle(e,11,.35);if(q<.3&&night<4)bird(c,lerp(-40,W+40,q/.3),150+40*Math.sin(q*20),1.1,t*.6,'#0a0c14',night);}
 finish(c,dawn>.5?'#ffcf9a':'#c8c0ff',.07);
};

export const scenesE:Record<string,ScenePainter>={restitution,prison,welcome,accusers,degrees,mustard,bowed,lamp,mountain,nights};
