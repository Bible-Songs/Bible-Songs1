// Painterly atmosphere for the God's Jewels video scenes. Everything is a pure function of the
// sermon clock, so pausing, seeking and speed changes always paint the same frame.
// No flicker or flashing (the Owner, 1 December 2026: blinking light can cause headaches). Glows are steady or
// change over many seconds, and dust motes fade in and out slowly.
export type Atmosphere={kind:'candle'|'sun'|'night'|'water'|'sky';x:number;y:number};

function hash(n:number){
 const s=Math.sin(n*127.1+311.7)*43758.5453;
 return s-Math.floor(s);
}

function motes(context:CanvasRenderingContext2D,t:number,count:number,warm:boolean,w:number,h:number){
 for(let i=0;i<count;i++){
  const speed=.006+hash(i)*.012,phase=hash(i+50);
  const x=(hash(i+100)+Math.sin(t*.07+i)*.03+t*speed*.35)%1;
  const y=1-((phase+t*speed)%1);
  const size=.7+hash(i+200)*1.9;
  const twinkle=.55+.25*Math.sin(t*(.08+hash(i+300)*.06)+i*2.1);
  context.fillStyle=warm?`rgba(255,214,150,${.32*twinkle})`:`rgba(210,225,255,${.22*twinkle})`;
  context.beginPath();
  context.arc(x*w,y*h,size,0,Math.PI*2);
  context.fill();
 }
}

function halo(context:CanvasRenderingContext2D,x:number,y:number,r:number,color:string,alpha:number){
 const g=context.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color.replace('A',String(alpha)));
 g.addColorStop(1,color.replace('A','0'));
 context.fillStyle=g;
 context.fillRect(x-r,y-r,r*2,r*2);
}

export function paintAtmosphere(context:CanvasRenderingContext2D,a:Atmosphere,t:number,local:number,reduced:boolean){
 const {width:w,height:h}=context.canvas;
 context.clearRect(0,0,w,h);
 const fade=Math.min(1,local/1.2);
 context.globalAlpha=fade;
 const cx=a.x*w,cy=a.y*h;
 if(a.kind==='candle'){
  const glow=reduced?.85:.85+.06*Math.sin(t*.25);
  halo(context,cx,cy,h*.45,'rgba(255,176,84,A)',.26*glow);
  halo(context,cx,cy,h*.13,'rgba(255,226,160,A)',.3*glow);
  if(!reduced)motes(context,t,40,true,w,h);
 }else if(a.kind==='sun'){
  const pulse=reduced?.55:.55+.08*Math.sin(t*.2);
  context.save();
  context.translate(cx,cy);
  for(let i=0;i<7;i++){
   const angle=.35+i*.17+Math.sin(t*.05+i)*.02;
   const g=context.createLinearGradient(0,0,Math.cos(angle)*w,Math.sin(angle)*h);
   g.addColorStop(0,`rgba(255,220,160,${.09*pulse})`);
   g.addColorStop(1,'rgba(255,220,160,0)');
   context.fillStyle=g;
   context.beginPath();
   context.moveTo(0,0);
   context.lineTo(Math.cos(angle-.03)*w*1.4,Math.sin(angle-.03)*h*1.4);
   context.lineTo(Math.cos(angle+.03)*w*1.4,Math.sin(angle+.03)*h*1.4);
   context.fill();
  }
  context.restore();
  if(!reduced)motes(context,t,50,true,w,h);
 }else if(a.kind==='night'){
  halo(context,cx,cy,h*.3,'rgba(190,205,255,A)',.08);
  if(!reduced)motes(context,t,14,false,w,h);
 }else if(a.kind==='water'){
  for(let i=0;!reduced&&i<22;i++){
   const gx=(cx/w+(hash(i)-.5)*.6)*w,gy=(cy/h+(hash(i+9)-.5)*.3)*h;
   const on=.5+.5*Math.sin(t*(.15+hash(i+4)*.1)+i*3.7);
   halo(context,gx,gy,5+on*4,'rgba(255,246,220,A)',.12+.1*on);
  }
  halo(context,cx,cy,h*.35,'rgba(255,200,130,A)',.08);
 }else{
  const pulse=reduced?.55:.55+.08*Math.sin(t*.2);
  halo(context,cx,cy,h*.55,'rgba(255,230,170,A)',.2*pulse);
 }
 context.globalAlpha=1;
}
