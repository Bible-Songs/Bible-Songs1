import {APP_VERSION} from './version';

const releases='https://github.com/Bible-Songs/Bible-Songs1/releases/download/';
const audioRelease=releases+'audio-1.0.114/';
// Revised recordings get a new release URL so cached pages never pair new audio with old cue timings.
// Each sermon's current recording, by the release that holds it (newest wins).
const libraryReleases:readonly (readonly [string,readonly string[]])[]=[
 ['audio-1.0.115',['sinners-in-the-hands-of-an-angry-god-edwards']],
 ['audio-1.0.118',['payday-someday-rg-lee']],
 ['audio-1.0.124',['gods-jewels-spurgeon','immutability-of-god-spurgeon','compel-them-to-come-in-spurgeon','christ-crucified-spurgeon','prayer-the-cure-for-care-spurgeon']],
 ['audio-1.0.130',['free-grace-wesley']],
 ['audio-1.0.131',['way-of-salvation-spurgeon']],
 ['audio-1.0.136',['bruised-reed-sibbes']],
 ['audio-1.0.135',['nature-of-true-virtue-edwards']],
 ['audio-1.0.141',['work-of-the-holy-spirit-spurgeon']],
 ['audio-1.0.145',['immeasurable-love-spurgeon']],
 ['audio-1.0.164',['bruised-reed-summarized-sibbes']],
 ['audio-1.0.176',['true-virtue-summarized-edwards']],
 ['audio-1.0.179',['source-of-power-for-christian-missions-taylor']],
 ['audio-1.0.184',['jesus-and-the-children-spurgeon']],
 ['audio-1.0.185',['the-prodigals-return-spurgeon']],
 ['audio-1.0.186',['how-to-become-fishers-of-men-spurgeon']],
 ['audio-1.0.187',['the-dying-thief-in-a-new-light-spurgeon']],
 ['audio-1.0.188',['the-tomb-of-jesus-spurgeon']],
];
const revisedLibraryAudio:ReadonlyMap<string,string>=new Map(libraryReleases.flatMap(([tag,stems])=>
 stems.flatMap(stem=>['m4a','mp3'].map(ext=>[`${stem}.${ext}`,releases+tag+'/'] as const))));

// M4A files re-encoded with Apple's encoder: iPhone and Mac Safari would not play the FFmpeg-made
// ones from GitHub. The MP3 files stay in their original releases.
const appleM4a:ReadonlySet<string>=new Set([
 'bruised-reed-summarized-sibbes.m4a',
 'how-to-become-fishers-of-men-spurgeon.m4a',
 'immeasurable-love-spurgeon.m4a',
 'jesus-and-the-children-spurgeon.m4a',
 'source-of-power-for-christian-missions-taylor.m4a',
 'the-dying-thief-in-a-new-light-spurgeon.m4a',
 'the-prodigals-return-spurgeon.m4a',
 'the-tomb-of-jesus-spurgeon.m4a',
 'true-virtue-summarized-edwards.m4a',
 'work-of-the-holy-spirit-spurgeon.m4a'
]);

const libraryVideoReleases:ReadonlyMap<string,string>=new Map([
 ['library/source-of-power-for-christian-missions-taylor.mp4','video-1.0.180'],
 ['library/prayer-the-cure-for-care-spurgeon.mp4','video-1.0.158'],
 ['library/work-of-the-holy-spirit-spurgeon.mp4','video-1.0.159'],
 ['library/immeasurable-love-spurgeon.mp4','video-1.0.163'],
 ['library/bruised-reed-summarized-sibbes.mp4','video-1.0.165'],
 ['library/excellency-of-christ-edwards.mp4','video-1.0.161'],
]);

// Bible songs: one permanent Archive.org item per singer, with one file per block (Genesis 1-9, then Genesis 10 onwards).
// Speeds built into the files: Team-L 1.3x and M-Four 1.1x (from 1.0.224), Choir-C and Hank 1.2x (from 1.0.220), Sheila and Finn 1.0x.
// The files are not in this repository.
const block1Version:ReadonlyMap<string|undefined,string>=new Map([['liz','1.0.224'],['mfour','1.0.224'],['chris','1.0.220'],['hank','1.0.220'],['sheila','1.0.216'],['finn','1.0.216']]);
const block2Version:ReadonlyMap<string|undefined,string>=new Map([['liz','1.0.224'],['mfour','1.0.224']]);
const archiveSongs:ReadonlyMap<string,string>=new Map([
 ['chris','choir-c-adult-choir'],
 ['sheila','sheila-pop','sheila2-pop'], // her item has a different name from her file
 ['finn','finn-sea-shanty'],
 ['hank','hank-country'],
 ['mfour','m-four-barbershop-quartet'],
 ['liz','team-l-praise']
].flatMap(([voice,name,item=name])=>[
 [`originals/genesis-1/bible-singing-${voice}.m4a`,`https://archive.org/download/bible-songs-${item}/${name}-genesis-1-9-v${block1Version.get(voice)}.m4a`],
 [`originals/genesis-10/bible-singing-${voice}.m4a`,`https://archive.org/download/bible-songs-${item}/${name}-genesis-10-14-v${block2Version.get(voice)??'1.0.223'}.m4a`]
] as const));

export function mediaUrl(path:string){
 const archived=archiveSongs.get(path);
 if(archived)return archived;
 const videoRelease=libraryVideoReleases.get(path);
 const libraryAudio=/^library\/[^/]+\.(m4a|mp3)$/.test(path);
 const bibleAudio=/^readings\/(luke|romans)-\d+\/[^/]+\.m4a$/.test(path);
 const url=videoRelease
  ?releases+videoRelease+'/'+encodeURIComponent(path.slice('library/'.length))
  :libraryAudio
  ?(appleM4a.has(path.slice('library/'.length))?releases+'audio-1.0.191/':revisedLibraryAudio.get(path.slice('library/'.length))??audioRelease)+encodeURIComponent(path.slice('library/'.length))
  :bibleAudio
   ?audioRelease+encodeURIComponent(path.replaceAll('/','--'))
   :import.meta.env.BASE_URL+path;
 return `${url}?v=${APP_VERSION}`;
}
