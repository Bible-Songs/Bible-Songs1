import {useEffect,useRef} from 'react';
import type {RefObject} from 'react';
import {createExcellencyRenderer} from './excellency-remake-renderer';
import './prayer-animation.css';
import './excellency-remake.css';

export default function ExcellencyAnimation({audio,time,playing}:{
 audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean;
}){
 const figure=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null);
 const light=useRef<HTMLDivElement>(null),captions=useRef<HTMLElement>(null);
 const state=useRef({audio,time,playing});
 useEffect(()=>{state.current={audio,time,playing};},[audio,time,playing]);
 useEffect(()=>{
  const stage=canvas.current,glow=light.current,box=captions.current;
  if(!stage||!glow||!box)return;
  figure.current?.scrollIntoView({block:'start'});
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let renderer=createExcellencyRenderer(stage,glow,box,media.matches);
  let frame=0,last=-Infinity;
  const draw=()=>{
   const {audio,time}=state.current;
   const next=audio.current?.currentTime??time;
   if(Math.abs(next-last)>=1/48||!state.current.playing&&next!==last){
    renderer.renderAt(next);last=next;
   }
   frame=requestAnimationFrame(draw);
  };
  const change=()=>{
   renderer.destroy();
   renderer=createExcellencyRenderer(stage,glow,box,media.matches);
   last=-Infinity;
  };
  media.addEventListener('change',change);
  draw();
  return ()=>{
   cancelAnimationFrame(frame);
   media.removeEventListener('change',change);
   renderer.destroy();
  };
 },[]);
 return <figure ref={figure} className="prayer-animation excellency-remake" aria-label="The Excellency of Christ animation">
  <div className="excellency-stage">
   <div className="excellency-backdrop" aria-hidden="true"/>
   <canvas ref={canvas} width={960} height={480} aria-hidden="true"/>
   <div ref={light} className="excellency-light" aria-hidden="true"/>
   <div className="excellency-vignette" aria-hidden="true"/>
  </div>
  <figcaption ref={captions} className="excellency-captions" aria-label="Spoken captions"/>
 </figure>;
}
