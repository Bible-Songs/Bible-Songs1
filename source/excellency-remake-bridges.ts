import {H,W,after,cloud,finish,flame,glow,ground,hand,hash,linear,oval,path,person,poly,ridge,sky,stroke,tree,walking,water,wave} from './love-kit';
import type {ScenePainter} from './love-kit';

const welcome={robe:'#79505c',inner:'#9f6b58',hair:'#372632',skin:'#ce9770'};
const guest={robe:'#4b6970',inner:'#748e8b',hair:'#332f36',skin:'#b47b61'};

const carpenter:ScenePainter=(c,t,e)=>{
 c.fillStyle=linear(c,0,0,W,H,[[0,'#241b22'],[.55,'#4d3340'],[1,'#87624c']]);c.fillRect(0,0,W,H);
 glow(c,770,114,380,'#ffc278',.78);
 for(let i=0;i<6;i++)stroke(c,'#332732',8,[70+i*158,0,25+i*159,450]);
 poly(c,'#785039',[51,340,838,295,950,404,82,463]);
 stroke(c,'#d19a65',5,[82,403,932,352]);
 const move=wave(t,3.1)*26;
 c.save();c.translate(526+move,341-move*.035);c.rotate(-.1);
 poly(c,'#9c744c',[-82,-10,78,-11,105,28,-84,29]);
 oval(c,7,-12,28,26,'#5d4141');
 c.translate(7,-25);c.scale(1.7,1.7);hand(c,'#c89471',.25,.65);c.restore();
 for(let i=0;i<12;i++){
  const phase=((t*.65+hash(i+9))%1+1)%1;
  oval(c,540+phase*150+hash(i)*50,324+phase*68,7+phase*5,1.2,'#ffc486',phase*3);
 }
 oval(c,235,389,124,27,'#af8f79');
 oval(c,235,382,113,21,'#c9af96');
 const unroll=after(e,2,10)+.1*wave(t,.7);
 poly(c,'#e3c8a4',[136,384,280,364,356+unroll*22,410,179,437]);
 finish(c);
};

const servant:ScenePainter=(c,t,e)=>{
 sky(c,'#251f30','#5d454e','#ae825f');ground(c,315,'#352a33','#906754');
 for(let i=0;i<5;i++)stroke(c,'#524050',17,[104+i*194,0,104+i*194,315]);
 glow(c,492,218,245,'#ffb877',.5);
 oval(c,512,402,175,30,'#41313c');
 const reach=.2+.13*wave(t,1.1)+.3*after(e,3,11);
 person(c,417,426,1.24,welcome,{lean:.31,kneel:.75,armR:[-1.32-reach,.48]},t,9);
 person(c,604,425,1.19,guest,{lean:-.12,armR:[-.54,.66]},t,8,-1);
 oval(c,514,405,57,13,'#b4876e');
 oval(c,514,401,47,7,'#8f9e9b');
 for(let i=0;i<3;i++)oval(c,519,401,18+i*11+4*wave(t,2.3,i),2+i*.8,'#637e84');
 finish(c);
};

const doorpost:ScenePainter=(c,t,e)=>{
 sky(c,'#201925','#4b3347','#78574b');
 ground(c,300,'#271e2a','#705247');
 poly(c,'#43343a',[90,118,827,87,907,460,86,465]);
 const opening=after(e,3,14);
 glow(c,488,250,286,'#ffb977',.53+.14*opening);
 poly(c,'#df9866',[350,137,608,132,623,424,355,437]);
 poly(c,'#593e41',[353,138,604-opening*115,142,611-opening*125,398,351,435]);
 stroke(c,'#a16f50',5,[351,430,352,136,609,131,622,428]);
 flame(c,306,321,1.5,t);
 person(c,223+54*opening,452,1.32,welcome,walking(t*2.2,.22),t,9);
 person(c,730-44*opening,448,1.2,guest,{lean:-.12,armR:[-.9,.5+.12*wave(t,1.6)]},t,8,-1);
 finish(c);
};

const companionRoad:ScenePainter=(c,t,e)=>{
 sky(c,'#272a3d','#78606b','#edaa78');
 ridge(c,280,95,2,51,'#715364',wave(t,.24)*8);
 ridge(c,358,84,3,216,'#473b4a',wave(t,.24)*15);
 ground(c,335,'#49363f','#966e52');
 poly(c,'#bb845d',[506,323,532,323,836,H,158,H]);
 tree(c,836,402,1.2,t,'#463039','#686353',1,11);
 cloud(c,271,117,1.10,'#806577','#453449',t,8);
 const walk=after(e,1,32);
 person(c,426+58*walk,418,1.09,welcome,walking(t*3.1,.62),t,9);
 person(c,326+77*walk,431,1.03,guest,walking(t*3.1-.58,.56),t,8);
 finish(c);
};
const mirror:ScenePainter=(c,t,e)=>{
 sky(c,'#202235','#42304b','#b47658');water(c,t,249,'#34364c','#9f7674','#ffcd9b',.3);
 const y=92+6*wave(t,.7);
 glow(c,692,y,300,'#efb479',.80);oval(c,692,y,51,50,'#ffe0ae');
 for(let i=0;i<22;i++){
  const dx=wave(t*1.12+i,1.2)*18;
  stroke(c,i%4===0?'#ffdbac':'#c39282',2,[671-i*2+dx,255+i*7,714+i*3+dx,255+i*7]);
 }
 path(c,[0,385,233,364+(after(e,0,12)*4),431,404,521,H,0,H]);c.fillStyle='#2b2738';c.fill();
 person(c,258,412,1.1,guest,{lean:.24,head:.18,armR:[-.61,.4]},t,8);
 finish(c);
};

const harvest:ScenePainter=(c,t,e)=>{
 sky(c,'#292437','#8b675f','#edb482');ridge(c,259,59,3.6,162,'#695166');
 ground(c,285,'#54443a','#be8b61');
 const raise=after(e,1,12);
 for(let i=0;i<45;i++){
  const x=160+i*15+hash(i)*35,y=410+(hash(i+34)-.5)*71;
  const lift=13+i%4*8,sway=wave(t,1.17,i*.27)*12,top=y-lift-raise*42;
  stroke(c,'#d0a370',1.8,[x,y,x+4,top+19,x+sway,top]);
  for(let j=0;j<4;j++)oval(c,x+sway+(j%2?3:-3),top-j*4,3.1,6.1,'#dcad70',j%2?.5:-.5);
 }
 person(c,742,403,1.12,welcome,{armR:[-1.3-.42*raise,.53],lean:.06*wave(t,.81)},t,8);
 glow(c,603,175,312,'#ffc37c',.66);finish(c);
};
export const extraExcellencyBridges:Readonly<Record<number,ScenePainter>>={
 1060:carpenter,1089:servant,1172:doorpost,1348:companionRoad,1358:mirror,1370:harvest,
};
