/* ================= GTA 69: American and Mexican everyday life everywhere. Clothing, street-food carts and vendors,
   diner, taqueria, café and bar menus, garages and gas stations, house chatter, vehicles and liveries, and any Indian
   word left in a message. Nothing Indian remains in the world ================= */

/* ---------- clothing: every look that was Indian becomes something you would see in Miami or LA ---------- */
const AM_TOPS=['#F2F2F0','#1F2F4A','#B71C1C','#2E7D32','#F9A825','#5D4037','#455A64','#AD1457','#00838F','#6A1B9A'];
const AM_DENIM=['#2F4A6B','#3B5A80','#1E2A3A','#4A4F57','#8B7D5C','#2B2B2B'];
function amLook(l,i){
  const indian=l.saree||l.salwar||l.kurta||l.dhoti||l.lungi||l.dupatta||l.bindi||l.blouse&&l.saree;if(!indian)return l;
  const h=(i*7919)>>>0,fem=l.female!=null?l.female:!!(l.saree||l.salwar||l.frock||l.kurta&&l.kind==='office');
  const top=l.blouse||l.kurta||l.shirt||AM_TOPS[h%AM_TOPS.length];
  delete l.saree;delete l.salwar;delete l.dupatta;delete l.dhoti;delete l.lungi;delete l.bindi;delete l.bangles;
  if(l.kurta){delete l.kurta;}
  if(fem){l.blouse=undefined;l.shirt=top;
    if(l.kind==='kid'){l.frock=true;l.pants=l.pants||top;}
    else if(h%3===0){l.frock=true;l.pants=AM_TOPS[(h>>3)%AM_TOPS.length];}        /* a summer dress */
    else{l.pants=AM_DENIM[(h>>2)%AM_DENIM.length];}}                               /* blouse and jeans */
  else{l.shirt=top;l.pants=l.kind==='elder'?'#8B7D5C':AM_DENIM[(h>>2)%AM_DENIM.length];if(l.kind==='elder'&&h%2)l.cap=l.cap||'#F2F2F0';}
  return l;}
try{PED_LOOKS.forEach(amLook);}catch(e){}
try{for(const k in LOOKS)amLook(LOOKS[k],k.length*13);}catch(e){}

/* ---------- street food: stainless hot dog, taco and paleta carts with umbrellas ---------- */
function buildCartUS(kind){
  const mb=new MB();const steel=[.78,.8,.82],dark=[.18,.18,.2];
  mb.box(0,.55,0,1.0,.7,1.6,steel);mb.box(0,.92,0,1.04,.04,1.64,[.86,.88,.9]);
  for(const s of[-1,1]){wheel(mb,s*.52,.28,.5,.28,.06,[.15,.15,.16]);mb.box(s*.4,.12,-.65,.06,.24,.06,dark);}
  limb(mb,[0,.85,.82],[0,.95,1.25],.03,dark);
  if(kind===0){/* hot dogs: a steam tray, bottles of ketchup and mustard */
    mb.box(0,.97,-.2,.8,.06,.7,[.6,.6,.62]);for(let i=0;i<6;i++)mb.cyl(-.3+i*.12,1.02,-.2,.025,.5,'z',8,[.75,.35,.22]);
    mb.cyl(.3,1.08,.45,.04,.16,'y',8,[.85,.1,.1]);mb.cyl(.4,1.08,.45,.04,.16,'y',8,[.95,.8,.1]);}
  else if(kind===1){/* tacos: glass case of toppings, a griddle, a comal */
    mb.box(0,1.1,-.3,.9,.3,.6,[.75,.85,.9],.08);for(let i=0;i<5;i++)mb.box(-.32+i*.16,1.0,-.3,.13,.06,.5,[[.2,.6,.2],[.9,.9,.85],[.85,.2,.15],[.95,.75,.2],[.55,.35,.2]][i]);
    mb.box(0,.97,.4,.8,.03,.6,[.12,.12,.13]);}
  else{/* paletas: a white freezer box with a painted side and bells */
    mb.box(0,.6,0,1.02,.62,1.62,[.95,.95,.93]);mb.box(.52,.6,0,.01,.4,1.2,[.95,.35,.45],.1);mb.box(-.52,.6,0,.01,.4,1.2,[.25,.6,.85],.1);
    for(const z of[-.5,.5])mb.ell(0,1.0,z,.05,.05,.05,[.9,.75,.2],8,6);}
  mb.box(0,1.6,0,.04,1.5,.04,[.3,.3,.3]);
  const uc=[[.95,.75,.1],[.75,.12,.12],[.2,.55,.3]][kind%3];for(let i=0;i<8;i++){const a0=i/8*TAU,a1=(i+1)/8*TAU;
    mb.tri([0,2.45,0],[Math.cos(a0)*1.1,2.2,Math.sin(a0)*1.1],[Math.cos(a1)*1.1,2.2,Math.sin(a1)*1.1],i%2?uc:[.96,.96,.94],[0,1,0]);
    mb.tri([0,2.44,0],[Math.cos(a1)*1.1,2.19,Math.sin(a1)*1.1],[Math.cos(a0)*1.1,2.19,Math.sin(a0)*1.1],i%2?uc:[.96,.96,.94],[0,-1,0]);}
  return mb.mesh();}
{const _amM=animalModels;animalModels=function(){const A=_amM.apply(this,arguments);
  if(A&&!A.__am){A.__am=true;try{
    A.sit=[{shirt:'#455A64',pants:'#2F4A6B',grey:true},{shirt:'#AD1457',pants:'#3B5A80'},{shirt:'#8B7D5C',pants:'#4A4F57'}].map((l,i)=>buildSit(l,SKINS[(i+3)%SKINS.length]));
    A.vendor=[buildPed({kind:'walk',shirt:'#F2F2F0',pants:'#2F4A6B',cap:'#B71C1C'},0,SKINS[3]),buildPed({kind:'walk',shirt:'#B71C1C',pants:'#1E2A3A'},0,SKINS[1])];
    A.cart=[0,1,2].map(buildCartUS);
    A.ped=PED_LOOKS.map((l,i)=>{const run=l.kind==='run'||l.kind==='kid';return [buildPed(l,0,SKINS[i%SKINS.length],run),buildPed(l,1,SKINS[i%SKINS.length],run)];});}catch(e){console.warn('americana',e);}}
  return A;};}
/* buying from a cart: what each cart sells */
const AM_CART=[['Hot dog',4,{hp:15}],['Two street tacos',5,{hp:20}],['Paleta (fruit ice pop)',3,{hp:8,st:25}]];
chaiCtx=function(){if(!FOOT.on||FOOT.ride||INT.on)return null;for(const p of peds){if(p.kind!=='vendor'||p.state!=='static'||p.dead)continue;
  if(Math.hypot(p.x-P.x,p.y-P.y)<2.3||(p.cx!=null&&Math.hypot(p.cx-P.x,p.cy-P.y)<2.3)){const it=AM_CART[(p.cart==null?0:p.cart)%3];return {k:'item',it:{fn:()=>buyChai(p)},label:`Buy ${it[0].toLowerCase()} $${it[1]}`};}}return null;};
buyChai=function(p){const it=AM_CART[(p.cart==null?0:p.cart)%3];if(profile.wallet<it[1]){toast(`You need $${it[1]}`,'bad');return;}profile.wallet-=it[1];saveProfile();
  LIFE.hp=Math.min(100,LIFE.hp+(it[2].hp||0));if(it[2].st)FOOT.stam=Math.min(maxStam(),FOOT.stam+it[2].st*2);toast(`${it[0]} · +${it[2].hp||0} health`,'good');Snd.chime();try{say('vendor','vendor',true);}catch(e){}};

/* ---------- menus: diner, Mexican restaurant, café, taqueria stand, bar ---------- */
Object.assign(FOODCOL,{taco:[.9,.75,.4],burger:[.6,.38,.2],fries:[.95,.8,.3],pizza:[.9,.55,.25],burrito:[.92,.85,.65],eggs:[.98,.9,.5],soda:[.4,.15,.1],beer:[.9,.7,.2],cafe:[.45,.28,.15]});
MENUS.hotel=[['Cheeseburger and fries',9,{hp:45,st:40,f:'burger'}],['Pancakes with syrup',7,{hp:30,st:35,f:'eggs'}],['Bacon and eggs',8,{hp:35,st:35,f:'eggs'}],['Cuban sandwich',9,{hp:40,st:35,f:'burger'}],['Club sandwich',8,{hp:35,st:30,f:'burger'}],['Chili dog',6,{hp:25,st:25,f:'burger'}],['Apple pie',4,{hp:12,st:15,f:'pizza'}],['Milkshake',5,{st:35,f:'soda',drink:1}],['Bottomless coffee',2,{st:25,boost:60,f:'cafe',drink:1}]];
MENUS.restaurant=[['Carne asada plate',16,{hp:80,st:70,f:'burrito'}],['Enchiladas verdes',13,{hp:60,st:55,f:'burrito'}],['Chicken mole',15,{hp:70,st:60,f:'red'}],['Pozole',12,{hp:55,st:50,f:'red'}],['Chiles rellenos',13,{hp:55,st:50,f:'green'}],['Fish tacos (3)',11,{hp:45,st:45,f:'taco'}],['Churros with chocolate',6,{hp:15,st:25,f:'fries'}],['Horchata',4,{st:30,f:'drink',drink:1}]];
MENUS.cafe=[['Cafecito (Cuban espresso)',3,{st:30,boost:90,f:'cafe',drink:1}],['Café con leche',4,{st:30,boost:80,f:'cafe',drink:1}],['Iced coffee',5,{st:45,boost:90,f:'cafe',drink:1}],['Pastelito de guayaba',3,{hp:12,st:15,f:'fries'}],['Bagel and cream cheese',4,{hp:18,st:20,f:'eggs'}],['Blueberry muffin',3,{hp:12,st:15,f:'pizza'}],['Breakfast burrito',7,{hp:40,st:40,f:'burrito'}]];
MENUS.juice=[['Tacos al pastor (3)',6,{hp:30,st:30,f:'taco'}],['Elote (street corn)',4,{hp:15,st:20,f:'fries'}],['Quesadilla',6,{hp:25,st:25,f:'taco'}],['Burrito',9,{hp:50,st:45,f:'burrito'}],['Nachos',6,{hp:20,st:20,f:'fries'}],['Fresh coconut water',4,{st:45,hp:10,f:'green',drink:1}],['Agua fresca',3,{st:35,f:'green',drink:1}],['Smoothie',6,{st:40,hp:10,maxst:4,f:'green',drink:1}]];
MENUS.bar=[['Draft beer',6,{hp:5,drunk:45,f:'beer',drink:1}],['Margarita',9,{drunk:55,f:'green',drink:1}],['Tequila shot',6,{drunk:50,f:'beer',drink:1}],['Rum and Coke',8,{drunk:55,f:'soda',drink:1}],['Mojito',9,{drunk:50,f:'green',drink:1}],['Buffalo wings',11,{hp:30,st:25,f:'red'}],['Loaded nachos',10,{hp:25,st:20,f:'fries'}],['Lime soda',3,{st:20,f:'green',drink:1}]];
try{VSUB.restaurant='Restaurant · Mexican';VSUB.juice='Taqueria · Street food';VNAMES.juice=['Taqueria El Güero','Tacos La Esquina','Elote Man','Mariscos El Faro','Taco Loco'];
  VNAMES.restaurant=['Casa Oaxaca','La Cantina','El Mariachi','Cielito Lindo','Hacienda Grill'];}catch(e){}

/* ---------- garages, gas stations, house chatter ---------- */
GARAGE_NAMES.splice(0,GARAGE_NAMES.length,"Mike's Auto Repair",'Lopez Brothers Garage','Quick Lube & Tire','Sunset Body Shop','Precision Auto Care','El Rápido Mufflers','Coastline Collision','Ace Transmission','Bayside Tire Center','Garcia Auto Works');
try{FUEL_BRANDS.splice(0,FUEL_BRANDS.length,'Gulf Breeze Gas','Palm Fuel','SunStop','Coast Petroleum','Rapid Gas');}catch(e){}
HOMELINES.splice(0,HOMELINES.length,...[['Hey, come on in. Make yourself at home.'],['You want a soda? There is cold ones in the fridge.'],['Ay, mijo, take your shoes off!'],['The game is on, sit down.'],['Shh, the baby is sleeping.'],['Who are you? Get out of my house!'],['Mi casa es su casa, I guess.']].map(([t])=>[t,t]));

/* ---------- vehicles: no auto-rickshaws in the showroom or traffic; American names and liveries ---------- */
Object.assign(VEH.saathi,{name:'Cruz 50'});Object.assign(VEH.sakhi,{name:'Bella 110'});Object.assign(VEH.bijli,{name:'Volt e-Scoot'});Object.assign(VEH.pratham,{name:'Pronto 100'});
Object.assign(VEH.maharaja,{name:'Sheriff 350'});Object.assign(VEH.nandi,{name:'Mesa 450 ADV'});Object.assign(VEH.kesari,{name:'Diablo 390'});Object.assign(VEH.garuda,{name:'Halcón 155R'});Object.assign(VEH.agni,{name:'Fuego 1000RR'});
Object.assign(VEH.lorry,{name:'Box Truck',sub:'Delivery truck'});Object.assign(VEH.truck,{name:'Flatbed Truck',sub:'Goods carrier'});Object.assign(VEH.suv,{sub:'Off-road ready'});
for(const k of['saathi','sakhi','bijli','pratham','rocket','maharaja','nandi','kesari','garuda','agni'])if(TWO_SPECS[k]&&VEH[k])TWO_SPECS[k].name=VEH[k].name;
{const i=VCATS.findIndex(c=>c[0]==='three');if(i>=0)VCATS.splice(i,1);const h=VCATS.find(c=>c[0]==='heavy');if(h)h[1]='Bus & trucks';}
if(profile.vehicle==='auto'||!VEH[profile.vehicle]){profile.vehicle='hatch';saveProfile();}
try{if(selVeh==='auto'){selVeh='hatch';vcat='car';}}catch(e){}
if(P.type==='auto')P.type='hatch';
for(const t of TT)if(t.k==='auto'||t.k==='tractor')t.w=0;
lorryTex=function(){return textTex('freight69',(c,w,h)=>{c.fillStyle='#F2F2F0';c.fillRect(0,0,w,h);c.fillStyle='#1F2F4A';c.fillRect(0,h*.72,w,h*.28);c.fillStyle='#B71C1C';c.fillRect(0,h*.66,w,h*.06);
  c.fillStyle='#1F2F4A';c.textAlign='center';c.textBaseline='middle';c.font='900 62px Arial, sans-serif';c.fillText('COASTAL',w/2,h*.26);c.font='700 40px Arial, sans-serif';c.fillText('FREIGHT CO.',w/2,h*.5);
  c.fillStyle='#F2F2F0';c.font='600 26px Arial, sans-serif';c.fillText('Moving the bay since 1969',w/2,h*.86);});};

/* ---------- words: any Indian term left in a message becomes its local equivalent ---------- */
const AM_WORDS=[[/challans/g,'tickets'],[/Challans/g,'Tickets'],[/challan/g,'ticket'],[/Challan/g,'Ticket'],[/\bchai\b/g,'coffee'],[/\bChai\b/g,'Coffee'],[/cutting chai/gi,'coffee'],
  [/masala dosa|dosa/gi,'taco'],[/\bidli\b/gi,'tamale'],[/\bvada\b/gi,'churro'],[/pani puri/gi,'tacos'],[/biryani/gi,'burrito bowl'],[/lassi/gi,'horchata'],[/tender coconut/gi,'coconut water'],
  [/\bkaapi\b/gi,'coffee'],[/tiffin/gi,'lunch'],[/kirana/gi,'grocery'],[/darshini/gi,'diner'],[/\btemple\b/g,'church'],[/\bTemple\b/g,'Church'],[/\bKannada\b/g,'Spanish'],
  [/\bSaar\b/g,'Sir'],[/\bsaar\b/g,'sir'],[/\bguru\b/g,'buddy'],[/\bbhai\b/gi,'bro'],[/baniyan/g,'tank top'],[/Namaskara/g,'Hola'],[/auto-?rickshaws?|\bTuk-Tuks?\b/gi,'taxi'],
  [/Devanahalli/g,'the airport'],[/\blakh\b/g,'hundred thousand'],[/\bcrore\b/g,'ten million'],[/Old Monk/g,'rum'],[/Kingfisher/g,'beer'],[/Indian Oil/g,'Gulf Breeze Gas'],
  [/Karnataka/g,'the state'],[/Mysore|Mysuru/g,'Palm Valley'],[/Lalbagh/g,'Bayfront Park'],[/Cubbon Park/g,'Bayfront Park'],[/\bcricket\b/g,'baseball'],[/\bCricket\b/g,'Baseball'],[/Horn OK Please/gi,'Delivery truck'],[/District Magistrate Court/g,'Traffic Court'],[/Magistrate/g,'Traffic'],[/\blicence\b/g,'license'],[/\bLicence\b/g,'License'],[/\bRTO\b/g,'DMV'],[/\bpetrol\b/g,'gas'],[/\bPetrol\b/g,'Gas']];
const AM_RE=/challan|chai|dosa|idli|vada|pani puri|biryani|lassi|tender coconut|kaapi|tiffin|kirana|darshini|temple|Kannada|Saar|guru|bhai|baniyan|Namaskara|rickshaw|Tuk-Tuk|Devanahalli|lakh|crore|Old Monk|Kingfisher|Indian Oil|Karnataka|Mysore|Mysuru|Lalbagh|Cubbon|cricket|Horn OK|Magistrate|licence|RTO|petrol/i;
{const _vbA=vbText;vbText=function(s){s=_vbA(s);if(!s||!AM_RE.test(s))return s;for(const[a,b]of AM_WORDS)s=s.replace(a,b);return s;};}
Object.assign(window.__oosht||{},{amLook,buildCartUS,vbTextX:s=>vbText(s)});
