/* ================= WISE CITY: SOLARA BAY (City 1). The sun-drenched sprawl, built on the real Los Angeles street map.
   Seven districts, a four-way faction power struggle (Cypress Kings, Los Diablos, Ironworks Crew, Vanguard), turf gangs that
   defend their blocks, Vanguard's instant 3-star response in El Centro and Palma Vista, mission landmarks, and the
   Submerged Classic easter egg off the end of Miramar Pier ================= */
const FACTIONS={
  kings:{name:'Cypress Kings',col:'#2E9E4F',look:{shirt:'#1B7A3A',pants:'#E8E2D0',cap:'#1B7A3A'},armed:.45,hint:'Old-school crew. Protection rackets and gun-running.'},
  diablos:{name:'Los Diablos',col:'#D32F2F',look:{shirt:'#B71C1C',pants:'#1A1A1A',cap:'#B71C1C',tee:true},armed:.55,hint:'Street racers and chop shops. Hyper-aggressive.'},
  ironworks:{name:'Ironworks Crew',col:'#1E6FD9',look:{shirt:'#1E4E8C',pants:'#2B3440',cap:'#F2A007'},armed:.4,hint:'Dockworkers turned smugglers. They sell to whoever pays.'},
  syndicate:{name:'The Syndicate',col:'#C9A227',look:{shirt:'#F5F5F0',pants:'#1A1A1A',jacket:'#1A1A1A',shades:true},armed:.35,hint:'White-collar cartel in the hills.'},
  vanguard:{name:'Vanguard Security',col:'#C9A227',vanguard:true,hint:'Corrupt task force. Chaos here means an instant 3-star response.'},
};
const SB_DISTRICTS=[
  {id:'s_centro',name:'El Centro',tag:'Downtown · Vanguard Security',col:'#C9A227',kind:'downtown',faction:'vanguard',ped:['H','M'],car:['H','M'],c:[[34.0480,-118.2510,1800]]},
  {id:'s_palma',name:'Palma Vista',tag:'North hills · The Syndicate',col:'#E8C66A',kind:'hills',faction:'syndicate',vanguard:true,ped:['L','L'],car:['M','L'],c:[[34.1150,-118.3300,3200],[34.1100,-118.3900,2400]]},
  {id:'s_flats',name:'Cypress Flats',tag:'East · Cypress Kings turf',col:'#2E9E4F',kind:'residential',faction:'kings',ped:['M','M'],car:['M','L'],c:[[34.0330,-118.2050,2600]]},
  {id:'s_barrio',name:'Barrio Del Sol',tag:'Northeast · Los Diablos turf',col:'#D32F2F',kind:'clubstrip',faction:'diablos',ped:['M','H'],car:['M','H'],c:[[34.0900,-118.2000,2800]]},
  {id:'s_miramar',name:'Miramar Beach',tag:'West coast · Neutral ground',col:'#FF8A3D',kind:'beachfront',ped:['H','M'],car:['H','M'],c:[[34.0100,-118.4900,2500],[33.9850,-118.4695,1500]]},
  {id:'s_t9',name:'Terminal 9',tag:'The Docks · Ironworks Crew',col:'#1E6FD9',kind:'industrial',faction:'ironworks',ped:['L','L'],car:['M','L'],c:[[33.7550,-118.2550,3500],[33.7600,-118.2000,3000]]},
  {id:'s_sia',name:'Solara International',tag:'SIA · Restricted, Airport PD',col:'#B388FF',kind:'industrial',ped:['L','L'],car:['M','L'],c:[[33.9416,-118.4085,3000]]},
];
const SB_AREAS=[
  {label:'Cypress Flats',sub:'Solara Bay · east side, where it starts',lat:34.0330,lon:-118.2050},
  {label:'El Centro',sub:'Solara Bay · downtown',lat:34.0480,lon:-118.2510},
  {label:'Palma Vista',sub:'Solara Bay · north hills',lat:34.1050,lon:-118.3350},
  {label:'Barrio Del Sol',sub:'Solara Bay · northeast',lat:34.0900,lon:-118.2000},
  {label:'Miramar Beach',sub:'Solara Bay · west coast',lat:34.0100,lon:-118.4900},
  {label:'Terminal 9',sub:'Solara Bay · the docks',lat:33.7550,lon:-118.2550},
  {label:'Solara International',sub:'Solara Bay · fly planes',lat:33.9416,lon:-118.4085},
].map(a=>({...a,city:'Solara Bay',tz:'America/Los_Angeles'}));
const SB_LANDMARKS=[
  {id:'s_river',name:'The Concrete River',lat:34.0430,lon:-118.2270,col:'#B0BEC5'},
  {id:'s_pier',name:'Miramar Pier & Ferris Wheel',lat:34.0092,lon:-118.4970,col:'#FF8A3D'},
  {id:'s_gantry',name:'The Gantry Yard',lat:33.7480,lon:-118.2650,col:'#1E6FD9'},
  {id:'s_obs',name:'Solara Observatory',lat:34.1184,lon:-118.3004,col:'#E8C66A'},
  {id:'s_mall',name:'The Sunken Mall',lat:34.0300,lon:-118.1900,col:'#2E9E4F'},
  {id:'s_plaza',name:'El Centro Plaza',lat:34.0522,lon:-118.2437,col:'#C9A227'},
  {id:'s_sia',name:'Solara International',lat:33.9416,lon:-118.4085,col:'#B388FF'},
  {id:'s_murals',name:'Barrio Del Sol murals',lat:34.0880,lon:-118.2060,col:'#D32F2F'},
];
const SB_SAFES=[
  {id:'s_flats',name:'Cypress Flats bungalow',lat:34.0335,lon:-118.2060,price:0},
  {id:'s_miramar',name:'Miramar Beach apartment',lat:34.0120,lon:-118.4920,price:40000},
  {id:'s_centro',name:'El Centro loft',lat:34.0470,lon:-118.2500,price:60000},
  {id:'s_palma',name:'Palma Vista villa',lat:34.1080,lon:-118.3400,price:200000},
];
const EGG={lat:34.0081,lon:-118.4996,x:null,y:null};

/* City 1 is where the game starts; Vice Beach and the rest of the world stay in the area picker */
Object.assign(CITY_START,{lat:34.0330,lon:-118.2050,label:'Solara Bay',city:'Solara Bay',tz:'America/Los_Angeles'});
AREAS.splice(0,0,...SB_AREAS);
{const vi=AREAS.findIndex(a=>a.label==='Venice Beach');if(vi>=0)AREAS.splice(vi,1);
  const box=$('#areas');if(box){box.querySelectorAll('button.area').forEach(b=>b.remove());
    for(const a of AREAS){const b=document.createElement('button');b.className='area';b.innerHTML='<b></b><small></small>';b.querySelector('b').textContent=a.label;b.querySelector('small').textContent=a.sub;
      b.addEventListener('click',()=>{currentLoc=a.demo?{demo:true,label:'Demo city'}:{lat:a.lat,lon:a.lon,label:a.label,city:a.city,tz:a.tz};go('showroom');});box.appendChild(b);}}}
for(const d of SB_DISTRICTS){d.rgb=hexRgb(d.col);DISTRICTS.push(d);}
for(const l of SB_LANDMARKS){l.rgb=hexRgb(l.col);LANDMARKS.push(l);}
for(const s of SB_SAFES)SAFES.unshift({...s});
if(!profile.safe.includes('s_flats')){profile.safe.push('s_flats');saveProfile();}
POSH.push([34.1150,-118.3300,2600],[34.1100,-118.3900,2000],[34.0480,-118.2510,900]);
cityPlusPlace();
{const _cp=cityPlusPlace;cityPlusPlace=function(){_cp();const p=ll2wSafe(EGG.lat,EGG.lon);if(p){EGG.x=p[0];EGG.y=p[1];}};}
{const p=ll2wSafe(EGG.lat,EGG.lon);if(p){EGG.x=p[0];EGG.y=p[1];}}

/* landmark beams only for the city you are in */
{const _db=drawLandmarkBeams;drawLandmarkBeams=function(ex,ez){const keep=LANDMARKS.slice();for(let i=LANDMARKS.length-1;i>=0;i--){const l=LANDMARKS[i];if(l.x==null||Math.hypot(l.x-ex,l.y-ez)>25000)LANDMARKS.splice(i,1);}
  try{_db(ex,ez);}finally{LANDMARKS.length=0;LANDMARKS.push(...keep);}};}

/* ---------- turf gangs ---------- */
const GANGLOOK={};
for(const k of['kings','diablos','ironworks','syndicate']){const f=FACTIONS[k];GANGLOOK[k]=PED_LOOKS.length;PED_LOOKS.push({kind:'walk',arch:'gang_'+k,...f.look,w:0,stubble:true});}
function turfAt(x,y){let d=null;try{d=districtAt(x,y);}catch(e){}return d&&d.faction?d:null;}
{const _sp=spawnPed;spawnPed=function(){const p=_sp();if(!p)return p;const d=turfAt(p.x,p.y);
  if(d&&GANGLOOK[d.faction]!=null&&Math.random()<(d.faction==='syndicate'?.12:.22)){p.v=GANGLOOK[d.faction];p.gang=d.faction;p.armed=Math.random()<FACTIONS[d.faction].armed;p.speed=Math.min(p.speed,1.4);}
  return p;};}
/* a gun out on their turf, or hitting one of them, brings the whole corner */
const TURF={t:0,cur:null};
function turfTick(dt){if(state!=='play')return;TURF.t-=dt;if(TURF.t>0)return;TURF.t=.5;
  const d=turfAt(P.x,P.y);if(d!==TURF.cur){TURF.cur=d;if(d&&FACTIONS[d.faction]){const f=FACTIONS[d.faction];toast(`${f.name} territory · ${f.hint}`,f.vanguard?'bad':'gold','turf',4200);}}
  if(!d||!FOOT.on)return;const w=WPN[LIFE.cur];
  if(w&&w.gun&&LIFE.aimT>0){for(const p of peds){if(p.gang===d.faction&&p.armed&&!p.dead&&p.state!=='down'&&p.state!=='hostile'&&Math.hypot(p.x-P.x,p.y-P.y)<26){p.state='hostile';p.t=0;p.rp=null;}}}}
{const _hp=hurtPed;hurtPed=function(p,dmg,nx,ny,how){_hp(p,dmg,nx,ny,how);if(p.gang){for(const q of peds){if(q.gang===p.gang&&q.armed&&!q.dead&&q.state!=='down'&&Math.hypot(q.x-p.x,q.y-p.y)<40){q.state='hostile';q.t=0;q.rp=null;}}
  if(Math.random()<.5)try{say('argue','man',true);}catch(e){}}};}

/* ---------- Vanguard: chaos in El Centro or Palma Vista is an instant 3 stars ---------- */
{const _of=offence;offence=function(code,level){const d=(()=>{try{return districtAt(P.x,P.y);}catch(e){return null;}})();
  if(d&&(d.faction==='vanguard'||d.vanguard)){const pw=policeWitness;policeWitness=function(){return true;};try{_of(code,Math.max(3,level));}finally{policeWitness=pw;}if(COP.level>=3&&!TURF.vtoast){TURF.vtoast=1;toast('Vanguard Security responds: 3 stars','bad');setTimeout(()=>TURF.vtoast=0,8000);}return;}
  return _of(code,level);};}

/* ---------- the Submerged Classic ---------- */
if(!profile.egg)profile.egg={};
function eggTick(){if(state!=='play'||profile.egg.classic||EGG.x==null)return;if(Math.hypot(EGG.x-P.x,EGG.y-P.y)>14)return;
  profile.egg.classic=1;saveProfile();eggUnlock();
  misModal('The Submerged Classic','Tony peers off the end of Miramar Pier. Deep below the pilings, a rusted, barnacle-covered green sedan from the nineties sits on the sea floor.\nUnlocked: Barnacle Green respray at every mod garage, and a vintage station on the radio, Solara Gold 101.9.',[{label:'Sweet',fn:()=>{}}]);
  try{Snd.chime();Hap.success&&Hap.success();}catch(e){}}
function eggUnlock(){if(!PAINTS.includes('#3F5E3A'))PAINTS.push('#3F5E3A');
  if(!STATIONS.some(s=>s.name==='Solara Gold 101.9'))STATIONS.push({name:'Solara Gold 101.9',tag:'Vintage cruising classics',bpm:92,scale:[0,2,4,7,9],root:55,kit:'soft',lead:'triangle',prog:[0,5,3,4],pad:true});}
if(profile.egg.classic)eggUnlock();

{const _lu=lifeUpdate;lifeUpdate=function(dt){_lu(dt);try{turfTick(dt);eggTick();}catch(e){}};}
Object.assign(window.__oosht||{},{DISTRICTS,hexRgb,spawnPed:()=>spawnPed(),FACTIONS,SB_DISTRICTS,turfAt:(x,y)=>turfAt(x,y),EGG,offence:(c,l)=>offence(c,l),COP});
