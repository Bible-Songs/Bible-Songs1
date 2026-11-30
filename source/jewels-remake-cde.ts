import {
  TAU, after, alpha, at, blob, curve, cycle, flame, glow, hand, hash, lerp, linear,
  mix, oval, person, poly, radial, stroke, walking, wave,
} from './love-kit';
import type {C, Look, ScenePainter} from './love-kit';

const bronze='#a77852';
const light='#f5c98d';
const worker:Look={robe:'#68544e',hair:'#51423a',beard:true,light:-1};
const seeker:Look={robe:'#626c75',hood:'#474956',skin:'#c18d68',light:1};
const stones=['#678a9a','#9c5573','#829162','#b17f4b','#80699f'] as const;

function shadow(c:C,x:number,y:number,rx:number,ry:number){
  c.save();
  c.translate(x,y);
  c.scale(1,ry/rx);
  oval(c,0,0,rx,rx,radial(c,0,0,0,rx,[[0,alpha('#221b21',.65)],[1,alpha('#221b21',0)]]));
  c.restore();
}
function glint(c:C,x:number,y:number,size:number,strength:number){
  c.save();
  c.globalAlpha=strength;
  c.globalCompositeOperation='screen';
  const spread=linear(c,x-size,y,x+size,y,[[0,alpha('#fff0ca',0)],[.5,'#ffe8bf'],[1,alpha('#fff0ca',0)]]);
  poly(c,spread,[x-size,y,x-2,y-2,x,y-size*.65,x+2,y-2,x+size,y,x+2,y+2,x,y+size*.65,x-2,y+2]);
  c.restore();
}
function gem(c:C,x:number,y:number,size:number,t:number,color:string,angle=0){
  at(c,x,y,size,()=>{
    poly(c,'#3d3643',[-21,-7,-12,-18,11,-18,22,-6,3,19,-4,21]);
    poly(c,mix(color,'#fff0d9',.28),[-20,-7,-12,-16,11,-16,21,-7,10,-2,-10,-2]);
    poly(c,color,[-19,-6,-10,-2,-4,18]);
    poly(c,mix(color,'#352a38',.43),[-4,18,-10,-2,10,-2,3,19]);
    poly(c,mix(color,'#eddcce',.12),[10,-2,21,-7,3,18]);
    stroke(c,alpha('#ffe1bf',.6),.85,[-13,-15,-19,-7,-10,-2,10,-2,20,-7]);
  },angle);
  glint(c,x+5*size,y-7*size,13*size,Math.pow(.5+.5*wave(t,1.72,x*.098),7)*.68);
}
function sleeveHand(c:C,x:number,y:number,size:number,angle:number,robe:string,skin:string,curl=.7,point=0){
  at(c,x,y,size,()=>{
    blob(c,linear(c,-131,-15,-2,12,[[0,alpha(robe,.08)],[.32,mix(robe,'#1f202b',.44)],[1,robe]]),
      [-175,-35,-74,-26,-14,-16,-4,-11,-4,18,-73,23,-171,28]);
    stroke(c,mix(robe,'#f4d2a2',.20),4,[-7,-15,-5,15]);
    hand(c,skin,point,curl);
  },angle);
}
function page(c:C,x:number,y:number,width:number,height:number,t:number,turn=0){
  const w=width*.5;
  shadow(c,x,y+height*.49,w+27,height*.27);
  poly(c,'#624a41',[x-w-6,y-height*.49,x+w+7,y-height*.46,x+w+13,y+height*.47,x-w-12,y+height*.5]);
  for(const side of [-1,1]){
    const far=x+side*w;
    const bend=side<0?1:1-turn*.88;
    const edge=x+side*w*bend;
    poly(c,linear(c,x,y,far,y,[[0,'#a97f5d'],[.2,'#dbc197'],[.82,'#e8cb9e'],[1,'#b28e67']]),
      [x,y-height*.46,edge,y-height*.52+turn*side*8,edge+side*8,y+height*.37,x,y+height*.48]);
    for(let line=0;line<6;line++){
      const yy=y-height*.29+line*height*.105;
      const end=x+(edge-x)*(.80-.12*hash(14+line+side));
      const sway=2*wave(t,1.18,line*.3);
      curve(c,alpha('#71574b',.58),1.4,x+side*13,yy,(x+end)*.5,yy-1+sway,end,yy-3);
    }
  }
  stroke(c,alpha('#f9deb3',.56),2,[x,y-height*.44,x-1,y+height*.46]);
}
function candleLantern(c:C,x:number,y:number,size:number,t:number){
  at(c,x,y,size,()=>{
    stroke(c,'#514441',3,[-10,-5,-8,-22,0,-26,8,-22,10,-5]);
    poly(c,'#625049',[-17,-4,16,-4,14,9,-14,9]);
    poly(c,alpha('#d7ad70',.66),[-12,10,12,10,10,39,-10,39]);
    for(const side of [-1,1])stroke(c,'#5f4b41',3,[13*side,8,10*side,42]);
    oval(c,0,42,14,4,'#655141');
    flame(c,0,31,7,t);
  },.09*wave(t,2.2));
  glow(c,x,y+26*size,77*size,light,.36+.08*wave(t,2.3));
}

const remembrance:ScenePainter=(c,t,e)=>{
  const open=after(e,1,10);
  const retreat=after(e,6,14);
  const upperX=400-99*retreat,upperY=395-34*retreat;
  oval(c,upperX,upperY+41,116-26*retreat,12,'#755646');
  page(c,upperX,upperY,218-79*retreat,99-42*retreat,t,.76*(1-open));
  const y=523-18*open;
  poly(c,linear(c,620,y+32,620,y+70,[[0,'#9b7352'],[1,'#523f3b']]),[459,y+32,750,y+37,766,y+64,449,y+66]);
  page(c,616,y,266,109,t,.56*(1-open)+.09*(.5+.5*wave(t,.99)));
  const x=643+27*wave(t,1.31);
  const ny=y-16+11*wave(t,1.52);
  sleeveHand(c,x+77,ny+31,.68,-2.71,'#695755','#bd8b69',.72);
  stroke(c,'#745547',4,[x+54,ny+14,x,ny]);
  stroke(c,'#39313a',1.8,[x+3,ny,x-6,ny+3]);
  glow(c,591,y-14,140,light,.27);
};
const experiment:ScenePainter=(c,t,e)=>{
  const lower=after(e,5,13);
  const workX=463;
  const x=workX+75*lower+4*wave(t,1.51);
  const y=371+19*lower+2*wave(t,1.38);
  shadow(c,x,y+33,53,15);
  const p=person(c,587,554,.92,worker,
    {lean:.24-.19*lower+.04*wave(t,1),head:.28-.14*lower,armR:[-.86-.23*wave(t,1.31),.78]},t,2,-1);
  const [hx,hy]=p.right;
  stroke(c,'#7a5c49',3,[hx,hy,x+1,y-25]);
  blob(c,linear(c,x-30,y-28,x+31,y+34,[[0,alpha('#f7ddb0',.46)],[.48,alpha('#839a97',.39)],[1,alpha('#3d5e61',.8)]]),
    [x-9,y-30,x+9,y-28,x+10,y-10,x+27,y+11,x+27,y+33,x-28,y+34,x-30,y+13,x-9,y-10]);
  oval(c,x,y-30,10,3,alpha('#f5dfba',.58));
  oval(c,x,y+24,22,8,alpha('#608581',.56));
  for(let i=0;i<9;i++){
    const q=cycle(t,3.2,hash(i));
    oval(c,x+wave(t,.92,i)*12*q,y+18-26*q,1.5,1.3,alpha('#f2deaf',q*(1-lower)*.41));
  }
  glow(c,x+5,y+9,72,'#c9a47a',.25+.04*wave(t,1.2));
};
const preacher:ScenePainter=(c,t,e)=>{
  const lower=after(e,1,12);
  const p=person(c,476,391,.65,{robe:'#5a4853',beard:true,old:true,light:1},
    {armR:[-1.2+.9*lower-.12*wave(t,1.08),.57],head:.12+.095*wave(t,.85)},t,1);
  poly(c,'#6b5348',[437,304,517,304,508,360,445,360]);
  stroke(c,'#ab835c',3,[435,306,515,306]);
  glow(c,p.head[0],p.head[1],92,light,.23);
  const robes=['#656774','#756053','#6d6862','#735646','#5a6a69'] as const;
  for(let i=0;i<7;i++){
    const side=i%2===0?-1:1,row=Math.floor(i/2);
    const x=480+side*(105+row*73+8*wave(t,.55,i));
    const look:Look={robe:robes[i%robes.length]??'#6c5750',skin:i%3===0?'#a47456':'#c89978',light:-side};
    const listener=person(c,x,482+row*43,.56+row*.095,look,
      {sit:.86,head:.26*(1-lower)+.07*wave(t,1.05,i),armR:[-.3-.12*lower,.56]},t,i,-side);
    glow(c,listener.head[0],listener.head[1],58,light,.12+.21*Math.pow(.5+.5*wave(t,.82,i*.6),3));
  }
};
function crown(c:C,x:number,y:number,t:number,count:number){
  at(c,x,y,1,()=>{
    shadow(c,0,42,177,37);
    const dark='#725144';
    const metal=linear(c,0,-89,0,46,[[0,'#e8bf7d'],[.37,bronze],[.63,'#cda366'],[1,'#745044']]);
    poly(c,metal,[-164,17,-173,-59,-111,-33,-81,-73,-42,-34,0,-94,42,-34,81,-73,111,-33,173,-59,164,17]);
    oval(c,0,15,167,25,metal);
    curve(c,dark,3,-158,18,0,53,159,17);
    curve(c,alpha('#ffe5ab',.67),2,-159,11,0,41,159,11);
    for(const tip of [-170,-81,0,81,170])oval(c,tip,tip===0?-95:Math.abs(tip)>100?-58:-73,8,8,'#ddb280');
    for(let i=0;i<5;i++){
      const gx=(i-2)*62,gy=5-Math.abs(i-2)*7;
      oval(c,gx,gy,25,18,'#694743');
      oval(c,gx,gy,23,17,linear(c,gx-18,gy-16,gx+24,gy+14,[[0,'#e3bd81'],[1,'#90613e']]));
      oval(c,gx,gy+1,19,14,'#604448');
      if(i<count)gem(c,gx,gy,.69,t,stones[i]??stones[0],.05*(i-2));
    }
  });
}
const setCrown:ScenePainter=(c,t,e)=>{
  const phase=Math.max(0,(e-1)/3.6);
  const index=Math.min(4,Math.floor(phase));
  const land=Math.min(1,Math.max(0,phase-index));
  const done=e>20;
  crown(c,480,414,t,done?5:index);
  if(!done){
    const x=480+(index-2)*62+4*wave(t,1.7);
    const y=lerp(325,419-Math.abs(index-2)*7,after(land,0,.79));
    gem(c,x,y,.67,t,stones[index]??stones[0],.09*wave(t,1.6));
    sleeveHand(c,x+55,y-13,.8,-2.89,'#69514e','#c49169',.88);
  }else{
    const x=480+82*wave(t,.87);
    sleeveHand(c,x+73,366+.07*(x-480),.7,-2.74,'#69514e','#c49169',.62);
    glint(c,x,403,20,.35+.19*wave(t,1.73));
  }
};
const diamondDust:ScenePainter=(c,t,e)=>{
  const high=after(e,2,14);
  shadow(c,542,412,102,21);
  gem(c,592,400,2.06,t,'#839696',-.14+.06*wave(t,.9));
  const x=431+39*high+5*wave(t,1.85),y=438-42*high+3.5*wave(t,1.38);
  sleeveHand(c,x-62,y,.98,-.26,'#695554','#c58d68',.93,.92);
  for(let i=0;i<16;i++){
    const dx=(hash(i)-.5)*43,dy=6+(hash(i+5)-.5)*16;
    oval(c,x+dx,y+dy,1.4+1.7*hash(i+7),.9+1.1*hash(i+9),'#cdc7b6',i*.9);
    glint(c,x+dx,y+dy,6,Math.pow(.5+.5*wave(t,1.5,i*.9),8)*.61);
  }
};
const manyTongues:ScenePainter=(c,t,e)=>{
  const join=after(e,0,12);
  const robes=['#52636a','#71605c','#736c58','#777582','#525e67'];
  const skin=['#765343','#b98465','#92654f','#c4a181','#a87554'];
  for(let i=0;i<5;i++){
    const side=i<2?-1:1;
    const x=242+i*117-15*side*join+6*wave(t,.91,i);
    const lift=.41+.18*wave(t,1.17,i*.47);
    const look:Look={robe:robes[i]??'#596c64',skin:skin[i]??'#a87759',dress:i%2===0,light:-side};
    const p=person(c,x,579+(i-2)*(i-2)*5,.94+i%2*.05,look,
      {head:.12*wave(t,1.2,i),lean:.055*wave(t,1.15,i),armR:[-lift,.8+lift],armL:[-.23,.43]},t,i,-side);
    if(i%2===0)candleLantern(c,p.right[0],p.right[1]+2,.7,t+i);
    else glow(c,p.head[0],p.head[1]+21,77,light,.21+.09*wave(t,1.3,i));
  }
};
function sieve(c:C,x:number,y:number,size:number,t:number,wet:boolean){
  const tip=wave(t,2.3);
  at(c,x,y,size,()=>{
    shadow(c,0,33,111,34);
    oval(c,0,0,108,44,linear(c,-99,-8,101,24,[[0,'#6b5047'],[.56,'#9d7959'],[1,'#725144']]));
    oval(c,0,-8,96,35,'#66584e');
    for(let i=-4;i<=4;i++){
      const dy=i*6,reach=Math.sqrt(1-(dy/34)**2)*95;
      stroke(c,'#9f8367',1,[-reach,dy-8,reach,dy-8]);
    }
    for(let i=-7;i<=7;i++){
      const x0=i*11,reach=Math.sqrt(1-(x0/95)**2)*33;
      stroke(c,'#aa8b70',1,[x0,-reach-7,x0,reach-7]);
    }
    for(let i=0;i<21;i++){
      const a=hash(i+27)*TAU,d=hash(i+8);
      const px=Math.cos(a)*d*88+4*tip,py=Math.sin(a)*d*27-6+2*tip;
      oval(c,px,py,2.5+4*hash(i+2),2.3+1.7*hash(i+3),i%3===0?'#af9679':'#806954',a);
    }
    for(let i=0;i<16;i++){
      const q=cycle(t,1.2,hash(i)),dx=(hash(i+19)-.5)*130;
      oval(c,dx+12*tip*q,23+(wet?63:40)*q*q,wet?1.9:1.3,wet?3.3:1.5,
        alpha(wet?'#b4c4c1':'#b39b7d',(1-q)*.68));
    }
  },.11*tip);
}
const mineSieve:ScenePainter=(c,t,e)=>{
  const come=after(e,0,14);
  for(let i=0;i<2;i++){
    const sign=i===0?1:-1,x=480+sign*(158-68*come);
    const p=person(c,x,518+i*19,.82, i===0?worker:seeker,walking(t*2.1+i,.43),t,i,-sign);
    candleLantern(c,p.right[0],p.right[1]+4,.86,t+i);
  }
  const y=524+6*wave(t,2.1);
  sieve(c,455,y,.85,t,false);
  sleeveHand(c,355,y+4,.65,-.05,'#655752','#a77453',.86);
  sleeveHand(c,555,y+6,.68,Math.PI-.05,'#5a5558','#c18d67',.86);
};
const seekSouls:ScenePainter=(c,t,e)=>{
  
  const x=429+4*wave(t,2.5);
  const y=513+5*wave(t,2.3);
  c.save();
  c.globalAlpha=1-after(e,13,4);
  sieve(c,x,y,1.13,t,true);
  sleeveHand(c,x-108,y-2,.8,-.09,'#6b5753','#c49670',.82);
  sleeveHand(c,x+109,y+2,.83,3.18,'#4e5d66','#a77a60',.84);
  c.restore();
  const transfer=cycle(t,8.7);
  c.save();
  c.globalAlpha=after(e,13.5,4);
  const bx=450+85*Math.sin(Math.PI*transfer),by=490+5*wave(t,1.05);
  page(c,bx,by,204,85,t,.22+.13*wave(t,1.07));
  sleeveHand(c,bx-100,by+14,.71,-.05,'#6c5953','#bd8c67',.82);
  sleeveHand(c,bx+102,by+15,.73,3.11,'#5d626f','#8e6049',.88);
  c.restore();
};

function wheel(c:C,t:number,e:number,finishing:boolean){
  const settle=after(e,1,9);
  const approach=after(e,6,18);
  const y=finishing?328:345;
  const x=finishing?466:427;
  const offset=finishing?21:-17;
  const speed=finishing?4.6:3.7;
  const phase=t*speed;
  const size=finishing?1.25:1;
  at(c,x,y,size,()=>{
    shadow(c,0,96,129,32);
    poly(c,'#5e4941',[-104,37,112,37,88,84,-95,79]);
    poly(c,'#9b7656',[-105,35,108,35,85,58,-95,54]);
    poly(c,'#5e4a45',[-117,10,91,10,112,33,-104,33]);
    oval(c,4,10,117,49,linear(c,-112,-21,113,43,[[0,'#48434a'],[.62,'#787378'],[1,'#49454b']]));
    c.save();
    c.translate(4,0);
    c.scale(1,.37);
    oval(c,0,0,111,111,radial(c,-23,-19,2,123,[[0,'#9d9382'],[.71,'#716b6d'],[1,'#4b4952']]));
    for(let i=0;i<19;i++){
      const a=phase+i*TAU/19;
      stroke(c,alpha('#cbba9c',.72),1.6,[Math.cos(a)*17,Math.sin(a)*17,Math.cos(a+.32)*103,Math.sin(a+.32)*103]);
    }
    oval(c,0,0,15,15,'#957f64');
    c.restore();
    const gx=22+offset*wave(t,.65);
    const gy=-40+22*settle+6*wave(t,1.35);
    const angle=finishing?.65*wave(t,.85)+.16*approach:.32*wave(t,1.02);
    sleeveHand(c,gx+44,gy-40,.91,-2.35,'#63534f','#b58463',.96);
    stroke(c,'#5b4a43',4.7,[gx+43,gy-41,gx+1,gy]);
    if(finishing||approach>.54)gem(c,gx,gy,.72+.07*approach,t,'#85979d',angle);
    else blob(c,'#778082',[gx-16,gy-7,gx-10,gy-15,gx+8,gy-14,gx+15,gy-3,gx+10,gy+11,gx-12,gy+11]);
    for(let i=0;i<15;i++){
      const q=cycle(t,1.15,hash(i+9)), dx=(hash(i+130)-.5)*92*q;
      oval(c,gx+dx,gy+7-q*(37-62*q),1.2+hash(i),1.2+q*1.6,alpha('#c2c9bc',.7*(1-q)*settle));
    }
    glint(c,gx+3,gy-1,8+13*approach,Math.pow(.5+.5*wave(t,1.57),6)*settle);
  });
}
const coarseCut:ScenePainter=(c,t,e)=>wheel(c,t,e,false);
const facets:ScenePainter=(c,t,e)=>wheel(c,t,e,true);
const lostFound:ScenePainter=(c,t,e)=>{
  const pursuit=after(e,1,19);
  const found=after(e,13,14);
  c.save();
  c.globalAlpha=1-after(e,3,5);
  oval(c,208,495,51,27,'#624c49');
  oval(c,208,487,47,27,linear(c,168,478,239,506,[[0,'#e1b580'],[.69,'#a97e56'],[1,'#72524a']]));
  oval(c,208,492,32,18,'#493c45');
  c.restore();
  const x=485+199*pursuit+4*wave(t,1.6),y=568-21*pursuit;
  const p=person(c,x,y,.82,seeker,{
    ...walking(t*2.5,.68*(1-found)),head:.22*(1-found)+.06*wave(t,1.1),armR:[-.69-.19*found,.76],
  },t,2);
  shadow(c,x,y+2,45,17);
  candleLantern(c,p.right[0],p.right[1]+12,1.01,t);
  c.save();
  c.globalAlpha=.38+.62*found;
  person(c,805,503,.57,{robe:'#75605a',hood:'#634c4c',skin:'#b78562',light:-1},
    {kneel:.81*(1-found),lean:.29*(1-found)+.06*wave(t,1.04),armR:[-.71-.19*found,.55]},t,3,-1);
  c.restore();
};
export const jewelsCDE: Readonly<Record<number, ScenePainter>> = {
  12:remembrance,
  13:experiment,
  14:preacher,
  15:setCrown,
  16:diamondDust,
  17:manyTongues,
  18:mineSieve,
  19:seekSouls,
  20:coarseCut,
  21:facets,
  22:lostFound,
};
