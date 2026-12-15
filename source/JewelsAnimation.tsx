/// <reference types="vite/client" />
import {APP_VERSION} from './version';
import {useEffect,useRef,useState} from 'react';
import type {RefObject} from 'react';
import cues from './gods-jewels-cues.json';
import schedule from './jewels-video.json';
import {makeExcellencyTimeline,captionExit} from './excellency-kinetic';
import SermonOpening from './SermonOpening';
import {paintAtmosphere} from './jewels-atmosphere';
import type {Atmosphere} from './jewels-atmosphere';
import {createPlatePlayer} from './jewels-plates';
import type {Plate} from './jewels-plates';
import './prayer-animation.css';
import './excellency-remake.css';
import './jewels-remake.css';

// Every scene is a single painterly frame: either an AI video clip that plays once and holds its last frame (people and hands in motion)
// or a painting animated by its depth map. No vector figures are drawn over the artwork.
type Cut={start:number;clip:string;kind:'video'|'plate';loop:number;depth:string;camera:'strong'|'gentle';atmosphere:Atmosphere};
const atmospheres=new Set(['candle','sun','night','water','sky']);
const {captions,duration}=schedule;
const cuts:Cut[]=schedule.cuts.map((cut,i)=>{
 const a=cut.atmosphere;
 const kind=cut.kind==='video'?'video':cut.kind==='plate'?'plate':null;
 if(!kind||!/^s\d\d-[a-z-]+$/.test(cut.clip)||!Number.isFinite(cut.start)
  ||(kind==='video'&&!(cut.loop>1&&cut.loop<30))||!['suitable','soft-only','fallback'].includes(cut.depth)
  ||(cut.camera!=='strong'&&cut.camera!=='gentle')||!atmospheres.has(a.kind)||!(a.x>=0&&a.x<=1&&a.y>=0&&a.y<=1))throw Error('Invalid Jewels picture cut '+i);
 return {start:cut.start,clip:cut.clip,kind,loop:cut.loop,depth:cut.depth,camera:cut.camera==='strong'?'strong':'gentle',atmosphere:{kind:a.kind as Atmosphere['kind'],x:a.x,y:a.y}};
});
if(captions.length!==31||cuts.length!==42||!Number.isFinite(duration)||duration<=0)throw Error('Incomplete Jewels schedule');
for(const [i,cut] of cuts.entries()){
 const prev=cuts[i-1];
 if(prev?cut.start<=prev.start||cut.start-prev.start>60:cut.start!==0)throw Error('Invalid Jewels picture cut '+i);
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

const FADE=.9;
const videoBase=import.meta.env.BASE_URL+'animation/jewels/video/';
const plateOf=(cut:Cut):Plate=>({key:cut.clip,crop:[0,0,1152,768],depth:cut.depth});

/** Plays a clip once from the start of its scene on the sermon clock, then holds its final frame. */
function syncVideo(video:HTMLVideoElement,cut:Cut,position:number,playing:boolean,rate:number,reduced:boolean){
 if(video.dataset['clip']!==cut.clip){
  video.dataset['clip']=cut.clip;
  delete video.dataset['failed'];
  // Versioned URLs so a re-rendered clip (such as the 1.0.163 stool fix) is never served from an old cache.
  video.poster=videoBase+cut.clip+'.webp?v='+APP_VERSION;
  video.src=videoBase+cut.clip+'.mp4?v='+APP_VERSION;
  video.load();
 }
 if(video.readyState<1)return;
 const end=Math.max(0,(Number.isFinite(video.duration)?video.duration:cut.loop)-.05);
 const local=Math.max(0,position-cut.start);
 const target=reduced?end:Math.min(local,end);
 if(playing&&!reduced&&local<end){
  if(video.playbackRate!==rate)video.playbackRate=rate;
  if(Math.abs(video.currentTime-target)>.3)video.currentTime=target;
  if(video.paused)void video.play().catch(()=>{});
 }else{
  if(!video.paused)video.pause();
  if(Math.abs(video.currentTime-target)>.04)video.currentTime=target;
 }
}

/** Ken Burns camera for one scene: a clear zoom plus a pan whose direction varies by scene.
 * Painting scenes use the strong move; most video scenes use a gentler one because the clip already moves. */
function cameraMove(index:number,cut:Cut,since:number,length:number,gentle:boolean){
 const t=Math.max(0,Math.min(1,since/Math.max(8,length)));
 const e=.5-.5*Math.cos(Math.PI*t);
 const video=cut.camera==='gentle';
 const amount=gentle?.5:1; // devices asking for reduced motion get the same moves at half size
 const zoom=(video?.06:.12)*amount;
 const scale=(video?1.04:1.06)+zoom*e;
 const reach=(video?2:3)*amount; // percent; always within the zoom margin so the edges stay covered
 const fx=(cut.atmosphere.x-.5)*2,fy=(cut.atmosphere.y-.5)*2;
 const pattern=index%4;
 const [x0,y0,x1,y1]=pattern===0?[-reach,0,reach,-reach*.3]:pattern===1?[reach,-reach*.3,-reach,0]
  :pattern===2?[0,reach,reach*.3,-reach]:[0,0,-fx*reach,-fy*reach];
 const x=x0+(x1-x0)*e,y=y0+(y1-y0)*e;
 return `translate(${x.toFixed(3)}%,${y.toFixed(3)}%) scale(${scale.toFixed(4)})`;
}

export default function JewelsAnimation({author,audio,time,playing}:{author:string;
 audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean;
}){
  const [shown,setShown]=useState(()=>localStorage.getItem('bible-songs-captions')!=='off');
  function toggle(){
   localStorage.setItem('bible-songs-captions',shown?'off':'on');
   setShown(!shown);
  }
 const figure=useRef<HTMLElement>(null),camera=useRef<HTMLDivElement>(null);
 const fallback=useRef<HTMLCanvasElement>(null),depth=useRef<HTMLCanvasElement>(null);
 const videoA=useRef<HTMLVideoElement>(null),videoB=useRef<HTMLVideoElement>(null);
 const air=useRef<HTMLCanvasElement>(null),light=useRef<HTMLDivElement>(null),captionBox=useRef<HTMLDivElement>(null);
 const state=useRef({audio,time,playing}),wake=useRef<(()=>void)|null>(null);
 useEffect(()=>{state.current={audio,time,playing};wake.current?.();},[audio,time,playing]);
 useEffect(()=>{
  const stage=camera.current,back=fallback.current,webgl=depth.current,a=videoA.current,b=videoB.current,overlay=air.current;
  const glow=light.current,box=captionBox.current,context=overlay?.getContext('2d');
  if(!stage||!back||!webgl||!a||!b||!overlay||!glow||!box||!context)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  // The shared timeline also pulses its light layer every few seconds; give it detached elements so the
  // God's Jewels picture has no pulsing light, and keep the vignette steady.
  const drift=document.createElement('div'),pulse=document.createElement('div');
  let timeline=makeExcellencyTimeline(drift,pulse,captions,box,duration,motion.matches);
  let frame=0,last=-Infinity;
  const plates=createPlatePlayer(back,webgl,()=>{last=-Infinity;wake.current?.();});
  const players=[a,b];
  const loaded=()=>{wake.current?.();};
  const failed=(event:Event)=>{if(event.currentTarget instanceof HTMLVideoElement)event.currentTarget.dataset['failed']='true';};
  for(const video of players){
   video.muted=true;video.playsInline=true;video.loop=false;video.preload='auto';
   for(const type of ['loadeddata','seeked','canplay'])video.addEventListener(type,loaded);
   video.addEventListener('error',failed);
  }
  function draw(){
   frame=0;
   const {audio,time,playing}=state.current;
   const position=Math.max(0,Math.min(duration,audio.current?.currentTime??time));
   const rate=audio.current?.playbackRate||1;
   // Gentle reduced motion (project rule since 22 November 2026): Android often asks for reduced motion,
   // so clips, depth and atmosphere keep playing and only the camera move is halved.
   const gentle=motion.matches,reduced=false;
   const index=Math.max(0,cuts.findLastIndex(cut=>cut.start<=position));
   const cut=cuts[index],previous=cuts[index-1],next=cuts[index+1];
   const front=players[index%2],other=players[(index+1)%2];
   if(cut&&front&&other&&stage&&context&&back){
    const since=position-cut.start;
    const blending=Boolean(previous)&&since<FADE&&!reduced;
    const fadeIn=blending?Math.min(1,since/FADE):1;
    // Painting layer: this cut's plate, or the previous plate while a video fades in over it.
    const underPlate=cut.kind==='plate'?cut:blending&&previous?.kind==='plate'?previous:undefined;
    if(underPlate)plates.draw(plateOf(underPlate),next?.kind==='plate'?plateOf(next):undefined,position,reduced);
    if(cut.kind==='video'){
     syncVideo(front,cut,position,playing,rate,reduced);
     front.style.opacity=String(fadeIn);front.style.zIndex='3';
     if(blending&&previous?.kind==='video'){
      syncVideo(other,previous,position,playing,rate,reduced);
      other.style.opacity='1';other.style.zIndex='2';
     }else{
      other.style.opacity='0';
      if(next?.kind==='video'&&next.start-position<8)syncVideo(other,next,next.start,false,rate,false);
      else if(!other.paused)other.pause();
     }
     stage.dataset['mode']=front.dataset['failed']?'poster':front.readyState>=2?'video':'loading';
    }else{
     // Previous video fades out over this cut's painting.
     const outgoing=blending&&previous?.kind==='video'?other:undefined;
     if(outgoing&&previous){
      syncVideo(outgoing,previous,position,playing,rate,reduced);
      outgoing.style.opacity=String(1-fadeIn);outgoing.style.zIndex='3';
     }
     for(const video of players)if(video!==outgoing){
      video.style.opacity='0';
      if(!video.paused)video.pause();
     }
     if(next?.kind==='video'&&next.start-position<8)syncVideo(front,next,next.start,false,rate,false);
     stage.dataset['mode']=back.dataset['mode']??'canvas';
    }
    stage.dataset['clip']=cut.clip;
    stage.style.transform=cameraMove(index,cut,since,(next?.start??duration)-cut.start,gentle);
    stage.dataset['kind']=cut.kind;
    paintAtmosphere(context,cut.atmosphere,position,since,reduced);
    if(Math.abs(last-position)>=1/30||!playing){timeline.seek(position);last=position;}
   }
   if(playing)frame=requestAnimationFrame(draw);
  }
  const refresh=()=>{if(!frame)frame=requestAnimationFrame(draw);};
  wake.current=refresh;
  const change=()=>{
   timeline.destroy();
   timeline=makeExcellencyTimeline(drift,pulse,captions,box,duration,motion.matches);
   last=-Infinity;refresh();
  };
  motion.addEventListener('change',change);
  figure.current?.scrollIntoView({block:'start'});
  refresh();
  return ()=>{
   wake.current=null;
   cancelAnimationFrame(frame);motion.removeEventListener('change',change);
   for(const video of players){
    for(const type of ['loadeddata','seeked','canplay'])video.removeEventListener(type,loaded);video.removeEventListener('error',failed);
    video.pause();video.removeAttribute('src');video.load();
   }
   plates.destroy();timeline.destroy();
  };
 },[]);
 return <figure ref={figure} className="prayer-animation jewels-remake" aria-label="God’s Jewels animation">
  <div className="jewels-stage">
   <div ref={camera} className="jewels-camera" aria-hidden="true">
    <canvas ref={fallback} width={960} height={640} className="jewels-plate"/>
    <canvas ref={depth} width={960} height={640} className="jewels-depth" hidden/>
    <video ref={videoA} className="jewels-video" muted playsInline disablePictureInPicture/>
    <video ref={videoB} className="jewels-video" muted playsInline disablePictureInPicture/>
   </div>
   <canvas ref={air} width={960} height={640} className="jewels-air" aria-hidden="true"/>
   <div ref={light} className="jewels-light" aria-hidden="true"/>
  </div>
  <button type="button" className="caption-toggle" aria-pressed={shown} aria-label={shown?'Turn captions off':'Turn captions on'} onClick={toggle}>{shown?'Captions on':'Captions off'}</button>
  <figcaption hidden={!shown} className="excellency-captions" aria-label="Spoken captions">
   <SermonOpening title="God’s Jewels" author={author} audio={audio} time={time} playing={playing} firstCaptionStart={captions[0]?.start??0}/>
   <div ref={captionBox}/>
  </figcaption>
 </figure>;
}
