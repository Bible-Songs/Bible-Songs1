import {useEffect,useRef} from 'react';
import type {RefObject} from 'react';
import {CAPTION_FADE,CAPTION_GAP} from './caption-timeline';
import './sermon-opening.css';

export default function SermonOpening({title,author,audio,time,playing,firstCaptionStart}:{
 title:string;author:string;audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean;firstCaptionStart:number;
}){
 const panel=useRef<HTMLDivElement>(null);
 const fadeEnd=Math.max(0,firstCaptionStart-CAPTION_GAP);
 const initialOpacity=Math.max(0,Math.min(1,(fadeEnd-time)/CAPTION_FADE));
 useEffect(()=>{
  const element=panel.current;
  if(!element)return;
  let frame=0;
  const draw=()=>{
   const position=audio.current?.currentTime??time;
   const opacity=Math.max(0,Math.min(1,(fadeEnd-position)/CAPTION_FADE));
   element.style.opacity=String(opacity);
   element.hidden=opacity===0;
   if(playing&&position<fadeEnd)frame=requestAnimationFrame(draw);
  };
  draw();
  return ()=>cancelAnimationFrame(frame);
 },[audio,fadeEnd,playing,time]);
 return <div ref={panel} className="sermon-opening" hidden={initialOpacity===0} style={{opacity:initialOpacity}}>
  <strong>{title}</strong>
  <span>{author}</span>
 </div>;
}
