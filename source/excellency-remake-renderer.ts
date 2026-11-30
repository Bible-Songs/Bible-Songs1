import {makeExcellencyTimeline} from './excellency-kinetic';
import {paintExcellencyAB} from './excellency-remake-ab';
import {paintExcellencyCDE} from './excellency-remake-cde';
import {paintExcellencyFGHI} from './excellency-remake-fghi';
import cues from './excellency-cues.json';
import data from './excellency-remake-schedule.json';
import type {TimedCaption} from './caption-timeline';
import {H,W,motes,vignette} from './love-kit';

import {extraExcellencyBridges} from './excellency-remake-bridges';
const paintings={...paintExcellencyAB,...paintExcellencyCDE,...paintExcellencyFGHI,...extraExcellencyBridges};

export const excellencyDuration=data.duration;
export const excellencyCaptions:readonly TimedCaption[]=data.captions;
export const excellencyCuts=data.cuts;
if(!Number.isFinite(excellencyDuration)||excellencyDuration<5000||!excellencyCuts.length||excellencyCaptions.length!==83)
 throw Error('Incomplete Excellency remake schedule');
for(const [index,caption] of excellencyCaptions.entries()){
 const before=excellencyCaptions[index-1];
 if(caption.id!==index||!cues[data.captions[index]?.cue??-1]?.text.includes(caption.line)
  ||!caption.words.length||caption.words.map(word=>word.text).join(' ')!==caption.line
  ||caption.start!==caption.words[0]?.start||caption.end!==caption.words.at(-1)?.end
  ||(before&&caption.start-before.end<5.49)
  ||caption.words.some((word,i)=>!Number.isFinite(word.start)||!Number.isFinite(word.end)||word.end<=word.start
   ||(i>0&&word.start<(caption.words[i-1]?.end??Infinity))))throw Error('Invalid Excellency caption '+index);
}
for(const [index,cut] of excellencyCuts.entries()){
 const previous=excellencyCuts[index-1];
 if(!Number.isFinite(cut.start)||(!previous?cut.start!==0:cut.start<=previous.start||cut.start-previous.start>60)
  ||!paintings[cut.art])throw Error('Invalid Excellency picture cut '+index);
}
if(excellencyDuration-(excellencyCuts.at(-1)?.start??0)>60)throw Error('Excellency ending needs another picture cut');

export function createExcellencyRenderer(canvas:HTMLCanvasElement, light:HTMLElement, box:HTMLElement, reduced:boolean){
 const context=canvas.getContext('2d',{alpha:false});
 if(!context)throw Error('Canvas is unavailable');
 const timeline=makeExcellencyTimeline(canvas,light,excellencyCaptions,box,excellencyDuration,reduced);
 return {
  renderAt(timeInSeconds:number){
   if(!Number.isFinite(timeInSeconds))throw Error('Invalid Excellency animation time');
   const time=Math.min(excellencyDuration,Math.max(0,timeInSeconds));
   const cut=excellencyCuts[excellencyCuts.findLastIndex(cut=>cut.start<=time)];
   if(!cut||!context)throw Error('No Excellency artwork at this time');
   const t=reduced?time*.35:time;
   const elapsed=(time-cut.start)*(reduced?.35:1);
   timeline.seek(time);
   context.save();
   try{
    context.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    const paint=paintings[cut.art];
    if(!paint)throw Error('No painter for Excellency cut '+cut.art);
    paint(context,t,elapsed);
    motes(context,t*.45,0,0,W,H,'#ffc77d',24,1.1,2.4);
    vignette(context,.16);
   }finally{context.restore();}
  },
  destroy(){timeline.destroy();},
 };
}
