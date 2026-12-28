import {useCallback,useEffect,useRef,useState} from 'react';
import type {RefObject} from 'react';

// Mini video window for sermon animations (the Owner, 2 December 2026). The animation on the page is copied into a
// small picture-in-picture window that stays on screen when the app is left. The window's own buttons expand back
// to the app or close it; closing it while away from the app stops the sermon completely.

// Browsers stop requestAnimationFrame in hidden pages. While the mini window is open, keep animation loops running
// on timers so the picture and captions keep following the recording.
let keepAlive=0;
const nativeRequest=window.requestAnimationFrame.bind(window);
const nativeCancel=window.cancelAnimationFrame.bind(window);
const pending=new Map<number,FrameRequestCallback>();
const background=()=>keepAlive>0&&document.hidden;
window.requestAnimationFrame=callback=>{
 if(background()){
  const id=window.setTimeout(()=>callback(performance.now()),66);
  return -id;
 }
 const id=nativeRequest(time=>{pending.delete(id);callback(time);});
 pending.set(id,callback);
 return id;
};
window.cancelAnimationFrame=id=>{
 if(id<0){window.clearTimeout(-id);return;}
 pending.delete(id);
 nativeCancel(id);
};
document.addEventListener('visibilitychange',()=>{
 if(!background())return;
 for(const [id,callback] of pending){
  nativeCancel(id);
  pending.delete(id);
  window.setTimeout(()=>callback(performance.now()),0);
 }
});

const WIDTH=960,PICTURE=540,HEIGHT=720;

function opacityOf(element:Element,stop:Element){
 let value=1;
 for(let node:Element|null=element;node&&node!==stop.parentElement;node=node.parentElement){
  const style=getComputedStyle(node);
  if(style.display==='none'||style.visibility==='hidden')return 0;
  value*=Number.parseFloat(style.opacity)||0;
 }
 return value;
}

function wrap(context:CanvasRenderingContext2D,text:string,width:number){
 const lines:string[]=[];
 let line='';
 for(const word of text.split(/\s+/)){
  const next=line?line+' '+word:word;
  if(line&&context.measureText(next).width>width){lines.push(line);line=word;}
  else line=next;
 }
 if(line)lines.push(line);
 return lines;
}

/** Paints the visible animation picture and the current caption into the mini-window canvas. */
export function paintMiniFrame(context:CanvasRenderingContext2D,figure:Element){
 context.globalAlpha=1;
 context.globalCompositeOperation='source-over';
 context.fillStyle='#192c32';
 context.fillRect(0,0,WIDTH,HEIGHT);
 const stage=figure.querySelector('.still-sermon-stage,.jewels-stage,.prayer-animation-stage')??figure;
 const box=stage.getBoundingClientRect();
 if(box.width>0&&box.height>0){
  const scale=Math.max(WIDTH/box.width,PICTURE/box.height);
  const offsetX=(WIDTH-box.width*scale)/2,offsetY=(PICTURE-box.height*scale)/2;
  context.save();
  context.beginPath();
  context.rect(0,0,WIDTH,PICTURE);
  context.clip();
  for(const element of stage.querySelectorAll('canvas,img,video')){
   if(!(element instanceof HTMLCanvasElement||element instanceof HTMLImageElement||element instanceof HTMLVideoElement))continue;
   if(element.hidden)continue;
   const alpha=opacityOf(element,stage);
   if(alpha<=0.01)continue;
   const rect=element.getBoundingClientRect();
   if(rect.width<=0||rect.height<=0)continue;
   const dx=offsetX+(rect.left-box.left)*scale,dy=offsetY+(rect.top-box.top)*scale,dw=rect.width*scale,dh=rect.height*scale;
   const blend=getComputedStyle(element).mixBlendMode;
   context.globalAlpha=alpha;
   context.globalCompositeOperation=blend==='screen'?'screen':'source-over';
   try{
    if(element instanceof HTMLCanvasElement){
     if(element.width>0&&element.height>0)context.drawImage(element,dx,dy,dw,dh);
    }else{
     const naturalWidth=element instanceof HTMLImageElement?element.naturalWidth:element.videoWidth;
     const naturalHeight=element instanceof HTMLImageElement?element.naturalHeight:element.videoHeight;
     if(!naturalWidth||!naturalHeight)continue;
     if(element instanceof HTMLVideoElement&&element.readyState<2)continue;
     // object-fit: cover
     const cover=Math.max(rect.width/naturalWidth,rect.height/naturalHeight);
     const sw=rect.width/cover,sh=rect.height/cover;
     context.drawImage(element,(naturalWidth-sw)/2,(naturalHeight-sh)/2,sw,sh,dx,dy,dw,dh);
    }
   }catch{/* frame not ready */}
  }
  context.restore();
 }
 context.globalAlpha=1;
 context.globalCompositeOperation='source-over';
 const captions=[...figure.querySelectorAll('[data-caption-id]')].filter(node=>opacityOf(node,figure)>.4);
 const text=(captions.at(-1)?.getAttribute('aria-label')??'').trim();
 if(!text)return;
 const room=HEIGHT-PICTURE-24;
 let size=38,lines:string[]=[];
 for(;size>=20;size-=2){
  context.font=`${size}px Georgia, serif`;
  lines=wrap(context,text,WIDTH-60);
  if(lines.length*size*1.25<=room)break;
 }
 context.fillStyle='#f8e9cb';
 context.textAlign='center';
 context.textBaseline='top';
 const top=PICTURE+12+(room-lines.length*size*1.25)/2;
 lines.forEach((line,index)=>context.fillText(line,WIDTH/2,top+index*size*1.25));
}

export function useMiniPlayer(audio:RefObject<HTMLAudioElement|null>,showing:boolean,onClose:()=>void){
 const parts=useRef<{canvas:HTMLCanvasElement;video:HTMLVideoElement}|null>(null);
 const timer=useRef(0);
 const [active,setActive]=useState(false);
 const closing=useRef(onClose);
 closing.current=onClose;
 const supported=typeof document!=='undefined'&&document.pictureInPictureEnabled===true
  &&typeof HTMLCanvasElement.prototype.captureStream==='function';
 const stopPainting=useCallback(()=>{
  if(timer.current){window.clearInterval(timer.current);timer.current=0;keepAlive--;}
 },[]);
 const ensure=useCallback(()=>{
  if(parts.current)return parts.current;
  const canvas=document.createElement('canvas');
  canvas.width=WIDTH;canvas.height=HEIGHT;
  const video=document.createElement('video');
  video.muted=true;video.playsInline=true;
  video.className='mini-player-source';
  video.setAttribute('aria-hidden','true');
  video.srcObject=canvas.captureStream(15);
  document.body.append(video);
  // The window's own play/pause buttons control the sermon.
  video.addEventListener('pause',()=>{if(document.pictureInPictureElement===video&&!audio.current?.paused)audio.current?.pause();});
  video.addEventListener('play',()=>{if(document.pictureInPictureElement===video&&audio.current?.paused)void audio.current.play().catch(()=>{});});
  video.addEventListener('leavepictureinpicture',()=>{
   setActive(false);
   stopPainting();
   // Expand returns to the app (page visible); close while away stops the sermon completely.
   window.setTimeout(()=>{if(document.hidden)closing.current();},700);
  });
  parts.current={canvas,video};
  return parts.current;
 },[audio,stopPainting]);
 const open=useCallback(async()=>{
  if(!supported)return;
  const figure=document.querySelector('figure.prayer-animation,figure[aria-label$=" animation"]');
  if(!figure)return;
  const {canvas,video}=ensure();
  const context=canvas.getContext('2d');
  if(!context)return;
  paintMiniFrame(context,figure);
  if(!timer.current){
   keepAlive++;
   timer.current=window.setInterval(()=>{
    const live=document.querySelector('figure.prayer-animation,figure[aria-label$=" animation"]');
    if(live)paintMiniFrame(context,live);
   },80);
  }
  await video.play().catch(()=>{});
  if(audio.current?.paused)video.pause();
  if(document.pictureInPictureElement!==video){
   try{await video.requestPictureInPicture();setActive(true);}
   catch{stopPainting();}
  }
 },[audio,ensure,stopPainting,supported]);
 // Keep the window's play/pause button in step with the sermon.
 useEffect(()=>{
  const player=audio.current;
  if(!player)return;
  const sync=()=>{
   const video=parts.current?.video;
   if(!video||document.pictureInPictureElement!==video)return;
   if(player.paused&&!video.paused)video.pause();
   if(!player.paused&&video.paused)void video.play().catch(()=>{});
  };
  player.addEventListener('play',sync);
  player.addEventListener('pause',sync);
  return ()=>{player.removeEventListener('play',sync);player.removeEventListener('pause',sync);};
 },[audio]);
 // Closing the animation closes its mini window.
 useEffect(()=>{
  if(showing)return;
  if(parts.current&&document.pictureInPictureElement===parts.current.video)void document.exitPictureInPicture().catch(()=>{});
  stopPainting();
 },[showing,stopPainting]);
 // Browsers that support automatic picture-in-picture open the window when the app is left during playback.
 useEffect(()=>{
  if(!showing||!supported||!('mediaSession' in navigator))return;
  try{navigator.mediaSession.setActionHandler('enterpictureinpicture' as MediaSessionAction,()=>{void open();});}catch{return;}
  return ()=>{try{navigator.mediaSession.setActionHandler('enterpictureinpicture' as MediaSessionAction,null);}catch{/* ignore */}};
 },[showing,supported,open]);
 useEffect(()=>()=>{stopPainting();parts.current?.video.remove();parts.current=null;},[stopPainting]);
 return {supported,active,open};
}
