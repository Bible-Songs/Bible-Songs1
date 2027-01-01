import {usePreferenceHistory} from './preference-history';
import {layouts,themes,useAppearance} from './appearance';
import AccountPages, {type AccountPage} from './AccountPages';
import {parsePreferences,useAccountSync,type Preferences} from './account-sync';
import PlaybackSpeed from './PlaybackSpeed';
import ListeningLibrary,{libraryTitles} from './ListeningLibrary';
import {dramaCues} from './drama';
import {APP_VERSION} from './version';
import {mediaUrl} from './mediaUrl';
import {useEffect,useMemo,useRef,useState} from 'react';
import BackToTop from './BackToTop';
import {clearMediaSession,useMediaSession} from './media-session';
import {Music2,Compass,Heart,BookOpen,Search,Play,Pause,Volume2,Repeat,ArrowUpRight,Headphones,Download,SkipBack,SkipForward,Timer} from 'lucide-react';
import song from '../public/originals/genesis-1/song.json';
import scripture from '../public/originals/genesis-1/scripture.json';
import listening from '../public/originals/genesis-1/listening.json';
import singingChapterTimes from '../public/originals/genesis-1/singing-chapters.json';
import singingBlocks from '../public/originals/genesis-1/singing-blocks.json';
import {nextReadingVoice,readingBoundaries,type SentenceCue,type VoiceOrder} from './reading-cues';
type Segment={key:string;verse?:number;section?:string;text?:string;start:number;end:number;sentenceCues?:SentenceCue[];lines?:([number,number|null]|null)[]};
type ReadingTrack={voiceId:string;content:string;mode:string;audio:string;duration:number;segments:Segment[];creation:string};
type Chapter={number:number;chapter:string;source:string;verses:{verse:number;text:string}[];recordings:ReadingTrack[]};
type VoiceChange={voiceId:string;audio:string;at:number|null;start:number};
const listeningTracks:ReadingTrack[]=listening.recordings;
const books=['Genesis','Luke','Romans'] as const;
// The Bible songs come in blocks: Genesis 1:1–9:29 is one file per singer, and each later block (from Genesis 10) has its own file.
// Each chapter plays its own part of its block's file.
const singingTimes=singingChapterTimes as unknown as Record<string,Record<string,Segment[]>>;
const isBibleSinging=(track:ReadingTrack)=>track.mode==='singing'&&track.content==='bible';
type SingingBlock={fromChapter:number;audio:string;durations:Record<string,number>};
const blocks:SingingBlock[]=[...singingBlocks.blocks].sort((a,b)=>b.fromChapter-a.fromChapter);
const blockTrack=(number:number,track:ReadingTrack):ReadingTrack=>{
 const block=blocks.find(item=>number>=item.fromChapter);
 const duration=block?.durations[track.voiceId];
 return block&&duration?{...track,audio:block.audio.replace('{voice}',track.voiceId),duration}:track;
};
const singingFor=(number:number)=>listeningTracks.filter(isBibleSinging).flatMap(track=>{
 const segments=singingTimes[String(number)]?.[track.voiceId];
 return segments?.length?[{...blockTrack(number,track),segments}]:[];
});
const firstChapter:Chapter={number:1,...scripture,recordings:[...listeningTracks.filter(track=>!isBibleSinging(track)),...singingFor(1)]};
const hasSong=(chapter:Chapter)=>chapter.recordings.some(isBibleSinging);
const durationChoices=[[10,'10 min'],[30,'30 min'],[60,'1 hour'],[120,'2 hours'],[180,'3 hours'],[300,'5 hours'],[420,'7 hours'],[600,'10 hours']] as const;
const firstRecording=(()=>{
 const recording=song.recordings[0];
 if(!recording)throw new Error('Missing Genesis recording');
 return recording;
})();
const chapters:Chapter[]=[
 firstChapter,
 ...Object.values(import.meta.glob<Chapter>('../public/readings/*/chapter.json',{eager:true,import:'default'})).map(chapter=>
  bookIndex(chapter)===0&&singingTimes[String(chapter.number)]?{...chapter,recordings:[...chapter.recordings,...singingFor(chapter.number)]}:chapter),
].sort((a,b)=>bookIndex(a)-bookIndex(b)||a.number-b.number);
function bookIndex(chapter:Chapter){return books.findIndex(book=>chapter.chapter.startsWith(book+' '));}
const chapterId=(chapter:Chapter)=>bookIndex(chapter)===0?String(chapter.number):chapter.chapter.toLowerCase().replace(' ','-');
const readingRanges=books.flatMap((book,index)=>{
 const end=chapters.filter(chapter=>bookIndex(chapter)===index).at(-1)?.number;
 return end?[`${book} 1–${end}`]:[];
});
const readingRange=readingRanges.join(' · ');
const base=import.meta.env.BASE_URL;
const photo=base+'lake.jpg';
const fmt=(n:number)=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`;
type Tab='Bible'|'Listening Library'|'My favorites'|AccountPage;
const accountPages=['Recovery centre','Sync & backups','About'] as const;
export default function Home({user,onSignOut,signingOut=false}:{user:{id:string;email?:string};onSignOut?:()=>Promise<void>;signingOut?:boolean}){
 const key=`bible-songs:original-favorites:${user.id}`;
 const [tab,setTab]=useState<Tab>('Listening Library'),[query,setQuery]=useState(''),[liked,setLiked]=useState(()=>{try{return localStorage.getItem(key)==='true';}catch{return false;}}),[playing,setPlaying]=useState(false),[time,setTime]=useState(0),[duration,setDuration]=useState(song.duration),[volume,setVolume]=useState(.75),[repeat,setRepeat]=useState(false),[message,setMessage]=useState(''),[content,setContent]=useState<'bible'|'lyrics'>('bible'),[mode,setMode]=useState<'reading'|'singing'>('reading'),[recording,setRecording]=useState('classic');
 const [speed,setSpeed]=useState(()=>{
  try{return parsePreferences({favorite:false,speed:Number(localStorage.getItem(key+':speed'))})?.speed??1;}
  catch{return 1;}
 });
 const appearance=useAppearance(key);
 const [hiddenReadings,setHiddenReadings]=useState<string[]>(()=>{
  try{
   return parsePreferences({favorite:false,speed:1,hiddenReadings:JSON.parse(localStorage.getItem(key+':hidden-readings')??'[]')})?.hiddenReadings??[];
  }catch{return [];}
 });
 const preferences={favorite:liked,speed,hiddenReadings};
 function applyPreferences(value:Preferences){setLiked(value.favorite);setSpeed(value.speed);setHiddenReadings(value.hiddenReadings);}
 const syncState=useAccountSync(user.id,preferences,applyPreferences);
 const preferenceHistory=usePreferenceHistory(key,preferences,syncState.status);
 const headerSearch=useRef<HTMLInputElement>(null);
 const accountMenu=useRef<HTMLDetailsElement>(null);
 const activeAccountPage=accountPages.find(page=>page===tab);
 useEffect(()=>{
  try{localStorage.setItem(key,String(liked));localStorage.setItem(key+':speed',String(speed));localStorage.setItem(key+':hidden-readings',JSON.stringify(hiddenReadings));}
  catch{}
 },[key,liked,speed,hiddenReadings]);
 function navigate(page:Tab){
  if(page!=='Bible'&&page!=='My favorites'){audio.current?.pause();leaveBibleReading();setTimerLeft(null);}
  if(accountMenu.current)accountMenu.current.open=false;
  setTab(page);setQuery('');
 }
 function focusSearch(){
  if(tab==='Listening Library'){
   document.querySelector<HTMLInputElement>('.library-search input')?.focus();
   return;
  }
  if(activeAccountPage){navigate('Bible');requestAnimationFrame(()=>headerSearch.current?.focus());return;}
  headerSearch.current?.focus();
 }
 const [chapter,setChapter]=useState(firstChapter);
 const [voiceChange,setVoiceChange]=useState<VoiceChange|null>(null);
 const [readingVoices,setReadingVoices]=useState<string[]|null>(null);
 const [voiceOrder,setVoiceOrder]=useState<VoiceOrder>('rotating');
 const [continuing,setContinuing]=useState(false);
 const [timerLeft,setTimerLeft]=useState<number|null>(null);
 const [timerFrom,setTimerFrom]=useState(chapterId(firstChapter));
 const [timerMinutes,setTimerMinutes]=useState(30);
 const songMissing=content==='bible'&&mode==='singing'&&!hasSong(chapter);
 const isReading=mode==='reading'||content!=='bible'||songMissing,isBible=content==='bible';
 const bibleReading=isBible&&isReading;
 const hasMusic=isBible&&chapterId(chapter)==='1';
 const tracks=isBible?chapter.recordings:listeningTracks;
 const playMode=isReading?'reading':'singing';
 const getTrack=(voiceId:string)=>tracks.find(t=>t.voiceId===voiceId&&t.content===content&&t.mode===playMode);
 const availableRecordings=song.recordings.filter(r=>!isBible&&!isReading||r.id!=='instrumental'&&getTrack(r.id));
 const selectedRecording=availableRecordings.find(r=>r.id===recording)||availableRecordings[0]||firstRecording;
 const chapterVoices=readingVoices?.filter(id=>availableRecordings.some(voice=>voice.id===id));
 const voicePool=chapterVoices?.length?chapterVoices:[selectedRecording.id];
 const selectedEntry=getTrack(selectedRecording.id);
 // First verse the chosen song covers in this chapter.
 const sungFrom=isBible&&!isReading?selectedEntry?.segments[0]?.verse??1:1;
 const boundaries=useMemo(
  ()=>bibleReading&&selectedEntry?readingBoundaries(chapter.verses,selectedEntry.segments):[],
  [bibleReading,chapter,selectedEntry],
 );
 const trackAudio=(voice:typeof selectedRecording)=>!isBible&&!isReading?voice.audio:getTrack(voice.id)?.audio||'';
 const selectedAudio=trackAudio(selectedRecording);
 const trackTitle=isBible?chapter.chapter:song.title;
 const cueTime=time+.001;
 const currentSegment=selectedEntry?.segments.find(s=>cueTime>=s.start&&cueTime<s.end);
 // The last verse reached, kept during breaks so earlier verses stay hidden.
 const reachedSegment=selectedEntry?.segments.findLast(s=>cueTime>=s.start);
 // In singing, each chapter is a part of one long file: play only that part.
 const sungTo=isBible&&!isReading?selectedEntry?.segments.at(-1)?.verse??chapter.verses.length:chapter.verses.length;
 const partialSong=sungTo<chapter.verses.length;
 const chapterPart=isBible&&!isReading&&selectedEntry?.segments.length?selectedEntry.segments:undefined;
 const rangeStart=chapterPart&&chapterId(chapter)!=='1'?chapterPart[0]?.start??0:0;
 const loadedAudio=useRef('');
 // Right after a singer change the duration state still belongs to the old file.
 const fileLength=loadedAudio.current===selectedAudio?duration:selectedEntry?.duration||duration;
 const rangeEnd=chapterPart?Math.min(chapterPart.at(-1)?.end??fileLength,fileLength):duration;
 const rangeLimited=!!chapterPart;
 const vocal=selectedRecording.id!=='instrumental';
 const audio=useRef<HTMLAudioElement>(null),chapterControls=useRef<HTMLElement>(null);
 const resume=useRef<{audio:string;start:number}|null>(null);
 const passageReader=useRef<HTMLElement>(null);
 const bottomPlayer=useRef<HTMLDivElement>(null);
 const lastActive=useRef<Element|null>(null);
 useEffect(()=>{
  // Each time a new line is reached, move it up to the top of the screen.
  if(!playing){lastActive.current=null;return;}
  const line=passageReader.current?.querySelector('[aria-current="true"]');
  if(!line||line===lastActive.current)return;
  lastActive.current=line;
  const top=line.getBoundingClientRect().top-24;
  if(Math.abs(top)>4)window.scrollBy({top,behavior:'smooth'});
 },[playing,time,selectedAudio]);
 useEffect(()=>{try{const saved=localStorage.getItem(key+':voice');if(saved&&song.recordings.some(r=>r.id===saved))setRecording(saved)}catch{}},[key]);
 useEffect(()=>{if(audio.current)audio.current.volume=volume},[volume]);
 useEffect(()=>{
  const track=audio.current;
  const transition=resume.current?.audio===selectedAudio?resume.current:null;
  resume.current=null;
  const start=transition?.start??rangeStart;
  setDuration(selectedEntry?.duration||song.duration);
  try{localStorage.setItem(key+':voice',selectedRecording.id)}catch{}
  if(!track)return;
  if(loadedAudio.current===selectedAudio){
   // Same song file, another chapter: no reload, so the change is seamless.
   if(Math.abs(track.currentTime-start)>.75){track.currentTime=start;setTime(start);}
   if(transition){if(track.paused)void play(track);}
   else track.pause();
   return;
  }
  loadedAudio.current=selectedAudio;
  setTime(start);
  setPlaying(false);
  track.pause();
  track.load();
  track.currentTime=start;
  if(transition)void play(track);
 },[selectedAudio,chapterId(chapter),playMode,key]);
 const finishRef=useRef<()=>void>(()=>{});
 const rangeDone=useRef(false);
 useEffect(()=>{
  const track=audio.current;
  rangeDone.current=false;
  if(!track||!rangeLimited)return;
  let timer:number|undefined;
  function check(){
   window.clearTimeout(timer);
   if(!track||track.paused||track.seeking||track.ended)return;
   const remaining=rangeEnd-track.currentTime;
   if(remaining>.02){
    rangeDone.current=false;
    timer=window.setTimeout(check,Math.min(250,Math.max(8,1000*remaining/track.playbackRate)));
    return;
   }
   if(!rangeDone.current){rangeDone.current=true;finishRef.current();}
  }
  const events=['playing','timeupdate','seeked','ratechange'];
  events.forEach(event=>track.addEventListener(event,check));
  check();
  return ()=>{
   window.clearTimeout(timer);
   events.forEach(event=>track.removeEventListener(event,check));
  };
 },[rangeLimited,rangeEnd,selectedAudio]);
 useEffect(()=>{
  if(timerLeft===null||!playing)return;
  const id=window.setInterval(()=>setTimerLeft(left=>left===null?null:Math.max(0,left-1)),1000);
  return ()=>window.clearInterval(id);
 },[timerLeft===null,playing]);
 useEffect(()=>{
  if(timerLeft!==0)return;
  audio.current?.pause();
  setTimerLeft(null);
  setMessage('Play by duration has finished.');
 },[timerLeft]);
 useEffect(()=>{
  const track=audio.current;
  if(!track||!voiceChange||voiceChange.at===null)return;
  const {at,audio:nextAudio,start,voiceId}=voiceChange;
  let timer:number|undefined;
  function check(){
   window.clearTimeout(timer);
   if(!track||track.paused||track.seeking||track.ended)return;
   const remaining=at-track.currentTime;
   if(remaining<=.005){
    resume.current={audio:nextAudio,start};
    track.pause();
    setVoiceChange(null);
    setRecording(voiceId);
    return;
   }
   timer=window.setTimeout(check,Math.min(250,Math.max(8,1000*remaining/track.playbackRate)));
  }
  const events=['playing','timeupdate','seeked','ratechange'];
  events.forEach(event=>track.addEventListener(event,check));
  check();
  return ()=>{
   window.clearTimeout(timer);
   events.forEach(event=>track.removeEventListener(event,check));
  };
 },[voiceChange,selectedAudio]);
 async function play(track:HTMLAudioElement){
  try{await track.play();setMessage('')}catch(error){
   if(!(error instanceof DOMException&&error.name==='AbortError'))setMessage('The audio could not start. Please try again.');
  }
 }
 function toggle(){
  const track=audio.current;
  if(!track)return;
  if(playing){track.pause();return;}
  if(rangeLimited&&(track.currentTime>=rangeEnd-.1||track.currentTime<rangeStart-.5)){track.currentTime=rangeStart;setTime(rangeStart);}
  void play(track);
 }
 useMediaSession(audio,{title:trackTitle,artist:isBible?'Berean Standard Bible':'Original lyrics',album:'Bible Songs'},{play:()=>{const track=audio.current;if(track)void play(track);},stop:()=>{audio.current?.pause();clearMediaSession();}},playing);
 useEffect(()=>{
  if(audio.current)audio.current.playbackRate=speed;
 },[speed,selectedAudio]);
 function queueVoice(voiceId:string,position:number,boundary?:typeof boundaries[number]){
  const target=getTrack(voiceId);
  if(!target)return;
  const next=boundary??boundaries.find(cue=>cue.start>position+.005);
  const segment=target.segments.find(item=>item.verse===next?.verse);
  const start=next?.offset===0?segment?.start:segment?.sentenceCues?.find(cue=>cue.offset===next?.offset)?.start;
  if(next&&start===undefined)return;
  setVoiceChange({voiceId,audio:target.audio,at:next?.start??null,start:start??0});
 }
 function queueFromPool(voices:string[],position:number,order:VoiceOrder){
  if(order==='drama'){
   const cues=dramaCues(chapter.number,chapter.verses,boundaries,books[bookIndex(chapter)]==='Romans'?'romans':books[bookIndex(chapter)]==='Luke'?'luke':'genesis');
   const next=cues.find(cue=>cue.start>position+.005&&(getTrack(cue.voice)?.voiceId??availableRecordings[0]?.id)!==selectedRecording.id);
   if(next)queueVoice(getTrack(next.voice)?.voiceId??(availableRecordings[0]?.id??selectedRecording.id),position,next);
   else setVoiceChange(null);
   return;
  }
  const next=nextReadingVoice(voices,selectedRecording.id,order);
  if(next)queueVoice(next,position);
  else setVoiceChange(null);
 }
 function updateVoicePool(voices:string[]){
  const next=availableRecordings.map(option=>option.id).filter(id=>voices.includes(id));
  const first=next[0];
  if(!first)return;
  setReadingVoices(next);
  const track=audio.current;
  if(track&&!track.paused&&!track.ended){
   queueFromPool(next,track.currentTime,voiceOrder);
   return;
  }
  setVoiceChange(null);
  if(!next.includes(selectedRecording.id))setRecording(first);
 }
 function chooseRecording(voiceId:string){
  // A new singer while playing: carry on from the same verse in the new voice.
  const track=audio.current;
  const voice=availableRecordings.find(option=>option.id===voiceId);
  if(voiceId===selectedRecording.id){setVoiceChange(null);return;}
  if(!track||track.paused||track.ended||!voice){setVoiceChange(null);setRecording(voiceId);return;}
  const now=track.currentTime;
  const target=getTrack(voiceId);
  const from=selectedEntry?.segments.find(segment=>now>=segment.start&&now<segment.end);
  const match=(segment?:Segment)=>segment&&(target?.segments.find(item=>item.key===segment.key)??target?.segments.find(item=>item.verse===segment.verse));
  // Let the current singer finish this line; the new singer starts on the next line.
  if(from){
   const here=match(from);
   // Genesis 2 to 4: switch at the end of the line inside the verse.
   if(from.lines&&here?.lines){
    const old=from.lines,mine=here.lines;
    let i=-1;
    old.forEach((line,index)=>{if(line&&line[0]<=now)i=index;});
    const cur=i>=0?old[i]:null;
    let j=i+1;
    while(j<old.length&&!(old[j]&&mine[j]))j++;
    const oldNext=old[j],newNext=mine[j];
    const sungEnd=cur?.[1]??null;
    if(oldNext&&newNext){
     const at=sungEnd!==null?Math.min(oldNext[0]-.1,sungEnd+.8):oldNext[0]-.1;
     if(at<=now+.2){track.pause();resume.current={audio:trackAudio(voice),start:Math.max(newNext[0]-.1,0)};setVoiceChange(null);setRecording(voiceId);return;}
     setVoiceChange({voiceId,audio:trackAudio(voice),at,start:Math.max(newNext[0]-.1,0)});
     return;
    }
    // Last line of the verse: if it is already sung (repeat or interlude), switch now.
    if(sungEnd!==null){
     const list=selectedEntry?.segments??[];
     const to=match(list[list.indexOf(from)+1]);
     const start=to?.start??here.end;
     if(now>=sungEnd+.3){track.pause();resume.current={audio:trackAudio(voice),start:Math.max(start-.3,0)};setVoiceChange(null);setRecording(voiceId);return;}
     setVoiceChange({voiceId,audio:trackAudio(voice),at:Math.min(sungEnd+.8,from.end),start});
     return;
    }
   }
   const list=selectedEntry?.segments??[];
   const next=list[list.indexOf(from)+1];
   const to=match(next);
   const start=to?.start??here?.end??0;
   setVoiceChange({voiceId,audio:trackAudio(voice),at:from.end,start});
   return;
  }
  // Between lines (intro or interlude): switch now, at the next line.
  const upcoming=selectedEntry?.segments.find(segment=>segment.start>now);
  const to=match(upcoming);
  resume.current={audio:trackAudio(voice),start:to?Math.max(to.start-.3,0):target?.segments.length?target.segments[0]?.start??0:now};
  setVoiceChange(null);
  setRecording(voiceId);
 }
 function toggleVoice(voiceId:string){
  const track=audio.current;
  if(voicePool.length===1&&!voicePool.includes(voiceId)&&track&&!track.paused&&!track.ended){
   updateVoicePool([voiceId]);
   return;
  }
  updateVoicePool(voicePool.includes(voiceId)?voicePool.filter(id=>id!==voiceId):[...voicePool,voiceId]);
 }
 function chooseVoiceOrder(order:VoiceOrder){
  setVoiceOrder(order);
  const track=audio.current;
  if(order==='drama'&&track?.paused){setVoiceChange(null);setRecording(getTrack('warm')?'warm':(availableRecordings[0]?.id??selectedRecording.id));return;}
  if(track&&(!track.paused||voiceChange))queueFromPool(voicePool,track.currentTime,order);
 }
 function startTrack(track:HTMLAudioElement){
  setPlaying(true);
  if(bibleReading&&!voiceChange&&!track.seeking)queueFromPool(voicePool,track.currentTime,voiceOrder);
 }
 function seekTo(start:number){
  const track=audio.current;
  if(!track)return;
  track.currentTime=start;
  setTime(start);
  if(voiceOrder==='drama'&&bibleReading)queueFromPool(voicePool,start,voiceOrder);
  else if(voiceChange&&!bibleReading)chooseRecording(voiceChange.voiceId);
  else if(voiceChange)queueVoice(voiceChange.voiceId,start);
 }
 function playFrom(start:number){
  if(bibleReading&&voiceOrder==='drama'){
   const cue=dramaCues(chapter.number,chapter.verses,boundaries,books[bookIndex(chapter)]==='Romans'?'romans':books[bookIndex(chapter)]==='Luke'?'luke':'genesis').reverse().find(item=>item.start<=start+.001);
   const target=cue&&getTrack(cue.voice);
   const source=selectedEntry?.segments.find(segment=>start>=segment.start&&start<segment.end);
   const segment=target?.segments.find(item=>item.verse===source?.verse);
   const offset=source?.sentenceCues?.find(item=>item.start===start)?.offset;
   const destination=offset===undefined?segment?.start:segment?.sentenceCues?.find(item=>item.offset===offset)?.start;
   if(target&&destination!==undefined&&target.audio!==selectedAudio){
    resume.current={audio:target.audio,start:destination};
    audio.current?.pause();
    setVoiceChange(null);
    setRecording(target.voiceId);
    return;
   }
  }
  seekTo(start);
  if(audio.current)void play(audio.current);
 }
 function continueChapters(){
  const track=audio.current;
  if(!track)return;
  if(continuing){
   resume.current=null;
   setContinuing(false);
   track.pause();
   return;
  }
  setRepeat(false);
  setContinuing(true);
  if(track.paused)void play(track);
 }
 function entryFor(next:Chapter,voiceId:string){
  const sing=mode==='singing'&&hasSong(next);
  const options=next.recordings.filter(track=>track.content==='bible'&&track.mode===(sing?'singing':'reading'));
  return options.find(track=>track.voiceId===voiceId)??options.find(track=>readingVoices?.includes(track.voiceId))
   ??song.recordings.filter(r=>r.id!=='instrumental').map(r=>options.find(track=>track.voiceId===r.id)).find(Boolean);
 }
 const startFor=(next:Chapter,entry:ReadingTrack)=>entry.mode==='singing'&&chapterId(next)!=='1'?entry.segments[0]?.start??0:0;
 function switchChapter(next:Chapter,autoplay:boolean,voiceId=selectedRecording.id){
  setVoiceChange(null);
  const entry=entryFor(next,voiceId);
  const track=audio.current;
  if(entry&&next===chapter&&entry.audio===selectedAudio&&track){
   const start=startFor(next,entry);
   track.currentTime=start;
   setTime(start);
   if(autoplay)void play(track);
   return;
  }
  if(entry){
   if(autoplay)resume.current={audio:entry.audio,start:startFor(next,entry)};
   if(entry.mode===mode)setRecording(entry.voiceId);
  }
  setChapter(next);
  setQuery('');
 }
 function chapterStep(current:Chapter,step:number){
  return chapters[(chapters.indexOf(current)+step+chapters.length)%chapters.length]??current;
 }
 function followingChapter(current:Chapter){
  const next=chapterStep(current,1);
  // Singing: after the last song, go back to the chosen chapter.
  if(mode==='singing'&&hasSong(current)&&!hasSong(next))
   return chapters.find(item=>chapterId(item)===timerFrom&&hasSong(item))??chapters.find(hasSong)??next;
  return next;
 }
 function finishTrack(){
  const track=audio.current;
  if(repeat&&rangeLimited&&track){track.currentTime=rangeStart;setTime(rangeStart);void play(track);return;}
  if(isBible&&(continuing||timerLeft!==null)){
   const voiceId=bibleReading&&voiceOrder==='drama'?'warm':voiceChange?.voiceId??selectedRecording.id;
   switchChapter(followingChapter(chapter),true,voiceId);
   return;
  }
  setPlaying(false);
  if(rangeLimited)track?.pause();
  if(!bibleReading)return;
  const voiceId=voiceOrder==='drama'?'warm':voiceChange?.voiceId??selectedRecording.id;
  setVoiceChange(null);
  setContinuing(false);
  if(voiceChange){
   if(repeat)resume.current={audio:voiceChange.audio,start:0};
   setRecording(voiceId);
  }
 }
 finishRef.current=finishTrack;
 function startTimer(){
  const target=chapters.find(item=>chapterId(item)===timerFrom)??chapter;
  setRepeat(false);
  setContinuing(false);
  setTimerLeft(timerMinutes*60);
  switchChapter(target,true);
 }
 function stopTimer(){setTimerLeft(null);audio.current?.pause();}
 const clock=(seconds:number)=>`${Math.floor(seconds/3600)}:${String(Math.floor(seconds%3600/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
 function favorite(){setLiked(!liked);}
 function read(){setContent('bible');setMode('reading');setTab('Bible');setQuery('');requestAnimationFrame(()=>chapterControls.current?.scrollIntoView({behavior:'smooth',block:'start'}))}
 function chooseChapter(id:string){
  const next=chapters.find(item=>chapterId(item)===id);
  if(!next||next===chapter)return;
  switchChapter(next,!!audio.current&&!audio.current.paused);
 }
 function chooseBible(){
  setContent('bible');
 }
 function leaveBibleReading(){
  resume.current=null;
  setVoiceChange(null);
  setReadingVoices(null);
  setContinuing(false);
 }
 function search(value:string){
  setQuery(value);
  if(tab!=='Listening Library')setTab('Bible');
  const match=chapters.find(item=>item.chapter.toLowerCase()===value.trim().toLowerCase());
  if(match){setContent('bible');chooseChapter(chapterId(match));}
 }
 const visible=(tab!=='My favorites'||liked)&&[...chapters.map(item=>item.chapter),song.title].some(title=>title.toLowerCase().includes(query.trim().toLowerCase()));
 const currentSection=isBible?undefined:mode==='singing'?song.sections.find(s=>time>=s.start&&time<s.end):currentSegment?song.sections[Number(currentSegment.key.split('-')[0])]:undefined;
 const reachedSection=isBible?undefined:mode==='singing'?song.sections.findLast(s=>time>=s.start):reachedSegment?song.sections[Number(reachedSegment.key.split('-')[0])]:undefined;
 return <div className={`shell original-library${activeAccountPage?' account-view':''}`} data-theme={appearance.dark?'dark':'light'} data-layout={appearance.layout?.toLowerCase()}><aside className="sidebar"><a className="brand" href={base}><span className="brand-icon"><Music2 size={25}/></span>Bible Songs</a><div className="tagline">SCRIPTURE. SET TO MUSIC.</div><nav>{([{name:'Bible',Icon:Compass},{name:'Listening Library',Icon:Headphones},{name:'My favorites',Icon:Heart}] as const).map(({name,Icon})=><button className={tab===name?'active':''} onClick={()=>navigate(name)} key={name}><Icon size={19}/>{name}</button>)}</nav><div className="side-label">BIBLE READINGS</div><button className="daily" onClick={read}><BookOpen size={20}/><span className="sidebar-reading-ranges">{readingRanges.map(range=><span key={range}>{range}</span>)}<small>Choose a chapter</small></span></button><div className="sidebar-account"><div className="side-label">ACCOUNT</div>
 <nav aria-label="Account pages">{accountPages.map(page=><button type="button" className={tab===page?'active':''} key={page} onClick={()=>navigate(page)}>{page}</button>)}</nav>
 <span className="sidebar-version">Version {APP_VERSION}</span></div></aside>
 <main><header className="app-header"><div className="breadcrumb">{tab}</div><div className="header-actions">
 <span className="sync-status" role="status">{syncState.status}</span>
 <button className="header-action" type="button" disabled={syncState.busy} onClick={()=>void syncState.sync()}>Sync now</button>
 <button className="header-action" type="button" onClick={focusSearch}><Search size={15}/>Search</button>
 <details className="header-account" ref={accountMenu}><summary className="header-action">Account</summary><div className="account-popover">
  {user.email&&<p>{user.email}</p>}
  <div className="account-actions" role="group" aria-label="Layout">
   {layouts.map(layout=><button key={layout} className="header-action" type="button" aria-pressed={appearance.layout===layout} onClick={()=>appearance.setLayout(layout)}>{layout}</button>)}
   {appearance.layout&&<button className="header-action" type="button" onClick={()=>appearance.setLayout(undefined)}>Responsive layout</button>}
  </div>
  <div className="account-actions">
   <button className="header-action" type="button" onClick={()=>navigate('Sync & backups')}>Troubleshoot Sync</button>
   {onSignOut&&<button className="header-action" type="button" disabled={signingOut} onClick={()=>void onSignOut()}>{signingOut?'Logging out…':'Log out'}</button>}
  </div>
  <fieldset className="account-theme"><legend>Theme</legend><div className="account-actions">
   {themes.map(theme=><button key={theme} className="header-action" type="button" aria-pressed={appearance.theme===theme} onClick={()=>appearance.setTheme(theme)}>{theme}</button>)}
  </div></fieldset>
 </div></details></div></header>
 {activeAccountPage&&<AccountPages key={activeAccountPage} page={activeAccountPage} preferences={preferences} restore={applyPreferences}
  status={syncState.status} busy={syncState.busy} readCloud={syncState.readCloud} copies={preferenceHistory.copies} problems={preferenceHistory.problems} deleteCopy={preferenceHistory.deleteCopy}
  removed={libraryTitles.filter(reading=>hiddenReadings.includes(reading.filename))}
  restoreReading={id=>setHiddenReadings(current=>current.filter(item=>item!==id))}
  writeCloud={value=>syncState.sync(false,value)} sync={()=>void syncState.sync()}/>}
 {!activeAccountPage&&tab!=='Listening Library'&&<div className="chapter-search"><label className="search"><Search size={17}/>
 <input ref={headerSearch} aria-label="Search chapters and songs" placeholder="Search chapters and songs" value={query} onChange={event=>search(event.target.value)}/></label></div>}

 {tab==='Listening Library'&&<ListeningLibrary speed={speed} onSpeed={setSpeed} hiddenReadings={hiddenReadings} onRemove={id=>setHiddenReadings(current=>Array.from(new Set([...current,id])).sort())}/>}
 {!activeAccountPage&&tab!=='Listening Library'&&<div className="content"><div className="page-heading"><div><div className="eyebrow"><span/> BIBLE SONGS ORIGINALS</div><h1>{tab==='My favorites'?'Keep the music close.':'A new beginning, in song.'}</h1><p>Hear {readingRange}, then explore the original musical setting of Genesis 1.</p></div><span className="edition">ORIGINAL COLLECTION <Music2 size={15}/></span></div>
 {visible?<><section className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(15,37,31,.79),rgba(15,37,31,.08)),url(${photo})`}}><div className="hero-content"><span className="hero-label"><span/> {isBible?chapter.chapter.toUpperCase():'GENESIS 1'} · {isBible?'BEREAN STANDARD BIBLE':'ORIGINAL SONG LYRICS'}</span><h2>{isBible?(chapterId(chapter)==='1'?<>The story<br/>of creation.</>:chapter.chapter):<>Let There<br/>Be Light.</>}</h2><p>{vocal?selectedRecording.name:'Instrumental only'} <span>·</span> {isReading?'Spoken reading':'Sung setting · Genesis 1:1–16:16'}</p><button className="cream-button" onClick={toggle}>{playing?<Pause size={17}/>:<Play size={17} fill="currentColor"/>}{playing?'Pause':isReading?'Play reading':vocal?'Play singing':'Play instrumental'}</button></div><div className="hero-caption">{isBible?`${chapter.chapter.toUpperCase()} · ${sungFrom>1?`SUNG FROM VERSE ${sungFrom}`:partialSong?`SUNG THROUGH VERSE ${sungTo}`:'COMPLETE CHAPTER'}`:'OUR ORIGINAL ADAPTATION'}</div></section>
 <section className="original-status"><Music2 size={22}/><div><strong>Choose the voice for your listening moment</strong><p>{isBible?`Hear ${sungFrom>1?`${chapter.chapter} from verse ${sungFrom}`:partialSong?`${chapter.chapter}, verses 1–${sungTo}`:`the complete ${chapter.chapter} chapter`} in the Berean Standard Bible. Choose reading or singing.`:'These original song lyrics adapt Genesis 1; they are not the complete chapter word for word.'} All voices are synthetic and made with free local tools.</p></div><button className={liked?'liked':''} onClick={favorite} aria-label={liked?'Remove favorite':'Save favorite'}><Heart size={21} fill={liked?'currentColor':'none'}/></button></section>
 <section className="listen-panel vocal-choice-panel" ref={chapterControls}><div className="section-heading"><div><h2>Your choice of vocal</h2><p>Select the words, choose reading or singing, then choose a voice.</p></div><div className="listening-controls">
  {isBible&&<div className="chapter-actions"><label className="chapter-picker">Chapter
   <select value={chapterId(chapter)} onChange={event=>{setQuery('');chooseChapter(event.target.value);}}>
    {chapters.map(item=><option key={chapterId(item)} value={chapterId(item)}>{item.chapter}</option>)}
   </select>
  </label>{bibleReading&&<button type="button" className="continuous-reading" aria-pressed={continuing}
   onClick={continueChapters}>Continuous reading</button>}</div>}
  <div className="listening-toggle content-toggle" role="group" aria-label="Choose text"><button type="button" aria-pressed={isBible} onClick={chooseBible}>Bible (Berean Standard Bible)</button><button type="button" aria-pressed={!isBible} onClick={()=>{if(isBible)leaveBibleReading();setTimerLeft(null);setContent('lyrics');}}>Song lyrics</button></div><div className="listening-toggle" role="group" aria-label="Choose reading or singing"><button type="button" aria-pressed={mode==='reading'||!isBible} onClick={()=>setMode('reading')}>Reading</button><button type="button" aria-pressed={isBible&&mode==='singing'} disabled={!isBible} onClick={()=>{if(mode!=='singing')leaveBibleReading();setMode('singing');}}>Singing</button></div>{songMissing&&<small className="chapter-mode-note">Song coming soon for {chapter.chapter}. Playing the reading for now.</small>}{isBible&&!isReading&&<small className="chapter-mode-note">Songs cover Genesis 1:1–16:16; each chapter plays its own part.{sungFrom>1&&` Verses 1–${sungFrom-1} are not sung yet.`}{partialSong&&` Verses ${sungTo+1}–${chapter.verses.length} are available as readings.`}</small>}</div></div>{bibleReading&&<div className="reading-voice-options">
  <p>{voiceOrder==='drama'?'Drama assigns voices to the narrator and characters at sentence boundaries.':'Choose several voices before playing to change voices after each sentence. With one selected, choosing another during playback switches to it.'}</p>
  <div className="voice-order" role="group" aria-label="Reading voice order">
   <button type="button" aria-pressed={voiceOrder==='rotating'} onClick={()=>chooseVoiceOrder('rotating')}>Rotating voices</button>
   <button type="button" aria-pressed={voiceOrder==='random'} onClick={()=>chooseVoiceOrder('random')}>Random voices</button>
   <button type="button" aria-pressed={voiceOrder==='drama'} onClick={()=>chooseVoiceOrder('drama')}>Drama</button>
  </div>
  <button type="button" className="all-voices" disabled={voiceOrder==='drama'} aria-pressed={voicePool.length===availableRecordings.length}
   onClick={()=>updateVoicePool(voicePool.length===availableRecordings.length?[selectedRecording.id]:availableRecordings.map(option=>option.id))}>
   All voices
  </button>
 </div>}
 <fieldset className="voice-choices" disabled={bibleReading&&voiceOrder==='drama'}>
  <legend className="visually-hidden">{bibleReading?'Choose reading voices':'Choose a vocal or instrumental recording'}</legend>
  {availableRecordings.map(option=>{
   const chosen=bibleReading?voicePool.includes(option.id):(voiceChange?.voiceId??selectedRecording.id)===option.id;
   return <label className={'voice-option '+(chosen?'chosen':'')} key={option.id}>
    <div className="voice-option-heading">
     <input type={bibleReading?'checkbox':'radio'} name="recording" value={option.id} checked={chosen}
      onChange={()=>bibleReading?toggleVoice(option.id):chooseRecording(option.id)}/>
     <strong>{option.name}</strong><span>{option.badge}</span>
    </div>
    <p>{isReading?'Hear '+option.name.replace(/^Voice [0-9]+ · /,'')+' as a spoken reading, without music.':isBible?`Hear ${sungFrom>1?`this chapter from verse ${sungFrom}`:partialSong?`verses 1–${sungTo}`:'the complete Bible chapter'} set to an original melody in this synthetic voice.`:option.description}</p>
   </label>;
  })}
 </fieldset>
 {voiceChange&&(!bibleReading||voiceOrder!=='drama'&&voicePool.length===1)&&<p className="queued-voice" role="status">
  {song.recordings.find(option=>option.id===voiceChange.voiceId)?.name} will start after the current {bibleReading?'sentence':'line'}.
 </p>}<details className="voice-creation-notes"><summary>How each voice was created</summary>{song.recordings.filter(r=>r.id!=='instrumental').map(option=><article key={option.id}><h3>{option.name}</h3><p>{!isBible&&!isReading?option.creation:getTrack(option.id)?.creation||option.creation}</p></article>)}<p className="voice-note">These are original synthetic options, not celebrity sound-alikes or artist-endorsed recordings. The neural voices are experimental and may still sound artificial.</p></details></section>
 {isBible&&<section className="listen-panel duration-panel"><div className="section-heading"><div><h2>Play by duration</h2><p>Plays {isReading?'the readings':'the songs'} chapter after chapter, then stops when the time is up.</p></div><Timer size={23}/></div>
  <div className="duration-controls"><label className="chapter-picker">Start from
   <select value={timerFrom} onChange={event=>setTimerFrom(event.target.value)}>
    {chapters.map(item=><option key={chapterId(item)} value={chapterId(item)}>{item.chapter}</option>)}
   </select></label>
  <label className="chapter-picker">Duration
   <select value={timerMinutes} onChange={event=>setTimerMinutes(Number(event.target.value))}>
    {durationChoices.map(([minutes,label])=><option key={minutes} value={minutes}>{label}</option>)}
   </select></label>
  <button type="button" className="continuous-reading" aria-pressed={timerLeft!==null} onClick={timerLeft===null?startTimer:stopTimer}>{timerLeft===null?'Start':'Stop'}</button>
  {timerLeft!==null&&<span className="time-left" role="status">Time left {clock(timerLeft)}</span>}</div>
 </section>}
 <section className="listen-panel original-reader" ref={passageReader}>
  <div className="section-heading"><div>
   <h2>{isBible?`${chapter.chapter} — Berean Standard Bible`:'The song lyrics'}</h2>
   <p>{isBible?`Complete chapter · verses 1–${chapter.verses.length} · public-domain text`:'An original adaptation of Genesis 1'}</p>
  </div><Headphones size={23}/></div>
  {isBible?<><p className="reader-note">Tap or click a sentence to play from there.</p>
   <div className="scripture-text">{chapter.verses.map(verse=>{
    const segment=selectedEntry?.segments.find(item=>item.verse===verse.verse);
    const cues=segment?[{offset:0,start:segment.start},...(segment.sentenceCues??[])]:[];
    // While playing, verses already sung or read are hidden so the controls stay close.
    if(playing&&reachedSegment?.verse!==undefined&&verse.verse<reachedSegment.verse)return null;
    return <p key={verse.verse}><sup>{verse.verse}</sup>{cues.length?cues.map((cue,index)=>{
     const next=cues[index+1];
     const active=segment===currentSegment&&cueTime>=cue.start&&(!next||cueTime<next.start);
     if(playing&&segment===currentSegment&&next&&cueTime>=next.start)return null;
     return <span key={cue.offset}><button type="button" className="text-cue" aria-current={active?'true':undefined}
      onClick={()=>playFrom(cue.start)}>{verse.text.slice(cue.offset,next?.offset).trimEnd()}</button>{next?' ':null}</span>;
    }):verse.text}</p>;
   })}</div>
   <a className="source-link" href={chapter.source} target="_blank" rel="noreferrer">View the Scripture source <ArrowUpRight size={14}/></a>
  </>:<><p className="reader-note">Tap or click a lyric line to play from there. These lyrics are an original adaptation of Genesis 1.</p>
   <div className="lyric-sections">{song.sections.map((section,index)=>section.lines.length>0&&!(playing&&reachedSection&&index<song.sections.indexOf(reachedSection))&&
    <article key={index} className={playing&&currentSection===section?'current-section':''}>
     <span>{section.label}</span><small>{section.reference}</small>
     <p>{section.lines.map((line,lineIndex)=>{
      const segment=selectedEntry?.segments.find(item=>item.key===`${index}-${lineIndex}`);
      const lineDuration=(section.end-section.start)/section.lines.length;
      const start=isReading?segment?.start:section.start+lineIndex*lineDuration;
      const end=isReading?segment?.end:section.start+(lineIndex+1)*lineDuration;
      const active=start!==undefined&&end!==undefined&&cueTime>=start&&cueTime<end;
      if(playing&&reachedSection===section&&end!==undefined&&cueTime>=end)return null;
      return <span key={lineIndex}>{start===undefined?line:<button type="button" className="text-cue"
       aria-current={active?'true':undefined} onClick={()=>playFrom(start)}>{line}</button>}<br/></span>;
     })}</p>
    </article>
   )}</div>
  </>}
 </section><section className="listen-panel"><div className="section-heading"><div><h2>{isBible?'About this chapter':'From composition to song'}</h2><p>{isBible?'The complete Berean Standard Bible text, in your chosen voice.':'The starting point for our own recording.'}</p></div></div><div className="production-grid"><div><span className="step-number">01</span><h3>{isBible?'Public-domain Scripture':'Words & melody'}</h3><p>{isBible?`${chapter.chapter}, verses 1–${chapter.verses.length}, using the complete Berean Standard Bible text.`:'Original adapted lyrics and melody prepared, with Genesis 1 as the source.'}</p></div><div><span className="step-number">02</span><h3>{hasMusic?'Instrumental demo':'Sentence navigation'}</h3><p>{hasMusic?'A synthesized melody and accompaniment, created here without external recordings or samples.':'Select any sentence to play from that point and continue through the chapter.'}</p></div><div><span className="step-number">03</span><h3>Choose a vocal</h3><p>{hasMusic?'Try the different synthetic vocal styles, each fitted to the original melody with free local processing.':'Listen to the complete chapter in any of the synthetic reading voices.'} Read how each was created above.</p></div></div><div className="original-downloads">{availableRecordings.filter(r=>r.id!=='instrumental').map(r=><a key={r.id} href={mediaUrl(trackAudio(r))} download><Download size={15}/>{r.name} · {isReading?'reading':'singing'}</a>)}{hasMusic&&<><a href={mediaUrl(song.audio)} download><Download size={15}/>Instrumental WAV</a><a href={base+song.midi} download><Download size={15}/>Editable MIDI</a><a href={base+song.lyrics} download><Download size={15}/>Song lyrics</a></>}</div></section><div className="original-rights"><strong>Source & credits</strong><p>Scripture reference: <a href="https://berean.bible/terms.htm" target="_blank" rel="noreferrer">Berean Standard Bible (BSB) (public domain)</a>. {isBible?'This recording uses the complete Berean Standard Bible chapter.':'Song lyrics are an original adaptation, not a verbatim Bible translation.'} New melody, arrangement and free local synthetic vocal prepared for Bible Songs. No third-party song recordings or paid generation services are used. The current voices use pretrained Kokoro speech profiles.</p><p>Earlier Voice 3 and Voice 4 composite speech sources: <a href="https://www.openslr.org/141/" target="_blank" rel="noreferrer">LibriTTS-R (Koizumi et al., 2023)</a> and <a href="https://doi.org/10.7488/ds/2645" target="_blank" rel="noreferrer">VCTK (Yamagishi, Veaux &amp; MacDonald, 2019)</a>, both <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>. Changes include subset selection, local speech-model or speaker-profile adaptation, and synthetic singing processing. <a href={base+'originals/genesis-1/listening-credits.md'} target="_blank" rel="noreferrer">Reading and singing credits</a>. {song.recordings.filter(r=>r.credits).map(r=><span key={r.id}><a href={base+r.credits} target="_blank" rel="noreferrer">{r.name} credits</a>. </span>)}</p></div></>:<section className="listen-panel"><h2>{tab==='My favorites'?'No original favorites yet.':'No matching original songs.'}</h2><p>{tab==='My favorites'?'Save “Let There Be Light” using the heart beside the demo.':'Try “Genesis” or “Light”.'}</p><button className="cream-button" onClick={()=>{setTab('Bible');setQuery('')}}>Explore Genesis 1</button></section>}
 <footer><span>Slow down. Listen deeply. Carry the Word with you.</span><span>Bible Songs <Music2 size={14}/></span></footer><p className="copyright-notice app-copyright">© 2026 Bible Songs. Public-domain Scripture is excluded from this copyright notice. Third-party assets belong to their respective owners.<span className="app-version">Version {APP_VERSION}</span></p></div>}</main>
 <audio ref={audio} src={selectedAudio?mediaUrl(selectedAudio):undefined} preload="metadata" loop={repeat&&!rangeLimited&&timerLeft===null&&!(bibleReading&&(continuing||voiceChange?.at===null))} onPlaying={event=>startTrack(event.currentTarget)} onSeeked={event=>{if(!event.currentTarget.paused&&bibleReading&&!voiceChange)startTrack(event.currentTarget);}} onPause={()=>setPlaying(false)} onEnded={()=>{if(!rangeLimited||!rangeDone.current)finishTrack();}} onLoadedMetadata={()=>setDuration(audio.current?.duration||selectedEntry?.duration||song.duration)} onTimeUpdate={()=>setTime(audio.current?.currentTime||0)} onError={()=>setMessage('The audio could not load. Please refresh and try again.')}/>
 {!activeAccountPage&&tab!=='Listening Library'&&<div className="player original-player" ref={bottomPlayer}><div className="now-playing"><img src={photo} alt="Peaceful mountain lake"/><div><strong>{trackTitle}</strong><span>{isBible?'Berean Standard Bible':'Original lyrics'} · {isReading?'Reading':'Singing'} · {vocal?selectedRecording.name:'Instrumental'}</span></div><div className="favorite-version"><button className={liked?'liked':''} aria-label={liked?'Remove original favorite':'Save original favorite'} onClick={favorite}><Heart size={19} fill={liked?'currentColor':'none'}/></button><span className="player-version">Version {APP_VERSION}</span><BackToTop/></div></div><div className="player-center"><div className="transport"><button className="original-repeat" aria-label="Repeat audio" aria-pressed={repeat} disabled={continuing} onClick={()=>setRepeat(!repeat)}><Repeat size={16} className={repeat?'selected':''}/></button><button className="chapter-step" aria-label="Previous chapter" disabled={!isBible} onClick={()=>switchChapter(chapterStep(chapter,-1),playing)}><SkipBack size={18}/></button><button className="main-play" aria-label={playing?'Pause audio':'Play audio'} onClick={toggle}>{playing?<Pause size={20} fill="currentColor"/>:<Play size={20} fill="currentColor"/>}</button><button className="chapter-step" aria-label="Next chapter" disabled={!isBible} onClick={()=>switchChapter(chapterStep(chapter,1),playing)}><SkipForward size={18}/></button><PlaybackSpeed speed={speed} onChange={setSpeed}/><span className="original-format">{isReading?'READING':'SINGING'}</span></div><div className="progress"><span>{fmt(Math.max(0,time-rangeStart))}</span><input aria-label="Seek original audio" type="range" min={rangeStart} max={rangeEnd} step=".1" value={Math.min(Math.max(time,rangeStart),rangeEnd)} onChange={e=>seekTo(+e.target.value)}/><span>{fmt(Math.max(0,rangeEnd-rangeStart))}</span></div></div><div className="player-right"><Volume2 size={18}/><input aria-label="Volume" type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(+e.target.value)}/><span className="quality">ORIGINAL</span></div></div>}
 {message&&<div className="toast" role="status">{message}<button aria-label="Dismiss" onClick={()=>setMessage('')}>×</button></div>}</div>
}
