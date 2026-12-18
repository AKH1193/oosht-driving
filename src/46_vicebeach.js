/* ================= WISE CITY: VICE BEACH. The whole game moves to a neon 1980s coastal city built on the real streets of
   Miami and Miami Beach (OpenStreetMap). Districts with day/night spawn densities, 80s archetypes and slang, right-hand
   traffic, palms, pastel traffic, Vice Beach PD, dollars, 80s radio. Settings > World > City switches back to Bengaluru ================= */
if(settings.city!=='vice'){settings.city='vice';saveSettings();}
const VICE={on:settings.city==='vice'};

/* ---------- design data (mirrors the Wise City Vice Beach Road & NPC Spec) ---------- */
const VB_DENS={H:1.35,M:.9,L:.45};
const VB_DISTRICTS=[
  {id:'v_beach',name:'Ocean Beach',tag:'Ocean Drive · South Beach',col:'#FF4FA3',kind:'beachfront',ped:['H','M'],car:['H','M'],c:[[25.7781,-80.1312,1100],[25.7700,-80.1330,900]]},
  {id:'v_club',name:'Neon Strip',tag:'Washington & Collins clubs',col:'#2EE6E6',kind:'clubstrip',ped:['L','H'],car:['M','H'],c:[[25.7850,-80.1310,650]]},
  {id:'v_mid',name:'Mid Beach',tag:'Hotels & boardwalk',col:'#FFC24B',kind:'beachfront',ped:['H','M'],car:['M','M'],c:[[25.8130,-80.1225,1800],[25.7960,-80.1290,900]]},
  {id:'v_havana',name:'Little Havana',tag:'Calle Ocho',col:'#FF8A3D',kind:'residential',ped:['M','M'],car:['M','L'],c:[[25.7656,-80.2190,1500]]},
  {id:'v_down',name:'Downtown',tag:'Brickell · Bayfront',col:'#4A7DFF',kind:'downtown',ped:['H','L'],car:['H','M'],c:[[25.7617,-80.1918,1400],[25.7750,-80.1900,1100]]},
  {id:'v_wyn',name:'Wynwood',tag:'Murals & warehouses',col:'#B388FF',kind:'clubstrip',ped:['M','H'],car:['M','M'],c:[[25.8010,-80.1990,1200]]},
  {id:'v_grove',name:'Coconut Grove',tag:'Yacht clubs · marinas',col:'#6BD66B',kind:'marina',ped:['M','L'],car:['M','L'],c:[[25.7280,-80.2380,1700]]},
  {id:'v_port',name:'Port & Docks',tag:'Dodge Island industrial',col:'#D0643A',kind:'industrial',ped:['L','L'],car:['M','L'],c:[[25.7743,-80.1700,1300],[25.8050,-80.2200,1500]]},
  {id:'v_cause',name:'The Causeways',tag:'MacArthur · Venetian',col:'#E8EEF5',kind:'causeway',ped:['L','L'],car:['H','M'],c:[[25.7820,-80.1620,900],[25.7900,-80.1600,800]]},
  {id:'v_air',name:'Vice Airport',tag:'Fly planes',col:'#B388FF',kind:'industrial',ped:['L','L'],car:['M','L'],c:[[25.7959,-80.2870,3200]]},
];
const VB_AREAS=[
  {label:'Ocean Drive',sub:'Vice Beach · Miami, USA',lat:25.7781,lon:-80.1312,city:'Vice Beach',tz:'America/New_York'},
  {label:'Neon Strip',sub:'Vice Beach · Miami, USA',lat:25.7850,lon:-80.1310,city:'Vice Beach',tz:'America/New_York'},
  {label:'Little Havana',sub:'Vice Beach · Miami, USA',lat:25.7656,lon:-80.2190,city:'Vice Beach',tz:'America/New_York'},
  {label:'Downtown Bayfront',sub:'Vice Beach · Miami, USA',lat:25.7617,lon:-80.1918,city:'Vice Beach',tz:'America/New_York'},
  {label:'Coconut Grove',sub:'Vice Beach · Miami, USA',lat:25.7280,lon:-80.2380,city:'Vice Beach',tz:'America/New_York'},
  {label:'Vice Airport',sub:'Fly planes · Miami, USA',lat:25.7959,lon:-80.2870,city:'Vice Beach',tz:'America/New_York'},
  {label:'Venice Beach',sub:'Los Angeles, USA',lat:33.9850,lon:-118.4695,city:'Los Angeles',tz:'America/Los_Angeles'},
  {label:'Las Vegas Strip',sub:'Nevada, USA',lat:36.1147,lon:-115.1728,city:'Las Vegas',tz:'America/Los_Angeles'},
  {label:'Malecón',sub:'Havana, Cuba',lat:23.1439,lon:-82.3800,city:'Havana',tz:'America/Havana'},
  {label:'Copacabana',sub:'Rio de Janeiro, Brazil',lat:-22.9711,lon:-43.1822,city:'Rio de Janeiro',tz:'America/Sao_Paulo'},
  {label:'Barceloneta',sub:'Barcelona, Spain',lat:41.3784,lon:2.1925,city:'Barcelona',tz:'Europe/Madrid'},
  {label:'Promenade des Anglais',sub:'Nice, France',lat:43.6950,lon:7.2650,city:'Nice',tz:'Europe/Paris'},
  {label:'Dubai Marina',sub:'Dubai, UAE',lat:25.0805,lon:55.1403,city:'Dubai',tz:'Asia/Dubai'},
  {label:'Shibuya Crossing',sub:'Tokyo, Japan',lat:35.6595,lon:139.7005,city:'Tokyo',tz:'Asia/Tokyo'},
  {label:'Surfers Paradise',sub:'Gold Coast, Australia',lat:-28.0027,lon:153.4300,city:'Gold Coast',tz:'Australia/Brisbane'},
  {label:'Bondi Beach',sub:'Sydney, Australia',lat:-33.8915,lon:151.2767,city:'Sydney',tz:'Australia/Sydney'},
];
const VB_LANDMARKS=[
  {id:'v_colony',name:'Art Deco Hotels, Ocean Drive',lat:25.7807,lon:-80.1300,col:'#FF4FA3'},
  {id:'v_lummus',name:'Lummus Park Beach',lat:25.7790,lon:-80.1296,col:'#FFC24B'},
  {id:'v_pier',name:'South Pointe Pier',lat:25.7651,lon:-80.1330,col:'#2EE6E6'},
  {id:'v_freedom',name:'Freedom Tower',lat:25.7798,lon:-80.1897,col:'#FFC24B'},
  {id:'v_bayside',name:'Bayside Marketplace',lat:25.7785,lon:-80.1867,col:'#2EE6E6'},
  {id:'v_domino',name:'Domino Park, Calle Ocho',lat:25.7656,lon:-80.2195,col:'#FF8A3D'},
  {id:'v_vizcaya',name:'Vizcaya Gardens',lat:25.7443,lon:-80.2105,col:'#6BD66B'},
  {id:'v_walls',name:'Wynwood Walls',lat:25.8010,lon:-80.1994,col:'#B388FF'},
  {id:'v_fontaine',name:'Grand Hotel, Mid Beach',lat:25.8180,lon:-80.1220,col:'#FFC24B'},
  {id:'v_venetian',name:'Venetian Causeway',lat:25.7900,lon:-80.1630,col:'#E8EEF5'},
  {id:'v_port',name:'Cruise Port',lat:25.7743,lon:-80.1700,col:'#D0643A'},
  {id:'v_marina',name:'Coconut Grove Marina',lat:25.7270,lon:-80.2320,col:'#6BD66B'},
  {id:'v_stadium',name:'Ballpark, Little Havana',lat:25.7781,lon:-80.2196,col:'#4A7DFF'},
  {id:'v_star',name:'Star Island',lat:25.7770,lon:-80.1510,col:'#FF4FA3'},
  {id:'v_airport',name:'Vice Airport',lat:25.7959,lon:-80.2870,col:'#B388FF'},
];
const VB_SAFES=[
  {id:'v_ocean',name:'Ocean Drive studio',lat:25.7790,lon:-80.1318,price:0},
  {id:'v_havana',name:'Little Havana casita',lat:25.7660,lon:-80.2180,price:30000},
  {id:'v_wyn',name:'Wynwood loft',lat:25.8000,lon:-80.1985,price:35000},
  {id:'v_brick',name:'Brickell condo',lat:25.7600,lon:-80.1920,price:45000},
  {id:'v_grove',name:'Coconut Grove villa',lat:25.7290,lon:-80.2390,price:80000},
  {id:'v_star',name:'Star Island mansion',lat:25.7770,lon:-80.1510,price:150000},
];

/* ---------- words: anything Bengaluru-specific in text becomes Vice Beach ---------- */
function cityName(){return (typeof currentLoc!=='undefined'&&currentLoc&&currentLoc.city)||'Vice Beach';}
function cityPD(){const c=cityName();return c==='Vice Beach'?'Vice PD':c==='Solara Bay'?'Solara PD':'Police';}
const VB_WORDS=[[/Kempegowda Airport/g,'the airport'],[/Namma Metro/g,'Metrorail'],[/Hoysalas?/g,()=>cityPD()],[/HOYSALA/g,()=>cityPD().toUpperCase()],[/BMTC/g,'City Transit'],
  [/Greater Bengaluru|Bengaluru|Bangalore/g,()=>cityName()],[/Silk Board/g,'Brickell'],[/Majestic/g,'Downtown'],[/Namma /g,''],[/₹\s?/g,'$'],[/\brupees\b/g,'bucks'],[/\bRupees\b/g,'Bucks'],
  [/filter coffee|filter kaapi/gi,'cafecito'],[/Cricket bat/g,'Baseball bat'],[/cricket bat/g,'baseball bat']];
const VB_RE=/Kempegowda|Namma|Hoysala|HOYSALA|BMTC|Bengaluru|Bangalore|Silk Board|Majestic|₹|rupees|Rupees|filter coffee|filter kaapi|Cricket bat|cricket bat/i;
function vbText(s){if(!s||!VB_RE.test(s))return s;for(const[a,b]of VB_WORDS)s=s.replace(a,b);return s;}

if(VICE.on){
  /* where you start, the area picker, districts, landmarks, safehouses, posh streets */
  Object.assign(CITY_START,{lat:25.7781,lon:-80.1312,label:'Vice Beach',city:'Vice Beach',tz:'America/New_York'});
  AREAS.length=0;AREAS.push(...VB_AREAS,{label:'Demo city',sub:'Offline, no download',demo:true});
  {const box=$('#areas');if(box){box.querySelectorAll('button.area').forEach(b=>b.remove());const tail=box.lastElementChild;
    for(const a of AREAS){const b=document.createElement('button');b.className='area';b.innerHTML='<b></b><small></small>';b.querySelector('b').textContent=a.label;b.querySelector('small').textContent=a.sub;
      b.addEventListener('click',()=>{currentLoc=a.demo?{demo:true,label:'Demo city'}:{lat:a.lat,lon:a.lon,label:a.label,city:a.city,tz:a.tz};go('showroom');});box.appendChild(b);}}}
  DISTRICTS.length=0;for(const d of VB_DISTRICTS){d.rgb=hexRgb(d.col);DISTRICTS.push(d);}
  LANDMARKS.length=0;for(const l of VB_LANDMARKS){l.rgb=hexRgb(l.col);LANDMARKS.push(l);}
  SAFES.length=0;for(const s of VB_SAFES)SAFES.push({...s});
  if(!profile.safe.includes('v_ocean')){profile.safe.push('v_ocean');saveProfile();}
  POSH.length=0;POSH.push([25.7770,-80.1510,600],[25.7600,-80.1920,900],[25.8130,-80.1225,1200],[25.7280,-80.2380,1200],[25.7807,-80.1300,500]);
  cityPlusPlace();
  /* a saved position in Bengaluru is not a place in Vice Beach */
  const L=profile.lastLoc;if(L&&L.lat&&L.lat>6&&L.lat<37&&L.lon>68&&L.lon<98){profile.lastLoc=null;saveProfile();}
  nearKIA=function(){const o=MAP.origin;return !!o&&o.lat>25.77&&o.lat<25.82&&o.lon>-80.32&&o.lon<-80.26;};
  clockText=function(){let t;try{t=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:(currentLoc&&currentLoc.tz)||tzGuess()}).format(new Date());}catch(e){t=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});}
    return `${TOD.label} · ${settings.tod!=='auto'?'set in Settings':t}`;};

  function tzGuess(){const o=MAP.origin;if(!o)return 'America/New_York';const h=Math.round(o.lon/15);return h===0?'UTC':`Etc/GMT${h>0?'-':'+'}${Math.abs(h)}`;}
  /* traffic: pastel 80s cars, yellow cabs, scooters; hardly any autos, no tractors */
  const TW={auto:.015,hatch:.15,sedan:.15,suv:.07,taxi:.08,sakhi:.04,pratham:.03,maharaja:.02,veloce:.06,zephyr:.07,regent:.05,monarch:.04,bus:.05,lorry:.02,tractor:0,truck:.03,tanker:.01};
  const RC=['#F2F2F0','#C8CACC','#8E9295','#3A3D41','#16171A','#1F2F4A','#6B1E1E','#9C2A26','#D8D2C4','#3E4A3C','#4A5A6E'];/* real-world car colours: white, silver, greys, black, navy, maroon, red, beige, green, steel blue */
  const TC={hatch:RC,sedan:RC,suv:RC,veloce:['#16171A','#F2F2F0','#9C2A26','#C8CACC','#1F2F4A','#B8860B'],zephyr:['#16171A','#F2F2F0','#9C2A26','#3A3D41'],regent:RC,monarch:['#F2F2F0','#16171A','#1F2F4A','#3A3D41']};
  for(const t of TT){if(TW[t.k]!=null)t.w=TW[t.k];if(TC[t.k])t.cols=TC[t.k];}
  {const _tm=trafficModel;trafficModel=function(t,col){if(t.k==='taxi'){const key='t:vtaxi';let m=MODELS.get(key);if(!m){m=buildCar('sedan','#F5C518',{taxi:true});MODELS.set(key,m);}return m;}return _tm(t,col);};}
  /* left-hand traffic countries: Japan, Australia, UK and Ireland, South Africa, India and neighbours */
  function leftHand(){const o=MAP.origin;if(!o)return false;const la=o.lat,lo=o.lon;
    return (la>24&&la<46&&lo>122&&lo<146)||(la<-10&&la>-48&&lo>112&&lo<179)||(la>49.8&&la<61&&lo>-11&&lo<2)||(la<-22&&la>-35&&lo>16&&lo<33)||(la>5&&la<37&&lo>60&&lo<98);}
  VICE.leftHand=leftHand;
  /* right-hand traffic: every two-way lane is mirrored across the centre line */
  {const _pa=placeAgent;placeAgent=function(a){_pa(a);if(a.w.oneway||leftHand())return;const[ax,ay,bx,by]=segOfA(a);const L=Math.hypot(bx-ax,by-ay)||1;const t=clamp(a.d/L,0,1);
    const cx=ax+(bx-ax)*t,cy=ay+(by-ay)*t;a.x=2*cx-a.x;a.y=2*cy-a.y;};}
  /* no cows on the beach */
  {const _sa=spawnAnimal;spawnAnimal=function(kind){if(kind==='cow')return null;return _sa(kind);};}

  /* people: 80s archetypes replace saris, lungis and dhotis */
  for(const l of PED_LOOKS)if(l.saree||l.salwar||l.dhoti||l.lungi||l.kurta||l.dupatta||l.bindi)l.w=0;
  const VLOOK=[
    {kind:'walk',arch:'tourist',shirt:'#FF7043',pants:'#D7C49E',shorts:true,shades:true,cap:'#FFFFFF',w:4},
    {kind:'walk',arch:'tourist',shirt:'#26C6DA',pants:'#F5F5F5',shorts:true,shades:true,w:3},
    {kind:'walk',arch:'tourist',shirt:'#F48FB1',pants:'#FFFFFF',female:true,longHair:true,shades:true,w:3},
    {kind:'run',arch:'skater',shirt:'#00E5FF',tee:true,pants:'#FF4081',shorts:true,female:true,longHair:true,w:3},
    {kind:'run',arch:'skater',shirt:'#FFEB3B',tee:true,pants:'#7C4DFF',shorts:true,w:2},
    {kind:'run',arch:'jogger',shirt:'#FFFFFF',tee:true,pants:'#E53935',shorts:true,cap:'#E53935',w:2},
    {kind:'office',arch:'mobster',shirt:'#FFFFFF',tee:true,jacket:'#F8BBD0',pants:'#F8BBD0',shades:true,w:2},
    {kind:'office',arch:'mobster',shirt:'#1B1B1F',tee:true,jacket:'#B2EBF2',pants:'#B2EBF2',shades:true,w:2},
    {kind:'office',arch:'businessman',shirt:'#E3F2FD',pants:'#263238',jacket:'#37474F',brief:true,w:3},
    {kind:'office',arch:'businesswoman',shirt:'#F8BBD0',pants:'#37474F',jacket:'#F8BBD0',female:true,longHair:true,w:2},
    {kind:'walk',arch:'cuban',shirt:'#FAFAFA',pants:'#212121',cap:'#212121',stubble:true,w:2},
    {kind:'walk',arch:'cuban',shirt:'#FFF59D',pants:'#3E2723',mous:true,w:2},
    {kind:'walk',arch:'yacht',shirt:'#FFFFFF',jacket:'#0D47A1',pants:'#FFFFFF',w:1},
    {kind:'walk',arch:'surfer',shirt:'#FFAB40',tee:true,pants:'#00BCD4',shorts:true,longHair:true,w:2},
    {kind:'walk',arch:'clubber',shirt:'#E040FB',tee:true,pants:'#1A1A1A',female:true,longHair:true,earrings:true,w:2},
    {kind:'elder',arch:'retiree',shirt:'#FFF59D',pants:'#BDBDBD',grey:true,cap:'#FFFFFF',w:2},
    {kind:'elder',arch:'retiree',shirt:'#B39DDB',pants:'#FAFAFA',grey:true,female:true,longHair:true,w:1},
  ];
  PED_LOOKS.push(...VLOOK);
  Object.assign(COPLOOK,{shirt:'#9EC9F0',pants:'#1A237E',cap:'#1A237E'});

  /* streets and signs */
  Object.assign(VNAMES,{hotel:['Malibu Diner','Versailles Café','Palm Grill','Ocean Drive Deli','Flamingo Burger','La Carreta'],cafe:['Cafecito Corner','Café Habana','Bayside Coffee','Sunrise Espresso'],
    juice:['Coconut Shack','Smoothie Stand','Tropical Juice Bar','Shave Ice Cart','Mango Stand'],bar:['Tiki Lounge','Pink Flamingo Club','Malibu Club','Neon Room'],
    gym:['Muscle Beach Gym','Pump Iron Club','Vice Fitness','Sunset Boxing'],arms:['Ammu-Shack','Gun Runner Supply','Licensed Firearms']});
  Object.assign(VSUB,{hotel:'Diner · Burgers · Cuban',cafe:'Coffee · Cafecito',juice:'Juice · Smoothies',bar:'Club & Lounge',gym:'Gym · Boxing',arms:'Licensed firearms'});
  adsTex=function(){return textTex('ads',(c,w,h)=>{
    const ads=[['#FF4FA3','NEON WAVE 103.5','Synth hits all night','#FFFFFF'],['#00BCD4','OCEAN DRIVE MOTORS','Drive the dream','#1A1A2E'],['#1A1A2E','PALM FEVER 105','Disco never dies','#FF4FA3'],
      ['#FFB300','SUNSHINE CONDOS','Waterfront living','#1A1A2E'],['#2E7D32','CALLE OCHO CAFE','Cafecito since 1962','#FFFFFF'],['#6A1B9A','VICE BEACH PD','To protect and serve','#FFE082'],
      ['#E65100','RIPTIDE ROCK 98','Turn it up','#FFFFFF'],['#0D47A1','STARFISH SURF CO.','Boards · Wax · Waves','#FFFFFF']];
    const cw=w/4,ch=h/2;ads.forEach((a,i)=>{const x=(i%4)*cw,y=Math.floor(i/4)*ch;const g=c.createLinearGradient(x,y,x,y+ch);g.addColorStop(0,a[0]);g.addColorStop(1,'#1A1A2E');c.fillStyle=g;c.fillRect(x,y,cw,ch);
      c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(x+cw*.82,y+ch*.32,ch*.34,0,TAU);c.fill();for(let k=0;k<4;k++){c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x,y+ch*.62+k*8,cw,3);}
      c.strokeStyle=a[3];c.lineWidth=5;c.strokeRect(x+5,y+5,cw-10,ch-10);c.fillStyle=a[3];c.textAlign='center';c.textBaseline='middle';let fs=40;c.font=`800 ${fs}px "Barlow Semi Condensed", Arial, sans-serif`;
      while(c.measureText(a[1]).width>cw-24&&fs>18){fs-=2;c.font=`800 ${fs}px "Barlow Semi Condensed", Arial, sans-serif`;}c.fillText(a[1],x+cw/2,y+ch*.42);
      c.font='italic 600 21px "Barlow Semi Condensed", Arial, sans-serif';c.fillText(a[2],x+cw/2,y+ch*.72);});},1024,256);};
  hoysalaTex=function(){const cn=cityName()==='Solara Bay'?'SOLARA BAY':cityName()==='Vice Beach'?'VICE BEACH':'METRO';return textTex('hoysala:'+cn,(c,w,h)=>{c.fillStyle='#F4F4F2';c.fillRect(0,0,w,h);c.fillStyle='#0D47A1';c.fillRect(0,h*.58,w,h*.42);
    c.fillStyle='#0D47A1';c.font='bold 58px "Barlow Semi Condensed", Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(cn,w/2,h*.3);
    c.fillStyle='#FFFFFF';c.font='bold 34px Arial, sans-serif';c.fillText('POLICE',w/2,h*.79);});};
  bmtcTex=function(liv){const cn=cityName(),bn=cn==='Solara Bay'?'SOLARA METRO':cn==='Vice Beach'?'VICE TRANSIT':'CITY TRANSIT',dst=cn==='Solara Bay'?'EL CENTRO':cn==='Vice Beach'?'OCEAN DR':'DOWNTOWN';return textTex('vbus:'+liv+cn,(c,w,h)=>{const P2={ordinary:['#2EC4B6','#FFFFFF'],vajra:['#FF4FA3','#FFFFFF'],green:['#FFB300','#1A1A2E'],ev:['#7C4DFF','#FFFFFF']}[liv]||['#2EC4B6','#FFFFFF'];
    c.fillStyle=P2[0];c.fillRect(0,0,w,h/2);c.fillStyle=P2[1];c.font='800 40px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(bn,w*.34,h/4);
    c.font='600 24px Arial, sans-serif';c.fillText(liv==='vajra'?'BEACH EXPRESS':liv==='ev'?'ELECTRIC':'CITY LINE',w*.78,h/4);
    c.fillStyle='#111';c.fillRect(0,h/2,w,h/2);c.fillStyle='#FFB300';c.font='700 44px "Courier New", monospace';c.fillText(['C','S','M','L'][(liv||'').length%4]+'  '+dst,w/2,h*.75);},512,128);};
  for(const k in NOTEC)NOTEC[k]=[.48,.62,.44];

  /* the radio goes 80s */
  const RS=[['Neon Wave 103.5','Synthpop','house',118,'square'],['Palm Fever 105','Disco & funk','house',122,'sawtooth'],['Riptide Rock 98','Hair metal','dollu',140,'sawtooth'],
    ['Calle Ocho 92.1','Salsa & mambo','dollu',112,'triangle'],['Ocean Emotion 89.1','Slow jams','lofi',76,'sine'],['Vice Talk 95.0','Talk radio','soft',90,'sine']];
  STATIONS.forEach((s,i)=>{const r=RS[i];if(!r)return;Object.assign(s,{name:r[0],tag:r[1],kit:r[2],bpm:r[3],lead:r[4],drone:false,scale:i===3?[0,2,4,5,7,9,11]:i===4?[0,2,3,5,7,8,10]:[0,2,4,7,9]});});
  RJ.length=0;for(const t of['Good evening Vice Beach! Traffic on the MacArthur is moving, slow and easy.','This is Vice Talk. Somebody stole another Cheetah, sorry, sports car, on Ocean Drive. Lock your doors, people.',
    'Weather check: eighty-four degrees, palm trees swaying, and the sunset is totally radical tonight.','Caller says the cops are chasing a guy in a pastel suit. In this town? Narrow it down, pal.',
    'Gas prices are up again. Thank you, nineteen eighty-six.','The Neon Strip is jumping tonight. Leave the car, take a cab.','Remember, kids: say no to drugs, yes to roller skates.'])RJ.push([t,t]);

  /* nobody speaks Kannada in Vice Beach */
  ttsLang=function(){return 'en';};
  try{if(window.OoshtNative&&OoshtNative.setTtsLang)OoshtNative.setTtsLang('en-US');}catch(e){}
  {const _sl=speakLine;speakLine=function(text,kn,pitch,rate){text=vbText(text);
    try{if(window.OoshtNative&&OoshtNative.speak){OoshtNative.speak(text,pitch,rate);return;}}catch(e){}
    try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.pitch=clamp(pitch,.5,2);u.rate=rate;u.volume=.85;speechSynthesis.speak(u);}}catch(e){}};}
  Object.defineProperty(BARKSET,'police',{get:()=>cityPD(),configurable:true});Object.assign(BARKWHO,{vendor:'Hot dog guy'});

  /* text on screen: dollars, Vice PD, Vice Beach */
  {const fix=n=>{if(n.nodeType===3){const v=vbText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}else if(n.nodeType===1&&n.childNodes.length&&!/^(SCRIPT|STYLE|CANVAS)$/.test(n.tagName)){for(const c of n.childNodes)fix(c);}};
    fix(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fix(m.target);else for(const n of m.addedNodes)fix(n);}}).observe(document.body,{subtree:true,childList:true,characterData:true});}
  {const _t=toast;toast=function(msg,...a){return _t(typeof msg==='string'?vbText(msg):msg,...a);};}

  /* palms everywhere */
  {const _ta=treeAt;treeAt=function(mb,x,y,r,sh){if(r<.72)r=r*.08/.72;return _ta(mb,x,y,r,sh);};}
}

/* ---------- 80s Miami barks (English in both slots so the Kannada voice is never used) ---------- */
const VB_LINES={
  man:['Hey man, nice threads. Real nice.','Totally tubular weather today, huh?','I gotta get my car outta the shop, man.','You seen my sunglasses? They were right here.',
    'Hey, you got a light?','Bodacious day for the beach, my friend.','My guy says the Dolphins are gonna win it all.','Yo, I got a deal for you. No? Your loss, pal.',
    'Gotta make a call. Anybody got a quarter?','Man, it is hotter than a Corvette engine out here.'],
  woman:['Ugh, my perm is totally ruined in this humidity.','Did you see that guy in the pink suit? Grody.','I am so late for aerobics.','Gag me with a spoon, this traffic.',
    'Like, totally, I know, right?','My mother wants me to marry a dentist. A dentist!','I need new leg warmers. Pastel ones.','Is that a Ferrari? Oh. Never mind.'],
  kid:['Mom! Can I get an ice cream? Please?','Race you to the arcade!','Radical! Did you see that?','I am gonna be a rock star when I grow up!'],
  elder:['In my day we walked to the beach. Both ways.','Slow down, you hooligan!','Where is the early bird special?','These kids and their loud music.'],
  vendor:['Hot dogs! Get your hot dogs!','Ice cold sodas, one dollar!','Sunglasses! Five bucks, real cheap!','Fresh coconuts, right here, my friend!'],
  argue:['Hey! Watch where you are going, jerk!','You got a problem, pal?','Oh, you wanna go? Let us go!','Nice driving, Einstein!','Get outta here before I call my cousin!'],
  thief:['Thief! He took my purse!','Somebody stop that guy!','My Walkman! He stole my Walkman!'],
  help:['Help! Somebody call the cops!','Police! Somebody, please!','Is anybody gonna do something?'],
  hurt:['Ow! My back!','Agh! I think it is broken!','You are gonna pay for that, man!','Oh, that is gonna leave a mark.'],
  fear:['Whoa! Watch it, maniac!','Get outta the way! He is crazy!','Run! Everybody run!','Not the face, not the face!','I am too young to die!'],
  hijack:['Hey! That is my car, man!','Get your hands off my ride!','I just had it detailed!','Thief! He is stealing my wheels!','You are gonna regret this, buddy!','At least let me get my tapes!'],
  police:['Vice PD! Pull over, right now!','Stop the vehicle! This is your last warning!','Suspect heading west, requesting backup!','Hands where I can see them!','Freeze, dirtbag!'],
  honk:['Honk all you want, pal, it is a red light!','Hey, easy on the horn, Miami Vice!','You in a hurry? Fly a plane!','Beep beep yourself, buddy!'],
};
if(VICE.on){for(const k in VB_LINES)if(LINES[k])LINES[k]=VB_LINES[k].map(t=>[t,t]);for(const k in VB_LINES)LINES2[k]=VB_LINES[k].map(t=>[t,t,/!$/.test(t)?(k==='fear'||k==='help'?'shout':'angry'):'casual']);}

/* ---------- district density: peds and traffic scale with district and time of day ---------- */
function densK(what){if(!VICE.on)return 1;let d=null;try{d=districtAt(P.x,P.y);}catch(e){}if(!d||!d[what])return 1;
  const n=clamp(TOD.night||0,0,1);return VB_DENS[d[what][0]]*(1-n)+VB_DENS[d[what][1]]*n;}

Object.assign(window.__oosht||{},{getPeds:()=>peds,VICE,densK:w=>densK(w),districtAt:(x,y)=>districtAt(x,y),AREAS,TT,PED_LOOKS,LINES2,settings});
/* medians: white kerbs and a row of palms, Miami style */
if(VICE.on){medianPlant=function(mb,x,y,v,h,rnd){treeAt(mb,x,y,.01,(Math.round(x*7)^Math.round(y*13))>>>0);colAdd(x,y,.32);};}
