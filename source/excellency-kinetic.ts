import gsap from 'gsap';
import type {TimedCaption} from './caption-timeline';

const lead=.10;
const stagger=.026;
const exitDuration=.22;
const entranceDuration=.21;

export function captionStart(caption:TimedCaption,reduced=false){
 return reduced?caption.start:Math.max(0,caption.start-lead);
}

export function captionExit(caption:TimedCaption,next:TimedCaption|undefined,reduced=false){
 if(!next)return {start:Infinity,end:Infinity};
 const span=exitDuration+(caption.words.length-1)*(reduced?0:stagger);
 const start=Math.max(caption.end+4,captionStart(next,reduced)-1-span);
 return {start,end:start+span};
}

export function makeExcellencyTimeline(
 stage:HTMLElement,
 light:HTMLElement,
 captions:readonly TimedCaption[],
 captionBox:HTMLElement,
 duration:number,
 reduced:boolean,
){
 const masterTl=gsap.timeline({paused:true});
 masterTl.fromTo(stage,{scale:1.025,xPercent:0,yPercent:0},{
  scale:reduced?1.025:1.055,xPercent:reduced?0:-1.1,yPercent:reduced?0:.55,
  duration:26,ease:'sine.inOut',repeat:Math.ceil(duration/26),yoyo:true,force3D:true,
 },0);
 masterTl.fromTo(light,{opacity:.35},{
  opacity:reduced?.35:.6,duration:4.1,ease:'sine.inOut',repeat:Math.ceil(duration/4.1),yoyo:true,
 },0);
 const lines=captions.map((caption,index)=>{
  const line=document.createElement('span');
  line.className='excellency-kinetic-line';
  line.inert=true;
  line.dataset['captionId']=String(caption.id);
  line.setAttribute('aria-label',caption.line);
  const exit=captionExit(caption,captions[index+1],reduced);
  for(const [index,word] of caption.words.entries()){
   const token=document.createElement('span'),ink=document.createElement('span');
   const base=document.createElement('span'),gold=document.createElement('span');
   token.className='excellency-word';
   token.setAttribute('aria-hidden','true');
   token.dataset['revealStart']=String(word.start);
   token.dataset['revealEnd']=String(word.end);
   ink.className='excellency-word-ink';
   base.className='excellency-word-base';
   gold.className='excellency-word-gold';
   base.textContent=(index?' ':'')+word.text;
   gold.dataset['word']=word.text;
   ink.append(base,gold);token.append(ink);
   line.append(token);
   const at=Math.max(0,reduced?word.start:word.start-lead);
   const rise=Math.min(.10,(word.end-word.start)/2);
   masterTl.fromTo(token,{y:reduced?0:18,opacity:0},{
    y:0,opacity:1,duration:reduced?.04:entranceDuration,force3D:true,
    ease:reduced?'none':'back.out(1.4)',immediateRender:false,
   },at);
   masterTl.to(ink,{scale:reduced?1:1.08,duration:rise,ease:'power3.out',force3D:true},word.start);
   masterTl.to(gold,{opacity:1,duration:rise,ease:'power3.out'},word.start);
   masterTl.to(ink,{scale:1,duration:.16,ease:'power3.out',force3D:true},word.end);
   masterTl.to(gold,{opacity:0,duration:.16,ease:'power3.out'},word.end);
   if(Number.isFinite(exit.start)){
    masterTl.to(token,{y:reduced?0:-6,opacity:0,duration:exitDuration,ease:'power2.inOut'},exit.start+index*(reduced?0:stagger));
   }
  }
  line.hidden=true;
  captionBox.append(line);
  return {line,start:captionStart(caption,reduced),end:exit.end};
 });
 function seek(time:number){
  const position=Math.min(duration,Math.max(0,time));
  masterTl.seek(position,true);
  for(const {line,start,end} of lines){
   const hidden=position<start||position>=end;
   if(line.hidden!==hidden){line.hidden=hidden;line.inert=hidden;}
  }
 }
 return {seek,destroy(){masterTl.kill();captionBox.replaceChildren();}};
}
