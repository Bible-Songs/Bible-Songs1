import {useSyncExternalStore} from 'react';

// Captions on/off, shared by the player's CC button and the animations, and remembered on this device.
const key='bible-songs-captions',changed='bible-songs-captions-changed';
const shown=()=>localStorage.getItem(key)!=='off';
function subscribe(listener:()=>void){
 window.addEventListener(changed,listener);
 return ()=>window.removeEventListener(changed,listener);
}
export function toggleCaptions(){
 localStorage.setItem(key,shown()?'off':'on');
 window.dispatchEvent(new Event(changed));
}
export const useCaptionsShown=()=>useSyncExternalStore(subscribe,shown);
