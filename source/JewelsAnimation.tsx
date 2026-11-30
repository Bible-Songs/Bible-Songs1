import {useEffect,useRef} from 'react';
import type {RefObject} from 'react';
import cues from './gods-jewels-cues.json';
import schedule from './jewels-remake.json';
import {makeExcellencyTimeline,captionExit} from './excellency-kinetic';
import {createPlatePlayer} from './jewels-plates';
import {jewelsAB} from './jewels-remake-ab';
import {jewelsCDE} from './jewels-remake-cde';
import {jewelsFGHI} from './jewels-remake-fghi';
import './prayer-animation.css';
import './excellency-remake.css';
import './jewels-remake.css';

const plates=new Map(schedule.plates.map(plate=>[plate.key,plate] as const));
const painters={...jewelsAB,...jewelsCDE,...jewelsFGHI};
const {cuts,captions,duration}=schedule;
if(plates.size!==25||captions.length!==31||!Number.isFinite(duration)||duration<=0)throw Error('Incomplete Jewels schedule');
for(const [i,cut] of cuts.entries()){
 const prev=cuts[i-1];
 if(!plates.has(cut.plate)||!painters[cut.art]||!Number.isFinite(cut.start)
  ||(prev?cut.start<=prev.start||cut.start-prev.start>60:cut.start!==0))
  throw Error('Invalid Jewels picture cut '+i);
}
if(duration-(cuts.at(-1)?.start??0)>60)throw Error('Missing final Jewels picture');
for(const [i,caption] of captions.entries()){
 const next=captions[i+1];
 const exit=captionExit(caption,next);
 if(caption.id!==i||!cues[caption.cue]?.text.includes(caption.line)
  ||caption.words.map(word=>word.text).join(' ')!==caption.line
  ||caption.words[0]?.start!==caption.start||caption.words.at(-1)?.end!==caption.end
  ||caption.words.some((word,j)=>!Number.isFinite(word.start)||!Number.isFinite(word.end)
   ||word.end<=word.start||(j>0&&word.start<(caption.words[j-1]?.end??Infinity)))
  ||(next&&next.start-.1-exit.end<.999))throw Error('Invalid Jewels caption '+i);
}

export default function JewelsAnimation({audio,time,playing}:{
 audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean;
}){
 const figure=useRef<HTMLElement>(null),camera=useRef<HTMLDivElement>(null);
 const fallback=useRef<HTMLCanvasElement>(null),depth=useRef<HTMLCanvasElement>(null);
 const foreground=useRef<HTMLCanvasElement>(null),light=useRef<HTMLDivElement>(null),captionBox=useRef<HTMLElement>(null);
 const state=useRef({audio,time,playing}),wake=useRef<(()=>void)|null>(null);
 useEffect(()=>{state.current={audio,time,playing};wake.current?.();},[audio,time,playing]);
 useEffect(()=>{
  const stage=camera.current,back=fallback.current,webgl=depth.current,front=foreground.current;
  const glow=light.current,box=captionBox.current,context=front?.getContext('2d');
  if(!stage||!back||!webgl||!front||!glow||!box||!context)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let timeline=makeExcellencyTimeline(stage,glow,captions,box,duration,motion.matches);
  let frame=0,last=-Infinity;
  const background=createPlatePlayer(back,webgl,()=>{last=-Infinity;wake.current?.();});
  function draw(){
   frame=0;
   const {audio,time,playing}=state.current;
   const position=Math.max(0,Math.min(duration,audio.current?.currentTime??time));
   if(Math.abs(last-position)>=1/30||(!playing&&last!==position)){
    const index=cuts.findLastIndex(cut=>cut.start<=position);
    const cut=cuts[index],next=cuts[index+1];
    const plate=cut&&plates.get(cut.plate),paint=cut&&painters[cut.art];
    if(cut&&plate&&paint&&context&&front&&stage){
     const rate=motion.matches?.35:1;
     background.draw(plate,next?plates.get(next.plate):undefined,position*rate,motion.matches);
     context.save();
     try{
      context.clearRect(0,0,front.width,front.height);
      paint(context,position*rate,(position-cut.start)*rate);
     }finally{context.restore();}
     stage.dataset['plate']=plate.key;
     timeline.seek(position);
     last=position;
    }
   }
   if(playing)frame=requestAnimationFrame(draw);
  }
  const refresh=()=>{if(!frame)frame=requestAnimationFrame(draw);};
  wake.current=refresh;
  const change=()=>{
   timeline.destroy();
   timeline=makeExcellencyTimeline(stage,glow,captions,box,duration,motion.matches);
   last=-Infinity;refresh();
  };
  motion.addEventListener('change',change);
  figure.current?.scrollIntoView({block:'start'});
  refresh();
  return ()=>{
   wake.current=null;
   cancelAnimationFrame(frame);motion.removeEventListener('change',change);
   background.destroy();timeline.destroy();
  };
 },[]);
 return <figure ref={figure} className="prayer-animation jewels-remake" aria-label="God’s Jewels animation">
  <div className="jewels-stage">
   <div ref={camera} className="jewels-camera" aria-hidden="true">
    <canvas ref={fallback} width={960} height={640} className="jewels-plate"/>
    <canvas ref={depth} width={960} height={640} className="jewels-depth" hidden/>
    <canvas ref={foreground} width={960} height={640} className="jewels-foreground"/>
   </div>
   <div ref={light} className="jewels-light" aria-hidden="true"/>
  </div>
  <figcaption ref={captionBox} className="excellency-captions" aria-label="Spoken captions"/>
 </figure>;
}
