// Immeasurable Love (1.0.146) drawing kit: layered light, atmosphere and articulated figures for 960 x 480 Canvas scenes.
// Every motion takes the audio clock `t` (or scene `elapsed`), so pause, seek and speed stay in sync.
export type C=CanvasRenderingContext2D;
export const W=960,H=480,TAU=Math.PI*2;

// ---------- numbers ----------
export const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a:number,b:number,k:number)=>a+(b-a)*k;
export const ease=(k:number)=>{const x=clamp(k);return x*x*(3-2*x);};
export const wave=(t:number,rate:number,phase=0)=>Math.sin(t*rate+phase);
/** Deterministic 0..1 hash for stable per-object variety. */
export const hash=(n:number)=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
/** Smooth 1-D value noise in -1..1. */
export function noise(x:number){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i),hash(i+1),u)*2-1;}
/** Repeating 0..1 phase that keeps moving for the whole scene. */
export const cycle=(t:number,period:number,offset=0)=>((t/period+offset)%1+1)%1;
/** A one-off action that eases in over `duration` seconds after `delay`, then holds. */
export const after=(elapsed:number,delay:number,duration:number)=>ease((elapsed-delay)/duration);

// ---------- colour ----------
type RGB=readonly [number,number,number];
function rgb(hex:string):RGB{const h=hex.replace('#','');const n=parseInt(h.length===3?h.split('').map(x=>x+x).join(''):h.slice(0,6),16);return [n>>16&255,n>>8&255,n&255];}
export function mix(a:string,b:string,k:number){const x=rgb(a),y=rgb(b);const f=(i:0|1|2)=>Math.round(lerp(x[i],y[i],clamp(k)));return `rgb(${f(0)},${f(1)},${f(2)})`;}
export function alpha(hex:string,a:number){const x=rgb(hex);return `rgba(${x[0]},${x[1]},${x[2]},${clamp(a)})`;}

// ---------- primitives ----------
export function path(c:C,pts:readonly number[],close=true){
 c.beginPath();c.moveTo(pts[0]??0,pts[1]??0);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i]??0,pts[i+1]??0);if(close)c.closePath();
}
export function poly(c:C,fill:string|CanvasGradient,pts:readonly number[]){c.fillStyle=fill;path(c,pts);c.fill();}
/** Smooth closed shape through points (Catmull-Rom). */
export function blob(c:C,fill:string|CanvasGradient,pts:readonly number[]){
 const n=pts.length/2;if(n<3)return;c.fillStyle=fill;c.beginPath();
 const p=(i:number):[number,number]=>{const j=((i%n)+n)%n;return [pts[j*2]??0,pts[j*2+1]??0];};
 const s=p(0);c.moveTo(s[0],s[1]);
 for(let i=0;i<n;i++){const [x0,y0]=p(i-1),[x1,y1]=p(i),[x2,y2]=p(i+1),[x3,y3]=p(i+2);
  c.bezierCurveTo(x1+(x2-x0)/6,y1+(y2-y0)/6,x2-(x3-x1)/6,y2-(y3-y1)/6,x2,y2);}
 c.closePath();c.fill();
}
export function stroke(c:C,color:string|CanvasGradient,width:number,pts:readonly number[]){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';path(c,pts,false);c.stroke();
}
export function curve(c:C,color:string,width:number,x0:number,y0:number,cx:number,cy:number,x1:number,y1:number){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();
}
export function oval(c:C,x:number,y:number,rx:number,ry:number,fill:string|CanvasGradient,rot=0){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,TAU);c.fill();
}
export function linear(c:C,x0:number,y0:number,x1:number,y1:number,stops:readonly (readonly [number,string])[]){
 const g=c.createLinearGradient(x0,y0,x1,y1);for(const [k,col] of stops)g.addColorStop(k,col);return g;
}
export function radial(c:C,x:number,y:number,r0:number,r1:number,stops:readonly (readonly [number,string])[]){
 const g=c.createRadialGradient(x,y,r0,x,y,r1);for(const [k,col] of stops)g.addColorStop(k,col);return g;
}
/** Run `draw` with additive light blending. */
export function glowing(c:C,draw:()=>void){c.save();c.globalCompositeOperation='lighter';draw();c.restore();}
export function at(c:C,x:number,y:number,s:number,draw:()=>void,rot=0,flip=false){
 c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(flip?-s:s,s);draw();c.restore();
}

// ---------- atmosphere ----------
export function sky(c:C,top:string,middle:string,horizon:string,y=H){
 c.fillStyle=linear(c,0,0,0,y,[[0,top],[.55,middle],[1,horizon]]);c.fillRect(0,0,W,y);
}
export function glow(c:C,x:number,y:number,r:number,color:string,strength=1){
 glowing(c,()=>{c.fillStyle=radial(c,x,y,0,r,[[0,alpha(color,.55*strength)],[.35,alpha(color,.22*strength)],[1,alpha(color,0)]]);c.fillRect(x-r,y-r,r*2,r*2);});
}
/** Sun or moon disc with halo. */
export function orb(c:C,x:number,y:number,r:number,core:string,haloColor:string,t:number){
 glow(c,x,y,r*7+r*.4*wave(t,.7),haloColor,.9);oval(c,x,y,r,r,radial(c,x-r*.3,y-r*.3,0,r,[[0,'#fffdf2'],[1,core]]));
}
/** Slowly shifting light shafts from a point (x,y) downward. */
export function rays(c:C,x:number,y:number,color:string,t:number,count=7,spread=.9,length=560,strength=1){
 glowing(c,()=>{for(let i=0;i<count;i++){
  const a=Math.PI/2+(i/(count-1)-.5)*spread+.04*noise(t*.18+i*3.1),w=.025+.02*hash(i+4),k=(.11+.07*noise(t*.3+i))*strength;
  c.fillStyle=linear(c,x,y,x+Math.cos(a)*length,y+Math.sin(a)*length,[[0,alpha(color,k)],[1,alpha(color,0)]]);
  c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a-w)*length,y+Math.sin(a-w)*length);c.lineTo(x+Math.cos(a+w)*length,y+Math.sin(a+w)*length);c.closePath();c.fill();
 }});
}
/** Soft cumulus cloud: many overlapping puffs, lit from above, shaded below; drifts with t. */
export function cloud(c:C,x:number,y:number,s:number,color:string,shade:string,t:number,seed=1,drift=6){
 const dx=((x+t*drift)%(W+400)+W+400)%(W+400)-200;
 const puffs:[number,number,number][]=[];
 for(let i=0;i<16;i++){const u=i/15-.5;puffs.push([dx+u*230*s+(hash(seed*9+i)-.5)*30*s,y-(1-4*u*u)*30*s*(.6+.6*hash(seed*3+i))+(hash(seed*13+i)-.5)*10*s,(18+20*hash(seed*7+i))*s*(1.2-Math.abs(u))]);}
 for(const [px,py,r] of puffs)oval(c,px,py+r*.25,r*1.05,r*.8,alpha(shade,.35));
 for(const [px,py,r] of puffs)oval(c,px,py,r,r*.9,radial(c,px-r*.25,py-r*.45,r*.1,r*1.05,[[0,mix(color,'#ffffff',.25)],[.6,color],[1,mix(color,shade,.6)]]));
 c.fillStyle=linear(c,0,y-10*s,0,y+22*s,[[0,alpha(shade,0)],[1,alpha(shade,.35)]]);c.fillRect(dx-130*s,y-10*s,260*s,32*s);
}
export function haze(c:C,y:number,h:number,color:string,t:number,strength=.35){
 for(let i=0;i<3;i++){const off=40*noise(t*.07+i*5);
  c.fillStyle=linear(c,0,y-h/2+off*.2,0,y+h/2,[[0,alpha(color,0)],[.5,alpha(color,strength*(.6+.4*noise(t*.1+i)))],[1,alpha(color,0)]]);
  c.fillRect(0,y-h/2+off*.3,W,h);}
}
/** Ridge line built from noise; used for hills and mountains at several depths. */
export function ridge(c:C,base:number,amp:number,rough:number,seed:number,fill:string|CanvasGradient,scroll=0){
 c.fillStyle=fill;c.beginPath();c.moveTo(0,H);
 for(let x=0;x<=W;x+=12){const u=(x+scroll)/rough+seed*17;c.lineTo(x,base-amp*(.55*noise(u)+.3*noise(u*2.3)+.15*noise(u*5.1)));}
 c.lineTo(W,H);c.closePath();c.fill();
}
export function vignette(c:C,strength=.55){
 c.fillStyle=radial(c,W/2,H*.48,H*.35,W*.68,[[0,'rgba(0,0,0,0)'],[1,`rgba(8,6,14,${strength})`]]);c.fillRect(0,0,W,H);
}
/** Floating dust or embers in a light beam. */
export function motes(c:C,t:number,x:number,y:number,w:number,h:number,color:string,count=40,size=1.6,rise=8){
 glowing(c,()=>{for(let i=0;i<count;i++){
  const px=x+((hash(i)*w+noise(t*.2+i)*18)%w+w)%w,py=y+(((hash(i+50)*h-t*rise*(.4+hash(i+9)))%h)+h)%h,k=.35+.65*Math.abs(wave(t,1.3+hash(i),i));
  oval(c,px,py,size*(.6+hash(i+3)),size*(.6+hash(i+3)),alpha(color,.55*k));}});
}
export function rain(c:C,t:number,color:string,count=160,slant=.25,speed=900,len=18){
 c.strokeStyle=color;c.lineWidth=1.1;c.beginPath();
 for(let i=0;i<count;i++){const x=(hash(i)*(W+200)+t*speed*slant)%(W+200)-100,y=((hash(i+7)*H+t*speed*(.8+hash(i+2)*.4))%(H+40))-20;
  c.moveTo(x,y);c.lineTo(x-len*slant,y-len);}c.stroke();
}
export function snow(c:C,t:number,count=110,color='#f4f1ff'){
 for(let i=0;i<count;i++){const y=((hash(i+3)*H+t*(14+hash(i)*18))%(H+10))-5,x=(hash(i)*W+18*wave(t,.6+hash(i+5),i)+W)%W,r=.8+hash(i+9)*1.9;
  oval(c,x,y,r,r,alpha(color,.5+.5*hash(i+1)));}
}
/** Ground plane with soft perspective shading. */
export function ground(c:C,y:number,near:string,far:string){c.fillStyle=linear(c,0,y,0,H,[[0,far],[1,near]]);c.fillRect(0,y,W,H-y);}

// ---------- nature ----------
export function grass(c:C,t:number,x0:number,x1:number,y:number,color:string,height=16,density=4,wind=1){
 c.strokeStyle=color;c.lineWidth=1.3;c.beginPath();
 for(let x=x0;x<x1;x+=density){const h=height*(.6+.8*hash(x)),sway=wind*(4*wave(t,1.6,x*.05)+3*noise(t*.5+x*.01));c.moveTo(x,y);c.quadraticCurveTo(x+sway*.4,y-h*.6,x+sway,y-h);}
 c.stroke();
}
/** Branching tree; `grow` 0..1 builds it from the trunk, leaves sway in wind. */
export function tree(c:C,x:number,y:number,s:number,t:number,bark:string,leaf:string,grow=1,seed=3,wind=1){
 const leaves:[number,number,number][]=[];
 const branch=(px:number,py:number,a:number,len:number,depth:number,id:number)=>{
  const k=clamp(grow*6-depth);if(k<=0)return;
  const sway=wind*.03*(5-depth)*wave(t,.9,id);
  const ex=px+Math.cos(a+sway)*len*k,ey=py+Math.sin(a+sway)*len*k;
  stroke(c,bark,Math.max(1,(7-depth)*2.2*s),[px,py,ex,ey]);
  if(depth>=4||k<1){if(depth>=3)leaves.push([ex,ey,id]);return;}
  branch(ex,ey,a-.42-.2*hash(id+seed),len*.74,depth+1,id*2+1);
  branch(ex,ey,a+.38+.2*hash(id+seed+5),len*.72,depth+1,id*2+2);
  if(depth<2)branch(ex,ey,a+.05*(hash(id)-.5),len*.6,depth+1,id*2+3);
 };
 branch(x,y,-Math.PI/2,62*s,0,1);
 const lk=clamp(grow*1.6-.6);
 for(const [lx,ly,id] of leaves){const r=(16+10*hash(id))*s*lk;
  if(r<.5)continue;const dx=3*wave(t,1.3,id);
  oval(c,lx+dx,ly,r*1.25,r,radial(c,lx+dx-r*.4,ly-r*.4,r*.1,r*1.3,[[0,mix(leaf,'#fff6c8',.25)],[1,mix(leaf,'#0c1a10',.35)]]));}
}
export function bird(c:C,x:number,y:number,s:number,t:number,color='#2a2632',phase=0){
 const f=wave(t,9,phase);c.strokeStyle=color;c.lineWidth=2.2*s;c.lineCap='round';c.beginPath();
 c.moveTo(x-14*s,y-6*s*f);c.quadraticCurveTo(x-6*s,y-9*s*f-2*s,x,y);c.quadraticCurveTo(x+6*s,y-9*s*f-2*s,x+14*s,y-6*s*f);c.stroke();
}
export function sheep(c:C,x:number,y:number,s:number,t:number,phase=0,face=1){
 at(c,x,y,s,()=>{
  const b=wave(t,2.2,phase);oval(c,0,4,30,6,'rgba(20,16,20,.25)');
  for(const lx of [-14,-5,8,16])stroke(c,'#3a3036',4,[lx,-4,lx+1.5*b*(lx>0?1:-1),2]);
  oval(c,0,-16,27,16,radial(c,-8,-26,3,32,[[0,'#fbf6ea'],[1,'#c9bfae']]));
  for(let i=0;i<7;i++)oval(c,-20+i*7,-25+3*hash(i+phase),7,6,'#f3ece0');
  oval(c,27,-22+b,9,7,'#3d3338',.2);oval(c,24,-27+b,4,2,'#3d3338',-.5);oval(c,30,-24+b,1.2,1.2,'#eee');
 },0,face<0);
}
/** Flickering flame; `size` scales the whole flame. */
export function flame(c:C,x:number,y:number,size:number,t:number,phase=0){
 const f=1+.12*noise(t*7+phase)+.06*wave(t,23,phase),lean=2.5*noise(t*3+phase);
 glow(c,x,y-size*.8,size*6,'#ffb347',.7);
 blob(c,radial(c,x,y-size*.4,0,size*1.6,[[0,'#fff6c9'],[.45,'#ffc65a'],[1,'rgba(240,90,20,.15)']]),[x-size*.55,y,x-size*.45,y-size*.9,x+lean,y-size*2.1*f,x+size*.45,y-size*.9,x+size*.55,y,x,y+size*.25]);
}
export function smoke(c:C,x:number,y:number,t:number,color='#cfc6cf',count=9,height=120){
 for(let i=0;i<count;i++){const k=cycle(t,5,i/count),px=x+18*noise(t*.4+i)+k*14,py=y-k*height,r=4+k*20;
  oval(c,px,py,r,r*.8,alpha(color,.22*(1-k)));}
}
/** Animated water surface between y0 and the bottom of the canvas. */
export function water(c:C,t:number,y0:number,deep:string,light:string,shine='#fff7da',calm=1){
 c.fillStyle=linear(c,0,y0,0,H,[[0,light],[1,deep]]);c.fillRect(0,y0,W,H-y0);
 for(let r=0;r<16;r++){const y=y0+4+Math.pow(r/16,1.6)*(H-y0),w=40+r*14;
  for(let i=0;i<7;i++){const x=((hash(r*11+i)*W+t*(10+r*2)*(r%2?1:-1)*calm)%W+W)%W;
   stroke(c,alpha(shine,.08+.12*Math.abs(wave(t,1.3,r+i))),1+r*.12,[x-w/2,y+2*wave(t,2,x*.02),x+w/2,y+2*wave(t,2,x*.02+1)]);}}
}

// ---------- people ----------
export type Arm=readonly [number,number];// shoulder angle, elbow bend (radians; 0 = hanging straight down)
export type Pose={
 lean?:number;head?:number;armL?:Arm;armR?:Arm;legL?:number;legR?:number;kneel?:number;sit?:number;
};
export type Look={
 robe:string;skin?:string;hair?:string;beard?:boolean;hood?:string;sash?:string;
 dress?:boolean;child?:boolean;old?:boolean;hat?:string;light?:number;// light: rim light side (-1 left, 1 right)
};
const SKIN='#d9a684';
/** Walking pose for phase p (radians); `stride` 0..1. */
export function walking(p:number,stride=1,carry=false):Pose{
 const s=Math.sin(p);return {lean:.05*stride,legL:.42*s*stride,legR:-.42*s*stride,armL:carry?[-.9,1.4]:[-.35*s*stride,.25],armR:[.35*s*stride,.3]};
}
function limb(c:C,x:number,y:number,a:number,bend:number,upper:number,lower:number,width:number,color:string,hand?:string){
 const ex=x+Math.sin(a)*upper,ey=y+Math.cos(a)*upper;const b=a+bend,hx=ex+Math.sin(b)*lower,hy=ey+Math.cos(b)*lower;
 stroke(c,color,width,[x,y,ex,ey,hx,hy]);
 if(hand){oval(c,hx,hy,width*.42,width*.5,hand,b);}
 return [hx,hy] as const;
}
/** Articulated, shaded figure standing on (x,y) — 1 unit = 1 px at s=1, full height about 190.
 * Returns the world positions of the hands so props can be attached. */
export function person(c:C,x:number,y:number,s:number,look:Look,pose:Pose={},t=0,breath=0,face=1){
 const out={left:[0,0] as [number,number],right:[0,0] as [number,number],head:[0,0] as [number,number]};
 const skin=look.skin??SKIN,k=look.child?.62:1,lean=pose.lean??0,kneel=pose.kneel??0,sit=pose.sit??0;
 const bob=2*wave(t,1.7,breath)*(look.old?.6:1);
 c.save();c.translate(x,y);c.scale(face<0?-s*k:s*k,s*k);
 oval(c,0,2,48,9,'rgba(10,6,12,.28)');
 const hip=-92+kneel*38+sit*40,shoulder=hip-70+bob*.3;
 const robeDark=mix(look.robe,'#0b0910',.45),robeLight=mix(look.robe,'#fff1d6',.28);
 // legs (hidden under long robes but give the hem its motion)
 const legL=pose.legL??0,legR=pose.legR??0;
 const footL:[number,number]=kneel?[-20,0]:sit?[-26+30,0]:[Math.sin(legL)*88,-Math.max(0,Math.sin(legL))*6];
 const footR:[number,number]=kneel?[34,-2]:sit?[30,0]:[Math.sin(legR)*88,-Math.max(0,Math.sin(legR))*6];
 if(!look.dress){
  stroke(c,mix(look.robe,'#1b1620',.65),15,[-9,hip,kneel?-28:footL[0]*.55,kneel?-36:hip+46,footL[0],footL[1]-6]);
  stroke(c,mix(look.robe,'#1b1620',.55),15,[9,hip,kneel?30:footR[0]*.55+4,kneel?-40:hip+46,footR[0],footR[1]-6]);
 }
 oval(c,footL[0]-2,footL[1]-4,12,5,'#241c20');oval(c,footR[0]+4,footR[1]-4,12,5,'#241c20');
 // robe body with soft side light
 c.save();c.rotate(lean);
 const hem=kneel?-18:sit?hip+30:-10+3*wave(t,1.1,breath),flare=look.dress?40:30,sw=4*Math.sin(legL);
 const robeFill=linear(c,-40,0,40,0,(look.light??1)>0?[[0,robeDark],[.6,look.robe],[1,robeLight]]:[[0,robeLight],[.4,look.robe],[1,robeDark]]);
 blob(c,robeFill,[-24,shoulder+4,-30,shoulder+40,-flare+sw,hem,-6+sw,hem+6,flare*.9+sw,hem,30,shoulder+40,24,shoulder+4,0,shoulder-6]);
 // folds
 for(const fx of [-12,4,16])curve(c,alpha('#0b0910',.22),2,fx,shoulder+28,fx+sw*.6,(shoulder+hem)/2,fx*1.3+sw,hem-4);
 if(look.sash)stroke(c,look.sash,6,[-24,hip-6,0,hip-2,26,hip-8]);
 // arms: back arm first
 const sh=shoulder+10,upper=46,lower=42;
 const armL=pose.armL??[.12,.2],armR=pose.armR??[-.12,-.2];
 const hl=limb(c,-21,sh,-armL[0]-.05,-armL[1],upper,lower,13,robeDark,skin);
 // head and neck
 const hx=3+lean*20,hy=shoulder-26+(pose.head??0)*4;
 oval(c,hx-1,shoulder-6,8,10,mix(skin,'#7a4c3a',.25));
 c.save();c.translate(hx,hy);c.rotate(pose.head??0);
 if(look.hood){blob(c,linear(c,-26,0,26,0,[[0,mix(look.hood,'#0b0910',.4)],[1,mix(look.hood,'#fff1d6',.2)]]),[-25,30,-27,-6,-14,-30,6,-32,24,-14,26,30]);}
 oval(c,0,0,17,21,radial(c,6,-6,2,24,[[0,mix(skin,'#ffe9d0',.35)],[1,mix(skin,'#6b3e2c',.25)]]));
 oval(c,13,1,3,4,mix(skin,'#6b3e2c',.2));
 oval(c,9,-3,1.8,2.2,'#2a1d1f');
 stroke(c,alpha('#3b2219',.6),1.6,[7,10,12,9]);
 const hair=look.old?'#d9d4cc':look.hair??'#3b2a24';
 if(!look.hood&&!look.hat){blob(c,hair,[-18,4,-19,-12,-8,-23,8,-22,17,-12,10,-14,-6,-10,-12,4]);}
 if(look.hat){poly(c,look.hat,[-24,-14,24,-14,19,-18,-18,-18]);poly(c,look.hat,[-15,-18,14,-18,12,-38,-13,-38]);}
 if(look.beard)blob(c,look.old?'#e2ddd4':mix(hair,'#000',.1),[-10,6,0,14,10,10,15,4,14,18,4,28,-6,24,-12,14]);
 if(look.dress&&!look.hood)blob(c,hair,[-17,-6,-22,20,-16,34,-10,20]);
 c.restore();
 const hr=limb(c,21,sh,-armR[0]+.05,-armR[1],upper,lower,14,look.robe,skin);
 c.restore();
 const m=c.getTransform();
 const map=(p:readonly [number,number]):[number,number]=>{const ca=Math.cos(lean),sa=Math.sin(lean);const px=p[0]*ca-p[1]*sa,py=p[0]*sa+p[1]*ca;return [m.a*px+m.c*py+m.e,m.b*px+m.d*py+m.f];};
 out.left=map(hl);out.right=map(hr);out.head=map([hx,hy]);
 c.restore();
 // map back from device pixels to canvas units (identity unless the caller scaled the context)
 const base=c.getTransform();if(base.a!==1||base.d!==1){const inv=base.inverse();for(const key of ['left','right','head'] as const){const p=out[key];const q=inv.transformPoint({x:p[0],y:p[1]});out[key]=[q.x,q.y];}}
 return out;
}

/** A shaded hand. `point` 0..1 extends the forefinger; `curl` 0..1 closes the other fingers.
 * Drawn with the wrist at (0,0) and fingers toward +x; use at() to place and rotate it. */
export function hand(c:C,skin=SKIN,point=0,curl=.4,old=false){
 const dark=mix(skin,'#5a3424',.35),light=mix(skin,'#fff0dc',.3);
 c.fillStyle=linear(c,0,-18,0,18,[[0,light],[1,dark]]);
 c.beginPath();c.moveTo(0,-11);c.bezierCurveTo(14,-15,30,-14,38,-9);c.lineTo(40,10);c.bezierCurveTo(28,15,12,15,0,11);c.closePath();c.fill();
 const fingers:[number,number,number][]=[[-7,30,0],[-2,32,1],[3,30,2],[8,24,3]];
 for(const [fy,len,i] of fingers){
  const ext=i===0?lerp(1-curl,1,point):1-curl;const l=len*(.35+.65*ext);
  const bend=(1-ext)*1.3;const mx=38+l*.55*Math.cos(bend*.5),my=fy+l*.55*Math.sin(bend*.5),ex=mx+l*.45*Math.cos(bend),ey=my+l*.45*Math.sin(bend);
  stroke(c,dark,9.5-i*.6,[37,fy,mx,my,ex,ey]);stroke(c,skin,7.5-i*.6,[37,fy-.6,mx,my-.6,ex,ey-.6]);
  oval(c,ex,ey-1.2,2.2,1.6,alpha('#fff4ea',.55),bend);
  if(old)stroke(c,alpha('#6b3e2c',.35),1,[mx-2,my-3,mx+2,my-3]);
 }
 stroke(c,dark,10,[8,-9,18,-20,28,-22]);stroke(c,skin,8,[8,-10,18,-20.5,28,-22.5]);
 if(old)for(let i=0;i<3;i++)stroke(c,alpha('#6b3e2c',.25),1,[8+i*8,-6,14+i*8,4]);
}

/** An arm in a sleeve whose forefinger touches (tx,ty); `angle` is the direction the finger points. */
export function pointAt(c:C,tx:number,ty:number,s:number,angle:number,sleeve:string,skin=SKIN,old=false){
 const ca=Math.cos(angle),sa=Math.sin(angle),wx=tx-(ca*68-sa*-7)*s,wy=ty-(sa*68+ca*-7)*s;
 const bx=wx-ca*170*s,by=wy-sa*170*s;
 stroke(c,mix(sleeve,'#0b0910',.35),34*s,[bx,by,wx-ca*6*s,wy-sa*6*s]);stroke(c,sleeve,28*s,[bx,by-2*s,wx-ca*8*s,wy-sa*8*s-2*s]);
 oval(c,wx-ca*8*s,wy-sa*8*s,15*s,17*s,mix(sleeve,'#fff1d6',.15),angle);
 at(c,wx,wy,s,()=>hand(c,skin,1,.9,old),angle);
}

// ---------- recurring props ----------
/** The cross, with optional warm light behind it. */
export function cross(c:C,x:number,y:number,s:number,t:number,lit=1,color='#2a1c1c'){
 if(lit>0){glow(c,x,y-110*s,260*s,'#ffd38a',lit);rays(c,x,y-120*s,'#ffe3a8',t,9,TAU*.9,420*s,lit*.8);}
 at(c,x,y,s,()=>{
  poly(c,linear(c,-10,0,10,0,[[0,mix(color,'#000',.3)],[.6,color],[1,mix(color,'#c08a5c',.35)]]),[-8,0,8,0,7,-200,-7,-200]);
  poly(c,linear(c,0,-160,0,-140,[[0,mix(color,'#c08a5c',.3)],[1,color]]),[-62,-162,62,-162,60,-146,-60,-146]);
 });
}
/** The "Christ-cross Row" hornbook; `lit` lines 0..5 glow: Gift, Plan, Persons, Deliverance, Possession. */
export function hornbook(c:C,x:number,y:number,s:number,t:number,lit:number,pulse=0){
 at(c,x,y,s,()=>{
  oval(c,6,8,92,14,'rgba(0,0,0,.3)');
  poly(c,linear(c,-80,-120,80,100,[[0,'#8b5a35'],[1,'#4b2c1c']]),[-78,-118,78,-118,80,92,-80,92]);
  poly(c,'#5c3720',[-16,92,16,92,12,150,-12,150]);
  poly(c,linear(c,0,-110,0,84,[[0,'#f6e7c4'],[1,'#e3cc9d']]),[-66,-108,66,-108,68,82,-68,82]);
  // the cross at the head of the row
  poly(c,'#7a2a22',[-5,-102,5,-102,5,-76,-5,-76]);poly(c,'#7a2a22',[-14,-94,14,-94,14,-86,-14,-86]);
  for(let i=0;i<5;i++){
   const y0=-62+i*28,on=clamp(lit-i),newest=on>0&&lit-i<1.2?pulse:0;
   if(on>0)glowing(c,()=>{oval(c,0,y0,72,13,alpha('#ffd27a',.35*on+.25*newest*Math.abs(wave(t,2))),0);});
   const row=['ABCDEFGHI','KLMNOPQRS','TUVWXYZ&a','abcdefghi','IN THE NAME'][i]??'';
   c.font='bold 17px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillStyle=alpha(on>0?'#4a2208':'#7c6a55',.9);
   for(let j=0;j<row.length;j++)c.fillText(row[j]??'',-54+j*(108/Math.max(1,row.length-1)),y0+1);
  }
  // horn cover sheen
  glowing(c,()=>{c.fillStyle=linear(c,-70,-110,70,80,[[0,'rgba(255,255,255,.0)'],[.5+.1*wave(t,.4),'rgba(255,250,230,.16)'],[1,'rgba(255,255,255,0)']]);c.fillRect(-68,-108,136,190);});
 });
}
/** Final soft polish: warm grade and vignette so every scene shares one look. */
export function finish(c:C,warm='#ffcf9a',strength=.08){
 c.save();c.globalCompositeOperation='soft-light';c.fillStyle=alpha(warm,strength*3);c.fillRect(0,0,W,H);c.restore();vignette(c,.5);
}

/** One scene painter: `t` is the audio clock, `e` the seconds since this picture appeared. */
export type ScenePainter=(c:C,t:number,e:number)=>void;
