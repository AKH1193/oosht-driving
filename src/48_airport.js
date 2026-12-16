/* ================= WISE CITY: airports. Fenced airfields with a locked main gate and guardhouse, Airport PD trespass (2 stars),
   Flight School (pilot's licence opens the gates and hangars), six aircraft (Skylark 172, Valkyrie 45, Bumblebee Stunt, Cargo Mule,
   Titan 740, Maverick-S helicopter) with their own physics, runway length rules, parachute bail-outs, low-altitude radar for
   smuggling, Site 69 restricted airspace (lock-on, SAMs, fighters), cross-country Valkyrie flights, 15 barnstorming gaps,
   Smuggler's Run air drops and a runway stunt park ================= */
const ACT={
  liner:{name:'Airliner',thrust:10,vmax:105,lift:64,roll:2.2,heavy:true,scale:1},
  skylark:{name:'Skylark 172',cls:'Light prop plane',thrust:5.5,vmax:62,lift:30,roll:2.6,light:true,scale:1,engine:{base:110,range:90,wave:'square',putt:28,gears:1,vol:.7}},
  valkyrie:{name:'Valkyrie 45',cls:'Private business jet',thrust:12,vmax:190,lift:66,roll:2.4,heavy:true,scale:1,engine:{base:160,range:260,wave:'sawtooth',putt:0,gears:1,vol:.8}},
  bumblebee:{name:'Bumblebee Stunt',cls:'Aerobatic biplane',thrust:7,vmax:72,lift:28,roll:4.2,light:true,aero:true,scale:1,engine:{base:95,range:120,wave:'square',putt:34,gears:1,vol:.75}},
  mule:{name:'Cargo Mule',cls:'Twin-prop freighter',thrust:4.6,vmax:95,lift:42,roll:1.6,heavy:true,scale:1,engine:{base:80,range:90,wave:'sawtooth',putt:20,gears:1,vol:.85}},
  titan:{name:'Titan 740',cls:'Commercial jumbo jet',thrust:2.4,vmax:100,lift:78,roll:1.1,heavy:true,scale:1.7,span:30,engine:{base:60,range:120,wave:'sawtooth',putt:0,gears:1,vol:1}},
  maverick:{name:'Maverick-S',cls:'Civilian helicopter',heli:true,scale:1,engine:{base:70,range:60,wave:'square',putt:22,gears:1,vol:.85}},
};
for(const k in ACT)ACT[k].drag=ACT[k].thrust?ACT[k].thrust/(ACT[k].vmax*ACT[k].vmax):0;
const lic=()=>!!(profile.flags&&profile.flags.pilot);
if(!profile.flags)profile.flags={};

/* ---------------- models (nose toward -z) ---------------- */
const ACM={};
function acModel(type,liv){const key=type+(liv||0);if(ACM[key])return ACM[key];const mb=new MB(),rot=new MB();let m;
  const W0=[.95,.95,.96],DK=[.12,.14,.18],GL=[.15,.2,.28];
  if(type==='skylark'){const ac=[.85,.12,.12];
    mb.box(0,1.25,0,1.15,1.25,6.8,W0);mb.blob(0,1.2,-3.6,.6,.62,.9,W0);mb.box(0,1.75,-1.6,1.12,.45,1.5,GL,.3);
    mb.box(0,2.0,-1.0,11.2,.12,1.55,W0);mb.box(0,2.02,-1.0,11.2,.13,.25,ac);for(const s of[-1,1])limb(mb,[s*.55,1.0,-1.2],[s*2.6,1.95,-1.1],.06,[.7,.7,.72]);
    mb.box(0,2.05,3.35,.12,1.35,1.1,W0);mb.box(0,2.3,3.5,.13,.5,.7,ac);mb.box(0,1.35,3.45,3.4,.08,.9,W0);
    for(const s of[-1,1]){limb(mb,[s*.4,.9,-.4],[s*1.1,.3,-.4],.06,DK);mb.cyl(s*1.1,.28,-.4,.28,.14,'x',10,DK);}mb.cyl(0,.28,-3.2,.22,.12,'x',10,DK);
    rot.cyl(0,0,0,.95,.03,'z',18,[.25,.25,.27]);m={body:mb.mesh(),rotor:rot.mesh(),rotorAt:[0,1.25,-4.45],rotorAxis:'z',len:8,wid:11.2,doorOff:[0,-1.2]};}
  else if(type==='valkyrie'){const ac=[.78,.62,.25];
    mb.cyl(0,1.7,0,1.05,13,'z',16,W0);mb.blob(0,1.7,-6.8,1.0,1.0,2.2,W0);mb.blob(0,1.85,7,.8,.85,2.2,W0);mb.box(0,2.15,-7.3,1.2,.35,.6,GL,.3);
    for(let z=-5;z<=3;z+=1)for(const s of[-1,1])mb.box(s*1.03,1.95,z,.03,.28,.35,GL,.4);mb.box(-1.06,1.4,0,.02,.18,12,ac);mb.box(1.06,1.4,0,.02,.18,12,ac);
    for(const s of[-1,1]){for(let i=0;i<6;i++)mb.box(s*(1.2+i*1.15),1.2+i*.07,.6+i*.55,1.2,.18,2.8-i*.3,W0);mb.cyl(s*1.65,2.25,5.4,.5,2.6,'z',12,[.82,.82,.85]);mb.cyl(s*1.65,2.25,4.1,.38,.05,'z',12,DK);
      limb(mb,[s*.4,.9,0],[s*.9,.3,0],.07,DK);mb.cyl(s*.9,.3,0,.3,.18,'x',10,DK);}
    for(let i=0;i<4;i++)mb.box(0,2.6+i*.55,6.6+i*.45,.22,.6,1.9-i*.25,W0);mb.box(0,4.8,8,4.2,.12,1.0,W0);mb.cyl(0,.3,-5.2,.24,.14,'x',10,DK);
    m={body:mb.mesh(),len:15,wid:15,doorOff:[-1.3,-4.5]};}
  else if(type==='bumblebee'){const Y=[1,.8,.08],K=[.08,.08,.08];
    mb.box(0,1.35,0,1.0,1.0,5.6,Y);for(const z of[-1.2,.2,1.6])mb.box(0,1.36,z,1.02,1.02,.25,K);mb.cyl(0,1.35,-2.95,.62,.55,'z',12,[.25,.25,.27]);
    mb.box(0,.75,-1.0,8.2,.12,1.3,Y);mb.box(0,2.45,-1.2,8.6,.12,1.3,Y);for(const s of[-1,1])for(const x of[2.2,3.7]){limb(mb,[s*x,.8,-1.0],[s*x,2.4,-1.2],.05,K);}
    mb.box(0,1.95,2.55,.1,1.1,.9,Y);mb.box(0,1.45,2.6,2.8,.08,.8,Y);mb.box(0,1.88,-.3,.5,.3,.7,GL,.2);
    for(const s of[-1,1]){limb(mb,[s*.35,.9,-1.3],[s*.9,.3,-1.3],.05,K);mb.cyl(s*.9,.3,-1.3,.3,.14,'x',10,K);}
    rot.box(0,0,0,.18,2.3,.04,[.2,.15,.1]);m={body:mb.mesh(),rotor:rot.mesh(),rotorAt:[0,1.35,-3.28],rotorAxis:'z',len:6.5,wid:8.6,doorOff:[1.2,0]};}
  else if(type==='mule'){const C2=[.72,.74,.7];
    mb.box(0,2.2,0,2.7,2.6,15,C2);mb.blob(0,2.0,-8,1.35,1.3,1.8,C2);mb.box(0,2.7,-8.4,1.6,.5,.7,GL,.3);mb.tbox(0,2.0,9,2.7,3,1.0,2.2,2.0,C2,0,.6);
    mb.box(0,3.65,-1,24,.25,2.4,C2);for(const s of[-1,1]){mb.cyl(s*4.4,3.3,-2.3,.7,4.2,'z',12,[.62,.64,.6]);}
    for(let i=0;i<4;i++)mb.box(0,4.1+i*.9,8.6+i*.35,.3,1.0,2.6-i*.3,C2);mb.box(0,6.8,9.6,7.5,.15,1.6,C2);mb.box(0,1.0,7.6,2.4,.05,2.2,[.3,.3,.3]);
    for(const s of[-1,1]){mb.cyl(s*1.6,.45,0,.45,.35,'x',10,DK);}mb.cyl(0,.4,-6.5,.35,.2,'x',10,DK);
    rot.cyl(0,0,0,1.6,.03,'z',18,[.25,.25,.27]);m={body:mb.mesh(),rotor:rot.mesh(),rotors:[[-4.4,3.3,-4.45],[4.4,3.3,-4.45]],rotorAxis:'z',len:18,wid:24,doorOff:[0,9.5]};}
  else if(type==='titan'){const acc=hexRGB('#5B2A86');
    mb.cyl(0,2.8,0,2,30,'z',16,W0);mb.blob(0,2.75,-15,2,1.95,3.6,W0);mb.blob(0,3.0,15.5,1.7,1.6,5.5,W0);mb.blob(0,4.1,-9,1.5,1.2,5,W0);mb.box(0,4.6,-11,1.0,.3,1.2,GL,.3);mb.box(0,3.6,-16.8,1.4,.5,.6,GL,.3);
    mb.box(-2.01,2.5,0,.02,.35,30,acc);mb.box(2.01,2.5,0,.02,.35,30,acc);for(let z=-12;z<=12;z+=1)for(const s of[-1,1])mb.box(s*1.98,3.35,z,.03,.32,.22,GL,.6);
    for(const s of[-1,1]){for(let i=0;i<8;i++)mb.box(s*(2+i*2.2),1.9+i*.08,1.5+i*.85,2.3,.35,5.8-i*.55,W0);for(const ex of[5.6,10.2]){mb.cyl(s*ex,1.1,-1.5+ex*.35,.95,3.8,'z',12,[.8,.8,.82]);mb.cyl(s*ex,1.1,-3.4+ex*.35,.75,.1,'z',12,[.15,.15,.15]);}
      for(let i=0;i<4;i++)mb.box(s*(1.5+i*1.4),3.6+i*.05,16.5+i*.5,1.5,.25,3-i*.5,W0);mb.cyl(s*2.6,.5,1.5,.5,.4,'x',10,DK);}
    for(let i=0;i<5;i++)mb.box(0,4.6+i*1.1,16+i*.6,.3,1.2,4-i*.4,acc);mb.cyl(0,.45,-12,.4,.3,'x',10,DK);
    m={body:mb.mesh(),len:38,wid:34,doorOff:[-2.6,-11]};}
  else if(type==='maverick'){const B=[.12,.25,.55],W1=[.92,.92,.94];
    mb.blob(0,1.45,0,1.05,1.0,1.9,W1);mb.blob(0,1.55,-1.1,.95,.8,.9,GL,.2);mb.box(0,1.15,.2,2.12,.25,2.6,B);limb(mb,[0,1.6,1.4],[0,1.9,6.2],.32,W1);
    mb.box(0,2.5,6.2,.12,1.3,.9,B);mb.box(0,1.9,5.6,1.6,.08,.5,W1);mb.box(0,2.55,0,.5,.4,1.1,[.5,.5,.52]);
    for(const s of[-1,1]){mb.box(s*.85,.1,0,.08,.08,3.4,DK);limb(mb,[s*.85,.12,-.8],[s*.55,.8,-.6],.06,DK);limb(mb,[s*.85,.12,.9],[s*.55,.8,.8],.06,DK);}
    rot.box(0,0,0,11,.06,.32,[.15,.15,.16]);rot.box(0,0,0,.32,.06,11,[.15,.15,.16]);m={body:mb.mesh(),rotor:rot.mesh(),rotorAt:[0,2.85,0],rotorAxis:'y',tail:[.25,2.5,6.25],len:12,wid:11,doorOff:[1.4,0]};}
  else {m=planeModel(liv||0);}
  ACM[key]=m;return m;}

/* ---------------- airport frame: fence, gate, guardhouse, hangars ---------------- */
const AF={on:false};
function buildAirfield(){
  AF.on=false;if(!AIR.runways.length)return;
  let best=AIR.runways[0],bl=0;for(const r of AIR.runways){const l=Math.hypot(r.bx-r.ax,r.by-r.ay);if(l>bl){bl=l;best=r;}}
  const Mx=(best.ax+best.bx)/2,My=(best.ay+best.by)/2,ux=(best.bx-best.ax)/bl,uy=(best.by-best.ay)/bl,nx=-uy,ny=ux;
  Object.assign(AF,{on:true,Mx,My,ux,uy,nx,ny,L:bl,rw:best});
  let a0=-bl/2,a1=bl/2,b0=-40,b1=40;
  for(const r of AIR.runways){for(const[x,y]of[[r.ax,r.ay],[r.bx,r.by]]){if(Math.hypot(x-Mx,y-My)>4000)continue;const[a,b]=toF(x,y);a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b);}}
  Object.assign(AF,{a0:a0-260,a1:a1+260,b0:b0-380,b1:b1+380});
  AF.paved=W.areas.filter(z=>(z.kind==='runway'||z.kind==='taxiway'||z.kind==='apron')&&z.pts.length>=6&&Math.hypot(z.pts[0]-Mx,z.pts[1]-My)<5000);
  /* spots on each side, chosen by compass direction */
  const edges=[{k:'b1',a:(AF.a0+AF.a1)/2,b:AF.b1-130},{k:'b0',a:(AF.a0+AF.a1)/2,b:AF.b0+130},{k:'a1',a:AF.a1-120,b:(AF.b0+AF.b1)/2},{k:'a0',a:AF.a0+120,b:(AF.b0+AF.b1)/2}];
  for(const e of edges){const[x,y]=fromF(e.a,e.b);e.x=x;e.y=y;const[cx,cy]=fromF((AF.a0+AF.a1)/2,(AF.b0+AF.b1)/2);e.ox=x-cx;e.oy=y-cy;const l=Math.hypot(e.ox,e.oy)||1;e.ox/=l;e.oy/=l;e.h=hAng(-e.ox,-e.oy);}
  const used=new Set();const pick=(dx,dy)=>{let bb=null,bd=-9;for(const e of edges){if(used.has(e.k))continue;const d=e.ox*dx+e.oy*dy;if(d>bd){bd=d;bb=e;}}used.add(bb.k);return bb;};
  AF.N=pick(0,-1);AF.S=pick(0,1);AF.E=pick(1,0);AF.Wd=pick(-1,0);
  const along=(e,d)=>{const t=(e.k[0]==='b')?[AF.ux,AF.uy]:[AF.nx,AF.ny];return [e.x+t[0]*d,e.y+t[1]*d];};
  /* main gate and guardhouse on the side facing the city (the N/W edge midpoint), dirt ramp at the south-west corner */
  const gE=AF.Wd;AF.gate={x:gE.x+gE.ox*130,y:gE.y+gE.oy*130,e:gE};AF.guard={x:AF.gate.x+gE.ox*12+(gE.k[0]==='b'?AF.ux:AF.nx)*16,y:AF.gate.y+gE.oy*12+(gE.k[0]==='b'?AF.uy:AF.ny)*16};
  {const sw=[AF.a0,AF.b1];let bx=1e9,bc=null;for(const c of[[AF.a0,AF.b0],[AF.a0,AF.b1],[AF.a1,AF.b0],[AF.a1,AF.b1]]){const[x,y]=fromF(c[0],c[1]);const sc=-x+y;if(-sc<bx){bx=-sc;bc=c;}}
    const[cx,cy]=fromF(bc[0]+(bc[0]<0?150:-150),bc[1]);const out=bc[1]>0?1:-1;const rx=cx+AF.nx*out*14,ry=cy+AF.ny*out*14;AF.ramp={x:rx,y:ry,h:hAng(-AF.nx*out,-AF.ny*out),fx:-AF.nx*out,fy:-AF.ny*out};}
  /* the roster */
  const spot=(e,d,off)=>{const[x,y]=along(e,d||0);return {x:x-e.ox*(off||0),y:y-e.oy*(off||0),h:e.h};};
  const add=(type,s,extra)=>{AIR.planes.push(Object.assign({x:s.x,y:s.y,z:0,h:s.h,pilot:false,liv:0,type,roster:true},extra||{}));};
  AIR.planes=AIR.planes.filter(p=>!p.roster);
  AF.hangars=[];
  const S1=spot(AF.S,-220),T1=spot(AF.N,0),C1=spot(AF.E,0),V1=spot(AF.Wd,-260),G1=spot(AF.S,220);
  add('titan',T1,{locked:true});AF.hangars.push({x:T1.x,y:T1.y,h:T1.h,w:80,d:70,ht:24,name:'Main Hangar'});
  add('bumblebee',S1,{locked:true});AF.hangars.push({x:S1.x,y:S1.y,h:S1.h,w:22,d:20,ht:9,name:'Hangar 2'});
  add('mule',C1,{});AF.cargo=C1;const H4=spot(AF.E,90);AF.hangar4=H4;AF.hangars.push({x:H4.x,y:H4.y,h:H4.h,w:30,d:26,ht:11,name:'Hangar 4'});
  add('valkyrie',V1,{});add('skylark',G1,{});const G2=spot(AF.S,262);add('skylark',G2,{});AF.school={x:G1.x+AF.S.ox*24,y:G1.y+AF.S.oy*24};
  /* terminal rooftop helipad: the biggest building near the field */
  let tb=null,ta=0;for(const b of W.bld){if(b.hide||b.kiosk)continue;if(Math.hypot(b.cx-Mx,b.cy-My)>2600)continue;if((b.area||0)>ta&&b.h>6){ta=b.area||0;tb=b;}}
  if(tb&&ta>1500){AF.terminal=tb;add('maverick',{x:tb.cx,y:tb.cy,h:AF.Wd.h},{z:tb.h,roof:tb});}else{const hp=spot(AF.N,160);add('maverick',hp,{});AF.terminal=null;}
  /* runway stunt park: boarding stairs and luggage ramps on the apron by Hangar 2 */
  AF.ramps=[AF.ramp];for(let i=0;i<5;i++){const s=spot(AF.S,-120+i*28,40+(i%2)*18);const h=AF.S.h+(i%2?Math.PI/2:0);AF.ramps.push({x:s.x,y:s.y,h,fx:Math.sin(h),fy:-Math.cos(h),stairs:i%2===0});}
  AF.mesh=null;
}
function toF(x,y){const dx=x-AF.Mx,dy=y-AF.My;return [dx*AF.ux+dy*AF.uy,dx*AF.nx+dy*AF.ny];}
function fromF(a,b){return [AF.Mx+AF.ux*a+AF.nx*b,AF.My+AF.uy*a+AF.ny*b];}
function inField(x,y){if(!AF.on)return false;const[a,b]=toF(x,y);return a>AF.a0&&a<AF.a1&&b>AF.b0&&b<AF.b1;}
function fieldMesh(){if(AF.mesh)return AF.mesh;const mb=new MB(),pn=new MB();
  const corners=[[AF.a0,AF.b0],[AF.a1,AF.b0],[AF.a1,AF.b1],[AF.a0,AF.b1]].map(c=>fromF(c[0],c[1]));
  const gx=AF.gate.x,gy=AF.gate.y;
  for(let i=0;i<4;i++){const[ax,ay]=corners[i],[bx,by]=corners[(i+1)%4];const L=Math.hypot(bx-ax,by-ay);const dx=(bx-ax)/L,dy=(by-ay)/L;
    for(let t=0;t<=L;t+=6){const x=ax+dx*t,y=ay+dy*t;const nearGate=Math.hypot(x-gx,y-gy)<10;if(nearGate)continue;mb.box(x,1.4,y,.09,2.8,.09,[.55,.57,.6]);}
    for(let t=0;t<L;t+=6){const x=ax+dx*(t+3),y=ay+dy*(t+3);if(Math.hypot(x-gx,y-gy)<10)continue;
      mb.save();mb.tr(x,0,y);mb.rotY(-hAng(dx,dy)+Math.PI/2);mb.box(0,2.75,0,6,.05,.05,[.6,.62,.65]);pn.box(0,1.35,0,6,2.6,.02,[.55,.6,.62]);
      for(let k=0;k<3;k++)mb.box(0,2.95+k*.07,(k-1)*.06,6,.015,.015,[.4,.4,.42]);mb.restore();}}
  /* guardhouse */
  const gh=AF.guard;mb.save();mb.tr(gh.x,0,gh.y);mb.rotY(-AF.gate.e.h);mb.box(0,1.4,0,3.4,2.8,3,[.86,.84,.78]);mb.box(0,2.95,0,3.9,.25,3.5,[.3,.32,.35]);
  mb.box(0,1.7,-1.52,2.6,1.0,.04,[.25,.35,.45],.3);mb.restore();
  /* hangars: back wall, side walls, curved roof, open front */
  for(const h of AF.hangars){mb.save();mb.tr(h.x,0,h.y);mb.rotY(-h.h);const hw=h.w/2,hd=h.d/2;
    for(const s of[-1,1])mb.box(s*hw,h.ht/2,h.d*.45,.4,h.ht,h.d,[.7,.72,.74]);
    for(let i=0;i<8;i++){const a0=i/8*Math.PI,a1=(i+1)/8*Math.PI;const x0=-Math.cos(a0)*hw,x1=-Math.cos(a1)*hw,y0=h.ht+Math.sin(a0)*h.ht*.35,y1=h.ht+Math.sin(a1)*h.ht*.35;
      mb.save();mb.tr((x0+x1)/2,(y0+y1)/2,h.d*.45);mb.rotZ(Math.atan2(y1-y0,x1-x0));mb.box(0,0,0,Math.hypot(x1-x0,y1-y0)+.2,.3,h.d,[.62,.64,.68]);mb.restore();}
    mb.box(0,h.ht-.6,-h.d*.05,h.w,1.2,.5,[.3,.32,.36]);mb.restore();}
  /* flight school desk and helipad */
  const fs=AF.school;mb.box(fs.x,.55,fs.y,2.2,1.1,1,[.95,.75,.1],.2);mb.box(fs.x,2.3,fs.y,.1,2.4,.1,[.5,.5,.5]);mb.box(fs.x,3.5,fs.y,2.4,.8,.08,[.1,.3,.7],.3);
  if(AF.terminal){const t=AF.terminal;mb.cyl(t.cx,t.h+.03,t.cy,9,.06,'y',28,[.3,.3,.32]);mb.box(t.cx-2,t.h+.07,t.cy,.8,.02,6,[1,1,1],.4);mb.box(t.cx+2,t.h+.07,t.cy,.8,.02,6,[1,1,1],.4);mb.box(t.cx,t.h+.07,t.cy,4,.02,.8,[1,1,1],.4);}
  AF.mesh={solid:mb.mesh(),panel:pn.mesh()};return AF.mesh;}
function gateMesh(){if(gateMesh.m)return gateMesh.m;const mb=new MB();mb.box(0,.5,0,.3,1,.3,[.3,.3,.32]);for(let i=0;i<8;i++)mb.box(1.25+i*2.5/1.0*.5,.95,0,1.25,.16,.12,i%2?[1,1,1]:[.85,.1,.1],.1);gateMesh.m=mb.mesh();return gateMesh.m;}

/* ---------------- fence and trespass ---------------- */
const AFT={px:null,py:null,t:0,cool:0,warn:0};
function fenceTick(dt){
  if(!AF.on||FLY.on||PARA.on||state!=='play'){AFT.px=null;return;}
  const inside=inField(P.x,P.y);
  if(AFT.px!=null){const was=inField(AFT.px,AFT.py);
    if(!was&&inside){const atGate=Math.hypot(P.x-AF.gate.x,P.y-AF.gate.y)<11;
      const vault=(FOOT.on&&((P.elev||0)>1.0||LIFE.z>1.1))||(!FOOT.on&&(P.jz||0)>.7);
      if(!(atGate&&lic())&&!vault){P.x=AFT.px;P.y=AFT.py;if(FOOT.on){P.s=0;}else{P.s*=-.15;CAM.shake=Math.max(CAM.shake,2);Snd.thud&&Snd.thud(.3);}
        M4.model(P.M,P.x,0,P.y,-P.h,0,0);
        if((AFT.warn-=1)<=0||GT-(AFT.wt||0)>6){AFT.wt=GT;toast(lic()?'Use the main gate':'Airport fence. The gate is locked: park a tall vehicle by the guardhouse and vault over, or hit the dirt ramp by the south-west corner','','fence',4500);}}
      else if(vault&&!lic())toast('Over the fence. Stay out of sight of Airport PD','gold','fence',3000);}}
  AFT.px=P.x;AFT.py=P.y;
  if(inside&&!lic()&&!(SCH.on)){AFT.t+=dt;AFT.cool-=dt;if(AFT.t>4&&COP.level<2&&AFT.cool<=0){AFT.cool=25;const pw=policeWitness;policeWitness=()=>true;try{offence('trespass',2);}finally{policeWitness=pw;}toast('Airport PD spotted you on the airfield!','bad','apd',3500);}}
  else AFT.t=0;
}
/* the dirt ramp and the stunt park plug into the existing ramp physics */
{const _rs=rampScan;rampScan=function(){_rs();if(AF.on&&AF.ramps&&Math.hypot(AF.Mx-P.x,AF.My-P.y)<AF.L+1500)for(const r of AF.ramps)if(!RAMPS.near.includes(r))RAMPS.near.push(r);};}

/* ---------------- contexts ---------------- */
planeContext=function(){
  if(FLY.on||PARA.on)return null;
  for(const p of AIR.planes){const T=ACT[p.type||'liner'];const m=acModel(p.type||'liner',p.liv);const sc=T.scale||1;
    if(p.z>1){/* rooftop helicopter: reached by the terminal stairs */ if(Math.hypot(p.x-P.x,p.y-P.y)<Math.max(30,Math.sqrt(p.roof?p.roof.area:400)*.7))return {k:'plane',p,label:`Take the stairs to the helipad · ${T.name}`};continue;}
    const d=Math.hypot(p.x-P.x,p.y-P.y);if(d>Math.max(9,(m.len||12)*sc*.45))continue;
    if(p.locked&&!lic())return {k:'item',it:{fn:()=>toast(`${T.name} is in a locked hangar. Pass Flight School to open the hangars`,'bad')},label:`Locked hangar · ${T.name}`};
    if(p.pilot)return {k:'plane',p,label:'Pull out the pilot'};
    return {k:'plane',p,label:lic()||p.type==='skylark'?`Fly the ${T.name}`:`Steal the ${T.name}`};}
  if(AF.on&&AF.school&&Math.hypot(AF.school.x-P.x,AF.school.y-P.y)<7&&!SCH.on)return {k:'item',it:{fn:schoolOffer},label:lic()?'Flight School · retake the test':'Flight School · pilot\'s licence'};
  if(AF.on&&AF.hangar4&&Math.hypot(AF.hangar4.x-P.x,AF.hangar4.y-P.y)<16&&!SMG.on)return {k:'item',it:{fn:smugOffer},label:'Smuggler\'s Run · Hangar 4'};
  return null;};

/* ---------------- flight ---------------- */
startFlight=function(p,opt){
  opt=opt||{};const T=ACT[p.type||'liner'];
  if(p.pilot){const fx=Math.sin(p.h),fy=-Math.cos(p.h);peds.push({x:p.x-fy*4,y:p.y+fx*4,h:p.h,state:'flee',v:0,pose:0,pt:0,t:0,sc:1,run:true,speed:1.6,fx:p.x,fy:p.y,side:1,role:''});p.pilot=false;try{say('help','man',true);}catch(e){}}
  if(!opt.free&&!lic()&&p.type!=='skylark'&&!SMG.on)crime('plane',3);
  const pk=FOOT.parked;if(FOOT.on)leaveFoot();FOOT.parked=pk;
  Object.assign(FLY,{on:true,pl:p,x:p.x,y:p.y,z:p.z||0,h:p.h,pitch:0,roll:0,v:opt.v||0,thr:opt.thr||0,ground:!(opt.air),spec:T,vz:0,rot:0,spool:opt.air?1:0,roof:p.roof||null,fwd:0});
  if(opt.air){FLY.z=opt.z;FLY.ground=false;}
  const i=AIR.planes.indexOf(p);if(i>=0)AIR.planes.splice(i,1);
  Snd.startEngine(T.engine||{base:70,range:140,wave:'sawtooth',putt:0,gears:1,vol:.9},'bus');
  if(!opt.quiet)toast(T.heli?`${T.name}: GO = climb, BRAKE = descend, joystick = fly and turn. A parachute is on your back.`:`${T.name}: GO = throttle, BRAKE = brakes, joystick = steer and climb. Lift-off at ${Math.round(T.lift*3.6)} km/h. A parachute is on your back.`,'gold','fly',5200);
  airBtns();
};
function groundAt(x,y){const b=inBuilding(x,y);return b?(b.h||8):0;}
function onPaved(x,y){for(const z of AF.paved||[]){if(inPoly(x,y,z.pts))return true;}const n=nearestSeg(x,y,14,s=>true);return !!(n.seg&&n.d<1.5);}
updateFlight=function(dt){
  const F=FLY,T=F.spec||ACT.liner;const jx=clamp((input.jx||0)+(input.R?1:0)-(input.L?1:0),-1,1),jy=input.jy||0;
  F.px=F.x;F.py=F.y;
  if(T.heli)heliStep(dt,jx,jy);
  else{
    F.thr=clamp(F.thr+((input.gas?1:0)-(input.brake?1:0))*.8*dt,0,1);
    let acc=F.thr*T.thrust-T.drag*F.v*F.v;if(F.ground){acc-=.35;if(input.brake)acc-=5;}
    F.v=Math.max(0,F.v+acc*dt);
    if(F.ground){F.h+=jx*(F.v<25?.6:.15)*dt;F.roll*=.9;
      F.pitch=F.v>T.lift*.9?Math.max(0,F.pitch+(jy*.24-F.pitch)*dt*1.5):0;
      if(F.v>T.lift&&F.pitch>.05){F.ground=false;toast('Airborne!','gold','fly2',1500);}
      if(T.heavy&&F.v>22&&!onPaved(F.x,F.y)){planeCrash('The landing gear dug into the dirt');return;}}
    else if(T.aero){F.roll+=(jx*1.35-F.roll)*dt*T.roll;F.pitch+=jy*1.7*dt;const cp=Math.cos(F.pitch);F.h+=Math.sin(F.roll)*dt*(9.8/Math.max(F.v,22))*1.8*Math.sign(cp||1);if(F.v<T.lift*.75)F.pitch-=dt*.5;}
    else{F.roll+=(jx*.85-F.roll)*dt*T.roll;F.h+=Math.sin(F.roll)*dt*(9.8/Math.max(F.v,30))*1.8;F.pitch+=(jy*.42-F.pitch)*dt*1.3;if(F.v<T.lift*.78)F.pitch-=dt*.35*(T.lift*.78-F.v)/20;}
    const vz=F.v*Math.sin(F.pitch);F.vz=vz;F.z=Math.max(0,F.z+(F.ground?0:vz*dt));const hz=F.v*Math.cos(F.pitch);
    F.x+=Math.sin(F.h)*hz*dt;F.y+=-Math.cos(F.h)*hz*dt;
    if(!F.ground&&F.z<=0){if(vz<-6.5||Math.abs(F.roll)>.45||Math.cos(F.pitch)<.5){planeCrash();return;}F.ground=true;F.pitch=0;F.roll=0;toast('Touchdown','good','fly2',1500);Hap.bump&&Hap.bump(.6,80);
      if(T.heavy&&!onPaved(F.x,F.y)&&F.v>18){planeCrash('Too heavy to land off the runway');return;}}
    if(F.z<160){const sp=(T.span||((acModel(F.pl.type||'liner').wid||12)/2))*(T.scale||1);const rx=Math.cos(F.h)*Math.cos(F.roll)*sp,ry=Math.sin(F.h)*Math.cos(F.roll)*sp;
      for(const[x,y,zz]of[[F.x,F.y,F.z],[F.x+rx,F.y+ry,F.z-Math.sin(F.roll)*sp],[F.x-rx,F.y-ry,F.z+Math.sin(F.roll)*sp]]){const b=inBuilding(x,y);if(b&&zz<(b.h||8)+1&&zz>-1){planeCrash();return;}}}
  }
  if(!FLY.on)return;
  P.x=F.x;P.y=F.y;P.h=F.h;P.s=F.v;P.vx=Math.sin(F.h)*F.v;P.vy=-Math.cos(F.h)*F.v;M4.model(P.M,F.x,F.z,F.y,-F.h,F.pitch,-F.roll);
  Snd.engine(.3+(T.heli?F.spool*.6:F.thr*.7),T.heli?F.spool:F.thr);
  airTick(dt);
  const ft=Math.round(F.z*3.281),kmh=Math.round(F.v*3.6);
  let hud=`${T.name} · ALT ${ft} ft · ${kmh} km/h · ${T.heli?(F.ground?'LANDED':'ROTOR '+Math.round(F.spool*100)+'%'):'THR '+Math.round(F.thr*100)+'%'} · ${F.ground?'ON GROUND':F.vz>1?'CLIMB':F.vz<-1?'DESCEND':'LEVEL'}`;
  if(SMG.on&&SMG.st===1)hud+=` · RADAR ${F.z>30.5&&!F.ground?'⚠ ':''}${Math.round(SMG.radar*100)}%`;
  if(MIL.lock>0)hud+=` · ⚠ MISSILE LOCK`;
  $('#flyHud').hidden=false;$('#flyHud').textContent=hud;$('#flyHud').style.color=MIL.lock>0||(SMG.on&&F.z>30.5&&!F.ground)?'#FF6B6B':'';
  airBtns();
};
function heliStep(dt,jx,jy){const F=FLY;
  F.spool=clamp(F.spool+dt*.45,0,1);
  const up=(input.gas?1:0)-(input.brake?1:0);const tvz=F.spool<.85?-2:up*7.5;F.vz+=(tvz-F.vz)*Math.min(1,dt*1.8);
  F.fwd=(F.fwd||0)+(clamp(jy,-1,1)*42-(F.fwd||0))*Math.min(1,dt*.9);F.h+=jx*1.25*dt;
  F.pitch=-(F.fwd/42)*.28;F.roll+=(jx*.25-F.roll)*dt*3;F.v=Math.abs(F.fwd);
  const nx=F.x+Math.sin(F.h)*F.fwd*dt,ny=F.y-Math.cos(F.h)*F.fwd*dt;let nz=F.z+F.vz*dt;
  const gNew=groundAt(nx,ny),gOld=groundAt(F.x,F.y);
  if(nz<gNew-.4&&F.z>=gNew-.4){nz=gNew;}
  if(nz<gNew-.6&&gNew>gOld+.5&&!F.ground){planeCrash();return;}
  if(nz<=gNew){if(!F.ground&&F.vz<-7.5){planeCrash();return;}if(!F.ground){toast(gNew>1?'Landed on the roof':'Landed','good','fly2',1500);Hap.bump&&Hap.bump(.4,60);}nz=gNew;F.ground=true;F.vz=Math.max(0,F.vz);F.fwd*=Math.pow(.05,dt);F.roof=gNew>1?inBuilding(nx,ny):null;}
  else F.ground=false;
  F.x=nx;F.y=ny;F.z=nz;F.rot=(F.rot||0)+dt*F.spool*28;}
planeCrash=function(why){const F=FLY;LIFE.fx.push({k:'boom',p:[F.x,F.z+2,F.y],t:.7});Snd.crash();CAM.shake=9;Hap.bigCrash();F.on=false;$('#flyHud').hidden=true;airBtns();Snd.stopEngine();
  if(why)toast(why,'bad');goFoot(null,true);P.x=F.x;P.y=F.y;lfDamage(999,'crash');if(SCH.on)schoolFail('You crashed');if(SMG.on)smugFail('The Cargo Mule went down');};
exitPlane=function(){const F=FLY,T=F.spec||ACT.liner;
  if(!F.ground||F.v>3){if(F.z>30){bailOut();return;}toast(F.z>3?'Too low to bail out. Land first':'Stop before getting out','','px',1500);return;}
  if(SCH.on){toast('Finish the lesson first: land and stop on the runway','','px',1800);return;}
  const p={x:F.x,y:F.y,z:F.z>1?F.z:0,h:F.h,pilot:false,liv:F.pl.liv,type:F.pl.type,roster:F.pl.roster,locked:false,roof:F.roof};
  AIR.planes.push(p);F.on=false;$('#flyHud').hidden=true;Snd.stopEngine();goFoot(null,true);
  const fx=Math.sin(F.h),fy=-Math.cos(F.h);P.x=F.x-fy*5-fx*3;P.y=F.y+fx*5-fy*3;P.h=F.h;
  if(p.z>1){try{unstick();}catch(e){}toast('Tony takes the stairs down to the street','','px',2200);}
  M4.model(P.M,P.x,0,P.y,-P.h,0,0);airBtns();if(SMG.on&&SMG.st===1)smugFail('You left the plane');};

/* ---------------- parachute ---------------- */
const PARA={on:false,x:0,y:0,z:0,h:0,t:0};const GHOST=[];
function bailOut(){const F=FLY,T=F.spec||ACT.liner;
  GHOST.push({x:F.x,y:F.y,z:F.z,h:F.h,pitch:F.pitch,roll:F.roll,v:F.v,type:F.pl.type||'liner',liv:F.pl.liv,vz:F.vz||0});
  F.on=false;$('#flyHud').hidden=true;Snd.stopEngine();goFoot(null,true);
  Object.assign(PARA,{on:true,x:F.x,y:F.y,z:F.z,h:F.h,t:0,open:false});P.x=F.x;P.y=F.y;P.h=F.h;
  toast('Bail out! The chute opens in a moment. Joystick steers.','gold','para',3000);try{Snd.burst(.4,600,1,.3);}catch(e){}
  airBtns();if(SCH.on)schoolFail('You bailed out');if(SMG.on)smugFail('You bailed out');}
{const _uf=updateFoot;updateFoot=function(dt){
  if(!PARA.on)return _uf(dt);
  PARA.t+=dt;if(!PARA.open&&PARA.t>1.2)PARA.open=true;
  const fall=PARA.open?4.6:22;const jx=input.jx||0,jy=input.jy||0;PARA.h+=jx*1.1*dt;const sp=PARA.open?6+jy*4:2;
  PARA.x+=Math.sin(PARA.h)*sp*dt;PARA.y+=-Math.cos(PARA.h)*sp*dt;PARA.z-=fall*dt;
  P.x=PARA.x;P.y=PARA.y;P.h=PARA.h;P.s=0;P.elev=Math.max(0,PARA.z);
  if(PARA.z<=0){PARA.on=false;P.elev=0;LIFE.z=0;toast('Landed safely','good','para',1800);try{unstick();}catch(e){}}
  M4.model(P.M,P.x,Math.max(0,PARA.z),P.y,-P.h,0,0);};}
function chuteMesh(){if(chuteMesh.m)return chuteMesh.m;const mb=new MB();for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;mb.save();mb.tr(Math.sin(a)*3.2,Math.cos(a)*1.2,0);mb.rotZ(-a);mb.box(0,0,0,.8,.12,2.4,i%2?[1,.3,.5]:[1,.9,.95]);mb.restore();}
  for(const s of[-1,1])for(const z of[-1,1])limb(mb,[s*3,0,z],[0,-4,0],.02,[.8,.8,.8]);chuteMesh.m=mb.mesh();return chuteMesh.m;}

/* ---------------- shared air tick (radar, airspace, gaps, school, smuggling) ---------------- */
function airTick(dt){try{schoolTick(dt);smugTick(dt);milTick(dt);gapTick();}catch(e){if(!airTick.w){airTick.w=1;console.warn('air',e);}}}
function ghostTick(dt){for(let i=GHOST.length-1;i>=0;i--){const g=GHOST[i];g.pitch=Math.max(-1.1,g.pitch-dt*.35);g.roll+=dt*.6;g.v=Math.max(30,g.v);
  g.z+=g.v*Math.sin(g.pitch)*dt;g.x+=Math.sin(g.h)*g.v*Math.cos(g.pitch)*dt;g.y+=-Math.cos(g.h)*g.v*Math.cos(g.pitch)*dt;g.h+=Math.sin(g.roll)*dt*.3;
  if(g.z<=groundAt(g.x,g.y)){LIFE.fx.push({k:'boom',p:[g.x,Math.max(1,g.z)+2,g.y],t:.9});const d=Math.hypot(g.x-P.x,g.y-P.y);if(d<300){Snd.crash();CAM.shake=Math.max(CAM.shake,d<80?8:3);}GHOST.splice(i,1);}}}

/* ---------------- Flight School ---------------- */
const SCH={on:false,rings:[],i:0};
function schoolOffer(){misModal('Flight School',lic()?'You already hold a pilot\'s licence. Fly the test again for fun?':'Pass the test to get your pilot\'s licence: the main gates open for good, Airport PD stops chasing you off the tarmac and the locked hangars open.\nThe test: take off in a Skylark 172, fly through five rings, land on the runway and stop.\nFee $500.',
  [{label:'Start the test',fn:schoolStart},{label:'Not now',fn:()=>{}}]);}
function schoolStart(){if(profile.wallet<500){toast('The test costs $500','bad');return;}profile.wallet-=500;saveProfile();
  const r=AF.rw,ux=AF.ux,uy=AF.uy,L=AF.L,sx=r.ax+ux*80,sy=r.ay+uy*80,h=hAng(ux,uy);
  const R=(a,b,z)=>{const[x,y]=fromF(a,b);return {x,y,z};};
  SCH.rings=[R(-L/2+900,0,45),R(L/2+700,320,110),R(L/2+400,1200,160),R(-L/2-400,1100,150),R(-L/2-900,0,60)];
  for(let k=0;k<SCH.rings.length;k++){const a=SCH.rings[k],b=SCH.rings[k+1]||{x:sx+ux*600,y:sy+uy*600};a.h=hAng(b.x-a.x,b.y-a.y);}
  SCH.rings[0].h=h;SCH.i=0;SCH.on=true;SCH.landed=false;
  const p={x:sx,y:sy,z:0,h,type:'skylark',liv:0};startFlight(p,{free:true,quiet:true});
  toast('Flight School: full throttle, lift off at 108 km/h and fly through the yellow rings','gold','sch',5000);}
function schoolTick(dt){if(!SCH.on||!FLY.on)return;const r=SCH.rings[SCH.i];
  if(r){if(Math.hypot(FLY.x-r.x,FLY.y-r.y)<20&&Math.abs(FLY.z-r.z)<20){SCH.i++;Snd.chime();toast(SCH.i<SCH.rings.length?`Ring ${SCH.i}/${SCH.rings.length}`:'All rings done. Now land on the runway and stop','good','sch',2500);}}
  else if(FLY.ground&&FLY.v<2){SCH.on=false;profile.flags.pilot=true;saveProfile();
    misModal('Pilot\'s licence','You passed Flight School. The main gates at every airport are open, Airport PD leaves you alone on the tarmac and the hangars are unlocked.',[{label:'Let\'s fly',fn:()=>{}}]);Snd.chime();
    for(const p of AIR.planes)p.locked=false;}}
function schoolFail(why){SCH.on=false;toast(`Flight School failed: ${why}. Try again at the desk.`,'bad','sch',4000);}

/* ---------------- Smuggler's Run ---------------- */
const SMG={on:false,st:0,drops:[],radar:0,crates:[]};
function smugOffer(){misModal('Smuggler\'s Run','Freelance job from Hangar 4. Take the Cargo Mule, stay below 100 ft so air traffic radar never sees you, and air-drop three packages to the boats waiting offshore. Press DROP over each boat.\nPays $2,500 a drop, $2,500 bonus for all three.',[{label:'Take the job',fn:smugStart},{label:'Not now',fn:()=>{}}]);}
function waterAt(x,y){for(const a of W.areas){if(a.kind!=='water'||a.pts.length<6)continue;if(inPoly(x,y,a.pts))return true;}return false;}
function smugStart(){let mule=AIR.planes.find(p=>p.type==='mule');if(!mule){toast('The Cargo Mule is out. Try later','bad');return;}
  const cx=AF.Mx,cy=AF.My;const out=[];
  for(let ring=2200;ring<=7000&&out.length<3;ring+=700)for(let k=0;k<24&&out.length<3;k++){const a=k/24*TAU+ring*.001;const x=cx+Math.cos(a)*ring,y=cy+Math.sin(a)*ring;if(waterAt(x,y)&&!out.some(o=>Math.hypot(o.x-x,o.y-y)<1200))out.push({x,y,done:false});}
  if(out.length<3){let ax=0,ay=0;for(const b of W.bld.slice(0,400)){ax+=b.cx;ay+=b.cy;}const n=Math.min(400,W.bld.length)||1;ax/=n;ay/=n;const d0=hAng(cx-ax,cy-ay);
    while(out.length<3){const a=d0+(out.length-1)*.5;out.push({x:cx+Math.sin(a)*3500,y:cy-Math.cos(a)*3500,done:false});}}
  Object.assign(SMG,{on:true,st:0,drops:out,radar:0,crates:[],paid:0});setPin(mule.x,mule.y);WP.name='Cargo Mule';
  toast('Get in the Cargo Mule at the cargo bay','gold','smg',4000);}
function smugTick(dt){if(!SMG.on)return;
  if(SMG.st===0){if(FLY.on&&FLY.pl.type==='mule'){SMG.st=1;const d=SMG.drops.find(q=>!q.done);if(d){setPin(d.x,d.y);WP.name='Drop boat';}toast('Fly low (under 100 ft) to the boats and press DROP over each one','gold','smg',4500);}return;}
  if(SMG.st===1){if(!FLY.on)return;const F=FLY;
    if(!F.ground&&F.z>30.5)SMG.radar=Math.min(1,SMG.radar+dt*.22);else SMG.radar=Math.max(0,SMG.radar-dt*.08);
    if(SMG.radar>=1){smugFail('Air traffic control has you on radar');const pw=policeWitness;policeWitness=()=>true;try{offence('smuggling',3);}finally{policeWitness=pw;}return;}}}
function smugDrop(){if(!(SMG.on&&SMG.st===1&&FLY.on))return;const F=FLY;SMG.crates.push({x:F.x,y:F.y,z:Math.max(2,F.z-2),vx:Math.sin(F.h)*F.v*.5,vy:-Math.cos(F.h)*F.v*.5});Snd.thud&&Snd.thud(.3);}
function crateTick(dt){for(let i=SMG.crates.length-1;i>=0;i--){const c=SMG.crates[i];c.z-=5*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=Math.pow(.4,dt);c.vy*=Math.pow(.4,dt);
  if(c.z<=0){SMG.crates.splice(i,1);const d=SMG.drops.find(q=>!q.done&&Math.hypot(q.x-c.x,q.y-c.y)<45);
    if(d){d.done=true;profile.wallet+=2500;SMG.paid+=2500;saveProfile();Snd.coin();toast(`Package caught by the boat · +$2,500 (${SMG.drops.filter(q=>q.done).length}/3)`,'good','smg',3000);
      const nx=SMG.drops.find(q=>!q.done);if(nx){setPin(nx.x,nx.y);WP.name='Drop boat';}else{profile.wallet+=2500;saveProfile();clearPin();SMG.on=false;misModal('Smuggler\'s Run','All three packages delivered under the radar. Bonus $2,500.\nHangar 4 always has more work.',[{label:'Nice',fn:()=>{}}]);}}
    else toast('Missed the boat. Line up and drop again','','smg',1800);}}}
function smugFail(why){if(!SMG.on)return;SMG.on=false;try{clearPin();}catch(e){}toast(`Smuggler's Run failed: ${why}`,'bad','smg',4000);}

/* ---------------- restricted airspace: Site 69 ---------------- */
const MIL={bases:[{lat:36.2360,lon:-115.0340,r:7000,name:'Site 69'}],lock:0,t:0,missiles:[],jets:[],inside:null,beep:0};
function milTick(dt){if(!FLY.on){MIL.lock=0;return;}let hit=null;
  for(const b of MIL.bases){const p=ll2wSafe(b.lat,b.lon);if(!p)continue;const d=Math.hypot(FLY.x-p[0],FLY.y-p[1]);if(d<b.r)hit={b,x:p[0],y:p[1],d};else if(MIL.inside&&MIL.inside.b===b&&d>b.r+2500){MIL.inside=null;MIL.jets=[];MIL.missiles=[];MIL.lock=0;toast('You left restricted airspace','good','mil',2500);}}
  if(hit&&FLY.z>15){if(!MIL.inside){MIL.inside=hit;MIL.t=0;toast(`RESTRICTED AIRSPACE · ${hit.b.name}. Turn back now!`,'bad','mil',4000);}
    MIL.t+=dt;MIL.lock+=dt;if((MIL.beep-=dt)<=0){MIL.beep=Math.max(.15,.7-MIL.lock*.1);Snd.tone([1700],.06,'square',.08);}
    if(MIL.lock>5&&MIL.missiles.length<2&&Math.random()<dt*.6){MIL.missiles.push({x:hit.x,y:hit.y,z:5,v:150,h:hAng(FLY.x-hit.x,FLY.y-hit.y),p:.6,t:0});toast('SAM launch!','bad','sam',1500);}
    if(MIL.t>10&&MIL.jets.length<2){for(let k=0;k<2;k++)MIL.jets.push({x:hit.x+(k?300:-300),y:hit.y,z:200,h:hAng(FLY.x-hit.x,FLY.y-hit.y),v:150,fire:6+k*3});toast('Fighter jets scrambled!','bad','jets',2500);}}
  else MIL.lock=Math.max(0,MIL.lock-dt*2);
  for(let i=MIL.missiles.length-1;i>=0;i--){const m=MIL.missiles[i];m.t+=dt;const dx=FLY.x-m.x,dy=FLY.y-m.y,dz=FLY.z-m.z,d=Math.hypot(dx,dy,dz);
    const th=hAng(dx,dy);m.h+=clamp(angDiff(m.h,th),-1.9*dt,1.9*dt);m.p+=clamp(Math.atan2(dz,Math.hypot(dx,dy))-m.p,-1.5*dt,1.5*dt);
    m.x+=Math.sin(m.h)*Math.cos(m.p)*m.v*dt;m.y+=-Math.cos(m.h)*Math.cos(m.p)*m.v*dt;m.z+=Math.sin(m.p)*m.v*dt;
    if(d<10){MIL.missiles.splice(i,1);planeCrash('Hit by a missile');return;}if(m.t>16||m.z<0)MIL.missiles.splice(i,1);}
  for(const j of MIL.jets){const tx=FLY.x-Math.sin(FLY.h)*120,ty=FLY.y+Math.cos(FLY.h)*120;j.h+=clamp(angDiff(j.h,hAng(tx-j.x,ty-j.y)),-1.2*dt,1.2*dt);j.x+=Math.sin(j.h)*j.v*dt;j.y+=-Math.cos(j.h)*j.v*dt;j.z+=(FLY.z+20-j.z)*dt*.5;
    j.fire-=dt;if(j.fire<=0&&Math.hypot(FLY.x-j.x,FLY.y-j.y)<1500&&MIL.missiles.length<3){j.fire=9;MIL.missiles.push({x:j.x,y:j.y,z:j.z,v:170,h:j.h,p:0,t:0});toast('Missile fired!','bad','sam',1500);}}}
function missileMesh(){if(missileMesh.m)return missileMesh.m;const mb=new MB();mb.cyl(0,0,0,.18,3,'z',8,[.85,.85,.85]);mb.cyl(0,0,1.6,.14,.4,'z',8,[1,.6,.2],[1,.7,.2],1);missileMesh.m=mb.mesh();return missileMesh.m;}

/* ---------------- barnstorming gaps ---------------- */
const GAP={list:[],key:''};
if(!profile.gaps)profile.gaps={};
function buildGaps(){GAP.list=[];
  const tall=W.bld.filter(b=>!b.hide&&b.h>=24&&!b.kiosk).sort((a,b)=>b.h-a.h).slice(0,300);
  for(let i=0;i<tall.length&&GAP.list.length<12;i++)for(let j=i+1;j<tall.length&&GAP.list.length<12;j++){const A=tall[i],B=tall[j];const d=Math.hypot(A.cx-B.cx,A.cy-B.cy);
    const ra=Math.sqrt(A.area||400)/2,rb=Math.sqrt(B.area||400)/2;const gap=d-ra-rb;if(gap<12||gap>40)continue;
    const ux=(B.cx-A.cx)/d,uy=(B.cy-A.cy)/d;const p1=[A.cx+ux*ra,A.cy+uy*ra],p2=[B.cx-ux*rb,B.cy-uy*rb];const mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2;
    if(GAP.list.some(g=>Math.hypot(g.mx-mx,g.my-my)<350))continue;GAP.list.push({p1,p2,mx,my,top:Math.min(A.h,B.h)-2,key:Math.round(mx/10)+','+Math.round(my/10)});}
  /* Terminal 9 gantry cranes and Miramar Pier arches (Solara Bay) */
  const fixed=[[33.7480,-118.2650,'crane'],[33.7490,-118.2600,'crane'],[33.7500,-118.2550,'crane'],[34.0086,-118.4985,'pier'],[34.0080,-118.4996,'pier']];
  for(const[la,lo,k]of fixed){const p=ll2wSafe(la,lo);if(!p||Math.hypot(p[0]-P.x,p[1]-P.y)>20000)continue;const w=k==='crane'?26:14,h=k==='crane'?34:7;
    GAP.list.push({p1:[p[0]-w/2,p[1]],p2:[p[0]+w/2,p[1]],mx:p[0],my:p[1],top:h,key:k+Math.round(p[0])+','+Math.round(p[1]),kind:k});}
  GAP.list=GAP.list.slice(0,15);GAP.mesh=null;}
function segX(a,b,c,d){const s1x=b[0]-a[0],s1y=b[1]-a[1],s2x=d[0]-c[0],s2y=d[1]-c[1];const den=-s2x*s1y+s1x*s2y;if(Math.abs(den)<1e-9)return false;
  const s=(-s1y*(a[0]-c[0])+s1x*(a[1]-c[1]))/den,t=(s2x*(a[1]-c[1])-s2y*(a[0]-c[0]))/den;return s>=0&&s<=1&&t>=0&&t<=1;}
function gapTick(){if(!FLY.on||FLY.ground||FLY.px==null)return;for(const g of GAP.list){if(profile.gaps[g.key])continue;if(Math.abs(g.mx-FLY.x)>200||Math.abs(g.my-FLY.y)>200)continue;
  if(FLY.z>2&&FLY.z<g.top&&segX([FLY.px,FLY.py],[FLY.x,FLY.y],g.p1,g.p2)){profile.gaps[g.key]=1;const n=Object.keys(profile.gaps).length;profile.wallet+=500;
    if(n===15){profile.wallet+=10000;toast('All 15 barnstorming gaps! +$10,000','gold','gap',4000);}else toast(`Barnstormer! Gap ${n}/15 · +$500`,'gold','gap',2500);saveProfile();Snd.chime();}}}
function gapMesh(){if(GAP.mesh)return GAP.mesh;const mb=new MB();
  for(const g of GAP.list){if(g.kind==='crane'){const dx=g.p2[0]-g.p1[0],dy=g.p2[1]-g.p1[1];for(const p of[g.p1,g.p2]){mb.box(p[0],g.top/2,p[1]-4,1.2,g.top,1.2,[.85,.2,.15]);mb.box(p[0],g.top/2,p[1]+4,1.2,g.top,1.2,[.85,.2,.15]);}
      mb.box(g.mx,g.top+1.5,g.my,Math.hypot(dx,dy)+4,3,9,[.85,.2,.15]);mb.box(g.mx,g.top+1.5,g.my-25,4,2,50,[.85,.2,.15]);}
    else if(g.kind==='pier'){mb.box(g.mx,g.top+.5,g.my,20,1,10,[.55,.42,.3]);for(const p of[g.p1,g.p2])mb.box(p[0],g.top/2,p[1],1,g.top,10,[.45,.35,.25]);}}
  GAP.mesh=mb.mesh();return GAP.mesh;}

/* ---------------- cross-country: Valkyrie to the other cities ---------------- */
const CROSS=[{label:'Solara Bay · SIA',lat:33.9416,lon:-118.4085,city:'Solara Bay',tz:'America/Los_Angeles'},{label:'Bay City · San Francisco',lat:37.6213,lon:-122.3790,city:'Bay City',tz:'America/Los_Angeles'},
  {label:'Las Vegas · desert (City 3)',lat:36.0840,lon:-115.1537,city:'Las Vegas',tz:'America/Los_Angeles'},{label:'Vice Beach · Vice Airport',lat:25.7959,lon:-80.2870,city:'Vice Beach',tz:'America/New_York'}];
const CRZ={pending:null};
function cruiseMenu(){misModal('Cross-country flight','The Valkyrie 45 can cruise to another city. You arrive on approach to its airport.',[...CROSS.map(c=>({label:c.label,fn:()=>{CRZ.pending=c;FLY.on=false;$('#flyHud').hidden=true;Snd.stopEngine();airBtns();startDrive({lat:c.lat,lon:c.lon,label:c.label,city:c.city,tz:c.tz});}})),{label:'Stay here',fn:()=>{}}]);}
{const _sp=startPlay;startPlay=function(a){_sp(a);if(CRZ.pending){const c=CRZ.pending;CRZ.pending=null;setTimeout(()=>{try{if(!AIR.runways.length){toast('No runway data here. You landed at the edge of town','');return;}
  const r=AIR.runways[0],L=Math.hypot(r.bx-r.ax,r.by-r.ay),ux=(r.bx-r.ax)/L,uy=(r.by-r.ay)/L;goFoot(null,true);
  startFlight({x:r.ax-ux*5000,y:r.ay-uy*5000,z:0,h:hAng(ux,uy),type:'valkyrie',liv:0},{free:true,air:true,z:450,v:110,thr:.55,quiet:true});toast(`Approaching ${c.city}. Line up with the runway ahead and descend`,'gold','fly',5000);}catch(e){console.warn(e);}},1600);}};}
CITY_START&&AREAS.splice(Math.max(0,AREAS.findIndex(a=>a.label==='Las Vegas Strip')),0,{label:'Fisherman\'s Wharf',sub:'Bay City · San Francisco, USA (City 2)',lat:37.8080,lon:-122.4177,city:'Bay City',tz:'America/Los_Angeles'});
{const box=$('#areas');if(box){box.querySelectorAll('button.area').forEach(b=>b.remove());for(const a of AREAS){const b=document.createElement('button');b.className='area';b.innerHTML='<b></b><small></small>';b.querySelector('b').textContent=a.label;b.querySelector('small').textContent=a.sub;
  b.addEventListener('click',()=>{currentLoc=a.demo?{demo:true,label:'Demo city'}:{lat:a.lat,lon:a.lon,label:a.label,city:a.city,tz:a.tz};go('showroom');});box.appendChild(b);}}}

/* ---------------- buttons: BAIL, DROP, CRUISE ---------------- */
function airBtns(){let w=$('#airBtns');if(!w){w=document.createElement('div');w.id='airBtns';w.style.cssText='position:absolute;right:calc(20px + env(safe-area-inset-right,0px));top:42%;display:flex;flex-direction:column;gap:10px;z-index:30';
    const mk=(id,t,fn)=>{const b=document.createElement('button');b.id=id;b.className='hit';b.textContent=t;b.style.cssText='pointer-events:auto;font:700 13px WCHud,system-ui,sans-serif;letter-spacing:.08em;padding:10px 14px;border-radius:12px;border:2px solid rgba(255,255,255,.7);background:rgba(10,10,20,.55);color:#fff';
      b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn();});w.appendChild(b);};
    mk('bailBtn','BAIL OUT',()=>{if(FLY.on&&!FLY.ground&&FLY.z>30)bailOut();else toast('Too low to bail out','','px',1200);});mk('dropBtn','DROP',smugDrop);mk('cruiseBtn','CRUISE',cruiseMenu);
    ($('#hud')||document.body).appendChild(w);}
  const air=FLY.on&&!FLY.ground;$('#bailBtn').hidden=!(air&&FLY.z>30);$('#dropBtn').hidden=!(FLY.on&&SMG.on&&SMG.st===1);$('#cruiseBtn').hidden=!(FLY.on&&FLY.pl&&FLY.pl.type==='valkyrie'&&air&&FLY.z>300);w.hidden=!FLY.on;}

/* ---------------- hooks into world build, update and draw ---------------- */
{const _ba=buildAirport;buildAirport=function(data){_ba(data);try{buildAirfield();}catch(e){console.warn('airfield',e);AF.on=false;}try{buildGaps();}catch(e){GAP.list=[];}};}
{const _lu=lifeUpdate;lifeUpdate=function(dt){_lu(dt);try{fenceTick(dt);ghostTick(dt);crateTick(dt);if(!FLY.on)milTick(dt);}catch(e){}};}
drawAir=function(night){
  const ex=CAM.eye[0],ez=CAM.eye[2],lit={emiK:.3+night};
  if(AF.on&&Math.hypot(AF.Mx-ex,AF.My-ez)<AF.L+2500){const fm=fieldMesh();drawLit(fm.solid,null,{emiK:.3+night*.6});drawLit(fm.panel,null,{emiK:.3,alpha:.35});
    const g=AF.gate;M4.model(TM,g.x,0,g.y,-g.e.h+Math.PI/2,0,lic()?-1.35:0);drawLit(gateMesh(),TM,{emiK:.4});
    const rm=rampMesh();for(const r of AF.ramps){if(Math.hypot(r.x-ex,r.y-ez)>260)continue;M4.model(TM,r.x,0,r.y,-r.h,0,0);drawLit(rm,TM,{emiK:.4+night*1.2});}}
  const drawAc=(type,liv,x,z,y,h,pitch,roll,rot,flying)=>{const T=ACT[type||'liner'];const m=acModel(type||'liner',liv);const sc=T.scale||1;M4.model(TM,x,z,y,-h,pitch,roll,sc);drawLit(m.body,TM,lit);
    if(m.rotor){const spin=rot||0;const at=m.rotors||[m.rotorAt];for(const a of at){const w=M4.xform(TM,a[0],a[1],a[2]);if(m.rotorAxis==='y')M4.model(TM2,w[0],w[1],w[2],-h+spin,pitch,roll,sc);else M4.model(TM2,w[0],w[1],w[2],-h,pitch,roll+spin,sc);drawLit(m.rotor,TM2,{emiK:.3,alpha:flying?.55:1});}}};
  for(const p of AIR.planes){if(p===FLY.pl)continue;if(Math.hypot(p.x-ex,p.y-ez)>1600)continue;drawAc(p.type,p.liv,p.x,p.z||0,p.y,p.h,0,0,0,false);}
  for(const o of AIR.ops){if(Math.hypot(o.x-ex,o.y-ez)>3000)continue;const pit=o.k==='land'?(o.s<0?-.05:0):(o.z>0?.14:0);M4.model(TM,o.x,o.z,o.y,-o.h,pit,0);drawLit(planeModel(o.liv).body,TM,lit);if(night>.3)DGr.bill(o.x,o.z+2,o.y,1.2,[1,1,.9],CAM.right);}
  if(FLY.on)drawAc(FLY.pl.type,FLY.pl.liv,FLY.x,FLY.z,FLY.y,FLY.h,FLY.pitch,-FLY.roll,(FLY.rot||GT*30),true);
  for(const g of GHOST)drawAc(g.type,g.liv,g.x,g.z,g.y,g.h,g.pitch,-g.roll,GT*30,true);
  if(PARA.on&&PARA.open){M4.model(TM,P.x,PARA.z+4.6,P.y,-P.h,0,0);drawLit(chuteMesh(),TM,{emiK:.5});}
  for(const c of SMG.crates){M4.model(TM,c.x,c.z,c.y,0,0,0);drawLit(chuteMesh(),TM,{emiK:.5});drawLit(pickMeshes().crate,TM,{emiK:.4});}
  if(SMG.on)for(const d of SMG.drops){if(d.done)continue;M4.model(TM,d.x,0,d.y,0,0,0);drawLit(boatMesh(),TM,lit);const D=Math.hypot(d.x-ex,d.y-ez);const k=D>700?700/D:1;drawSprite(beamTex().tex,ex+(d.x-ex)*k,CAM.eye[1]*(1-k),ez+(d.y-ez)*k,8*k*(D>700?D/200:1),300*k,[1,.8,.2]);}
  if(SCH.on){for(let i=SCH.i;i<SCH.rings.length;i++){const r=SCH.rings[i];M4.model(TM,r.x,r.z,r.y,-r.h,0,0);drawLit(ringMesh(),TM,{emiK:i===SCH.i?1.4:.5,tint:i===SCH.i?[1,1,1]:[.6,.6,.6]});}}
  for(const m of MIL.missiles){M4.model(TM,m.x,m.z,m.y,-m.h,m.p,0);drawLit(missileMesh(),TM,{emiK:.8});DGr.bill(m.x,m.z,m.y,2.5,[1,.6,.2],CAM.right);}
  for(const j of MIL.jets){drawAc('valkyrie',0,j.x,j.z,j.y,j.h,0,0,0,true);}
  if(FLY.on&&GAP.list.length){drawLit(gapMesh(),null,{emiK:.5+night});for(const g of GAP.list){if(Math.hypot(g.mx-ex,g.my-ez)>1500)continue;const c=profile.gaps[g.key]?[.3,1,.4]:[.2,.9,1];for(const p of[g.p1,g.p2])drawSprite(beamTex().tex,p[0],0,p[1],2.2,g.top,c);}}
};
function ringMesh(){if(ringMesh.m)return ringMesh.m;const mb=new MB();mb.ring(0,0,0,18,1.1,40,[1,.85,.1]);ringMesh.m=mb.mesh();return ringMesh.m;}
function boatMesh(){if(boatMesh.m)return boatMesh.m;const mb=new MB();mb.tbox(0,0,0,3,10,3.6,11,1.3,[.95,.95,.95]);mb.box(0,1.9,1,2.4,1.2,3.5,[.2,.4,.7]);mb.box(0,.2,0,3.7,.25,11,[.15,.15,.18]);boatMesh.m=mb.mesh();return boatMesh.m;}
flightCam=function(){if(!FLY.on)return;const F=FLY;const fx=Math.sin(F.h),fy=-Math.cos(F.h);const T=F.spec||ACT.liner;const big=(T.scale||1)*((acModel(F.pl.type||'liner').len||20)/30);
  const back=CAM.mode==='cockpit'?-(acModel(F.pl.type||'liner').len||20)*.42*(T.scale||1):CAM.mode==='far'?70:Math.max(16,42*big),up=CAM.mode==='cockpit'?(T.heli?1.7:2.4*(T.scale||1)):CAM.mode==='far'?26:Math.max(5,11*big);
  const eye=[F.x-fx*back,F.z+up,F.y-fy*back],tgt=CAM.mode==='cockpit'?[F.x+fx*60,F.z+up-.5+Math.sin(F.pitch)*60,F.y+fy*60]:[F.x+fx*20,F.z+4,F.y+fy*20];
  CAM.eye=eye;CAM.tgt=tgt;M4.lookAt(CAM.view,eye,tgt,[Math.sin(F.roll)*Math.cos(F.h)*.5,1,Math.sin(F.roll)*Math.sin(F.h)*.5]);M4.mul(CAM.vp,CAM.proj,CAM.view);M4.invert(CAM.inv,CAM.vp);CAM.right=[CAM.view[0],0,CAM.view[8]];};
Object.assign(window.__oosht||{},{skipIntro:()=>{INTRO.done=true;splashDone=true;},AF,ACT,SCH,SMG,MIL,GAP,PARA,FLY,AIR,startFlight:(p,o)=>startFlight(p,o),bailOut:()=>bailOut(),schoolStart:()=>schoolStart(),smugStart:()=>smugStart(),buildAirfield:()=>buildAirfield(),inField:(x,y)=>inField(x,y)});
