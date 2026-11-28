// Immeasurable Love scenes D: the plan of salvation in pictures — the bridge of faith, the substitute, the ledger,
// the scales, Adam's sin, the altar, the crutches, the stony heart, the open door and the leper.
import {W,H,TAU,clamp,lerp,ease,wave,hash,noise,cycle,after,mix,alpha,poly,blob,stroke,curve,oval,linear,radial,glowing,at,
 sky,glow,orb,rays,cloud,haze,ridge,motes,ground,grass,tree,bird,flame,smoke,person,walking,hand,pointAt,finish} from './love-kit';
import type {C,Look,Pose,ScenePainter} from './love-kit';

const hearer:Look={robe:'#4b5a73',old:true,beard:true,sash:'#8a6a45'};
const christ:Look={robe:'#f3eee2',sash:'#c9a25a',hair:'#4a3426',beard:true};
const OLD_SKIN='#dcae8c';

/** Hex colour blend (Look colours must stay hex because the kit re-parses them). */
function hexMix(a:string,b:string,k:number){
 const p=(h:string)=>{const n=parseInt(h.replace('#',''),16);return [n>>16&255,n>>8&255,n&255] as const;};
 const x=p(a),y=p(b),f=(i:0|1|2)=>Math.round(lerp(x[i],y[i],clamp(k))).toString(16).padStart(2,'0');
 return `#${f(0)}${f(1)}${f(2)}`;
}
/** Soft rising smoke or mist made of a few large gradient puffs. */
function softPuffs(c:C,t:number,x:number,y:number,spread:number,height:number,color:string,count:number,period:number,strength=.3,size=40,seed=0){
 for(let i=0;i<count;i++){const k=cycle(t,period,hash(i+seed)),px=x+(hash(i+seed+5)-.5)*spread+30*noise(t*.2+i+seed)+k*30*noise(i+seed),py=y-k*height,r=size*(.6+1.2*k);
  const a=strength*Math.sin(Math.PI*k);if(a<.01)continue;
  c.fillStyle=radial(c,px,py,0,r,[[0,alpha(color,a)],[.6,alpha(color,a*.45)],[1,alpha(color,0)]]);c.fillRect(px-r,py-r,r*2,r*2);}
}

/** Light that washes over a head so the face is not detailed. */
function radiance(c:C,x:number,y:number,r:number,k:number,t:number){
 if(k<=0)return;
 glow(c,x,y,r*5,'#fff0c8',.7*k);
 glowing(c,()=>{oval(c,x,y,r*(1.05+.05*wave(t,1.3)),r*1.2,radial(c,x,y,0,r*1.25,[[0,alpha('#fffaf0',.95*k)],[.55,alpha('#ffeec4',.7*k)],[1,alpha('#ffe2a0',0)]]));});
}
/** Smooth heart outline centred on (x,y) with half-width about r. */
function heartPath(c:C,x:number,y:number,r:number){
 c.beginPath();c.moveTo(x,y+r);
 c.bezierCurveTo(x-r*1.45,y+r*.05,x-r*1.0,y-r*1.15,x,y-r*.42);
 c.bezierCurveTo(x+r*1.0,y-r*1.15,x+r*1.45,y+r*.05,x,y+r);c.closePath();
}
/** White dove facing +x; wings flap with t. */
function dove(c:C,x:number,y:number,s:number,t:number,phase=0,face=1){
 at(c,x,y,s,()=>{
  const f=wave(t,7.5,phase),g=wave(t,7.5,phase+.5);
  blob(c,'#c9d0dc',[2,-2,-6,-6-26*f,-22,-8-30*f,-12,-2]);
  blob(c,radial(c,4,-4,1,22,[[0,'#ffffff'],[1,'#cfd6e2']]),[-26,0,-18,-6,0,-7,16,-8,22,-3,16,5,0,7,-18,4]);
  poly(c,'#e4e8ef',[-18,-2,-36,-8,-38,4,-18,3]);
  oval(c,20,-8,7,6,'#ffffff');poly(c,'#e0a06a',[26,-9,32,-7,26,-6]);oval(c,22,-10,1.3,1.3,'#202028');
  blob(c,linear(c,0,-40,0,6,[[0,'#ffffff'],[1,'#d7dde8']]),[4,-4,-2,-8-34*g,-20,-12-38*g,-30,-6-26*g,-14,0]);
 },0,face<0);
}
/** A stone wall face with courses of blocks, lit from `lx`. */
function masonry(c:C,x0:number,y0:number,x1:number,y1:number,base:string,lx:number,ly:number,light:string,k=1){
 c.fillStyle=base;c.fillRect(x0,y0,x1-x0,y1-y0);
 for(let r=0,y=y0;y<y1;r++,y+=26){for(let i=-1,x=x0+(r%2)*34;x<x1;i++,x+=68){
  const d=Math.hypot(x+34-lx,y+13-ly),lit=clamp(1-d/420)*k;
  poly(c,mix(hexMix(base,'#000000',.15*hash(r*31+i)),light,.55*lit),[x+2,y+2,x+66,y+2,x+66,y+24,x+2,y+24]);
  stroke(c,alpha('#000000',.25),1.2,[x+2,y+24,x+66,y+24,x+66,y+2]);
 }}
}

/** Angular lit and shadowed rock facets clipped to a cliff outline. */
function rockFaces(c:C,outline:readonly number[],x0:number,y0:number,lit:string,dark:string,seed:number){
 c.save();c.beginPath();c.moveTo(outline[0]??0,outline[1]??0);for(let i=2;i<outline.length;i+=2)c.lineTo(outline[i]??0,outline[i+1]??0);c.closePath();c.clip();
 for(let r=0;r<4;r++)for(let i=0;i<12;i++){const x=x0-10+i*27+10*hash(seed+r*9+i),y=y0+r*48+20*hash(seed+r+i*3)-10,w=14+18*hash(seed*2+i+r),h=50+40*hash(seed+i*5+r);
  const k=hash(seed*7+r*13+i);
  poly(c,k>.5?alpha(lit,.08+.1*k):alpha(dark,.12+.18*k),[x,y,x+w*.7,y-h*.1,x+w,y+h*.4,x+w*.8,y+h,x+w*.15,y+h*.9]);
  stroke(c,alpha(dark,.28),1.1,[x+w*.15,y+h*.9,x,y,x+w*.7,y-h*.1]);
  stroke(c,alpha(lit,.12),1,[x+w*.7,y-h*.1,x+w,y+h*.4]);}
 c.restore();
}

// ---------- 20 · bridge: faith, however slender, saves the soul ----------
const bridge:ScenePainter=(c,t,e)=>{
 c.fillStyle=linear(c,0,0,W,0,[[0,'#232846'],[.5,'#8a6c86'],[1,'#ffd29a']]);c.fillRect(0,0,W,H);
 c.fillStyle=linear(c,0,0,0,H,[[0,alpha('#111530',.55)],[.6,alpha('#111530',0)]]);c.fillRect(0,0,W,H);
 const sx=840,sy=112;
 orb(c,sx,sy,26,'#ffeab8','#ffb35c',t);
 c.save();c.translate(sx,sy);c.rotate(.5);rays(c,0,0,'#ffe3a8',t,10,1.5,950,1.1);c.restore();
 cloud(c,560,70,.7,'#e8b6a6','#7a5a78',t,5,4);
 ridge(c,235,60,210,7,alpha('#5f4f72',.9));
 haze(c,238,90,'#ffcfa8',t,.32);
 ridge(c,268,30,130,9,'#47395a');
 // inside the chasm: receding walls falling into darkness
 c.fillStyle=linear(c,0,262,0,H,[[0,'#6f5872'],[.45,'#2b2238'],[1,'#07060c']]);c.fillRect(230,262,500,H-262);
 blob(c,linear(c,0,270,0,H,[[0,'#5a4662'],[1,'#0a0810']]),[250,270,360,300,330,380,370,H,240,H]);
 blob(c,linear(c,0,270,0,H,[[0,'#a07a6c'],[1,'#120c12']]),[720,268,610,300,640,390,600,H,730,H]);
 // mist rising out of the depth (behind the bridge)
 c.save();c.scale(1,.55);softPuffs(c,t,480,(H+40)/.55,380,300/.55,'#f6e6e0',12,10,.42,70,1);c.restore();
 // near cliff in shadow, far cliff in sunlight
 const near=[0,300,120,296,232,302,262,307,280,338,262,382,286,430,268,H,0,H];
 poly(c,linear(c,0,300,300,H,[[0,'#3e3550'],[1,'#17131f']]),near);
 rockFaces(c,near,0,300,'#a898c8','#05040a',7);
 stroke(c,alpha('#b8a0c8',.5),2,[0,300,120,296,232,302,262,307]);
 const far=[W,286,820,283,730,289,702,295,688,332,708,372,690,420,704,H,W,H];
 poly(c,linear(c,680,280,W,H,[[0,'#c07a4c'],[.35,'#8a5a40'],[1,'#3a2420']]),far);
 rockFaces(c,far,690,290,'#ffd9a0','#2a1410',3);
 stroke(c,alpha('#ffd79a',.85),3,[702,294,730,288,820,282,W,285]);
 grass(c,t,700,W,288,'#b7a050',10,4,.8);grass(c,t,0,262,302,'#2f3a2a',10,5,.6);
 glow(c,790,280,260,'#ffd08a',.55+.08*wave(t,.6));
 // the hearer's progress
 const A:[number,number]=[258,307],B:[number,number]=[704,295];
 const p=clamp((e-3.6)/15),on=e>3.6&&e<18.6,pp=p-.025*Math.sin(p*TAU*3);
 const arrived=after(e,18.6,.6),settle=Math.exp(-Math.max(0,e-18.6)*.6);
 const load=on?18*Math.sin(Math.PI*pp):0;
 const vib=(on?2.6:3*settle)*wave(t,10.5)+1.2*wave(t,1.3);
 const deflect=(u:number)=>{if(!on)return 0;const d=u<pp?1-((pp-u)/Math.max(pp,.02))**2:1-((u-pp)/Math.max(1-pp,.02))**2;return load*Math.max(0,d);};
 const py=(u:number)=>lerp(A[1],B[1],u)+12*Math.sin(Math.PI*u)+deflect(u)+vib*Math.sin(Math.PI*u);
 const px=(u:number)=>lerp(A[0],B[0],u);
 const ropeY=(u:number,top:number)=>lerp(A[1]-top,B[1]-top,u)+26*Math.sin(Math.PI*u)+.6*(deflect(u)+vib*Math.sin(Math.PI*u));
 // far rope and posts
 for(const [x,y] of [A,B])stroke(c,'#3a2a20',6,[x-6,y-6,x-6,y-52]);
 c.strokeStyle='#6b5038';c.lineWidth=2;c.beginPath();for(let i=0;i<=30;i++){const u=i/30;c.lineTo(px(u)-6,ropeY(u,52)-6);}c.stroke();
 // the plank: lit top surface and dark front edge, board by board
 const N=34;
 for(let i=0;i<N;i++){const u0=i/N+.003,u1=(i+1)/N-.003,x0=px(u0),x1=px(u1),y0=py(u0),y1=py(u1);
  poly(c,mix('#c49a6a','#ffd9a0',clamp((x0-300)/500)*.5),[x0-3,y0-7,x1-3,y1-7,x1,y1,x0,y0]);
  poly(c,mix('#5a3c26','#8a5c38',clamp((x0-300)/500)),[x0,y0,x1,y1,x1,y1+6,x0,y0+6]);}
 // the hearer: trembling at the edge, stepping on, crossing, then standing in the sunlight
 let hx:number,hy:number,pose:Pose;
 const tremble=1-.8*after(e,6,12),jit=.05*tremble*noise(t*13);
 if(e<=3.6){const k=after(e,1.6,2);hx=lerp(196,A[0]-4,k);hy=300+5*k;
  pose={...walking(e*3,k>0&&k<1?.45:0),lean:.12+jit,head:.38,armL:[-.9+.2*noise(t*7),.5],armR:[-.6,.7]};}
 else if(on){hx=px(pp);hy=py(pp);
  pose={...walking(e*2.4,.5),lean:.06+jit,head:.25-.3*pp,armL:[-1.1+.35*noise(t*5),.4],armR:[-.45,.9]};}
 else{const k=after(e,18.6,2.4);hx=lerp(B[0],782,k);hy=lerp(B[1],284,k);const lift=after(e,21,3)*(.92+.08*wave(t,.9));
  pose={...walking(e*2.6,k<1?.6:0),lean:-.04*lift,head:-.3*lift,armL:[lerp(-.4,-2.5,lift),lerp(.4,.2,lift)],armR:[lerp(-.3,-2.2,lift),lerp(.4,.1,lift)]};}
 person(c,hx,hy,.74,hearer,pose,t,1);
 if(arrived>0)glow(c,hx,hy-70,140,'#ffe2a0',.5*arrived);
 // near rope with its hanger cords
 c.strokeStyle='#8a6a48';c.lineWidth=2.4;c.beginPath();for(let i=0;i<=30;i++){const u=i/30;c.lineTo(px(u)+4,ropeY(u,46));}c.stroke();
 for(let i=1;i<N;i+=3){const u=i/N;stroke(c,alpha('#8a6a48',.8),1.2,[px(u)+4,ropeY(u,46),px(u)+2,py(u)]);}
 for(const [x,y] of [A,B])stroke(c,'#4a3424',7,[x+4,y+4,x+4,y-48]);
 // mist in front and swallows in the gorge
 c.save();c.scale(1,.5);softPuffs(c,t,480,(H+60)/.5,420,170/.5,'#f3e4dc',6,14,.22,90,40);c.restore();
 for(let i=0;i<4;i++)bird(c,480+170*Math.cos(t*.45+i*1.6),390+28*Math.sin(t*.9+i*2),.55,t,'#1c1826',i);
 motes(c,t,560,120,400,260,'#ffe8b8',30,1.5,6);
 finish(c,'#ffcf9a',.09);
};

// ---------- 21 · substitute: to stand in the room and stead of guilty men ----------
const substitute:ScenePainter=(c,t,e)=>{
 const arrive=after(e,1.2,5.2),stand=after(e,6.2,1.4);
 const P=2.4,n=Math.floor(e/P),ph=(e%P)/P,flash=e>.6?Math.max(0,1-ph/.14):0;
 const struck=stand>.8,hit=struck?Math.exp(-ph*7):0;
 sky(c,'#06070e','#1b1b2e','#3a3346');
 glow(c,860,240,460,'#ffcf8a',.2+.5*stand+.08*wave(t,.5));
 glowing(c,()=>{c.fillStyle=alpha('#b9c2ff',.16*flash);c.fillRect(0,0,W,H);});
 cloud(c,140,70,1.7,'#2d2e45','#08080f',t,3,6);cloud(c,470,34,1.5,'#34354c','#08080f',t,7,8);cloud(c,260,130,1.1,'#25263a','#08080f',t,9,5);
 cloud(c,780,60,1.0,'#5a4a5a','#1a1420',t,11,4);
 c.fillStyle=linear(c,0,0,0,220,[[0,alpha('#06070e',.55)],[.6,alpha('#1b1b2e',.35)],[1,alpha('#1b1b2e',0)]]);c.fillRect(0,0,W,220);
 for(let i=0;i<4;i++){const k=cycle(t,3.7,hash(i+50));if(k<.08)glow(c,100+220*i+40*hash(i),70+30*hash(i+2),140,'#c8ccff',(1-k/.08)*.7);}
 ridge(c,338,36,160,6,'#15131e');haze(c,340,90,'#6a6080',t,.22);
 ground(c,362,'#0e0c14','#262230');
 // the sheltered wedge behind the Substitute
 const shelter=[372,206,522,186,690,470,520,470];
 if(stand>0)glow(c,580,380,230,'#ffdca0',.55*stand);
 c.save();
 if(stand>.5){c.beginPath();c.rect(0,0,W,H);c.moveTo(shelter[0]??0,shelter[1]??0);for(let i=2;i<shelter.length;i+=2)c.lineTo(shelter[i]??0,shelter[i+1]??0);c.closePath();c.clip('evenodd');}
 c.strokeStyle=alpha('#aab4d8',.32);
 // driving rain and splashes
 c.lineWidth=1.2;c.beginPath();
 for(let i=0;i<230;i++){const x=(hash(i)*(W+300)+t*560)%(W+300)-200,y=((hash(i+7)*H+t*1000*(.8+hash(i+2)*.4))%(H+40))-20;c.moveTo(x,y);c.lineTo(x-13,y-24);}c.stroke();
 for(let i=0;i<34;i++){const k=cycle(t,.7,hash(i+3)),x=hash(i+9)*W,y=372+hash(i+12)*100;oval(c,x,y,3+10*k,1.5+3*k,alpha('#c8d0f0',.35*(1-k)));}
 c.restore();
 // the guilty man (the hearer) cowers, then is sheltered and looks up
 const calm=after(e,9,9),cower=1-calm;
 const man=person(c,612,456,.84,hearer,{kneel:1,lean:.42*cower+.06,head:.5*cower-.32*calm,
  armR:[lerp(-2.9,-1.15,calm),lerp(1.7,1.25,calm)],armL:[lerp(-2.7,-1.0,calm),lerp(1.85,1.35,calm)]},t,2,-1);
 if(stand>0)glow(c,man.head[0],man.head[1]+30,120,'#ffe0a0',.35*stand*calm+.15*stand);
 // the radiant Substitute walks in and lifts his arms into the storm
 const cx=lerp(1010,446,arrive),brace=-.05*hit;
 const cp:Pose=arrive<1?{...walking(e*3.2,1),lean:.04}:{lean:.08+brace,head:-.18,legL:.2,legR:-.26,
  armR:[lerp(-.3,-2.25,stand),lerp(.3,.15,stand)],armL:[lerp(.2,-1.95,stand),lerp(.3,.25,stand)]};
 glow(c,cx,330,200,'#ffe7b0',.45+.5*hit*stand);
 const me=person(c,cx,450,.98,christ,cp,t,0,-1);
 radiance(c,me.head[0],me.head[1],20,.95,t);
 // lightning: before he comes it strikes beside the man; afterwards it breaks on the Substitute
 if(e>.6&&ph<.22){const fade=1-ph/.22,src=[110+260*hash(n*3+1),0] as const;
  const tgt:readonly [number,number]=struck?(n%2?me.left:me.right):[520+50*hash(n*5),452];
  const pts:number[]=[];for(let i=0;i<=9;i++){const k=i/9;pts.push(lerp(src[0],tgt[0],k)+(i>0&&i<9?(hash(n*17+i)-.5)*70:0),lerp(src[1],tgt[1],k));}
  glowing(c,()=>{stroke(c,alpha('#9aa8ff',.35*fade),10,pts);stroke(c,alpha('#f4f2ff',.95*fade),2.6,pts);});
  if(!struck)glow(c,tgt[0],tgt[1],90,'#c8d0ff',fade);}
 if(struck){const imp=n%2?me.left:me.right,k=ph;
  glowing(c,()=>{
   c.strokeStyle=alpha('#ffe7b0',.6*(1-k));c.lineWidth=3*(1-k)+.5;c.beginPath();c.arc(imp[0],imp[1],10+120*ease(k),0,TAU);c.stroke();
   for(let i=0;i<22;i++){const a=-Math.PI*.95+Math.PI*.9*hash(n*29+i)-.4,v=60+160*hash(i+n),x=imp[0]+Math.cos(a)*v*k,y=imp[1]+Math.sin(a)*v*k+140*k*k;
    oval(c,x,y,2.4*(1-k)+.4,2.4*(1-k)+.4,alpha('#ffe6a8',.9*(1-k)));}});
  glow(c,imp[0],imp[1],140,'#ffe0a0',1.2*hit);}
 motes(c,t,500,140,260,320,'#ffe8b8',22*stand|0,1.5,5);
 finish(c,'#ffcf9a',.06);
};

// ---------- 22 · ledger: not imputing their trespasses unto them ----------
type Quad=readonly [number,number,number,number,number,number,number,number];
/** Point on a page quad: spine-top, outer-top, outer-bottom, spine-bottom; u across from the spine, v down. */
function qp(q:Quad,u:number,v:number):[number,number]{
 const tx=lerp(q[0],q[2],u),ty=lerp(q[1],q[3],u),bx=lerp(q[6],q[4],u),by=lerp(q[7],q[5],u);return [lerp(tx,bx,v),lerp(ty,by,v)];
}
function inkLine(c:C,q:Quad,v:number,u0:number,u1:number,seed:number,color:string,width:number){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();
 let u=u0,i=0;while(u<u1){const end=Math.min(u1,u+.05+.11*hash(seed*7+i));
  for(let j=0;j<=7;j++){const uu=lerp(u,end,j/7),[x,y]=qp(q,uu,v+.011*Math.sin(j*2.3+seed+i*1.7));if(j===0)c.moveTo(x,y);else c.lineTo(x,y);}
  u=end+.03;i++;}
 c.stroke();
}
const ledger:ScenePainter=(c,t,e)=>{
 const fl=.85+.1*noise(t*6)+.05*wave(t,17);
 c.fillStyle=radial(c,170,300,20,820,[[0,'#6b4630'],[.45,'#2c1c1c'],[1,'#0b080c']]);c.fillRect(0,0,W,H);
 // shelves of other books in the gloom
 for(let r=0;r<2;r++){stroke(c,'#2a1a16',6,[600,90+r*90,W,90+r*90]);
  for(let i=0;i<14;i++){const x=610+i*25+6*hash(i+r*20),h=50+24*hash(i+r*9);poly(c,mix('#3a2420','#5a2a24',hash(i*3+r)),[x,86+r*90,x+20,86+r*90,x+20,86+r*90-h,x,86+r*90-h]);}}
 const crossOn=after(e,7.6,3);
 // the desk
 poly(c,linear(c,0,250,0,440,[[0,'#3a2418'],[1,'#7a4a2c']]),[0,262,W,262,W,446,0,446]);
 poly(c,linear(c,0,446,0,H,[[0,'#4a2c1c'],[1,'#1c100c']]),[0,446,W,446,W,H,0,H]);
 // the candle and its light
 glow(c,140,250,360*fl,'#ffbf6a',.8*fl);
 poly(c,linear(c,124,0,156,0,[[0,'#cdbf9c'],[.5,'#fff7e2'],[1,'#c2b08c']]),[128,330,152,330,152,236,128,236]);
 oval(c,140,334,40,10,'#6a4a22');oval(c,140,330,24,6,'#a07a3a');
 stroke(c,'#2a2020',1.5,[140,236,140,228]);flame(c,140,226,11,t,1);
 // ink well and quill
 oval(c,820,380,30,9,'#140c0c');poly(c,'#1a1214',[796,380,844,380,838,352,802,352]);oval(c,820,352,18,5,'#050405');
 at(c,822,350,1,()=>{stroke(c,'#e9e1cf',2,[0,0,52,-110]);blob(c,alpha('#f2ebdc',.92),[10,-30,34,-76,58,-122,48,-80,26,-40]);},.06*wave(t,.7)+.03*noise(t*.9));
 // the ledger: leather boards, page stacks
 const S=470,L:Quad=[S,176,262,164,226,412,S,424],R:Quad=[S,176,678,164,714,412,S,424];
 oval(c,S,436,290,18,'rgba(0,0,0,.45)');
 poly(c,'#3a1712',[S,170,252,156,214,420,S,436,726,420,688,156]);
 for(let i=0;i<5;i++){poly(c,mix('#d8c49a','#b39a6c',i/5),[S,180-i,262-i*2,166+i*1.5,226-i*2,414+i*1.5,S,426+i*.5]);
  poly(c,mix('#d8c49a','#b39a6c',i/5),[S,180-i,678+i*2,166+i*1.5,714+i*2,414+i*1.5,S,426+i*.5]);}
 const page=(q:Quad,shade:number)=>{c.fillStyle=linear(c,q[2],0,q[0],0,[[0,mix('#efe0bc','#3a2a1c',shade)],[.85,mix('#f6ead0','#3a2a1c',shade)],[1,mix('#cbb48a','#3a2a1c',shade)]]);
  c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo((q[0]+q[2])/2,q[3]-8,q[2],q[3]);c.lineTo(q[4],q[5]);c.quadraticCurveTo((q[4]+q[6])/2,q[5]+6,q[6],q[7]);c.closePath();c.fill();};
 const charges=(q:Quad,seed:number,fade:(i:number)=>number,lines=13)=>{
  for(let i=0;i<lines;i++){const k=fade(i);if(k>=1)continue;const v=.1+i*.062;
   inkLine(c,q,v,.14,.62+.12*hash(seed+i),seed*13+i,alpha('#2a1810',.82*(1-k)),1.7);
   inkLine(c,q,v,.74,.88,seed*5+i,alpha('#8a1c14',.85*(1-k)),1.8);
   if(k>0)glowing(c,()=>{const [x0,y0]=qp(q,.12,v),[x1,y1]=qp(q,.9,v);stroke(c,alpha('#ffd98a',.7*Math.sin(Math.PI*k)),6,[x0,y0,x1,y1]);});}
  const [ax,ay]=qp(q,.12,.07),[bx,by]=qp(q,.9,.07);stroke(c,alpha('#6a3a22',.5),1,[ax,ay,bx,by]);
  const [mx,my]=qp(q,.7,.06),[nx,ny]=qp(q,.7,.9);stroke(c,alpha('#8a1c14',.3),1,[mx,my,nx,ny]);
 };
 const fadeOf=(i:number)=>after(e,13+i*2.3,1.8);
 page(L,0);charges(L,1,fadeOf);
 page(R,0);
 if(crossOn<=0)charges(R,9,()=>0);
 // the cross of light on the facing page
 if(crossOn>0){const [cx,cy]=qp(R,.48,.46),pulse=.85+.15*wave(t,1.1);
  c.save();c.translate(cx,cy);c.rotate(Math.PI);rays(c,0,0,'#ffe9b8',t,9,1.3,330,crossOn*pulse);c.restore();
  glow(c,cx,cy,170,'#ffd98a',.7*crossOn*pulse);
  glowing(c,()=>{c.fillStyle=alpha('#ffc860',.3*crossOn);c.fillRect(cx-13,cy-99,26,184);c.fillRect(cx-62,cy-56,124,25);});
  c.fillStyle=alpha('#fff8e2',crossOn);c.fillRect(cx-6,cy-92,12,170);c.fillRect(cx-54,cy-49,108,11);
  c.fillStyle=alpha('#e8a840',.5*crossOn);c.fillRect(cx+2,cy-92,4,170);c.fillRect(cx-54,cy-41,108,3);}
 // pages turning on their own toward the cross
 for(let k=0;k<4;k++){const s0=.8+k*1.9,a=after(e,s0,1.7);if(a<=0||a>=1)continue;const th=a*Math.PI,cs=Math.cos(th),lift=Math.sin(th);
  const q:Quad=[S,176,S+208*cs,164-58*lift,S+244*cs,412-24*lift,S,424];
  c.fillStyle=linear(c,S-240,0,S+240,0,[[0,'#d6c29a'],[.5,mix('#f6ead0','#8a7350',lift*.5)],[1,'#e8d8b4']]);
  c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo((q[0]+q[2])/2,q[3]-14*lift,q[2],q[3]);c.lineTo(q[4],q[5]);c.lineTo(q[6],q[7]);c.closePath();c.fill();
  stroke(c,alpha('#6a5030',.4),1,[q[2],q[3],q[4],q[5]]);
  if(Math.abs(cs)>.25)charges(q,20+k,()=>0,9);}
 // the riffle of the remaining page edges in the draught
 for(let i=0;i<3;i++){const r=Math.max(0,noise(t*.8+i*3))*.35;stroke(c,alpha('#f8eed8',.6),1.2,[S+2,176,S+200*Math.cos(r*.4),164-10*r,S+238*Math.cos(r*.4),412-6*r]);}
 // little lights from each cleared charge drift into the cross
 if(crossOn>0){const [cx,cy]=qp(R,.48,.42);glowing(c,()=>{for(let i=0;i<13;i++){const s0=13+i*2.3,k=clamp((e-s0)/2.4);if(k<=0||k>=1)continue;
  const [x0,y0]=qp(L,.5,.1+i*.062),x=lerp(x0,cx,ease(k)),y=lerp(y0,cy,ease(k))-70*Math.sin(Math.PI*k);
  oval(c,x,y,5,5,alpha('#fff0c0',.9*Math.sin(Math.PI*k)));glow(c,x,y,24,'#ffd98a',.6*Math.sin(Math.PI*k));}});}
 // the hearer's old hand follows the charges line by line as they fade
 const cur=clamp(Math.floor((e-13)/2.3),0,12),done=after(e,44,3),lk=e<13?0:clamp((e-13-cur*2.3)/2.3);
 const [fx0,fy0]=qp(L,lerp(.2,.8,lk),.1+cur*.062);const [gx,gy]=qp(R,.3,.75);
 const fx=lerp(fx0,gx,done)+2*noise(t*9)*(1-done),fy=lerp(fy0,gy,done)+1.5*noise(t*8+3)*(1-done);
 pointAt(c,fx,fy,.88,lerp(-.75,-.55,done),hearer.robe,OLD_SKIN,true);
 motes(c,t,180,60,600,360,'#ffe8b8',36,1.4,4);
 glow(c,140,250,300,'#ff9f4a',.18*fl);
 finish(c,'#ffc98a',.08);
};

// ---------- 23 · scales: mercy sustained by justice ----------
function chainLine(c:C,x0:number,y0:number,x1:number,y1:number){
 stroke(c,'#5a4a30',1.6,[x0,y0,x1,y1]);
 for(let i=1;i<9;i++){const k=i/9;oval(c,lerp(x0,x1,k),lerp(y0,y1,k),2.2,3.2,'#c9a85e',Math.atan2(x1-x0,y0-y1));}
}
const scales:ScenePainter=(c,t,e)=>{
 const decay=Math.exp(-e/3.2),w=1.8,th=.34*decay*Math.cos(e*w)+.012*wave(t,.7);
 const dth=-.34*decay*(w*Math.sin(e*w)+Math.cos(e*w)/3.2);
 const level=after(e,7.5,3.5);
 sky(c,'#1a2044','#7a6a90','#f2c48e',420);
 cloud(c,160,90,1.2,'#a88aa0','#3a3050',t,4,4);cloud(c,760,70,1,'#c6a0a0','#3a3050',t,6,5);
 glow(c,480,150,460,'#ffe0a0',.35+.6*level);
 rays(c,480,155,'#ffe9b8',t,16,TAU*.98,560,.25+.9*level);
 ridge(c,330,40,200,3,alpha('#5a4a6e',.9));haze(c,336,80,'#ffd0a8',t,.3);
 ridge(c,372,28,140,5,'#3a3048');
 ground(c,400,'#1c1620','#3a2e3a');
 // stone steps
 for(let i=0;i<3;i++){const y=400+i*22,wd=170+i*70;poly(c,linear(c,0,y,0,y+22,[[0,mix('#b8a68a','#ffe2b0',level*.3)],[1,'#5a4c44']]),[480-wd,y,480+wd,y,480+wd+8,y+22,480-wd-8,y+22]);}
 // the upright of the cross
 poly(c,linear(c,466,0,494,0,[[0,'#3a2418'],[.55,'#7a4a2c'],[1,'#a8744a']]),[468,402,492,402,490,92,470,92]);
 const hearerX=100;
 // the dove (behind the cross while on the far side of its circle)
 const rise=after(e,9.5,3.5),phi=-Math.PI/2+Math.max(0,e-13)*.7;
 const dpos=():[number,number,number,number]=>{
  if(e<13){const y=lerp(150,58,rise);return [480+14*Math.sin(e*3),y,.75+.15*rise,1];}
  return [480+250*Math.cos(phi),100+52*Math.sin(phi),.8+.28*Math.sin(phi),-Math.sin(phi)>0?1:-1];};
 const [dx,dy,ds,df]=dpos(),behind=e>=13&&Math.sin(phi)<0;
 if(e>9.5&&behind){glow(c,dx,dy,70,'#ffffff',.5);dove(c,dx,dy,ds*1.35,t,0,df);}
 // the beam pivots on the cross; when level the cross is complete
 const ends:[number,number][]=[[-1,0],[1,0]].map(([s])=>[480+(s??0)*230*Math.cos(th),155+(s??0)*230*Math.sin(th)]);
 at(c,480,155,1,()=>{
  poly(c,linear(c,0,-10,0,10,[[0,'#a8744a'],[.5,'#7a4a2c'],[1,'#3a2418']]),[-236,-10,236,-10,236,10,-236,10]);
  for(const s of [-1,1])oval(c,s*236,0,8,12,'#c9a85e');
 },th);
 oval(c,480,155,13,13,radial(c,476,151,1,13,[[0,'#ffe7a0'],[1,'#8a6420']]));
 if(level>0)glowing(c,()=>{c.fillStyle=alpha('#ffe9b8',.35*level*(.8+.2*wave(t,1.2)));c.fillRect(474,92,12,310);c.fillRect(244,151,472,8);});
 const psi=-dth*.4+.025*wave(t,1.15);
 ends.forEach(([ex,ey],j)=>{
  const sway=psi+(j?.01:-.01)*wave(t,1.6),len=150,px=ex+Math.sin(sway)*len,py=ey+Math.cos(sway)*len;
  chainLine(c,ex,ey+6,px-56,py);chainLine(c,ex,ey+6,px+56,py);
  at(c,px,py,1,()=>{
   if(j===0){for(let i=0;i<6;i++)blob(c,radial(c,-8,-14,2,30,[[0,'#5a5060'],[1,'#141018']]),[-40+i*13,0,-46+i*13,-14-10*hash(i),-30+i*13,-24-8*hash(i+2),-22+i*13,-6]);}
   else{glow(c,0,-12,90,'#ffe2a0',.8+.2*wave(t,2));oval(c,0,-10,26,15,radial(c,-6,-16,1,28,[[0,'#fffbe8'],[.6,'#ffd98a'],[1,'rgba(255,200,120,0)']]));}
   c.fillStyle=linear(c,-62,0,62,0,[[0,'#6a4a1c'],[.45,'#f0cc74'],[1,'#7a5420']]);
   c.beginPath();c.ellipse(0,0,62,22,0,0,Math.PI);c.closePath();c.fill();
   oval(c,0,0,62,7,'#d8b060');
  },sway*.3);
 });
 // the hearer looks up; his hands open as the dove rises
 const lift=after(e,10,3)*(.9+.1*wave(t,.8));
 person(c,hearerX,462,.8,hearer,{head:-.45,lean:-.06,armR:[lerp(-.5,-2.7,lift),lerp(1.9,.3,lift)],armL:[lerp(-.4,-2.45,lift),lerp(2.0,.35,lift)]},t,1);
 if(e>9.5&&!behind){glow(c,dx,dy,80,'#ffffff',.55);dove(c,dx,dy,ds*1.35,t,0,df);}
 motes(c,t,260,60,440,340,'#fff0c8',40,1.6,7);
 finish(c,'#ffd9a0',.09);
};

// ---------- 24 · adam: you have laid your hand upon Adam's sin ----------
const adam:ScenePainter=(c,t,e)=>{
 c.fillStyle=linear(c,0,0,W,0,[[0,'#ffe2a6'],[.35,'#d9a07a'],[.7,'#7a5a78'],[1,'#2e2848']]);c.fillRect(0,0,W,H);
 c.fillStyle=linear(c,0,0,0,H,[[0,alpha('#1d1a38',.45)],[.6,alpha('#1d1a38',0)]]);c.fillRect(0,0,W,H);
 orb(c,110,150,24,'#fff0c0','#ffc06a',t);
 cloud(c,430,96,.9,'#f0c4aa','#8a5a6a',t,2,4);cloud(c,760,110,.7,'#c49aa8','#5a4660',t,7,5);
 ridge(c,300,50,200,4,alpha('#8a6a80',.85));haze(c,310,90,'#ffd6b0',t,.3);
 ridge(c,340,30,150,8,alpha('#5a4e5a',.95));
 ground(c,350,'#2a2a22','#5e6a40');
 c.fillStyle=linear(c,0,0,W,0,[[0,alpha('#000000',0)],[1,alpha('#0c0a18',.5)]]);c.fillRect(0,350,W,H-350);
 // the tree of knowledge with the serpent on its lower bough
 tree(c,170,440,1.75,t,'#3a2618','#3f6a2a',1,5,.7);
 stroke(c,'#3a2618',7,[190,300,240,262,288,232]);
 const fx=290+2*wave(t,1.1),fy=246+2*wave(t,1.3,1);
 const sw=wave(t,.8);
 c.strokeStyle='#4c5a24';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(196,304);
 for(let i=1;i<=12;i++){const k=i/12;c.lineTo(lerp(196,262,k)+6*Math.sin(k*9+t*1.5),lerp(304,248,k)+5*Math.cos(k*9+t*1.5)-4*k);}c.stroke();
 oval(c,266+4*sw,240+3*wave(t,1.3),8,5,'#5a6a2a',.3*sw);
 stroke(c,'#3a2618',2,[fx,fy-14,fx-2,fy-24]);
 // falling leaves
 for(let i=0;i<7;i++){const k=cycle(t,9,hash(i+20)),x=80+220*hash(i+1)+40*Math.sin(k*8+i),y=150+290*k;oval(c,x,y,5,2.5,alpha('#6a7a32',.8*(1-k)),k*12+i);}
 // the line of descendants stretching away into the dusk, each reaching in turn
 const N=12,people:{x:number;y:number;s:number;look:Look;r:number;i:number}[]=[];
 for(let i=0;i<=N;i++){const k=(i-1)/(N-1),m=Math.pow(k,.75),x=i===0?352:lerp(462,905,m)+18*Math.sin(m*5),y=i===0?440:lerp(446,352,Math.pow(k,.7)),s=i===0?.92:lerp(.86,.3,Math.pow(k,.7));
  const ph=cycle(e,12,-i*.07),r=i===0?.86+.14*wave(t,.9):ease(clamp((ph-.04)*5))*(1-ease(clamp((ph-.42)*4)));
  const look:Look=i===0?{robe:'#9a7b52',hair:'#3b2a24',beard:true}:
   {robe:hexMix(['#6a4a7a','#7a5a3a','#3e5a7a','#8a4040','#56683e'][i%5]??'#555555','#2a2438',k*.45),
    ...(i%3===1?{dress:true,hood:hexMix('#7a5878','#2a2438',k*.45)}:{}),...(i%4===2?{old:true,beard:true}:{}),...(i%5===3?{child:true}:{}),...(i%3===0?{beard:true}:{}),light:-1};
  people.push({x,y,s,look,r,i});}
 for(let j=people.length-1;j>=0;j--){const p=people[j];if(!p)continue;
  const reachUp=p.i===0;
  const pose={lean:.06+.08*p.r,head:reachUp?-.4*p.r-.05:-.05-.3*p.r,armR:reachUp?[lerp(-.4,-2.35,p.r),lerp(.4,.05,p.r)] as const:[lerp(-.25,-2.15,p.r),lerp(.35,.1,p.r)] as const,armL:[-.2,.4] as const,legL:.06,legR:-.06};
  const o=person(c,p.x,p.y,p.s,p.look,pose,t,p.i,-1);
  // the same forbidden fruit appears in every reaching hand
  if(p.i>0&&p.r>.3){const a=(p.r-.3)/.7;glow(c,o.right[0],o.right[1],34*p.s+10,'#ff6a4a',.6*a);oval(c,o.right[0],o.right[1]-2,9*p.s+2,9*p.s+2,alpha('#c0302a',.9*a));}
  if(p.i===0){glow(c,fx,fy,40,'#ff8a5a',.4+.5*p.r);oval(c,fx,fy,11,11,radial(c,fx-4,fy-4,1,12,[[0,'#ff9a7a'],[1,'#8a1a18']]));stroke(c,'#3f6a2a',3,[fx+2,fy-10,fx+8,fy-14]);
   if(p.r>.5)at(c,o.right[0],o.right[1],.55,()=>hand(c,'#d9a684',0,.7),-1.1);}
 }
 grass(c,t,0,W,H,'#3a4a22',18,6,.8);
 motes(c,t,40,80,360,300,'#ffe8b8',26,1.5,5);
 finish(c,'#ffcf9a',.09);
};

// ---------- 25 · altar: that atonement becomes yours when you accept it ----------
function lamb(c:C,x:number,y:number,s:number,t:number,bow:number,face=1){
 at(c,x,y,s,()=>{
  const b=wave(t,1.6),wind=noise(t*.9);
  oval(c,0,4,34,7,'rgba(10,6,12,.3)');
  for(const lx of [-16,-6,10,18])stroke(c,'#4a3e3a',4.5,[lx,-8,lx+1,4]);
  oval(c,-2,-22+b*.6,30,17,radial(c,-8,-32,3,34,[[0,'#fffaf0'],[1,'#cfc6b4']]));
  for(let i=0;i<9;i++){const a=i/9*Math.PI,px=-2-Math.cos(a)*26,py=-26-Math.sin(a)*13+b*.6;oval(c,px+2*wind*hash(i),py-1.5*Math.abs(wave(t,2.3,i)),7,6,'#fbf6ec');}
  oval(c,-30+3*wave(t,3.1),-26,5,4,'#f3ece0');
  at(c,24,-30+b*.4+bow*6,1,()=>{
   oval(c,0,0,10,8,radial(c,-2,-3,1,11,[[0,'#f8f2e6'],[1,'#cfc4b2']]),.3+bow*.3);
   oval(c,8,4,4.5,3.5,'#e4d6c8',.4);oval(c,4,-1,1.4,1.4,'#2a2224');
   const flick=Math.max(0,wave(t,.9))>.97?.6:0;
   oval(c,-6,-6,7,2.6,'#e8dccc',-.6-flick);
   oval(c,-2,-9,6,6,'#fbf6ec');
  },.2+bow*.25);
 },0,face<0);
}
const altar:ScenePainter=(c,t,e)=>{
 const kneel=after(e,4,1.8),lay=after(e,6,2.2),light=after(e,7,6);
 sky(c,'#2a2e50','#c48a6e','#f6c98e',360);
 orb(c,760,250,22,'#ffe7b0','#ffb86a',t);
 cloud(c,250,80,1.2,'#d8a6a0','#5a4060',t,3,4);cloud(c,700,60,.9,'#e8b6a0','#5a4060',t,8,5);
 ridge(c,300,50,180,2,alpha('#7a6080',.85));haze(c,320,80,'#ffd6b0',t,.3);
 // the camp of tents far off
 for(let i=0;i<7;i++){const x=620+i*42+10*hash(i),y=338,h=14+6*hash(i);poly(c,alpha(hexMix('#b08a78','#8a6a70',hash(i+3)),.75),[x-16,y,x-4,y-h,x+4,y-h,x+16,y]);}
 ridge(c,356,18,120,6,'#6a5a48');
 ground(c,350,'#3a2e22','#8a7458');
 // light descending on the altar
 rays(c,400,-40,'#fff0c8',t,7,.5,520,.35+.8*light);
 glow(c,400,220,260,'#ffe6b0',.2+.3*light);
 // the altar of uncut stones
 const ax=400,ay=440;
 oval(c,ax,ay+4,120,14,'rgba(0,0,0,.3)');
 for(let r=0;r<4;r++)for(let i=0;i<4-(r>2?1:0);i++){const x=ax-90+i*58+(r%2)*20+6*hash(r*9+i),y=ay-r*28;
  blob(c,radial(c,x+10,y-22,2,40,[[0,'#c8b494'],[1,'#5a4a3c']]),[x,y,x-4,y-18,x+10,y-28,x+44,y-27,x+54,y-12,x+50,y]);}
 // wood and fire
 softPuffs(c,t,ax+30,ay-150,60,300,'#ddd2cc',10,7,.32,26,3);
 for(let i=0;i<5;i++)stroke(c,'#4a2c18',7,[ax-70+i*30,ay-112,ax-50+i*28,ay-122]);
 glow(c,ax,ay-130,120,'#ffa040',.45+.1*noise(t*5));
 const blaze=[[-50,9],[-28,15],[-4,22],[20,17],[44,10],[-16,12],[8,13]] as const;
 for(let i=0;i<blaze.length;i++){const [fx,sz]=blaze[i]??[0,10];flame(c,ax+fx+3*noise(t*2+i),ay-114,sz*(1+.15*noise(t*3+i*2)),t,i*1.7);}
 glowing(c,()=>{for(let i=0;i<16;i++){const k=cycle(t,2.2,hash(i+30)),x=ax+(hash(i)-.5)*90+20*noise(t+i)+k*20,y=ay-130-k*150;oval(c,x,y,1.8,1.8,alpha('#ffc060',.9*(1-k)));}});
 // the penitent arrives, kneels and lays his hand on the lamb's head
 const mx=lerp(1010,722,after(e,0,4.2)),walkOn=e<4.2;
 lamb(c,590,448,1.6,t,lay,1);
 const breeze=noise(t*.7),sh=ease(kneel);
 const shoulderY=446-(162-38*sh)*.92;
 // his mantle streams behind him in the breeze
 c.fillStyle=linear(c,mx,0,mx+70,0,[[0,'#3d4a60'],[1,'#56688a']]);c.beginPath();
 c.moveTo(mx+4,shoulderY+4);c.quadraticCurveTo(mx+40+14*breeze,shoulderY+24,mx+44+20*breeze+5*wave(t,2.6),shoulderY+80);
 c.quadraticCurveTo(mx+30+8*breeze,shoulderY+86+4*wave(t,2.2),mx+18,shoulderY+90);c.quadraticCurveTo(mx+20,shoulderY+40,mx-6,shoulderY+16);c.fill();
 const pose:Pose=walkOn?walking(e*3.4,1):{kneel:sh,lean:.12+.1*lay,head:.15+.25*lay+.04*wave(t,.5),
  armR:[lerp(-.3,-1.02+.04*wave(t,.7),lay),lerp(.3,.32,lay)],armL:[lerp(.1,-.5,lay),lerp(.3,1.5,lay)]};
 const me=person(c,mx,446,.92,hearer,pose,t,1,-1);
 glow(c,me.right[0],me.right[1],90,'#ffe6b0',.5*lay*light);
 grass(c,t,0,W,H,'#5a5232',20,5,1.4);grass(c,t,0,W,372,alpha('#8a7a50',.6),8,6,1);
 motes(c,t,300,40,240,380,'#fff0c8',36,1.6,8);
 for(let i=0;i<3;i++)bird(c,(i*300+t*24)%(W+100)-50,100+20*i+8*wave(t,.6,i),.7,t,'#3a3040',i);
 finish(c,'#ffd09a',.09);
};

// ---------- 26 · crutches: fling away every other confidence ----------
const crutches:ScenePainter=(c,t,e)=>{
 const handIn=after(e,.6,4),grip=after(e,13.5,2),lean=after(e,15,2.5);
 sky(c,'#3e4a78','#c6a0a0','#ffe0b0',380);
 cloud(c,220,90,1.1,'#f6dcd0','#9a7a8a',t,1,4);cloud(c,560,60,.9,'#f6dcd0','#9a7a8a',t,6,5);
 ridge(c,330,50,200,5,alpha('#7a7090',.8));haze(c,330,80,'#ffe0c0',t,.3);
 ridge(c,372,22,150,7,'#7a8a58');
 ground(c,372,'#3e4a2a','#7a8a52');
 // the strong hand of light reaches down from the upper right
 const hx=lerp(900,612,ease(handIn))+4*wave(t,.6),hy=lerp(120,262,ease(handIn))+5*wave(t,.6,1)+4*lean;
 glow(c,hx+60,hy-40,340,'#fff0c8',.5+.4*handIn);
 c.save();c.translate(hx+80,hy-50);c.rotate(2.2);rays(c,0,0,'#fff3d0',t,8,1.2,600,handIn);c.restore();
 glowing(c,()=>{c.fillStyle=linear(c,hx,hy,hx+360,hy-260,[[0,alpha('#fff4d6',.75*handIn)],[1,alpha('#fff4d6',.05)]]);
  c.beginPath();
  c.moveTo(hx+17,hy-22);
  c.bezierCurveTo(hx+92,hy-56,hx+152,hy-121,hx+430,hy-330);
  c.lineTo(hx+500,hy-250);
  c.bezierCurveTo(hx+208,hy-81,hx+89,hy+2,hx+29,hy+14);
  c.closePath();
  c.fill();});
 c.save();c.globalAlpha=handIn;at(c,hx,hy,2.4,()=>hand(c,'#fff1d2',0,.2+.25*grip+.035*wave(t,1.4)), -.25,true);c.restore();
 glow(c,hx-50,hy,120,'#ffffff',.5*handIn);
 // his confidences fall away one by one: purse of coins, scroll, lamp, then both crutches
 const X=380,Y=446,drop=(s0:number)=>clamp((e-s0)/1.1);
 const falls=[3,5.6,8.2,10.8,12.4];
 const shrug=falls.reduce((a,s)=>a+Math.exp(-Math.max(0,e-s)*3)*(e>s?1:0),0);
 const fallPos=(s0:number,x0:number,y0:number,x1:number,y1:number):[number,number,number]=>{const k=drop(s0);
  const bounce=k<1?0:6*Math.exp(-(e-s0-1.1)*5)*Math.abs(Math.sin((e-s0-1.1)*14));return [lerp(x0,x1,k),lerp(y0,y1,k*k)-60*Math.sin(Math.PI*k)*.6-bounce,k];};
 // far crutch (behind him)
 const cr1=drop(falls[3]??0),cr2=drop(falls[4]??0);
 const crutch=(top:[number,number],foot:[number,number],rot:number)=>{at(c,foot[0],foot[1],1,()=>{
  const L=Math.hypot(top[0]-foot[0],top[1]-foot[1]);
  stroke(c,'#4a2e1a',6,[0,0,0,-L*.38]);stroke(c,'#7a5232',4,[-11,-L*.38,-13,-L+10]);stroke(c,'#7a5232',4,[11,-L*.38,13,-L+10]);
  stroke(c,'#5a3a22',5,[-11,-L*.38,11,-L*.38]);
  stroke(c,'#3a2416',11,[-18,-L+8,18,-L+8]);stroke(c,'#8a6a48',4,[-16,-L+6,16,-L+6]);stroke(c,'#a07a52',6,[-12,-L*.62,12,-L*.62]);oval(c,0,0,6,3,'#1a120c');
 },Math.atan2(top[0]-foot[0],foot[1]-top[1])+rot);};
 crutch([X-8,Y-130],[X-40,Y],-1.2*ease(cr1));
 const [sx2,sy2,sk]=fallPos(falls[1]??0,X-24,Y-118,X-250,Y+12);
 at(c,sx2,sy2,1.25,()=>{poly(c,linear(c,0,-8,0,8,[[0,'#f3e6c4'],[1,'#c4ab7a']]),[-28,-7,28-30*(sk>=1?1:0),-7,28,7,-28,7]);oval(c,-28,0,5,8,'#d8c49a');oval(c,28,0,5,8,'#d8c49a');stroke(c,'#8a2a22',2,[-4,-7,-4,7]);},sk<1?1.15+sk*4:0);
 const pose={lean:lerp(.16,0,ease(cr2))+.12*lean+.04*shrug-.02*grip+.025*noise(t*3)*(1-lean),head:lerp(.3,-.2,lean)+.05*wave(t,.5),
  armR:[lerp(lerp(.05,-.6,ease(cr2)),-1.35,grip),lerp(.35,.15,grip)] as const,
  armL:[lerp(-.1,-.7,ease(cr1))+.5*Math.exp(-Math.max(0,e-falls[2]!)*2)*(e>falls[2]!?1:0),lerp(.25,.6,ease(cr1))] as const,legL:.08,legR:-.08};
 const me=person(c,X,Y,1,hearer,pose,t,1);
 crutch([X+16,Y-128],[X+46,Y],1.25*ease(cr2));
 // the three bundles
 const [bx,by,bk]=fallPos(falls[0]??0,X+6,Y-92,X-150,Y+10);
 at(c,bx,by,1.35,()=>{blob(c,radial(c,-4,-6,2,22,[[0,'#b08a52'],[1,'#5a3a1c']]),[-16,8,-18,-8,-6,-18,0,-26,6,-18,18,-8,16,8]);stroke(c,'#3a2410',3,[-6,-17,6,-17]);},bk*TAU*.8);
 if(bk>=1)for(let i=0;i<6;i++){const k=clamp((e-(falls[0]??0)-1.1)/(1.4+hash(i)));const cx=bx+(hash(i+3)-.5)*20-k*(30+60*hash(i)),cy=Y+12+6*hash(i+1);
  oval(c,cx,cy,5,5*Math.abs(Math.cos(k*9+i))+1,'#e6c15a');glowing(c,()=>oval(c,cx,cy,7,3,alpha('#ffe7a0',.4*(.5+.5*wave(t,4,i)))));}
 const [lx,ly,lk]=fallPos(falls[2]??0,X-30,Y-46,X-330,Y+8);
 at(c,lx,ly,1.35,()=>{blob(c,linear(c,-18,0,18,0,[[0,'#7a5a20'],[.5,'#e8c070'],[1,'#7a5a20']]),[-18,0,-12,-8,14,-8,22,-14,18,0,6,4]);stroke(c,'#7a5a20',2,[-12,-8,-6,-20,4,-8]);
  if(lk<1)flame(c,18,-14,4,t,3);},lk*2.2);
 if(lk>=1)smoke(c,lx+14,ly-10,t,'#9a909a',5,70);
 // his hand in the hand of light
 if(grip>0)glow(c,me.right[0],me.right[1],70,'#ffffff',.6*grip);
 grass(c,t,0,W,H,'#4a5a2a',18,5,1);
 motes(c,t,420,60,460,360,'#fff4d0',40,1.6,7);
 for(let i=0;i<3;i++)bird(c,(i*280+t*26)%(W+100)-50,90+26*i+8*wave(t,.6,i),.7,t,'#3a3040',i);
 finish(c,'#ffd9a0',.09);
};

// ---------- 27 · heart: canst thou not believe that he can change that heart ----------
const heartScene:ScenePainter=(c,t,e)=>{
 const warm=after(e,2.5,7),crack=after(e,8.5,6),turn=after(e,14.5,4),grow=after(e,19,14);
 c.fillStyle=linear(c,0,0,0,H,[[0,mix('#1a2240','#3a2430',warm)],[.7,mix('#3a4660','#6a3a30',warm)],[1,mix('#141a26','#22140e',warm)]]);c.fillRect(0,0,W,H);
 c.save();c.globalAlpha=1-.85*warm;orb(c,150,90,16,'#e8ecff','#8a9ad8',t);c.restore();
 for(let i=0;i<60;i++){oval(c,hash(i)*W,hash(i+70)*220,1,1,alpha('#e8ecff',(.25+.5*Math.abs(wave(t,.6+hash(i),i)))*(1-warm*.8)));}
 ridge(c,400,30,200,4,mix('#1a1e2c','#3a2420',warm));
 ground(c,430,mix('#14161e','#2a1a14',warm),mix('#22262e','#4a3226',warm));
 // warm light falls from above onto the heart
 rays(c,560,-60,'#ffe2a8',t,8,.42,560,.2+1.2*warm);
 glow(c,560,300,300,'#ffd28a',.15+.7*warm);
 const beat=(p:number)=>Math.exp(-(((p-.05)/.055)**2))+.65*Math.exp(-(((p-.27)/.055)**2));
 const bp=beat(cycle(t,.95))*turn;
 // the hearer holds the heart out in both hands
 const tremble=(1-warm)*.02*noise(t*11);
 const me=person(c,300,548,1.55,hearer,{lean:.06+tremble,head:lerp(.32,-.08,after(e,12,8))+.03*wave(t,.5),armR:[-1.05,.55],armL:[-.85,.95]},t,1);
 const hx=me.right[0]+14,hy=me.right[1]-48;
 const r=54*(1+.07*bp);
 glow(c,hx,hy,120,'#b8c8ff',.35*(1-warm));
 // living heart under the stone
 if(turn>0){glow(c,hx,hy,140+30*bp,'#ff6a5a',.5*turn+.4*bp);
  heartPath(c,hx,hy,r);c.fillStyle=radial(c,hx-12,hy-14,2,r*1.5,[[0,'#ff8a7a'],[.5,'#c4242c'],[1,'#5a0a14']]);c.fill();
  glowing(c,()=>oval(c,hx-14,hy-12,10,6,alpha('#ffd0c8',.5*turn),-.5));
  curve(c,alpha('#7a0a14',.6*turn),2.5,hx-4,hy-r*.38,hx+6,hy,hx+r*.3,hy+r*.5);}
 if(turn<1){c.save();c.globalAlpha=1-turn;
  heartPath(c,hx,hy,54);c.fillStyle=radial(c,hx-16,hy-18,2,80,[[0,mix('#c4c8d2','#e0c8b0',warm)],[.55,mix('#7a808c','#8a7468',warm)],[1,mix('#30343e','#3e3430',warm)]]);c.fill();
  for(let i=0;i<18;i++)oval(c,hx+(hash(i)-.5)*76,hy+(hash(i+5)-.5)*60,2+3.5*hash(i+9),1.5+2.5*hash(i+2),alpha('#20242c',.3));
  for(let i=0;i<6;i++)oval(c,hx-20+(hash(i+30)-.5)*40,hy-16+(hash(i+33)-.5)*20,2,1.4,alpha('#ffffff',.35));
  // cracks spread and glow
  if(crack>0){glowing(c,()=>{for(let j=0;j<6;j++){const a=j/6*TAU+.4,len=clamp(crack*1.3-j*.08);if(len<=0)continue;
   const pts=[hx,hy-4];let px=hx,py=hy-4;for(let s=1;s<=5;s++){const k=s/5;if(k>len)break;px+=Math.cos(a+(hash(j*7+s)-.5)*1.2)*11;py+=Math.sin(a+(hash(j*7+s)-.5)*1.2)*11;pts.push(px,py);}
   stroke(c,alpha('#ff9a4a',.5+.5*crack),3.5,pts);stroke(c,alpha('#fff0c0',.8*crack),1.2,pts);}});}
  c.restore();}
 // the cupping hands over the heart's lower edge
 const skinLit=mix(OLD_SKIN,mix('#fff0dc','#ffd0a0',warm),.25),skinDark=mix(OLD_SKIN,'#4a2a1c',.4);
 blob(c,linear(c,0,hy+24,0,hy+76,[[0,skinLit],[1,skinDark]]),[hx-66,hy+26,hx-46,hy+60,hx,hy+74,hx+46,hy+60,hx+66,hy+26,hx+46,hy+42,hx,hy+50,hx-46,hy+42]);
 for(const sd of [-1,1]){for(let i=0;i<3;i++){const ax=hx+sd*(18+i*14),ay=hy+48-i*5;stroke(c,alpha('#6a3a28',.45),1.3,[ax,ay,ax+sd*4,ay+16-i*3]);}
  oval(c,hx+sd*60,hy+22,8,13,linear(c,0,hy+8,0,hy+36,[[0,skinLit],[1,skinDark]]),sd*.5);oval(c,hx+sd*58,hy+13,3,2.2,alpha('#fff4ea',.5));}
 // stone flakes fall to the ground beside him
 for(let i=0;i<7;i++){const s0=14.5+i*.45,k=clamp((e-s0)/1.2);if(k<=0)continue;
  const x=lerp(hx+(hash(i)-.5)*60,640+60*hash(i+3),k),y=lerp(hy+(hash(i+1)-.5)*40,452+12*hash(i+4),k*k);
  blob(c,'#6a6e78',[x-6,y,x-3,y-6,x+5,y-5,x+7,y+2,x,y+5]);}
 // a green shoot springs up among the broken stone
 if(grow>0){const sx=690,sy=458,hgt=150*ease(grow),sway=7*wave(t,1.1)+4*noise(t*.7);
  glow(c,sx,sy-hgt*.5,120,'#c8ff9a',.25*grow);
  grass(c,t,600,800,462,alpha('#5a9a3a',ease(grow)),14*ease(grow),5,.8);
  curve(c,'#3a7a2e',7,sx,sy,sx+sway*.5,sy-hgt*.5,sx+sway,sy-hgt);curve(c,'#7ac05a',2.5,sx-1,sy,sx+sway*.5-1,sy-hgt*.5,sx+sway-1,sy-hgt);
  for(let i=0;i<6;i++){const k=clamp(grow*6-i-.3);if(k<=0)continue;const ly=sy-hgt*(.22+i*.14),side=i%2?1:-1,lxp=sx+sway*(.22+i*.14);
   at(c,lxp,ly,k*(1.5-i*.12),()=>blob(c,linear(c,0,-10,30,0,[[0,'#9ae07a'],[1,'#2f6a2a']]),[0,0,12,-12,32,-10,24,2]),side>0?-.3+.12*wave(t,1.6,i):Math.PI+.3+.12*wave(t,1.6,i),side<0);}
  oval(c,sx+sway,sy-hgt,6*ease(grow),9*ease(grow),'#a8e88a');}
 motes(c,t,380,0,360,420,'#ffe8b8',40,1.5,5);
 finish(c,'#ffc98a',.08);
};

// ---------- 28 · door: every believer is included ----------
const door:ScenePainter=(c,t,e)=>{
 sky(c,'#0c0e26','#2a2450','#6a4a68',300);
 for(let i=0;i<70;i++){oval(c,hash(i)*W,hash(i+80)*150,1,1,alpha('#fff6e0',.3+.6*Math.abs(wave(t,.5+hash(i),i))));}
 orb(c,140,70,12,'#f2ecd8','#9fb0d8',t);
 const dx=480,top=170,bot=398;
 // the wall with the open door
 masonry(c,0,140,W,bot,'#3a3444',dx,bot-60,'#c89a6a',1);
 for(let i=0;i<16;i++)poly(c,'#2a2634',[i*64,140,i*64+40,140,i*64+40,118,i*64,118]);
 glow(c,dx,300,360,'#ffcf80',.8+.08*noise(t*.8));
 poly(c,'#1e1a24',[dx-92,bot,dx-92,top+30,dx,top-26,dx+92,top+30,dx+92,bot]);
 c.fillStyle=radial(c,dx,320,10,170,[[0,'#fff8dc'],[.5,'#ffd890'],[1,'#d08a40']]);
 c.beginPath();c.moveTo(dx-76,bot);c.lineTo(dx-76,top+40);c.quadraticCurveTo(dx,top-24,dx+76,top+40);c.lineTo(dx+76,bot);c.closePath();c.fill();
 // the door leaf stands open inward
 poly(c,linear(c,dx+30,0,dx+76,0,[[0,'#5a3420'],[1,'#8a5a32']]),[dx+40,bot-2,dx+40,top+52,dx+74,top+44,dx+74,bot]);
 for(let i=0;i<3;i++)stroke(c,'#3a2014',2,[dx+42,top+100+i*80,dx+72,top+98+i*80]);
 c.save();c.translate(dx,top-24);c.rotate(Math.PI);rays(c,0,-330,'#fff0c8',t,9,.9,520,.6);c.restore();
 rays(c,dx,top+60,'#ffe7b0',t,9,1.6,420,.9);
 // lamp above the door
 const sw=.08*wave(t,1.2);
 at(c,dx,top-40,1,()=>{stroke(c,'#1a1418',2,[0,-40,0,-6]);poly(c,'#2a2028',[-12,-6,12,-6,9,22,-9,22]);oval(c,0,8,6,9,'#fff0c0');flame(c,0,12,5,t,2);},sw);
 glow(c,dx+Math.sin(sw)*30,top-28,150,'#ffcf80',.9+.15*noise(t*4));
 // the circle of light
 ground(c,bot,'#14101a','#2a2232');
 glowing(c,()=>{oval(c,dx,bot+40,230,48,radial(c,dx,bot+30,10,230,[[0,alpha('#ffe2a0',.75)],[.6,alpha('#ffc870',.3)],[1,alpha('#ffc870',0)]]));});
 // people keep arriving: believers walk into the light and through the door, others turn back into the dusk
 const N=11,folk:{x:number;y:number;s:number;f:number;a:number;lit:number;look:Look;p:number}[]=[];
 for(let i=0;i<N;i++){const P=13,k=cycle(e+30,P,i/N),side=i%2?1:-1,believes=hash(i*7+1)>.34;
  const look:Look={robe:['#3a3a5a','#5a3a2c','#2c4a4a','#5a2c3a','#4a4a2c'][i%5]??'#444',...(i%3===0?{dress:true,hood:'#4a3a4a'}:{}),...(i%4===1?{old:true,beard:true}:{}),...(i%5===2?{child:true}:{}),...(i%6===3?{hat:'#1a1820'}:{})};
  let x:number,y:number,s=.56,f=-side,a=1,lit=0,p=e*3.4+i;
  if(believes){
   if(k<.55){const q=k/.55;x=lerp(dx+side*560,dx+side*150,q);y=lerp(476,446,q);lit=clamp((1-Math.abs(x-dx)/240));}
   else if(k<.82){const q=(k-.55)/.27;x=lerp(dx+side*150,dx+side*10,q);y=lerp(446,bot+2,q);s=lerp(.56,.46,q);lit=1;}
   else{const q=(k-.82)/.18;x=dx+side*10*(1-q);y=bot+2-q*6;s=lerp(.46,.4,q);a=1-q;lit=1;}
  }else{
   if(k<.45){const q=k/.45;x=lerp(dx+side*560,dx+side*245,q);y=lerp(476,452,q);}
   else if(k<.58){x=dx+side*245;y=452;p=0;}
   else{const q=(k-.58)/.42;x=lerp(dx+side*245,dx+side*640,q);y=lerp(452,486,q);f=side;a=1-q*q;s=.56+.06*q;}
   lit=clamp(1-Math.abs(x-dx)/320)*.5;}
  folk.push({x,y,s,f,a,lit,look,p});}
 folk.sort((u,v)=>u.y-v.y);
 for(const q of folk){if(q.a<=0)continue;c.save();c.globalAlpha=q.a;
  const still=q.p===0;person(c,q.x,q.y,q.s,{...q.look,light:q.x<dx?1:-1},still?{head:-.2,lean:-.04}:walking(q.p,1),t,q.p,q.f);
  c.restore();if(q.lit>.05)glow(c,q.x,q.y-70*q.s,110*q.s,'#ffd890',.35*q.lit*q.a);}
 // dusk gathering at the edges
 c.fillStyle=linear(c,0,0,W,0,[[0,alpha('#08060e',.55)],[.3,alpha('#08060e',0)],[.7,alpha('#08060e',0)],[1,alpha('#08060e',.55)]]);c.fillRect(0,0,W,H);
 motes(c,t,dx-200,140,400,300,'#ffe8b8',34,1.5,6);
 finish(c,'#ffc98a',.07);
};

// ---------- 29 · leper: made clean from his defilement ----------
const leper:ScenePainter=(c,t,e)=>{
 const come=after(e,0,4.2),touch=after(e,4.2,1.6),wash=after(e,6,3),rise=after(e,7.5,3.5),uncover=after(e,10,2),dropBell=clamp((e-8.6)/.8);
 sky(c,'#5a6a94','#d8b49a','#ffe6c0',350);
 orb(c,820,90,22,'#fff2c8','#ffc070',t);
 cloud(c,260,80,1.1,'#f6e2d6','#9a8090',t,2,4);cloud(c,640,50,.8,'#f6e2d6','#9a8090',t,5,5);
 // the town far off on its hill, where he may not go
 blob(c,alpha('#8a7a8a',.9),[560,330,640,280,760,262,880,280,960,320,960,340,560,340]);
 for(let i=0;i<9;i++){const x=640+i*30,h=18+18*hash(i);poly(c,'#9a8a90',[x,300-h*.2,x,280-h,x+24,280-h,x+24,300]);poly(c,'#7a6a78',[x-2,280-h,x+12,268-h,x+26,280-h]);}
 haze(c,320,90,'#ffe6c8',t,.35);
 ground(c,340,'#4a5230','#9a9a6a');
 // the separate house of the lepers
 poly(c,linear(c,60,0,280,0,[[0,'#5a4e44'],[1,'#8a7a66']]),[60,420,60,290,290,290,290,420]);
 poly(c,'#4a3a30',[40,296,175,228,310,296]);
 for(let i=0;i<5;i++)stroke(c,alpha('#2a2018',.35),1.5,[60,310+i*22,290,312+i*22]);
 poly(c,'#1a1416',[150,420,150,340,200,340,200,420]);
 const cw=6*noise(t*.9);poly(c,alpha('#8a7a5a',.9),[150,340,200,340,200+cw,420,150+cw*.6,420]);
 // the Lord arrives and reaches out
 const mx=lerp(1010,500,come),lx=348;
 glow(c,mx+30,300,220,'#ffe7b0',.35+.15*wave(t,.7));
 const tk=touch*(1-.3*after(e,13,2));
 // the leper: stooped and ringing his bell, then clean, upright and praising
 const praise=e>12?ease(Math.max(0,Math.sin((e-12)*.55-.6))*1.3):0,thanks=after(e,9,2);
 const clean=wash;
 const look:Look={robe:hexMix('#8a8468','#5f7fa6',clean),skin:hexMix('#c0b0a0','#d9a684',clean),hair:'#3b2a24',beard:true,sash:hexMix('#5a5040','#c9a25a',clean),
  ...(uncover<.5?{hood:hexMix('#7a7458','#5f7fa6',clean)}:{})};
 const ring=wave(t,6)*(1-dropBell);
 const pose={lean:lerp(.34,-.04,rise),head:lerp(.4,-.25,rise),
  armR:[lerp(lerp(-1.0,-.55,thanks),-2.5,praise)+.12*ring,lerp(lerp(1.0,1.9,thanks),.2,praise)] as const,
  armL:[lerp(lerp(.1,-.45,thanks),-2.2,praise),lerp(lerp(.5,2.0,thanks),.3,praise)] as const,legL:.1,legR:-.1};
 const me=person(c,lx,448,.95,look,pose,t,2);
 // face cloth over the lower face, slipping down as he uncovers
 const [fx,fy]=me.head;
 if(uncover<1){c.save();c.globalAlpha=1-uncover;
  at(c,fx,fy,.95,()=>{const d=22*uncover;blob(c,linear(c,0,0,0,26,[[0,'#d8ccb0'],[1,'#a89a80']]),[-4,3+d,19,1+d,21,13+d,10,24+d,-6,20+d]);
   stroke(c,alpha('#7a6a50',.5),1,[0,8+d,18,6+d]);},pose.lean+pose.head);c.restore();}
 // sores fade from his hands
 if(clean<1)for(const h of [me.right,me.left])for(let i=0;i<3;i++)oval(c,h[0]+(hash(i)-.5)*10,h[1]+(hash(i+3)-.5)*10,2,2,alpha('#7a4a3a',.7*(1-clean)));
 // the bell: rung in his hand, then dropped and lying in the grass
 const [bx0,by0]=me.right,bk=dropBell,bx=lerp(bx0,lx+70,bk),by=lerp(by0+14,450,bk*bk);
 at(c,bx,by,1,()=>{stroke(c,'#3a2a1a',2,[0,-16,0,-6]);blob(c,linear(c,-10,0,10,0,[[0,'#8a6420'],[.5,'#f0cc74'],[1,'#7a5420']]),[-10,8,-7,-6,0,-10,7,-6,10,8]);oval(c,0,10,3,3,'#5a4010');},bk<1?.5*ring:1.4);
 if(bk<.5)for(let i=0;i<2;i++){const k=cycle(t,.6,i/2);curve(c,alpha('#fff0c8',.6*(1-k)),1.6,bx-8-k*20,by-10-k*12,bx-14-k*24,by+4,bx-8-k*20,by+16+k*10);}
 const lord=person(c,mx,446,.98,christ,come<1?walking(e*3.2,1):{lean:.06,head:.1,armR:[lerp(-.3,-1.5,tk),lerp(.3,.25,tk)],armL:[-.3,.5]},t,0,-1);
 radiance(c,lord.head[0],lord.head[1],20,.95,t);
 // the touch and the wave of cleansing light
 if(touch>.3){const tx=lord.right[0],ty=lord.right[1];glow(c,tx,ty,70,'#ffffff',.55*touch*(1-.5*wash));}
 if(wash>0&&wash<1)glowing(c,()=>{const r=40+400*wash;c.strokeStyle=alpha('#fff4d0',.7*(1-wash));c.lineWidth=30*(1-wash)+2;c.beginPath();c.ellipse(lx,330,r,r*1.1,0,0,TAU);c.stroke();});
 glow(c,lx,330,200,'#fff0c8',.6*wash*(1-.5*after(e,10,4))+.2*clean);
 grass(c,t,0,W,H,'#4a5a2a',20,5,1.2);grass(c,t,0,W,360,alpha('#7a8a4a',.7),9,6,.8);
 for(let i=0;i<4;i++)bird(c,(i*240+t*30)%(W+100)-50,110+20*i+8*wave(t,.6,i),.7,t,'#3a3040',i);
 motes(c,t,lx-160,140,420,300,'#fff4d0',30*clean|0,1.6,7);
 finish(c,'#ffd9a0',.09);
};

export const scenesD:Record<string,ScenePainter>={bridge,substitute,ledger,scales,adam,altar,crutches,heart:heartScene,door,leper};
