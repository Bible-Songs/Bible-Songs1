import {useEffect,useRef} from 'react';
import type {RefObject} from 'react';

// Phone media panel (Android notification / lock screen) for sound-only playback (the Owner, 2 December 2026).
// Tapping the panel returns to the app; Stop or swiping it away closes playback completely.
export type SessionTrack={title:string;artist:string;album:string};
export type SessionActions={play:()=>void;stop:()=>void};

const artwork=[{src:import.meta.env.BASE_URL+'favicon.svg',sizes:'any',type:'image/svg+xml'}];

export function clearMediaSession(){
 if(!('mediaSession' in navigator))return;
 navigator.mediaSession.metadata=null;
 navigator.mediaSession.playbackState='none';
}

export function useMediaSession(audio:RefObject<HTMLAudioElement|null>,track:SessionTrack,actions:SessionActions,playing:boolean){
 const latest=useRef(actions);
 latest.current=actions;
 const {title,artist,album}=track;
 useEffect(()=>{
  if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;
  navigator.mediaSession.metadata=new MediaMetadata({title,artist,album,artwork});
 },[title,artist,album]);
 useEffect(()=>{
  if(!('mediaSession' in navigator))return;
  navigator.mediaSession.playbackState=playing?'playing':'paused';
 },[playing]);
 useEffect(()=>{
  if(!('mediaSession' in navigator))return;
  const session=navigator.mediaSession;
  const skip=(seconds:number)=>{
   const player=audio.current;
   if(!player)return;
   const end=Number.isFinite(player.duration)?player.duration:player.currentTime+seconds;
   player.currentTime=Math.max(0,Math.min(end,player.currentTime+seconds));
  };
  const handlers:[MediaSessionAction,MediaSessionActionHandler][]=[
   ['play',()=>latest.current.play()],
   ['pause',()=>audio.current?.pause()],
   ['seekbackward',details=>skip(-(details.seekOffset??10))],
   ['seekforward',details=>skip(details.seekOffset??10)],
   ['seekto',details=>{const player=audio.current;if(player&&details.seekTime!==undefined&&Number.isFinite(details.seekTime))player.currentTime=details.seekTime;}],
   ['stop',()=>latest.current.stop()],
  ];
  for(const [action,handler] of handlers){
   try{session.setActionHandler(action,handler);}catch{/* action not supported on this browser */}
  }
  const player=audio.current;
  const position=()=>{
   if(!player||!Number.isFinite(player.duration)||player.duration<=0)return;
   try{session.setPositionState({duration:player.duration,playbackRate:player.playbackRate||1,position:Math.min(player.currentTime,player.duration)});}catch{/* ignore */}
  };
  player?.addEventListener('timeupdate',position);
  player?.addEventListener('ratechange',position);
  player?.addEventListener('loadedmetadata',position);
  return ()=>{
   player?.removeEventListener('timeupdate',position);
   player?.removeEventListener('ratechange',position);
   player?.removeEventListener('loadedmetadata',position);
   for(const [action] of handlers){
    try{session.setActionHandler(action,null);}catch{/* ignore */}
   }
  };
 },[audio]);
}
