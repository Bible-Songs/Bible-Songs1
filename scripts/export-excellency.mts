import {spawn,execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import {existsSync,mkdirSync,readFileSync,renameSync,writeFileSync} from 'node:fs';
import {availableParallelism} from 'node:os';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import type {Page,CDPSession} from 'playwright';
import {createServer} from 'vite';

const root=fileURLToPath(new URL('../',import.meta.url));
const work=resolve(root,'../video-previews/excellency-remake');
const audio=resolve(work,'excellency-of-christ-edwards.m4a');
const mode=process.argv[2]??'pilot';
// Full renders default to 6 processes x 2 lanes, the fastest measured on this PC (30 Nov 2026).
const lanes=Number(process.argv[3]??(mode==='full'?2:Math.min(availableParallelism(),6)));
const profile=process.argv[4]??'1080p';
const captureFormat=process.argv[5]??'png';
// Optional sixth argument: separate export processes for a full render. Lanes inside one
// process share one Chrome and one FFmpeg pipe (about 24.5 fps on the current export PC whatever
// the lane count); separate processes scale until the CPU is full. Measured steady 1080p JPEG
// speeds: 1 process 24.5 fps, 3 processes 39.5, 4 processes 40.4, 5 processes 40.0, 6 processes 43.4.
const processes=Number(process.argv[6]??(mode==='full'?6:1));
// Set only by the coordinating process: which share of the segments this worker renders.
const workerPart=process.env['EXCELLENCY_EXPORT_PART'];
const part=workerPart===undefined?undefined:Number(workerPart);
const dimensions:Readonly<Record<string,readonly [number,number]>>={'1080p':[1920,1080],'4k':[3840,2160],vertical:[1080,1920]};
const size=dimensions[profile];
if(!size||!['png','jpeg'].includes(captureFormat)||!['pilot','full'].includes(mode)||!Number.isInteger(lanes)||lanes<1||lanes>12
 ||!Number.isInteger(processes)||processes<1||processes>8||(processes>1&&mode!=='full')
 ||(part!==undefined&&(!Number.isInteger(part)||part<0||part>=processes)))
 throw Error('Usage: export-excellency.mts pilot|full [1–12 lanes per process] [1080p|4k|vertical] [png|jpeg] [1–8 processes, full only; full defaults to 6 processes x 2 lanes]');
const [width,height]=size;
const fps=24;
const seconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',audio],{encoding:'utf8'}));
if(!Number.isFinite(seconds)||seconds<5000)throw Error('Unable to read published narration duration');
const expected=Math.ceil(seconds*fps);
const segmentSize=14400;
const fingerprint=createHash('sha256');
for(const name of ['excellency-kinetic.ts','excellency-remake-renderer.ts','excellency-remake.css','excellency-remake-schedule.json','excellency-remake-ab.ts',
 'excellency-remake-cde.ts','excellency-remake-fghi.ts','excellency-remake-bridges.ts','love-kit.ts','prayer-animation.css']){
 fingerprint.update(name).update(readFileSync(resolve(root,'source',name)));
}
fingerprint.update(readFileSync(audio)).update(captureFormat).update(readFileSync(fileURLToPath(import.meta.url)));
const identity=fingerprint.digest('hex');
const segmentsDir=resolve(work,`frames-${profile}-${identity.slice(0,12)}`);
mkdirSync(segmentsDir,{recursive:true});
const videoOut=resolve(work,`excellency-${mode}-${profile}.mp4`);
if(existsSync(videoOut))throw Error('Output already exists: '+videoOut);
if(processes>1&&part===undefined){
 // Coordinator: start one worker per share of the segments, then continue below as an
 // ordinary single-process run, which finds every segment finished, re-checks each frame
 // count and joins them exactly as before.
 const workers=Array.from({length:processes},(_,index)=>{
  const child=spawn(process.execPath,[...process.execArgv,fileURLToPath(import.meta.url),...process.argv.slice(2)],
   {env:{...process.env,EXCELLENCY_EXPORT_PART:String(index)},stdio:['ignore','pipe','pipe']});
  const relay=(stream:NodeJS.ReadableStream,write:(line:string)=>void)=>{
   let rest='';
   stream.setEncoding('utf8');
   stream.on('data',(chunk:string)=>{
    const lines=(rest+chunk).split(/\r?\n/);
    rest=lines.pop()??'';
    for(const line of lines)write(`[process ${index+1}/${processes}] ${line}`);
   });
  };
  if(child.stdout)relay(child.stdout,line=>console.log(line));
  if(child.stderr)relay(child.stderr,line=>console.error(line));
  return {child,exit:waitForExit(child)};
 });
 const results=await Promise.allSettled(workers.map(async ({exit})=>{
  const [code]=await exit;
  if(code!==0){
   for(const {child} of workers)child.kill();
   throw Error('Export process exited with code '+String(code));
  }
 }));
 const failure=results.find(result=>result.status==='rejected');
 if(failure)throw failure.reason;
}
const route='/Bible-Songs1/excellency-export.html';
const template=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<link rel="stylesheet" href="/Bible-Songs1/source/prayer-animation.css"><link rel="stylesheet" href="/Bible-Songs1/source/excellency-remake.css"><title>Excellency render</title>
<style>html,body{margin:0;height:100%;background:#15121d}</style></head>
<body><main class="excellency-export-root"><figure class="prayer-animation excellency-remake">
<div class="excellency-stage"><div class="excellency-backdrop"></div><canvas width="1920" height="960"></canvas><div class="excellency-light"></div><div class="excellency-vignette"></div></div>
<figcaption class="excellency-captions"></figcaption></figure></main>
<script type="module">
import {createExcellencyRenderer} from '/Bible-Songs1/source/excellency-remake-renderer.ts';
const canvas=document.querySelector('canvas');
canvas.width=${Math.min(width,3840)};canvas.height=canvas.width/2;
const renderer=createExcellencyRenderer(canvas,document.querySelector('.excellency-light'),document.querySelector('figcaption'),false);
window.seekTo=time=>renderer.renderAt(time);
window.seekTo(0);
</script></body></html>`;

const server=await createServer({root,server:{host:'127.0.0.1',port:0,hmr:false,watch:null},plugins:[{
 name:'excellency-local-export',
 configureServer(vite){
  vite.middlewares.use((request,response,next)=>{
   if(request.url!==route){next();return;}
   response.setHeader('Content-Type','text/html; charset=utf-8');
   response.end(template);
  });
 },
}]});
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
function waitForExit(child:ReturnType<typeof spawn>){
 const result=once(child,'close') as Promise<[number|null,NodeJS.Signals|null]>;
 void result.catch(()=>{});
 return result;
}
function actualFrames(path:string){
 const probe=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries',
  'stream=nb_frames:stream_tags=encoder','-of','default=nw=1',path],{encoding:'utf8'});
 if(!probe.includes('h264_nvenc'))throw Error('Unexpected video encoder: '+probe);
 return Number(probe.match(/^nb_frames=(\d+)/m)?.[1]);
}
type Lane={page:Page;client:CDPSession};
try {
 await server.listen();
 const address=server.httpServer?.address();
 if(!address||typeof address==='string')throw Error('Export server has no usable port');
 const pages=await Promise.all(Array.from({length:lanes},async()=>{
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  page.on('pageerror',error=>console.error(error));
  await page.goto(`http://127.0.0.1:${address.port}${route}`);
  await page.waitForFunction(()=>typeof (window as Window&{seekTo?:unknown}).seekTo==='function');
  await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
  const client=await page.context().newCDPSession(page);
  return {page,client};
 }));
 async function capture(lane:Lane,index:number,lossless=false){
  await lane.page.evaluate(async t=>{
   const renderer=(window as Window&{seekTo?(seconds:number):void});
   if(!renderer.seekTo)throw Error('Timeline is not ready');
   renderer.seekTo(t);
   await new Promise<void>(done=>requestAnimationFrame(()=>done()));
  },index/fps);
  const shot=await lane.client.send('Page.captureScreenshot',lossless||captureFormat==='png'
   ?{format:'png',optimizeForSpeed:true}:{format:'jpeg',quality:98,optimizeForSpeed:true});
  return Buffer.from(shot.data,'base64');
 }
 // Chrome's compositing can round a handful of RGB samples by one level.
 // Apply the same one-level tolerance to accelerated Canvas and screenshots.
 const pixelBytes=(png:Buffer)=>execFileSync('ffmpeg',['-v','error','-f','image2pipe','-i','pipe:0',
  '-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','pipe:1'],{input:png,maxBuffer:width*height*4});
 const nearlySame=(a:Buffer,b:Buffer)=>{
  if(a.equals(b))return true;
  const left=pixelBytes(a),right=pixelBytes(b);
  if(left.length!==right.length)return false;
  let changed=0;
  for(let i=0;i<left.length;i++){
   const difference=Math.abs((left[i]??0)-(right[i]??0));
   if(difference>1)return false;
   if(difference)changed++;
  }
  return changed<left.length*.001;
 };
 const trial=await Promise.all(pages.map(async (lane,index)=>{
  const first=await capture(lane,7*fps,true);
  const canvas=()=>lane.page.locator('canvas').evaluate(node=>node instanceof HTMLCanvasElement?node.toDataURL():'');
  const canvasBefore=Buffer.from((await canvas()).split(',')[1]??'','base64');
  await capture(lane,123*fps,true);
  const last=await capture(lane,7*fps,true);
  const canvasAfter=Buffer.from((await canvas()).split(',')[1]??'','base64');
  if(!nearlySame(canvasBefore,canvasAfter)||!nearlySame(first,last))
   throw Error('Out-of-order frame differs after seek in lane '+index);
  return {png:first,canvas:canvasBefore};
 }));
 const firstCheck=trial[0];
 if(!firstCheck||trial.some(frame=>!nearlySame(frame.canvas,firstCheck.canvas)||!nearlySame(frame.png,firstCheck.png)))
  throw Error('Chrome lanes disagree at identical timestamps');
 async function encode(first:number,count:number,out:string){
  if(existsSync(out)){
   if(actualFrames(out)!==count)throw Error('Checkpoint frame count differs: '+out);
   return;
  }
  const tmp=out.replace(/\.mp4$/,'.rendering.mp4');
  if(existsSync(tmp))renameSync(tmp,tmp+'.aborted-'+Date.now());
  // FFmpeg CPU decodes browser screenshots and streams RGBA directly
  // into the NVENC process. The raw video never needs a temporary frame file.
  const decoder=spawn('ffmpeg',['-v','error','-f','image2pipe','-framerate',String(fps),'-c:v',captureFormat==='png'?'png':'mjpeg','-i','pipe:0',
   '-f','rawvideo','-pix_fmt','rgba','pipe:1'],{stdio:['pipe','pipe','inherit']});
  const encoder=spawn('ffmpeg',['-v','error','-n','-f','rawvideo','-pixel_format','rgba','-video_size',`${width}x${height}`,
   '-framerate',String(fps),'-i','pipe:0','-c:v','h264_nvenc','-preset','p5','-pix_fmt','yuv420p','-rc','vbr','-cq','20',
   '-b:v','1900k','-maxrate','2750k','-bufsize','5500k','-movflags','+faststart',tmp],{stdio:['pipe','ignore','inherit']});
  const decoderExit=waitForExit(decoder),encoderExit=waitForExit(encoder);
  let pipeFailure:Error|undefined;
  decoder.stdin.on('error',error=>{pipeFailure=error;});
  encoder.stdin.on('error',error=>{pipeFailure=error;decoder.stdin.destroy();});
  decoder.stdout.pipe(encoder.stdin);
  let written=0;
  const started=performance.now();
  try {
   for(let index=0;index<count;index+=lanes){
    const pictures=await Promise.all(pages.slice(0,count-index).map((lane,i)=>capture(lane,first+index+i)));
    for(const png of pictures){
     if(pipeFailure)throw pipeFailure;
     await new Promise<void>((done,failed)=>decoder.stdin.write(png,error=>error?failed(error):done()));
     written++;
    }
    if(written%((Math.ceil(720/lanes))*lanes)===0||written===count)
     console.log(`${first+written} frames, ${(written*1000/(performance.now()-started)).toFixed(1)} frames per second in current segment`);
   }
   decoder.stdin.end();
   const [[decodeCode],[encodeCode]]=await Promise.all([decoderExit,encoderExit]);
   if(decodeCode!==0||encodeCode!==0||written!==count||actualFrames(tmp)!==count)throw Error('Incomplete export segment');
   renameSync(tmp,out);
  }catch(error){
   decoder.kill();encoder.kill();
   await Promise.allSettled([decoderExit,encoderExit]);
   throw error;
  }
 }
 if(mode==='pilot'){
  await encode(0,10*fps,videoOut);
 }else{
  const paths:string[]=[];
  for(let first=0;first<expected;first+=segmentSize){
   const out=resolve(segmentsDir,`part-${String(first).padStart(7,'0')}.mp4`);
   paths.push(out);
   // A worker renders every processes-th segment, so long and short scenes are shared out.
   if(part!==undefined&&(first/segmentSize)%processes!==part)continue;
   await encode(first,Math.min(segmentSize,expected-first),out);
  }
  if(part!==undefined){
   console.log(`Finished segment share ${part+1} of ${processes}.`);
  }else{
  const manifest=resolve(segmentsDir,'concat.txt');
  writeFileSync(manifest,paths.map(path=>`file '${path.replaceAll('\\','/').replaceAll("'","'\\''")}'`).join('\n')+'\n');
  execFileSync('ffmpeg',['-v','error','-n','-f','concat','-safe','0','-i',manifest,'-i',audio,
   '-map','0:v:0','-map','1:a:0','-c','copy','-movflags','+faststart',videoOut],{stdio:'inherit'});
  if(actualFrames(videoOut)!==expected)throw Error('Joined export frame count differs');
  console.log('Verified '+actualFrames(videoOut)+' NVENC frames. Source fingerprint '+identity);
  }
 }
 if(mode==='pilot')console.log('Verified '+actualFrames(videoOut)+' NVENC frames. Source fingerprint '+identity);
}finally{await browser.close();await server.close();}
