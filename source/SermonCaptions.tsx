import {useEffect,useRef,useState} from 'react';
import type {ReactNode,RefObject} from 'react';
import {captionOpacity,CAPTION_HOLD} from './caption-timeline';
import type {TimedCaption} from './caption-timeline';

export default function SermonCaptions({captions,audio,time,playing,minimumHold=CAPTION_HOLD,fadeAfterHold=false,opening}:{
 captions:readonly TimedCaption[];audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean;
 minimumHold?:number;fadeAfterHold?:boolean;opening?:ReactNode;
}){
 const box=useRef<HTMLElement>(null),measure=useRef<HTMLSpanElement>(null);
 const [position,setPosition]=useState(time);
 const [reduced,setReduced]=useState(false);
 const [compact,setCompact]=useState(()=>window.matchMedia('(max-width:760px)').matches);
 const [shown,setShown]=useState(()=>localStorage.getItem('bible-songs-captions')!=='off');
 useEffect(()=>{
  const media=window.matchMedia('(max-width:760px)');
  const change=()=>setCompact(media.matches);change();
  media.addEventListener('change',change);return ()=>media.removeEventListener('change',change);
 },[]);
 function toggle(){
  localStorage.setItem('bible-songs-captions',shown?'off':'on');
  setShown(!shown);
 }
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const change=()=>setReduced(media.matches);change();
  media.addEventListener('change',change);return ()=>media.removeEventListener('change',change);
 },[]);
 useEffect(()=>{
  let frame=0,last=-Infinity;
  function tick(){
   const at=audio.current?.currentTime??time;
   if(Math.abs(at-last)>=1/24){setPosition(at);last=at;}
   if(playing)frame=requestAnimationFrame(tick);
  }
  tick();return ()=>cancelAnimationFrame(frame);
 },[audio,time,playing]);
 useEffect(()=>{
  const container=box.current,ruler=measure.current;if(!container||!ruler)return;
  function resize(){
   if(!container||!ruler)return;
   const heights:number[]=[];
   for(const caption of captions){ruler.textContent=caption.line;heights.push(ruler.getBoundingClientRect().height);}
   heights.sort((a,b)=>a-b);
   // Two stacked rows need the tallest caption. With fadeAfterHold only one caption shows at a time, so one row
   // sized for a typical caption (75th percentile) sits directly under the picture; a longer caption grows it.
   const height=fadeAfterHold?heights[Math.floor(.75*(heights.length-1))]??0:heights.at(-1)??0;
   ruler.textContent='';container.style.setProperty('--caption-row-height',`${height}px`);
  }
  resize();const observer=new ResizeObserver(resize);observer.observe(container);
  return ()=>observer.disconnect();
 },[captions,fadeAfterHold]);
 // Phones: two rows lie over the picture; the box then grows downward a row at a time as words are spoken,
 // so the whole caption is there when it ends. Words keep their final places, so nothing reflows.
 useEffect(()=>{
  const container=box.current;if(!container)return;
  const words=[...container.querySelectorAll<HTMLElement>('.sermon-caption-current .prayer-animation-word')];
  if(!compact||!words.length){container.style.height='';return;}
  const style=getComputedStyle(container);
  const top=parseFloat(style.paddingTop),bottom=parseFloat(style.paddingBottom),row=parseFloat(style.lineHeight);
  const spoken=words.findLast(word=>Number(word.dataset['revealStart'])<=position)??words[0];
  if(!spoken)return;
  const reached=spoken.getBoundingClientRect().bottom-container.getBoundingClientRect().top;
  container.style.height=`${Math.ceil(Math.max(top+2*row,reached)+bottom)}px`;
 });
 const duration=audio.current?.duration??Infinity;
 const current=captions.findLastIndex(c=>c.start<=position);
 const visible=captions.filter((caption,index)=>index<=current&&captionOpacity(caption,captions[index+1],position,duration,minimumHold,fadeAfterHold)>0);
 return <>
 <button type="button" className="caption-toggle" aria-pressed={shown} aria-label={shown?'Turn captions off':'Turn captions on'} onClick={toggle}>{shown?'Captions on':'Captions off'}</button>
 <figcaption hidden={!shown} ref={box} className={`prayer-animation-caption sermon-captions${fadeAfterHold?' sermon-captions-single':''}`} aria-label="Spoken captions">
  {opening}
  <span ref={measure} className="sermon-caption-measure" aria-hidden="true"/>
  {visible.map(caption=>{
   const outgoing=caption!==captions[current];
   const opacity=captionOpacity(caption,captions[caption.id+1],position,duration,minimumHold,fadeAfterHold);
   const finish=Number.isFinite(duration)&&duration>0?duration-.05:Infinity;
   return <span key={caption.id} className={`prayer-animation-line ${outgoing?'sermon-caption-outgoing':'sermon-caption-current'}`}
    data-caption-id={caption.id} data-reveal-end={Math.min(caption.end,finish)} aria-label={caption.line} style={{opacity}}>
    {caption.words.map((word,index)=>{
     const start=Math.min(word.start,finish-.01),end=Math.min(word.end,finish);
     const progress=reduced?Number(position>=start):Math.min(1,Math.max(0,(position-start)/(end-start)));
     return <span key={index} aria-hidden="true">{index>0&&' '}<span className="prayer-animation-word"
      data-reveal-start={start} data-reveal-end={end} style={{clipPath:`inset(0 ${(1-progress)*100}% 0 0)`}}>{word.text}</span></span>;
    })}
   </span>;
  })}
 </figcaption>
 </>;
}
