import type {RefObject} from 'react';
import SermonAnimation from './SermonAnimation';
import cues from './immeasurable-love-cues.json';
import visualCuts from './immeasurable-love-visual-cuts.json';
import scenes from './immeasurable-love-scenes.json';
import timing from './immeasurable-love-caption-timing.json';
import {loveArt, paintLove} from './love-paint';


for(const [index,cut] of visualCuts.entries()){
 const previous=visualCuts[index-1];
 if(!loveArt.has(cut.art)||!Number.isFinite(cut.start)||(previous?cut.start<=previous.start||cut.start-previous.start>60||cut.art===previous.art:cut.start!==0))
  throw new Error('Invalid Immeasurable Love visual cut '+index);
}
if(scenes.length!==timing.length||scenes.length===0)throw new Error('Invalid Immeasurable Love scene count');
for(const [index,scene] of scenes.entries()){
 const cue=cues[scene.cue],entry=timing[index],previous=scenes[index-1];
 const previousEnd=timing[index-1]?.words.at(-1)?.end;
 const first=entry?.words[0];
 if(!cue?.text.includes(scene.line)||entry?.cue!==scene.cue||!loveArt.has(scene.art)
  ||!Number.isFinite(scene.start)||(previous&&scene.start<=previous.start)
  ||!first||entry.words.map(word=>word.text).join(' ')!==scene.line
  ||(previousEnd!==undefined&&first.start-previousEnd<5.499)
  ||entry.words.some((word,i)=>!Number.isFinite(word.start)||!Number.isFinite(word.end)
    ||word.end<=word.start||word.start<cue.start-.001||(i>0&&word.start<(entry.words[i-1]?.end??Infinity))))
  throw new Error('Invalid Immeasurable Love scene at cue '+scene.cue);
}

export default function ImmeasurableLoveAnimation({audio,time,playing}:{audio:RefObject<HTMLAudioElement|null>;time:number;playing:boolean}){
 return <SermonAnimation audio={audio} time={time} playing={playing} label="Immeasurable Love animation"
  cues={cues} scenes={scenes} timing={timing} paint={paintLove} visualCuts={visualCuts} captionHold={4} captionGap gentleReducedMotion/>;
}
