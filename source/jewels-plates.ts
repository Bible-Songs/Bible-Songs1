/// <reference types="vite/client" />
export type Plate={key:string;crop:readonly number[];depth:string};
type Pair={rgb:HTMLImageElement;depth:HTMLImageElement|undefined};

const vertex=`#version 300 es
out vec2 uv;
void main(){
 vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=vec2(p.x,1.0-p.y);
 gl_Position=vec4(p*2.0-1.0,0.0,1.0);
}`;
const fragment=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D rgb;
uniform sampler2D depth;
uniform vec4 crop;
uniform vec2 shift;
void main(){
 vec2 p=crop.xy+(vec2(0.5)+(uv-0.5)/1.055)*crop.zw;
 float d=texture(depth,p).r;
 vec2 source=clamp(p+shift*(0.18+d*0.82),crop.xy,crop.xy+crop.zw);
 color=texture(rgb,source);
}`;

function shader(gl:WebGL2RenderingContext,type:number,source:string){
 const value=gl.createShader(type);
 if(!value)return null;
 gl.shaderSource(value,source);
 gl.compileShader(value);
 if(gl.getShaderParameter(value,gl.COMPILE_STATUS))return value;
 gl.deleteShader(value);
 return null;
}

function depthPainter(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',preserveDrawingBuffer:true});
 if(!gl)return null;
 const program=gl.createProgram();
 const front=shader(gl,gl.VERTEX_SHADER,vertex),back=shader(gl,gl.FRAGMENT_SHADER,fragment);
 if(!program||!front||!back)return null;
 gl.attachShader(program,front);gl.attachShader(program,back);gl.linkProgram(program);
 gl.deleteShader(front);gl.deleteShader(back);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null;}
 gl.useProgram(program);
 const images=[gl.createTexture(),gl.createTexture()];
 const crop=gl.getUniformLocation(program,'crop'),shift=gl.getUniformLocation(program,'shift');
 gl.uniform1i(gl.getUniformLocation(program,'rgb'),0);
 gl.uniform1i(gl.getUniformLocation(program,'depth'),1);
 for(const [index,texture] of images.entries()){
  gl.activeTexture(gl.TEXTURE0+index);gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 }
 let current='';
 return {
  draw(plate:Plate,pair:Pair,t:number){
   if(!pair.depth||gl.isContextLost()||images.some(texture=>!texture))return false;
   const [left,top,right,bottom]=plate.crop;
   if(left===undefined||top===undefined||right===undefined||bottom===undefined)return false;
   if(current!==plate.key){
    for(const [index,image] of [pair.rgb,pair.depth].entries()){
     gl.activeTexture(gl.TEXTURE0+index);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    }
    if(gl.getError()!==gl.NO_ERROR)return false;
    current=plate.key;
   }
   const strength=plate.depth==='soft-only'?.012:.022;
   gl.viewport(0,0,canvas.width,canvas.height);
   const iw=pair.rgb.naturalWidth||1152,ih=pair.rgb.naturalHeight||768;
   gl.uniform4f(crop,left/iw,top/ih,(right-left)/iw,(bottom-top)/ih);
   gl.uniform2f(shift,Math.sin(t*.18)*strength,Math.sin(t*.11)*strength*.51);
   gl.drawArrays(gl.TRIANGLES,0,3);
   return true;
  },
  destroy(){for(const texture of images)gl.deleteTexture(texture);gl.deleteProgram(program);},
 };
}

function load(url:string){
 return new Promise<HTMLImageElement>((done,fail)=>{
  const image=new Image();
  image.onload=()=>done(image);
  image.onerror=()=>fail(new Error('Could not load plate '+url));
  image.src=url;
 });
}

export function createPlatePlayer(fallback:HTMLCanvasElement,canvas:HTMLCanvasElement,refresh:()=>void){
 const context=fallback.getContext('2d',{alpha:false});
 if(!context)throw Error('Fallback canvas is unavailable');
 const webgl=depthPainter(canvas);
 let lost=false;
 const lose=()=>{lost=true;canvas.hidden=true;refresh();};
 canvas.addEventListener('webglcontextlost',lose);
 const pending=new Map<string,{rgb?:HTMLImageElement;depth?:HTMLImageElement}>();
 let active=true;
 function get(plate:Plate){
  const found=pending.get(plate.key);
  if(found){pending.delete(plate.key);pending.set(plate.key,found);return found;}
  if(pending.size>=5){
   const oldest=pending.keys().next().value;
   if(oldest!==undefined)pending.delete(oldest);
  }
  const pair:{rgb?:HTMLImageElement;depth?:HTMLImageElement}={};
  pending.set(plate.key,pair);
  const path=import.meta.env.BASE_URL+'animation/jewels/paint/'+plate.key;
  void load(path+'.webp').then(rgb=>{pair.rgb=rgb;if(active&&pending.has(plate.key))refresh();}).catch(()=>{});
  if(webgl&&plate.depth!=='fallback'){
   void load(path+'-depth.png').then(depth=>{pair.depth=depth;if(active&&pending.has(plate.key))refresh();}).catch(()=>{});
  }
  return pair;
 }
 return {
  draw(plate:Plate,next:Plate|undefined,t:number,reduced:boolean){
   const pair=get(plate);
   if(next&&next.key!==plate.key)get(next);
   const mode=pair.rgb&&!lost&&!reduced&&plate.depth!=='fallback'&&webgl?.draw(plate,{rgb:pair.rgb,depth:pair.depth},t);
   canvas.hidden=!mode;
   fallback.dataset['mode']=mode?'depth':pair.rgb?'canvas':'gradient';
   if(mode)return;
   const [l,top,r,b]=plate.crop;
   if(pair.rgb&&l!==undefined&&top!==undefined&&r!==undefined&&b!==undefined){
    const drift=reduced?0:Math.sin(t*.12)*5;
    context.drawImage(pair.rgb,l+9+drift,top+6,r-l-18,b-top-12,0,0,fallback.width,fallback.height);
   }else{
    const paint=context.createLinearGradient(0,0,fallback.width,fallback.height);
    paint.addColorStop(0,'#30282b');paint.addColorStop(1,'#695140');
    context.fillStyle=paint;context.fillRect(0,0,fallback.width,fallback.height);
   }
  },
  destroy(){active=false;pending.clear();canvas.removeEventListener('webglcontextlost',lose);webgl?.destroy();},
 };
}
