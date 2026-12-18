/* ================= WISE CITY: graphics upgrade. Glossy car paint and glass that reflect the sky and catch the sun,
   bounced light and contact shadows, drifting clouds, and a full-screen finishing pass: 4x multisample anti-aliasing,
   bloom on the sun, neon and headlights, a filmic tone curve, crisp sharpening, vignette and fine grain ================= */
const GFX={spec:.12};
/* glossiness per kind of mesh */
{const _bc=buildCar;buildCar=function(t,c,o){const m=_bc(t,c,o);if(m)m.spec=1;return m;};}
{const _bt=buildTwo;buildTwo=function(o){const m=_bt(o);if(m)m.spec=.8;return m;};}
{const _pm=playerModel;playerModel=function(k){const m=_pm(k);if(m&&m.spec==null)m.spec=.9;return m;};}
{const _dl=drawLit;drawLit=function(mesh,M,o){if(!mesh||!mesh.b)return;useProg(PL);const u=PL.u;
  gl.uniform1f(u.uSpec,o&&o.spec!=null?o.spec:mesh.spec!=null?mesh.spec:(o&&o.tex?GFX.spec*1.4:GFX.spec));
  gl.uniform1f(u.uGI,settings.gfx==='fast'?0:1);_dl(mesh,M,o);};}
/* traffic cars come from the same builder, so they shine too; the sky gets clouds and time */
{const _ds=drawSky;drawSky=function(a,b,c,d,e){useProg(PK);gl.uniform1f(PK.u.uTime,GT);gl.uniform1f(PK.u.uCloud,settings.gfx==='fast'?0:(1-WX.rain*.6)*(1-TOD.night*.5));_ds(a,b,c,d,e);};}

/* ---------- the finishing pass (WebGL2 only; Fast graphics skips it) ---------- */
const POST={ok:typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext,w:0,h:0,active:false,fail:false};
const FSQ_VS=`#version 300 es
in vec3 aPos;out vec2 vUv;void main(){vUv=aPos.xy*0.5+0.5;gl_Position=vec4(aPos.xy,0.0,1.0);}`;
const BRIGHT_FS=`#version 300 es
precision mediump float;in vec2 vUv;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;uniform float uTh;
void main(){vec3 c=vec3(0.0);for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)-0.5,float(i>>1)-0.5)*uPx*2.0;c+=texture(uT,vUv+d).rgb;}c*=0.25;
  float l=max(c.r,max(c.g,c.b));float k=smoothstep(uTh,uTh+0.25,l);o=vec4(c*k,1.0);}`;
const BLUR_FS=`#version 300 es
precision mediump float;in vec2 vUv;out vec4 o;uniform sampler2D uT;uniform vec2 uDir;
void main(){vec3 c=texture(uT,vUv).rgb*0.2270;c+=(texture(uT,vUv+uDir*1.3846).rgb+texture(uT,vUv-uDir*1.3846).rgb)*0.3162;
  c+=(texture(uT,vUv+uDir*3.2308).rgb+texture(uT,vUv-uDir*3.2308).rgb)*0.0703;o=vec4(c,1.0);}`;
const COMP_FS=`#version 300 es
precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D uT;uniform sampler2D uB;uniform vec2 uPx;uniform float uBloom;uniform float uSharp;uniform float uTime;uniform float uNight;
void main(){vec3 c=texture(uT,vUv).rgb;
  /* sharpen: lift detail lost to filtering and anti-aliasing */
  vec3 nb=texture(uT,vUv+vec2(uPx.x,0.0)).rgb+texture(uT,vUv-vec2(uPx.x,0.0)).rgb+texture(uT,vUv+vec2(0.0,uPx.y)).rgb+texture(uT,vUv-vec2(0.0,uPx.y)).rgb;
  c=max(c+(c-nb*0.25)*uSharp,0.0);
  vec3 b=texture(uB,vUv).rgb;c+=b*uBloom;
  /* filmic curve: deeper shadows, rolled-off highlights */
  c=c/(1.0+max(c-vec3(0.85),0.0)*1.6);c=clamp(c,0.0,1.0);c=mix(c,c*c*(3.0-2.0*c),0.28);
  /* vibrance: boost muted colours more than vivid ones */
  float l=dot(c,vec3(0.2126,0.7152,0.0722));float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(vec3(l),c,1.0+0.08*(1.0-sat));
  /* gentle warm highlights and cool shadows */
  c+=vec3(0.018,0.006,-0.012)*smoothstep(0.4,1.0,l)-vec3(0.006,0.0,-0.014)*(1.0-smoothstep(0.0,0.35,l));
  /* vignette */
  vec2 q=vUv-0.5;c*=mix(1.0,1.0-dot(q,q)*1.1,0.55+uNight*0.3);
  /* fine grain, which also removes banding in the sky */
  float g=fract(sin(dot(vUv*vec2(1873.1,917.3)+uTime,vec2(12.9898,78.233)))*43758.5453)-0.5;c+=g*0.012;
  o=vec4(clamp(c,0.0,1.0),1.0);}`;
let PB=null,PBL=null,PC=null;
function postProg(fs){const p=gl.createProgram();gl.attachShader(p,mkShader(gl.VERTEX_SHADER,FSQ_VS));gl.attachShader(p,mkShader(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'aPos');gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(const n of['uT','uB','uPx','uTh','uDir','uBloom','uSharp','uTime','uNight'])u[n]=gl.getUniformLocation(p,n);return {p,u};}
function tex2(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
function fboFor(t){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return f;}
const _bindFB=gl?gl.bindFramebuffer.bind(gl):null;
function postFree(){for(const k of['fbM','fbT','fbA','fbB'])if(POST[k])gl.deleteFramebuffer(POST[k]);for(const k of['rbC','rbD'])if(POST[k])gl.deleteRenderbuffer(POST[k]);for(const k of['tT','tA','tB'])if(POST[k])gl.deleteTexture(POST[k]);}
function postSetup(w,h){postFree();POST.w=w;POST.h=h;const S=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)||0);
  POST.rbC=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,POST.rbC);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,gl.RGBA8,w,h);
  POST.rbD=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,POST.rbD);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,gl.DEPTH_COMPONENT24,w,h);
  POST.fbM=gl.createFramebuffer();_bindFB(gl.FRAMEBUFFER,POST.fbM);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,POST.rbC);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,POST.rbD);
  const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
  POST.tT=tex2(w,h);POST.fbT=fboFor(POST.tT);const bw=Math.max(1,w>>2),bh=Math.max(1,h>>2);POST.bw=bw;POST.bh=bh;POST.tA=tex2(bw,bh);POST.fbA=fboFor(POST.tA);POST.tB=tex2(bw,bh);POST.fbB=fboFor(POST.tB);
  _bindFB(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,null);return ok;}
if(POST.ok&&gl){/* while the scene draws, "the screen" means our multisampled buffer */
  gl.bindFramebuffer=function(t,f){_bindFB(t,f===null&&POST.active?POST.fbM:f);};
  try{PB=postProg(BRIGHT_FS);PBL=postProg(BLUR_FS);PC=postProg(COMP_FS);}catch(e){POST.ok=false;console.warn('post',e);}}
function fsq(P){gl.useProgram(P.p);curProg=null;for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(0);gl.bindBuffer(gl.ARRAY_BUFFER,R.skyBuf);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);gl.drawArrays(gl.TRIANGLES,0,3);}
function postFinish(){const w=POST.w,h=POST.h;POST.active=false;
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.depthMask(true);
  /* resolve the anti-aliased image */
  _bindFB(gl.READ_FRAMEBUFFER,POST.fbM);_bindFB(gl.DRAW_FRAMEBUFFER,POST.fbT);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  /* bloom: bright parts at quarter size, blurred twice */
  const bw=POST.bw,bh=POST.bh;gl.viewport(0,0,bw,bh);gl.activeTexture(gl.TEXTURE0);
  _bindFB(gl.FRAMEBUFFER,POST.fbA);gl.useProgram(PB.p);gl.uniform1i(PB.u.uT,0);gl.uniform2f(PB.u.uPx,1/w,1/h);gl.uniform1f(PB.u.uTh,TOD.night>.4?.78:.93);gl.bindTexture(gl.TEXTURE_2D,POST.tT);fsq(PB);
  gl.useProgram(PBL.p);gl.uniform1i(PBL.u.uT,0);
  for(let i=0;i<2;i++){_bindFB(gl.FRAMEBUFFER,POST.fbB);gl.uniform2f(PBL.u.uDir,(1+i)/bw,0);gl.bindTexture(gl.TEXTURE_2D,POST.tA);fsq(PBL);gl.useProgram(PBL.p);
    _bindFB(gl.FRAMEBUFFER,POST.fbA);gl.uniform2f(PBL.u.uDir,0,(1+i)/bh);gl.bindTexture(gl.TEXTURE_2D,POST.tB);fsq(PBL);gl.useProgram(PBL.p);}
  /* compose to the screen */
  _bindFB(gl.FRAMEBUFFER,null);gl.viewport(0,0,glc.width,glc.height);gl.useProgram(PC.p);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,POST.tA);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,POST.tT);
  gl.uniform1i(PC.u.uT,0);gl.uniform1i(PC.u.uB,1);gl.uniform2f(PC.u.uPx,1/w,1/h);gl.uniform1f(PC.u.uBloom,.1+TOD.night*.16);gl.uniform1f(PC.u.uSharp,settings.gfx==='ultra'?.45:.3);
  gl.uniform1f(PC.u.uTime,(GT%100));gl.uniform1f(PC.u.uNight,TOD.night);fsq(PC);
  gl.enable(gl.DEPTH_TEST);curProg=null;}
{const _rsG=renderScene;renderScene=function(dt){
  const use=POST.ok&&!POST.fail&&settings.gfx!=='fast'&&settings.post!=='off';
  if(!use){POST.active=false;return _rsG(dt);}
  resizeGL();if(POST.w!==glc.width||POST.h!==glc.height){if(!postSetup(glc.width,glc.height)){POST.fail=true;return _rsG(dt);}}
  POST.active=true;_bindFB(gl.FRAMEBUFFER,POST.fbM);
  try{_rsG(dt);}catch(e){POST.active=false;_bindFB(gl.FRAMEBUFFER,null);throw e;}
  try{postFinish();}catch(e){POST.fail=true;POST.active=false;_bindFB(gl.FRAMEBUFFER,null);console.warn('post',e);}};}
if(settings.post==null)settings.post='on';
SETS.push(['post','Cinematic effects',[['on','On'],['off','Off']]]);
/* Ultra renders at up to 2.5x the screen's CSS pixels for crisper edges and text on signs */
resizeGL=function(){const dp=window.devicePixelRatio||1;const r=settings.gfx==='fast'?1:settings.gfx==='ultra'?Math.min(2.5,dp):Math.min(1.75,dp);
  const w=Math.round(glc.clientWidth*r),h=Math.round(glc.clientHeight*r);if(glc.width!==w||glc.height!==h){glc.width=w;glc.height=h;}};
Object.assign(window.__oosht||{},{POST,GFX});
/* the grouped settings panel lists its rows by hand: add the newer options to it */
{const has=k=>UIS.some(s=>s[1].some(r=>r[0]===k));const ctl=UIS.find(s=>s[0]==='Controls'),dsp=UIS.find(s=>s[0]==='Display');
  const at=(sec,after,row)=>{if(has(row[0]))return;const i=sec[1].findIndex(r=>r[0]===after);sec[1].splice(i<0?sec[1].length:i+1,0,row);};
  at(ctl,'steer',['tiltInv','Tilt direction','seg']);at(ctl,'steer',['steerSens','Steering sensitivity','seg']);
  at(dsp,'gfx',['post','Cinematic effects','seg']);}
Object.assign(window.__oosht||{},{cityUse:c=>cityUse(c),enterVehicle:c=>enterVehicle(c),CAM,W});
/* sound must never be able to stop a frame */
(function(){for(const k of Object.keys(Snd)){const f=Snd[k];if(typeof f==='function'&&k!=='init'){Snd[k]=function(){try{return f.apply(this,arguments);}catch(e){if(!Snd._w){Snd._w=1;console.warn('snd',k,e);}}};}}})();
