/// <reference types="vite/client" />
import {useEffect,useMemo,useRef,useState} from 'react';
import type {RefObject} from 'react';
import SermonCaptions from './SermonCaptions';
import SermonOpening from './SermonOpening';
import type {TimedCaption} from './caption-timeline';
import './prayer-animation.css';
import './still-sermon.css';

export type StillSchedule={
 readonly duration:number;
 readonly cuts:readonly {start:number;key:string;alt:string}[];
 readonly captions:readonly (TimedCaption&{cue:number})[];
};
type Cue={text:string};
type Props={author:string;audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean};

export function makeStillSermonAnimation(title:string,folder:string,schedule:StillSchedule,cues:readonly Cue[]){
 if(!Number.isFinite(schedule.duration)||schedule.duration<=0||!schedule.cuts.length||!schedule.captions.length
  ||!/^[a-z0-9-]+$/.test(folder))throw Error('Invalid still-sermon schedule');
 const {cuts,duration,captions}=schedule;
 for(const [i,cut] of cuts.entries()){
  const previous=cuts[i-1];
  if(!Number.isFinite(cut.start)||(!previous?cut.start!==0:cut.start<=previous.start||cut.start-previous.start>60)
   ||!/^[a-z0-9-]+$/.test(cut.key)||!cut.alt.trim())throw Error('Invalid picture '+i);
 }
 if(duration-(cuts.at(-1)?.start??0)>60)throw Error('Missing closing picture');
 for(const [i,caption] of captions.entries()){
  const previous=captions[i-1];
  if(caption.id!==i||!cues[caption.cue]?.text.includes(caption.line)||caption.words.map(word=>word.text).join(' ')!==caption.line
   ||caption.start!==caption.words[0]?.start||caption.end!==caption.words.at(-1)?.end||caption.end>duration
   ||(previous&&caption.start-previous.end<5.5)
   ||caption.words.some((word,j)=>!Number.isFinite(word.start)||!Number.isFinite(word.end)||word.end<=word.start
    ||(j>0&&word.start<(caption.words[j-1]?.end??Infinity))))throw Error('Invalid caption '+i);
 }
 const source=(key:string)=>import.meta.env.BASE_URL+'animation/'+folder+'/'+key+'.webp';
 return function StillSermonAnimation({author,audio,time,playing}:Props){
  const figure=useRef<HTMLElement>(null),photo=useRef<HTMLImageElement>(null);
  const [picture,setPicture]=useState(0);
  const [ready,setReady]=useState<number|null>(null);
  const cache=useRef(new Map<string,HTMLImageElement>());
  const cut=cuts[picture];
  const current=cuts[ready??picture];
  const pathname=current?source(current.key):undefined;
  useEffect(()=>{figure.current?.scrollIntoView({block:'start'});},[]);
  useEffect(()=>{
   if(!cut)return;
   let active=true;
   const ensure=(key:string)=>{
    const url=source(key),found=cache.current.get(url);
    if(found)return found;
    if(cache.current.size>=4){
     const first=cache.current.keys().next().value;
     if(first!==undefined)cache.current.delete(first);
    }
    const image=new Image();
    image.src=url;
    cache.current.set(url,image);
    return image;
   };
   const incoming=ensure(cut.key);
   void incoming.decode().then(()=>{if(active)setReady(picture);},()=>{if(active)setReady(picture);});
   const next=cuts[picture+1];
   if(next&&next.key!==cut.key)ensure(next.key);
   return ()=>{active=false;};
  },[cut,picture]);
  const motion=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)'),[]);
  useEffect(()=>{
   let token=0;
   function draw(){
    const at=Math.min(duration,Math.max(0,audio.current?.currentTime??time));
    const index=Math.max(0,cuts.findLastIndex(cut=>cut.start<=at));
    setPicture(previous=>previous===index?previous:index);
    const active=cuts[ready??index];
    if(photo.current&&active){
     const end=cuts[(ready??index)+1]?.start??duration;
     const p=Math.max(0,Math.min(1,(at-active.start)/Math.max(1,end-active.start)));
     const smooth=p*p*(3-2*p),strength=motion.matches?.48:1;
     const direction=(ready??index)%2===0?1:-1;
     const vertical=(ready??index)%3-1;
     const zoom=1.035+.105*smooth*strength;
     photo.current.style.transform=`translate3d(${direction*(smooth-.5)*3.2*strength}%,${vertical*(smooth-.5)*1.55*strength}%,0) scale(${zoom})`;
    }
    if(playing)token=requestAnimationFrame(draw);
   }
   draw();
   const refresh=()=>{if(!playing)draw();};
   motion.addEventListener('change',refresh);
   return ()=>{cancelAnimationFrame(token);motion.removeEventListener('change',refresh);};
  },[audio,time,playing,ready,motion]);
  return <figure ref={figure} className="prayer-animation still-sermon" aria-label={title+' animation'}>
   <div className="still-sermon-stage" data-picture={current?.key}>
    {current&&pathname&&<img ref={photo} src={pathname} alt={current.alt} draggable={false}/>}
   </div>
   <SermonCaptions opening={<SermonOpening title={title} author={author} audio={audio} time={time} playing={playing} firstCaptionStart={captions[0]?.start??0}/>} captions={captions} audio={audio} time={time} playing={playing} minimumHold={4} fadeAfterHold/>
  </figure>;
 };
}
