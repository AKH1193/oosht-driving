/* ================= GTA 69: people sound like people. A mixed city (white, Latino, Black, Asian), each person keeps one
   voice: male or female, young or old, in their own language (English, Spanish, Portuguese, French, Mandarin, Korean,
   Russian). Large line pools that never repeat until exhausted, street slang and swearing where it fits, no subtitles.
   When someone talks to Tony, Tony answers straight back ================= */

/* ---------- skin tones for a mixed city; index 2 stays Tony's ---------- */
SKINS.splice(0,SKINS.length,[.91,.78,.68],[.54,.35,.24],[.68,.5,.36],[.38,.25,.17],[.95,.83,.73],[.8,.62,.46],[.93,.8,.64],[.3,.19,.13],[.86,.7,.54],[.88,.74,.58]);
const SKIN_ETH=['white','black','latino','black','white','latino','asian','black','latino','asian'];
const ETH_LANG={white:[['en',.86],['ru',.14]],latino:[['es',.78],['pt',.12],['en',.1]],black:[['en',.74],['fr',.26]],asian:[['zh',.5],['ko',.3],['en',.2]]};
const LANG_TAG={en:'en-US',es:'es-US',pt:'pt-BR',fr:'fr-FR',zh:'zh-CN',ko:'ko-KR',ru:'ru-RU'};
function pedEth(p){return SKIN_ETH[(p.v||0)%SKIN_ETH.length]||'white';}
function pedLang(p){if(p.lang)return p.lang;const r=((p.vseed??(p.vseed=Math.floor(Math.random()*1e6)))%1000)/1000;let acc=0;for(const[l,w]of ETH_LANG[pedEth(p)]){acc+=w;if(r<acc){p.lang=l;return l;}}p.lang='en';return 'en';}
function pedSeed(p){return p.vseed??(p.vseed=Math.floor(Math.random()*1e6));}

/* ---------- what people say, by language and situation ---------- */
const VL={
en:{
 ambient:["Yeah, I told her, I'm not doing double shifts again.","Dude, this heat is unreal.","Can you believe what gas costs now? Ridiculous.","Mom, I'm on my way, relax.","I swear this city never sleeps.","No, I'm not mad. I'm just disappointed.","We should hit the beach after this.","That parking ticket was total bullshit.","Bro, I left my wallet in the Uber.","Who even walks around here at this hour?","Traffic on the causeway is a nightmare again.","I need a vacation from my vacation.","He ghosted me, can you believe it?","Rent went up again. Again!","Let's grab tacos, I'm starving.","I'm telling you, the Dolphins are gonna choke.","Ugh, my phone's at two percent.","My landlord is a total clown.","Did you see that crash on the news?","Nah man, I'm good, I'm good."],
 greet:["Hey, how's it going?","Yo, what's up, man?","Nice day, huh?","Hey there.","Morning!","Sup, bro.","Looking sharp today.","Hey, you new around here?","How you doing?","What's good?","Hey stranger.","Hi! Lovely weather, right?"],
 insult:["Watch where you're going, asshole!","Hey! What the hell's your problem?","Back off, jerk!","You got a death wish or something?","Excuse you, dickhead!","Move it, buddy!","Are you blind? Jesus!","Keep walking, pal.","Get outta my face!","Real smooth, genius.","Touch me again and see what happens.","Screw you, man!"],
 hurt:["Ow! What the hell!","You hit me, you son of a bitch!","Are you insane?!","My leg! You broke my damn leg!","I'm calling the cops!","Learn to drive, idiot!","You're gonna pay for that!","Somebody get his plate!"],
 witness:["Oh my God! Did you see that?!","Holy shit, he just ran him over!","Somebody call 911!","Jesus Christ! Is he okay?","He's not moving! Oh God!","That maniac just hit someone!"],
 fear:["Oh shit, he's got a gun!","Run! Run!","Get down! Everybody down!","Please don't shoot!","Help! Somebody help!","Oh God, oh God, oh God!","Move, move, move!","I don't wanna die!"],
 thief:["Hey! Stop, thief!","That's my stuff, you bastard!","Somebody stop him!","Give it back, you little shit!","Thief! Call the cops!","I saw that, scumbag!"],
 help:["Help! Somebody help me!","Please, somebody!","Call an ambulance!","I need help over here!","Somebody do something!"],
 hijack:["What the hell?! That's my car!","Get out of my car, you psycho!","Are you kidding me?! Somebody stop him!","I just made the last payment on that!","You son of a bitch! My car!","Hey! Come back here!"],
 honk:["Yeah, I hear you, genius!","Honk one more time, I dare you!","Where am I supposed to go, huh?!","Relax, jackass!","Go around me then!","Lay off the damn horn!"],
 beg:["Spare a dollar, man?","Anything helps, brother.","Got some change? God bless.","Hey man, I'm just tryna eat today."],
 vendor_hotdog:["Hot dogs! Get your hot dogs!","Best dogs on the beach, right here!","Chili dogs, four bucks!","Hungry? Hot dogs, fresh off the grill!"],
 vendor_tacos:["Tacos! Two for five!","Al pastor, carne asada, get 'em while they're hot!","Fresh tacos right here, my friend!","Best tacos in town, I swear!"],
 vendor_paletas:["Paletas! Ice cold paletas!","Mango, coconut, strawberry, get a paleta!","Beat the heat, three bucks!","Ice pops, ice pops!"],
 police:["Freeze! Hands where I can see 'em!","Stop right there!","Pull over, now!","Get on the ground!","You're under arrest!","Don't make this harder than it is!"]},
es:{
 ambient:["Oye, mi hermana se casa el sábado, ¿vienes?","Qué calor, no aguanto.","La renta subió otra vez, no mames.","Mi jefe es un pesado, te juro.","Vamos a la playa después, ¿o qué?","Ese tráfico está horrible, güey.","Ya voy, mamá, ya voy.","¿Viste el partido anoche? ¡Qué golazo!","No tengo ni un peso, compadre.","Se me olvidó el cargador otra vez.","Ay, qué día tan largo.","Ese vato no paga lo que debe."],
 greet:["¿Qué onda, güey?","¡Buenas!","¿Qué tal, amigo?","¿Qué pasa, hermano?","Buenos días.","¿Cómo estás?","¡Ey, qué hay!","¿Todo bien, compa?"],
 insult:["¡Fíjate por dónde vas, pendejo!","¿Qué te pasa, cabrón?","¡Ten cuidado, idiota!","¡Vete a la mierda!","¡No mames, güey!","¡Quítate de mi camino!","¿Estás ciego o qué?","¡Pinche loco!"],
 hurt:["¡Ay! ¡Me pegaste, cabrón!","¡Estás loco!","¡Mi pierna, carajo!","¡Voy a llamar a la policía!","¡Aprende a manejar, pendejo!","¡Me las vas a pagar!"],
 witness:["¡Dios mío! ¡Lo atropelló!","¡Llamen al 911!","¡No se mueve! ¡Ay, Dios!","¡Qué bárbaro, lo mató!","¡Ayuda, rápido!"],
 fear:["¡Tiene una pistola!","¡Corran!","¡Al suelo, todos!","¡No dispare, por favor!","¡Ayúdenme!","¡Ay, Dios mío!"],
 thief:["¡Ladrón! ¡Agárrenlo!","¡Eso es mío, desgraciado!","¡Devuélvemelo, hijo de puta!","¡Policía! ¡Un ladrón!"],
 help:["¡Ayuda! ¡Alguien!","¡Llamen una ambulancia!","¡Por favor, ayúdenme!","¡Necesito ayuda aquí!"],
 hijack:["¡Oye! ¡Ese es mi carro!","¡Sal de mi carro, loco!","¡Hijo de puta! ¡Mi carro!","¡No puede ser! ¡Deténganlo!"],
 honk:["¡Ya te oí, pendejo!","¿Y a dónde quieres que me vaya?","¡Cálmate, güey!","¡Deja de pitar!"],
 beg:["¿Una moneda, amigo?","Lo que sea ayuda, hermano.","Que Dios te bendiga, una ayudita."],
 vendor_hotdog:["¡Hot dogs, hot dogs!","¡Perros calientes, bien ricos!","¡Hot dogs a cuatro dólares!"],
 vendor_tacos:["¡Tacos, tacos, dos por cinco!","¡Al pastor y asada, bien calientitos!","¡Pásele, pásele, tacos bien ricos!","¡Los mejores tacos de la ciudad!"],
 vendor_paletas:["¡Paletas, paletas heladas!","¡De mango, de coco, de fresa!","¡Paletas a tres dólares, bien frías!"],
 police:["¡Alto! ¡Manos arriba!","¡Al suelo, ahora!","¡Está arrestado!"]},
pt:{
 ambient:["Cara, que calor absurdo.","Meu chefe tá me enchendo o saco.","Vamos pra praia depois?","O aluguel subiu de novo, que merda.","Saudade do Brasil, sabe?","Esse trânsito tá um inferno."],
 greet:["E aí, beleza?","Oi, tudo bem?","Fala, mano!","Bom dia!","Beleza, cara?"],
 insult:["Olha por onde anda, idiota!","Qual é o teu problema, porra?","Sai da frente, caralho!","Vai se foder!","Tá cego, mano?"],
 hurt:["Ai! Você me atropelou, desgraçado!","Tá maluco?!","Minha perna, porra!","Vou chamar a polícia!"],
 witness:["Meu Deus! Ele atropelou o cara!","Chama a ambulância!","Ele não tá se mexendo!"],
 fear:["Ele tá armado!","Corre, corre!","Não atira, pelo amor de Deus!","Socorro!"],
 thief:["Ladrão! Pega ladrão!","Devolve isso, filho da puta!","Polícia! Ladrão!"],
 help:["Socorro! Alguém me ajuda!","Chama uma ambulância!"],
 hijack:["Ei! Esse carro é meu!","Sai do meu carro, seu louco!","Filho da puta! Meu carro!"],
 honk:["Já ouvi, porra!","Calma aí, mano!","Para de buzinar!"],
 beg:["Uma moedinha, por favor?","Qualquer coisa ajuda, irmão."]},
fr:{
 ambient:["Il fait trop chaud, franchement.","Mon patron me rend fou.","On va à la plage après?","Le loyer a encore augmenté, c'est n'importe quoi.","Ma mère m'appelle toutes les cinq minutes.","Ce trafic, c'est l'enfer."],
 greet:["Salut, ça va?","Bonjour!","Ça roule?","Hé, salut mon frère!","Bonne journée!"],
 insult:["Regarde où tu vas, connard!","C'est quoi ton problème?","Dégage de là!","Va te faire foutre!","T'es aveugle ou quoi?"],
 hurt:["Aïe! Tu m'as renversé, salaud!","T'es malade ou quoi?!","Ma jambe, putain!","J'appelle la police!"],
 witness:["Mon Dieu! Il l'a écrasé!","Appelez une ambulance!","Il ne bouge plus!"],
 fear:["Il a une arme!","Courez!","Ne tirez pas!","Au secours!"],
 thief:["Au voleur! Arrêtez-le!","Rends-moi ça, enfoiré!","Police! Un voleur!"],
 help:["Au secours! Aidez-moi!","Appelez une ambulance!"],
 hijack:["Hé! C'est ma voiture!","Sors de ma voiture, espèce de fou!","Putain! Ma voiture!"],
 honk:["Oui, j'ai entendu, crétin!","Calme-toi!","Arrête de klaxonner!"],
 beg:["Une petite pièce, s'il vous plaît?","N'importe quoi m'aide, mon frère."]},
zh:{
 ambient:["今天真热啊。","我老板又让我加班。","房租又涨了，真受不了。","下班一起去吃火锅吧？","我手机快没电了。","这交通太堵了。"],
 greet:["你好！","嘿，最近怎么样？","早上好！","吃了吗？","嗨，朋友！"],
 insult:["看路啊，你瞎了吗？","你有病吧？","滚开！","他妈的，小心点！","走路不长眼睛啊？"],
 hurt:["哎哟！你撞我了！","你疯了吗？","我的腿！","我要报警！"],
 witness:["天哪！他撞人了！","快叫救护车！","他不动了！"],
 fear:["他有枪！","快跑！","别开枪！","救命啊！"],
 thief:["抓小偷！","还给我，混蛋！","有小偷！快报警！"],
 help:["救命！谁来帮帮我！","快叫救护车！"],
 hijack:["喂！那是我的车！","从我车里滚出来！","混蛋！我的车！"],
 honk:["听到了，别按了！","你急什么？","别按喇叭了！"],
 beg:["行行好，给点零钱吧。","谢谢，好人一生平安。"]},
ko:{
 ambient:["오늘 진짜 덥다.","팀장님이 또 야근하래.","월세 또 올랐어, 미치겠다.","이따 치킨 먹을래?","핸드폰 배터리 다 됐어.","차가 너무 막히네."],
 greet:["안녕하세요!","어, 잘 지냈어?","좋은 아침이에요!","뭐 해?","반가워요!"],
 insult:["앞 좀 보고 다녀!","너 뭐야?","꺼져!","씨발, 조심 좀 해!","미친놈 아니야?"],
 hurt:["아야! 나 쳤잖아!","미쳤어요?","내 다리!","경찰 부를 거야!"],
 witness:["세상에! 사람을 쳤어!","구급차 불러요!","안 움직여!"],
 fear:["총 있어!","도망쳐!","쏘지 마세요!","살려주세요!"],
 thief:["도둑이야! 잡아!","내 거 돌려줘, 개새끼야!","경찰 불러요!"],
 help:["도와주세요!","구급차 불러주세요!"],
 hijack:["야! 그거 내 차야!","내 차에서 내려, 미친놈아!","씨발! 내 차!"],
 honk:["알았어, 그만 눌러!","어쩌라고?","경적 그만 울려!"],
 beg:["동전 좀 주세요.","조금만 도와주세요."]},
ru:{
 ambient:["Блин, какая жара.","Начальник опять достал.","Аренда снова подорожала, кошмар.","Пойдём потом на пляж?","Телефон сел, чёрт.","Эти пробки — просто ад."],
 greet:["Привет!","Здорово, как дела?","Доброе утро!","Как жизнь?","Привет, брат!"],
 insult:["Смотри куда прёшь, идиот!","Ты чё, совсем?","Отвали!","Иди на хер!","Ты слепой, что ли?"],
 hurt:["Ай! Ты меня сбил, урод!","Ты с ума сошёл?!","Моя нога, блин!","Я вызову полицию!"],
 witness:["Боже мой! Он его сбил!","Вызовите скорую!","Он не двигается!"],
 fear:["У него пистолет!","Бегите!","Не стреляйте!","Помогите!"],
 thief:["Держи вора!","Отдай, сволочь!","Полиция! Вор!"],
 help:["Помогите! Кто-нибудь!","Вызовите скорую!"],
 hijack:["Эй! Это моя машина!","Вылезай из моей машины, псих!","Сука! Моя машина!"],
 honk:["Слышу я, хватит!","Куда мне ехать-то?","Хватит сигналить!"],
 beg:["Мелочи не найдётся?","Помогите, чем можете."]}};

/* Tony's comebacks: American, street, quick */
const TONY={
 greet:["Hey, what's up.","Sup.","How you doin'?","Yeah, yeah, you too.","Not now, I'm busy.","Hey there, sunshine.","Looking good yourself.","Yo."],
 insult:["Watch your mouth, pal.","Get outta my face.","Say that again, I dare you.","Yeah? Bite me.","Kiss my ass.","Whatever, asshole.","Keep walking, buddy.","You talking to me?","Cry about it.","Take a hike."],
 hurt:["My bad.","Shoulda moved, genius.","Walk it off.","Sorry! ...Not really.","Eyes up next time.","Get outta the road then!"],
 thief:["Finders keepers.","Never saw me.","Prove it.","Catch me if you can!","Should've held on tighter."],
 hijack:["Nothing personal.","I'm borrowing it.","Out! Move it!","Thanks for the ride.","Insurance'll cover it."],
 honk:["Then move your damn car!","Learn to drive!","Yeah, honk this.","Green means go, genius.","Take the bus next time."],
 beg:["Get a job.","Here, buy yourself something.","Not today, man.","Sorry, I'm broke too."],
 vendor:["Maybe later.","Smells good though.","Gimme two, I'm starving.","Nah, I'm good."],
 police:["I didn't do nothin'!","Yeah, yeah.","Not today, officer!","You'll never take me alive!","Talk to my lawyer."],
 foreign:["I have no idea what you just said.","Yeah, same to you, buddy.","English, please?","Gracias, I guess.","Sure, whatever you say.","Uh-huh. Totally."]};
const ADDRESSED=new Set(['greet','insult','hurt','thief','hijack','honk','beg','vendor','police']);

/* no line comes back until its whole pool has been heard */
const VBAG=new Map();
function vPick(key,arr){let b=VBAG.get(key);if(!b||!b.left.length){const idx=[...arr.keys()];for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  if(b&&idx.length>1&&idx[idx.length-1]===b.last)idx.unshift(idx.pop());b={left:idx,last:b?b.last:-1};VBAG.set(key,b);}const i=b.left.pop();b.last=i;return arr[i];}
function vLine(lang,cat){const L=VL[lang]&&VL[lang][cat];if(L&&L.length)return [lang,vPick(lang+':'+cat,L)];const E=VL.en[cat];return E?['en',vPick('en:'+cat,E)]:null;}

/* ---------- the voice itself ---------- */
const VOX={busyT:0,last:0,tonyT:0};
function vSpeak(text,lang,g,seed,pitch,rate,queue){
  const tag=LANG_TAG[lang]||'en-US';
  try{if(window.OoshtNative&&OoshtNative.speakVoice){const ok=OoshtNative.speakVoice(text,tag,g,seed|0,pitch,rate,!!queue);if(ok!==false)return true;return false;}}catch(e){}
  try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang=tag;const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(tag.slice(0,2)));
    if(!vs.length&&lang!=='en')return false;const gv=vs.filter(v=>g==='f'?/female|woman|samantha|zira|susan|victoria|karen|moira|tessa|monica|paulina|luciana|amelie|ting|yuna|milena/i.test(v.name):/male|man|daniel|alex|fred|david|mark|diego|jorge|thomas|yuri/i.test(v.name)&&!/female/i.test(v.name));
    const pool=gv.length?gv:vs;if(pool.length)u.voice=pool[seed%pool.length];u.pitch=clamp(pitch,.5,2);u.rate=clamp(rate,.6,1.6);u.volume=.9;if(!queue)speechSynthesis.cancel();speechSynthesis.speak(u);return true;}}catch(e){}return false;}
function vVoice(p,who){const fem=p?(pedLook(p).female||who==='woman'):who==='woman';const kid=p?pedLook(p).kind==='kid':who==='kid',old=p?pedLook(p).kind==='elder':who==='elder';
  const s=p?pedSeed(p):Math.floor(Math.random()*1e6);const j=((s%17)-8)*.012;
  return {g:fem?'f':'m',seed:s,pitch:(kid?1.5:old?.86:fem?1.08:.9)+j,rate:kid?1.08:old?.9:1};}
/* who is talking: the person the situation is about, else the nearest fitting person */
function vSpeaker(cat,who){let best=null,bd=1e9;
  for(const p of peds){if(p.dead||p.state==='down')continue;if(cat.startsWith('vendor')&&p.kind!=='vendor')continue;
    const d=Math.hypot(p.x-P.x,p.y-P.y);if(d>30)continue;const w=whoOf(p);const fit=(who==='woman'&&w==='woman')||(who==='man'&&w==='man')||(who==='kid'&&w==='kid')||(who==='elder'&&w==='elder')||!who||who==='vendor';
    const sc=d+(fit?0:12);if(sc<bd){bd=sc;best=p;}}return best;}
const SET2CAT={argue:'insult',thief:'thief',help:'help',police:'police',hijack:'hijack',honk:'honk',hurt:'hurt',fear:'fear',beg:'beg'};
say=function(set,who,force){
  if(!settings.sound||state!=='play')return;const now=performance.now();
  if(!force&&now-VOX.last<3200)return;
  let cat=SET2CAT[set]||'ambient';let p=null;
  if(set==='vendor'){p=vSpeaker('vendor','vendor');const it=p&&p.cart!=null?['hotdog','tacos','paletas'][p.cart%3]:'tacos';cat='vendor_'+it;}
  else if(cat==='police'||cat==='hijack'||cat==='honk'){p=null;}
  else{p=vSpeaker(cat,who);
    if(cat==='hurt'&&!p){cat='witness';p=vSpeaker('witness',null);}
    if(cat==='ambient'&&p&&Math.hypot(p.x-P.x,p.y-P.y)<4.5&&FOOT.on&&Math.random()<.55)cat='greet';}
  if(cat!=='police'&&cat!=='hijack'&&cat!=='honk'&&!p&&cat!=='witness')return;
  /* the police speak English (sometimes Spanish); drivers are whoever they are */
  let lang=p?pedLang(p):cat==='police'?(Math.random()<.2?'es':'en'):(['en','en','es','en','zh','ru','fr'][Math.floor(Math.random()*7)]);
  const ln=vLine(lang,cat);if(!ln)return;lang=ln[0];
  const v=cat==='police'?{g:'m',seed:7,pitch:.82,rate:1.05}:vVoice(p,who||(Math.random()<.35?'woman':'man'));
  const mood={insult:1.12,fear:1.22,hurt:1.15,witness:1.12,thief:1.15,hijack:1.12,honk:1.1,police:1.05}[cat]||1;
  VOX.last=now;
  if(set==='police'&&Snd.burst)Snd.burst(.06,1900,2,.12,'bandpass');
  let ok=vSpeak(ln[1],lang,v.g,v.seed,v.pitch,v.rate*mood,false);
  if(!ok&&lang!=='en'){const e=vLine('en',cat);if(e){lang='en';ok=vSpeak(e[1],'en',v.g,v.seed,v.pitch,v.rate*mood,false);}}
  /* Tony answers anyone who talks to him */
  const tcat=cat.startsWith('vendor')?'vendor':cat;
  if(ADDRESSED.has(tcat)&&now-VOX.tonyT>1800&&!(tcat==='vendor'&&Math.random()<.5)){VOX.tonyT=now;
    const arr=lang!=='en'&&Math.random()<.4?TONY.foreign:TONY[tcat];const reply=vPick('tony:'+(arr===TONY.foreign?'foreign':tcat),arr);
    const delay=window.OoshtNative&&OoshtNative.speakVoice?0:Math.min(4200,600+ln[1].length*55);
    setTimeout(()=>{if(state==='play')vSpeak(reply,'en','m',424242,.88,1.04,true);},delay);}};
/* no subtitles for street talk */
barkShow=function(){};
try{const b=document.getElementById('barkUI')||document.querySelector('.bark');if(b)b.hidden=true;}catch(e){}
/* the dead don't complain */
{const _hpV=hitPed;hitPed=function(p){_hpV(p);};}
Object.assign(window.__oosht||{},{VL,TONY,vLine,pedLang,pedEth,sayX:(s,w,f)=>say(s,w,f),VOX});
