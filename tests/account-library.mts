import assert from 'node:assert/strict';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';

const user={
 id:'00000000-0000-4000-8000-000000000009',
 aud:'authenticated',role:'authenticated',email:'fixture@example.invalid',
 app_metadata:{},user_metadata:{bible_songs_preferences:{favorite:false,speed:1}},
};
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true,args:['--autoplay-policy=no-user-gesture-required']});
try{
 const context=await browser.newContext();
 await context.addInitScript(account=>{
  const exp=Math.floor(Date.now()/1000)+3600;
  const encode=(value:object)=>btoa(JSON.stringify(value)).replaceAll('=','');
  sessionStorage.setItem('sb-rzvfeeatzksvgxucbzbo-auth-token',JSON.stringify({
   access_token:encode({alg:'HS256'})+'.'+encode({sub:account.id,exp})+'.fixture',
   refresh_token:'fixture',expires_at:exp,user:account,
  }));
 },user);
 const page=await context.newPage();
 await page.route('https://rzvfeeatzksvgxucbzbo.supabase.co/**',async route=>{
  if(route.request().method()==='PUT'){
   const body:unknown=route.request().postDataJSON();
   assert(body&&typeof body==='object'&&'data' in body);
  }
  await route.fulfill({json:user});
 });
 await page.goto(process.env['BIBLE_TEST_URL']??'http://127.0.0.1:5190/Bible-Songs1/');
 await page.getByRole('heading',{name:'Listening Library',exact:true}).waitFor();
 assert.match(await page.getByRole('button',{name:'Listening Library',exact:true}).getAttribute('class')??'',/active/);
 const header=page.locator('.app-header');
 await header.getByText(/Auto-synced at/).waitFor();
 await header.getByRole('button',{name:'Sync now'}).click();
 await header.getByText(/^Synced at/).waitFor();
 await header.getByText('Account',{exact:true}).click();
 await header.getByText(user.email,{exact:true}).waitFor();
 const menu=header.locator('.header-account');
 await menu.getByRole('button',{name:'Dark',exact:true}).click();
 assert.equal(await page.locator('.shell').getAttribute('data-theme'),'dark');
 await menu.getByRole('button',{name:'Light',exact:true}).click();
 assert.equal(await page.locator('.shell').getAttribute('data-theme'),'light');
 await menu.getByRole('button',{name:'Mobile',exact:true}).click();
 assert.equal(await page.locator('.sidebar').evaluate(sidebar=>getComputedStyle(sidebar).position),'static');
 await menu.getByRole('button',{name:'Desktop',exact:true}).click();
 assert.equal(await page.locator('.sidebar').evaluate(sidebar=>getComputedStyle(sidebar).position),'fixed');
 await menu.getByRole('button',{name:'Troubleshoot Sync',exact:true}).click();
 await page.getByRole('button',{name:'Check cloud backup',exact:true}).click();
 await page.getByText(/Cloud backup is reachable/).waitFor();
 await page.getByRole('columnheader',{name:'Cloud backup'}).waitFor();
 const [cloud]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download cloud backup'}).click()]);
 assert.equal(cloud.suggestedFilename(),'bible-songs-cloud-backup.json');

 await page.getByLabel('Restore cloud from comparison file').setInputFiles({
  name:'comparison.json',mimeType:'application/json',buffer:Buffer.from('{"unrelated":true}'),
 });
 await page.getByText('Choose a valid Bible Songs backup file.',{exact:true}).waitFor();
 page.once('dialog',dialog=>void dialog.accept());
 await page.getByRole('button',{name:'Overwrite cloud with this device'}).click();
 await page.getByText('Cloud backup replaced.',{exact:true}).waitFor();
 page.once('dialog',dialog=>void dialog.accept());
 await page.getByLabel('Restore cloud from comparison file').setInputFiles({
  name:'comparison.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({cloud:{favorite:false,speed:1,hiddenReadings:[]}})),
 });
 await page.getByText('Cloud backup replaced.',{exact:true}).waitFor();
 await page.getByRole('button',{name:'About',exact:true}).click();
 await page.getByRole('heading',{name:'About',exact:true}).waitFor();
 await page.getByText('Storage',{exact:true}).click();
 await page.getByText(/Theme, layout, last Bible voice/).waitFor();
 await page.getByText(/Problems recorded on this device/).click();
 await page.getByText('No sync problems recorded.',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Sync & backups',exact:true}).click();
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download backup'}).click()]);
 assert.equal(download.suggestedFilename(),'bible-songs-backup.json');
 await page.getByRole('button',{name:'Recovery centre'}).click();
 page.once('dialog',dialog=>void dialog.accept());
 await page.getByLabel('Import backup').setInputFiles({
  name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({favorite:true,speed:1.5})),
 });
 await page.getByText('Preferences restored.',{exact:true}).waitFor();
 const recover=page.getByRole('button',{name:/Restore copy from/}).first();
 await recover.waitFor();
 page.once('dialog',dialog=>void dialog.accept());
 await recover.click();
 await page.getByRole('cell',{name:'1.5×',exact:true}).waitFor();
 page.once('dialog',dialog=>void dialog.accept());
 await page.getByRole('row').filter({hasText:'1.5×'}).getByRole('button',{name:/Restore copy from/}).first().click();

 await page.getByRole('button',{name:'Listening Library',exact:true}).click();
 await header.getByRole('button',{name:'Search',exact:true}).click();
 assert(await page.getByRole('searchbox',{name:'Title'}).evaluate(input=>input===document.activeElement));
 const table=page.getByRole('table',{name:'Published readings — quick actions'});
 const titles=await table.locator('tbody th').allTextContents();
 assert.equal(titles.length,22);
 assert(titles.includes('The Tomb of Jesus'));
 assert(titles.includes('The Dying Thief in a New Light'));
 assert(titles.includes('How to Become Fishers of Men'));
 assert(titles.includes('The Prodigal’s Return'));
 assert(titles.includes('Jesus and the Children'));
 assert(!titles.includes('The Child in the Midst'));
 const taylorVideo=table.getByRole('link',{name:'Download MP4 for The Source of Power for Christian Missions',exact:true});
 assert.match(await taylorVideo.getAttribute('href')??'',/video-1\.0\.180\/source-of-power-for-christian-missions-taylor\.mp4/);
 assert.match(await taylorVideo.innerText(),/76\.7 MB/);
 assert.deepEqual(titles,[...titles].sort((a,b)=>a.localeCompare(b)));
 await page.getByLabel('Sort by').selectOption('Author');
 const authors=await table.locator('tbody tr td:nth-child(3)').allTextContents();
 assert.deepEqual(authors,[...authors].sort((a,b)=>a.localeCompare(b)));
 await page.getByLabel('Sort by').selectOption('Title');
 await page.getByRole('searchbox',{name:'Title'}).fill('The Work of the Holy Spirit');
 assert.equal(await table.locator('tbody tr').count(),1);
 assert.match(await table.locator('tbody tr').innerText(),/The Work of the Holy Spirit/);
 const holySpiritPdf=table.getByRole('link',{name:'Download PDF for The Work of the Holy Spirit',exact:true});
 const [holySpiritDownload]=await Promise.all([page.waitForEvent('download'),holySpiritPdf.click()]);
 assert.equal(holySpiritDownload.suggestedFilename(),'work-of-the-holy-spirit-spurgeon.pdf');
 assert.equal(await holySpiritDownload.failure(),null);
 assert.match(await table.getByRole('link',{name:'Download MP3 for The Work of the Holy Spirit',exact:true}).getAttribute('href')??'',/audio-1\.0\.141\/work-of-the-holy-spirit-spurgeon\.mp3/);
 await table.getByRole('button',{name:'Watch animation for The Work of the Holy Spirit',exact:true}).waitFor();
 const holySpiritVideo=page.getByRole('article').filter({hasText:'The Work of the Holy Spirit'}).getByRole('link',{name:/Download MP4/});
 assert.match(await holySpiritVideo.getAttribute('href')??'',/video-1\.0\.159\/work-of-the-holy-spirit-spurgeon\.mp4/);
 assert.match(await holySpiritVideo.innerText(),/251\.5 MB/);
 await page.getByRole('searchbox',{name:'Title'}).fill('The Bruised Reed');
 await table.getByRole('button',{name:'Play audio for The Bruised Reed',exact:true}).waitFor();
 await table.getByRole('link',{name:'Download MP3 for The Bruised Reed',exact:true}).waitFor();
 await table.getByRole('link',{name:'Download PDF for The Bruised Reed',exact:true}).waitFor();
 assert.equal(await table.getByRole('button',{name:'Watch animation for The Bruised Reed',exact:true}).count(),0);
 await page.getByRole('searchbox',{name:'Title'}).fill('The Bruised Reed — Summarized');
 assert.equal(await table.locator('tbody tr').count(),1);
 assert.match(await table.getByRole('link',{name:'Download MP3 for The Bruised Reed — Summarized',exact:true}).getAttribute('href')??'',/audio-1\.0\.164\/bruised-reed-summarized-sibbes\.mp3/);
 const summaryPdf=table.getByRole('link',{name:'Download PDF for The Bruised Reed — Summarized',exact:true});
 const [summaryDownload]=await Promise.all([page.waitForEvent('download'),summaryPdf.click()]);
 assert.equal(summaryDownload.suggestedFilename(),'bruised-reed-summarized-sibbes.pdf');
 assert.equal(await summaryDownload.failure(),null);
 await table.getByRole('button',{name:'Watch animation for The Bruised Reed — Summarized',exact:true}).waitFor();
 const summaryVideo=table.getByRole('link',{name:'Download MP4 for The Bruised Reed — Summarized',exact:true});
 assert.match(await summaryVideo.getAttribute('href')??'',/video-1\.0\.165\/bruised-reed-summarized-sibbes\.mp4/);
 assert.match(await summaryVideo.innerText(),/400\.1 MB/);
 await page.getByRole('searchbox',{name:'Title'}).fill('The Nature of True Virtue — Summarized');
 await table.getByRole('button',{name:'Watch animation for The Nature of True Virtue — Summarized',exact:true}).waitFor();
 assert.match(await table.getByRole('link',{name:'Download MP3 for The Nature of True Virtue — Summarized',exact:true}).getAttribute('href')??'',/audio-1\.0\.176\/true-virtue-summarized-edwards\.mp3/);
 await page.getByRole('searchbox',{name:'Title'}).fill('The Way of Salvation');
 assert.equal(await table.locator('tbody tr').count(),1);
 await table.getByRole('button',{name:'Watch animation for The Way of Salvation',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Payday Someday');
 await table.getByRole('button',{name:'Watch animation for Payday Someday',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Christ Crucified');
 await table.getByRole('button',{name:'Watch animation for Christ Crucified',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Sinners in the Hands of an Angry God');
 await table.getByRole('button',{name:'Watch animation for Sinners in the Hands of an Angry God',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('The Immutability of God');
 await table.getByRole('button',{name:'Watch animation for The Immutability of God',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Compel Them to Come In');
 await table.getByRole('button',{name:'Watch animation for Compel Them to Come In',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Free Grace');
 await table.getByRole('button',{name:'Watch animation for Free Grace',exact:true}).waitFor();
 await page.getByRole('searchbox',{name:'Title'}).fill('Immeasurable Love');
 assert.equal(await table.locator('tbody tr').count(),1);
 assert.match(await table.locator('tbody tr').innerText(),/Immeasurable Love/);
 await table.getByRole('button',{name:'Watch animation for Immeasurable Love',exact:true}).click();
 const loveAnimation=page.getByRole('figure',{name:'Immeasurable Love animation'});
 const loveAudio=page.locator('audio').filter({visible:true}).or(page.locator('audio')).first();
 await loveAnimation.waitFor();
 await page.waitForFunction(audio=>audio instanceof HTMLAudioElement&&audio.duration>2400&&!audio.paused,await loveAudio.elementHandle());
 await table.getByRole('button',{name:'Pause audio for Immeasurable Love',exact:true}).click();
 const seekLove=async(seconds:number)=>{
  await loveAudio.evaluate(async(audio,position)=>{
   if(!(audio instanceof HTMLAudioElement))throw Error('Missing sermon audio');
   await new Promise<void>(resolve=>{
    audio.addEventListener('seeked',()=>resolve(),{once:true});
    audio.currentTime=position;
   });
  },seconds);
 };
 const opening=loveAnimation.locator('figcaption .sermon-opening');
 await seekLove(2);
 await opening.waitFor();
 assert.equal(await opening.locator('strong').innerText(),'Immeasurable Love');
 assert.equal(await opening.locator('span').innerText(),'C. H. Spurgeon');
 await seekLove(15.8);
 await opening.waitFor();
 assert(await opening.evaluate(node=>{const value=Number(getComputedStyle(node).opacity);return value>0&&value<1;}));
 await seekLove(16.2);
 await opening.waitFor({state:'hidden'});
 assert.equal(await loveAnimation.locator('[data-caption-id]').count(),0);
 await seekLove(18);
 await loveAnimation.locator('[data-picture="john-3-bible"]').waitFor();
 const scriptureOpening=loveAnimation.locator('[data-caption-id="0"]');
 await scriptureOpening.waitFor();
 assert.match(await scriptureOpening.textContent()??'',/^“For God so loved the world/);
 const firstCaption=loveAnimation.locator('[data-caption-id="1"]');
 await seekLove(52);
 await firstCaption.waitFor();
 assert.match(await firstCaption.textContent()??'',/^It has been my one and only business/);
 await loveAnimation.locator('[data-picture="pulpit-bible"]').waitFor();
 const lovePicture=loveAnimation.locator('.still-sermon-stage img');
 await lovePicture.evaluate(node=>{if(!(node instanceof HTMLImageElement))throw Error('Missing still image');return node.decode();});
 assert.match(await lovePicture.getAttribute('src')??'',/immeasurable-stills\/pulpit-bible\.webp$/);
 await seekLove(99.6);
 await firstCaption.waitFor({state:'hidden'});
 assert.equal(await loveAnimation.locator('[data-caption-id]:not([hidden])').count(),0);
 await seekLove(101);
 await loveAnimation.locator('[data-caption-id="2"]').waitFor();
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await seekLove(1310);
 await loveAnimation.locator('[data-caption-id="23"]').waitFor();
 await loveAnimation.locator('[data-picture="hands-gift"]').waitFor();
 assert(await loveAnimation.evaluate(figure=>{
  const picture=figure.querySelector('.still-sermon-stage')?.getBoundingClientRect();
  const caption=figure.querySelector('figcaption')?.getBoundingClientRect();
  return picture&&caption&&picture.width>0&&picture.width<=innerWidth&&caption.top>=picture.top-1&&caption.bottom<=picture.bottom+1;
 }));
 await seekLove(2429);
 await loveAnimation.locator('[data-caption-id="45"]').waitFor();
 assert.equal(await loveAudio.evaluate(audio=>audio instanceof HTMLAudioElement&&audio.paused),true);
 const loveVideo=page.getByRole('article').filter({hasText:'Immeasurable Love'}).getByRole('link',{name:/Download MP4/});
 assert.match(await loveVideo.getAttribute('href')??'',/video-1\.0\.163\/immeasurable-love-spurgeon\.mp4/);
 assert.match(await loveVideo.innerText(),/329\.2 MB/);
 await page.getByRole('button',{name:'Hide animation',exact:true}).click();
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:1280,height:720});
 const lovePdf=table.getByRole('link',{name:'Download PDF for Immeasurable Love',exact:true});
 const [loveDownload]=await Promise.all([page.waitForEvent('download'),lovePdf.click()]);
 assert.equal(loveDownload.suggestedFilename(),'immeasurable-love-spurgeon.pdf');
 assert.equal(await loveDownload.failure(),null);
 assert.match(await table.getByRole('link',{name:'Download MP3 for Immeasurable Love',exact:true}).getAttribute('href')??'',/audio-1\.0\.145\/immeasurable-love-spurgeon\.mp3/);
 await page.getByRole('searchbox',{name:'Title'}).fill('Jewels');
 assert.equal(await table.locator('tbody tr').count(),1);
 await table.getByRole('button',{name:'God’s Jewels',exact:true}).click();
 assert(await page.locator('.library-reading-target').evaluate(element=>element===document.activeElement));
 await page.getByRole('searchbox',{name:'Title'}).fill('');
 await page.setViewportSize({width:390,height:844});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
 await page.screenshot({path:join(tmpdir(),'bible-library-table-mobile.png'),fullPage:false});
 await page.setViewportSize({width:1440,height:1000});
 await table.scrollIntoViewIfNeeded();
 await page.screenshot({path:join(tmpdir(),'bible-library-table-desktop.png')});
 await table.getByRole('button',{name:'Watch animation for God’s Jewels',exact:true}).click();
 const jewels=page.getByRole('figure',{name:'God’s Jewels animation'});
 await jewels.waitFor();
 const jewelsAudio=page.locator('.document-library audio');
 await page.waitForFunction(()=>Array.from(document.querySelectorAll<HTMLAudioElement>('.document-library audio')).some(audio=>audio.duration>1600&&!audio.paused));
 await table.getByRole('button',{name:'Pause audio for God’s Jewels',exact:true}).click();
 const seekJewels=async(at:number)=>{
  await jewelsAudio.evaluate(async(audio,at)=>{
   if(!(audio instanceof HTMLAudioElement))throw Error('Missing Jewels audio');
   await new Promise<void>(done=>{audio.addEventListener('seeked',()=>done(),{once:true});audio.currentTime=at;});
  },at);
 };
 await seekJewels(16);
 const jewelsOpening=jewels.locator('[data-caption-id="0"]:not([hidden])');
 await jewelsOpening.waitFor();
 assert.match(await jewelsOpening.textContent()??'',/they shall be mine/);
 const jewelsWebGL=await page.evaluate(()=>Boolean(document.createElement('canvas').getContext('webgl2')));
 // Opening scene is an AI video clip of the gathering; it must load and follow the sermon clock.
 await jewels.locator('.jewels-camera[data-clip="s00-gathering"][data-kind="video"]').waitFor();
 await page.waitForFunction(()=>document.querySelector('.jewels-camera')?.getAttribute('data-mode')==='video');
 assert.equal(await jewels.locator('.jewels-foreground').count(),0,'No vector overlay layer');
 const clipTime=await jewels.evaluate(figure=>Array.from(figure.querySelectorAll('video')).find(video=>video.style.opacity==='1')?.currentTime??-1);
 assert(clipTime>11&&clipTime<12.3,'Video clip has played once and holds its final frame: '+clipTime);
 console.log('Jewels opening clip at '+clipTime.toFixed(2)+'s');
 // A painted scene animated by its depth map.
 await seekJewels(300);
 await jewels.locator('.jewels-camera[data-clip="s08-dig"][data-kind="plate"]').waitFor();
 await page.waitForFunction(webgl=>{
  const mode=document.querySelector('.jewels-plate')?.getAttribute('data-mode');
  return webgl?mode==='depth':mode==='canvas';
 },jewelsWebGL);
 console.log('Jewels plate mode: '+(jewelsWebGL?'WebGL2 depth':'Canvas fallback'));
 await seekJewels(209);
 await jewels.locator('.jewels-camera[data-clip="s06-wheel"]').waitFor();
 const wheelCaption=jewels.locator('[data-caption-id="4"]:not([hidden])');
 await wheelCaption.waitFor();
 assert.match(await wheelCaption.textContent()??'',/wheel upon which to polish/);
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await seekJewels(1635);
 await jewels.locator('.jewels-camera[data-clip="s40-cross"]').waitFor();
 // Gentle reduced motion: depth animation continues on devices that ask for reduced motion.
 await page.waitForFunction(webgl=>document.querySelector('.jewels-plate')?.getAttribute('data-mode')===(webgl?'depth':'canvas'),jewelsWebGL);
 assert(await jewels.evaluate(figure=>{
  const art=figure.querySelector('.jewels-stage')?.getBoundingClientRect();
  const caption=figure.querySelector('figcaption')?.getBoundingClientRect();
  return art&&caption&&art.width>0&&art.width<=innerWidth&&caption.top>=art.top-1&&caption.bottom<=art.bottom+1;
 }));
 if(jewelsWebGL){
  const canLose=await jewels.locator('canvas.jewels-depth').evaluate(canvas=>{
   if(!(canvas instanceof HTMLCanvasElement))throw Error('Missing Jewels WebGL canvas');
   const extension=canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context');
   extension?.loseContext();
   return Boolean(extension);
  });
  if(canLose)await jewels.locator('canvas.jewels-depth').waitFor({state:'hidden'});
 }
 await seekJewels(1665.8);
 const jewelsFinal=jewels.locator('[data-caption-id="30"]:not([hidden])');
 await jewelsFinal.waitFor();
 assert.match(await jewelsFinal.textContent()??'',/^salvation includes a complete change of nature/);
 await seekJewels(0);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:1280,height:720});
 await page.getByRole('button',{name:'Hide animation',exact:true}).click();
 const pdf=table.getByRole('link',{name:'Download PDF for God’s Jewels',exact:true});
 assert.match(await pdf.getAttribute('href')??'',/gods-jewels-spurgeon\.pdf/);
 const [tableDownload]=await Promise.all([page.waitForEvent('download'),pdf.click()]);
 assert.equal(tableDownload.suggestedFilename(),'gods-jewels-spurgeon.pdf');
 assert.equal(await tableDownload.failure(),null);
 assert.match(await table.getByRole('link',{name:'Download MP3 for God’s Jewels',exact:true}).getAttribute('href')??'',/gods-jewels-spurgeon\.mp3/);
 const name='God’s Jewels';
 const card=page.getByRole('article').filter({hasText:name});
 await card.getByRole('button',{name:'Play '+name,exact:true}).click();
 await card.getByRole('button',{name:'Pause '+name,exact:true}).click();
 await card.getByRole('button',{name:'Play '+name,exact:true}).waitFor();
 const ranges=page.locator('.sidebar-reading-ranges');
 await ranges.getByText('Romans 1–16',{exact:true}).waitFor();
 assert(await ranges.evaluate(box=>{
  const sidebar=box.closest('aside');
  return sidebar!==null&&box.getBoundingClientRect().right<=sidebar.getBoundingClientRect().right
   &&Array.from(box.querySelectorAll('span')).every(line=>line.scrollWidth<=line.clientWidth+1);
 }));
 await card.getByRole('button',{name:'Play '+name,exact:true}).click();
 await card.getByRole('button',{name:'Pause '+name,exact:true}).waitFor();
 page.once('dialog',dialog=>void dialog.accept());
 await table.getByRole('button',{name:'Remove '+name+' from table',exact:true}).click();
 assert.equal(await table.locator('tbody tr').count(),titles.length-1);
 await card.waitFor({state:'detached'});
 await page.getByRole('button',{name:'Recovery centre'}).click();
 await page.getByRole('button',{name:'Restore '+name,exact:true}).click();
 await page.getByRole('button',{name:'Listening Library',exact:true}).click();
 await card.waitFor();
 const excellency=page.getByRole('article').filter({hasText:'The Excellency of Christ'});
 const excellencyVideo=excellency.getByRole('link',{name:/Download MP4/});
 const excellencyTableVideo=table.getByRole('link',{name:'Download MP4 for The Excellency of Christ',exact:true});
 assert.match(await excellencyTableVideo.getAttribute('href')??'',/video-1\.0\.161\/excellency-of-christ-edwards\.mp4/);
 assert.match(await excellencyTableVideo.innerText(),/MP4\s*645\.2 MB/);
 assert.match(await table.getByRole('link',{name:'Download MP3 for The Excellency of Christ',exact:true}).innerText(),/MP3\s*65\.8 MB/);
 assert.match(await excellencyVideo.getAttribute('href')??'',/video-1\.0\.161\/excellency-of-christ-edwards\.mp4/);
 assert.match(await excellencyVideo.innerText(),/645\.2 MB/);
 const passage=excellency.getByLabel('The Excellency of Christ transcript').getByRole('button').nth(350);
 await passage.click();
 const libraryAudio=page.locator('.document-library audio');
 await page.waitForFunction(()=>Array.from(document.querySelectorAll<HTMLAudioElement>('.document-library audio')).some(
  audio=>!audio.paused&&!audio.seeking&&audio.currentTime>4000&&audio.playbackRate===1.5,
 ));
 assert.match(await libraryAudio.evaluate(audio=>(audio as HTMLAudioElement).currentSrc),/github\.com.*excellency-of-christ-edwards\.m4a/);
 assert.equal(await passage.getAttribute('aria-current'),'true');
 await excellency.getByRole('button',{name:'Watch with animation',exact:true}).click();
 const animation=excellency.getByRole('figure',{name:'The Excellency of Christ animation'});
 await animation.waitFor();
 await table.getByRole('button',{name:'Pause audio for The Excellency of Christ',exact:true}).click();
 const seekExcellency=async(at:number)=>{
  await libraryAudio.evaluate(async(audio,at)=>{
   if(!(audio instanceof HTMLAudioElement))throw Error('Missing Excellency audio');
   await new Promise<void>(resolve=>{
    audio.addEventListener('seeked',()=>resolve(),{once:true});
    audio.currentTime=at;
   });
  },at);
 };
 await seekExcellency(6);
 const excellencyOpening=animation.locator('[data-caption-id="0"]');
 await excellencyOpening.waitFor();
 assert.match(await excellencyOpening.textContent()??'',/^And one /);
 assert(await excellencyOpening.locator('.prayer-animation-word').evaluateAll(words=>{
  const and=words[0]?.getBoundingClientRect(),one=words[1]?.getBoundingClientRect();
  return and&&one&&one.left-and.right>=2;
 }));
 await animation.locator('[data-picture="ex-001"]').waitFor();
 const picture=animation.locator('.still-sermon-stage img');
 await picture.evaluate(node=>{if(!(node instanceof HTMLImageElement))throw Error('Missing still image');return node.decode();});
 assert.match(await picture.getAttribute('src')??'', /ex-001\.webp$/);
 await seekExcellency(20.5);
 await excellencyOpening.waitFor();
 assert(await excellencyOpening.locator('.prayer-animation-word').evaluateAll(words=>words.every(word=>(getComputedStyle(word).clipPath.match(/-?\d+(?:\.\d+)?/g)??[]).every(value=>Number(value)===0))));
 await seekExcellency(96);
 await excellencyOpening.waitFor({state:'hidden'});
 assert.equal(await animation.locator('[data-caption-id]:not([hidden])').count(),0);
 await seekExcellency(97);
 const decrees=animation.locator('[data-caption-id="1"]');
 await decrees.waitFor();
 assert.match(await decrees.textContent()??'',/^God.s decrees /);
 assert(await decrees.locator('.prayer-animation-word').evaluateAll(words=>{
  const gods=words[0]?.getBoundingClientRect(),decrees=words[1]?.getBoundingClientRect();
  return gods&&decrees&&decrees.left-gods.right>=2;
 }));
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await seekExcellency(2900);
 await animation.locator('[data-caption-id="42"]').waitFor();
 assert(await animation.evaluate(figure=>{
  const picture=figure.querySelector('.still-sermon-stage')?.getBoundingClientRect();
  const caption=figure.querySelector('figcaption')?.getBoundingClientRect();
  return picture&&caption&&picture.width<=innerWidth&&caption.top>=picture.top-1&&caption.bottom<=picture.bottom+1;
 }));
 await seekExcellency(5483);
 await animation.locator('[data-caption-id="82"]').waitFor();
 await excellency.getByRole('button',{name:'Hide animation',exact:true}).click();
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:1280,height:720});
 const [sermonDownload]=await Promise.all([page.waitForEvent('download'),excellency.getByRole('link',{name:/Download MP3/}).click()]);
 assert.equal(sermonDownload.suggestedFilename(),'excellency-of-christ-edwards.mp3');
 assert.equal(await sermonDownload.failure(),null);
 assert.match(await excellency.getByRole('link',{name:/Download PDF/}).getAttribute('href')??'',/^\/Bible-Songs1\/library\//);
 await page.getByRole('button',{name:'Bible',exact:true}).click();
 assert.equal(await page.getByRole('combobox',{name:'Playback speed'}).inputValue(),'1.5');
 await page.getByRole('button',{name:'Play audio',exact:true}).click();
 await page.getByRole('button',{name:'Pause audio',exact:true}).click();
 const chapter=page.locator('.chapter-picker select');
 await chapter.selectOption({label:'Luke 1'});
 await page.locator('.scripture-text .text-cue').nth(60).click();
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('audio')).some(
  audio=>audio.currentSrc.includes('readings--luke-1--')&&!audio.paused&&!audio.seeking
   &&audio.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA&&Number.isFinite(audio.duration)&&audio.currentTime>60,
 ));
 await page.getByRole('button',{name:'Continuous reading'}).click();
 await page.locator('audio').evaluate(audio=>{
  if(!(audio instanceof HTMLAudioElement)||!Number.isFinite(audio.duration)||audio.duration<=4)
   throw new Error('Luke 1 must have loaded audio and a valid duration before seeking to its end.');
  audio.currentTime=audio.duration-4;
 });
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('audio')).some(
  audio=>audio.currentSrc.includes('readings--luke-2--')&&!audio.paused&&!audio.seeking
   &&audio.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA&&Number.isFinite(audio.duration)&&audio.currentTime>0,
 ));
 await chapter.selectOption({label:'Romans 1'});
 await page.locator('.scripture-text .text-cue').nth(20).click();
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('audio')).some(
  audio=>audio.currentSrc.includes('readings--romans-1--')&&!audio.paused&&!audio.seeking&&audio.currentTime>30,
 ));
 await page.setViewportSize({width:390,height:844});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 console.log('Account, recovery, sermon seeking and download, Bible seeking and continuous chapter playback passed.');
}finally{await browser.close();}
