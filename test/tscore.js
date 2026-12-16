module.exports=async(p,E,shot)=>{
  const r=await E(async()=>{const o=window.__oosht,S=o.Snd;const sr=22050,len=39;const off=new OfflineAudioContext(2,sr*len,sr);
    const nb=off.createBuffer(1,sr*2,sr);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const save={ctx:S.ctx,master:S.master,noise:S.noise,bus:o.MUS.bus,st:o.MUS.st};S.ctx=off;S.master=off.destination;S.noise=nb;o.MUS.bus={gain:{value:.36}};o.MUS.st=o.DOOM_INTRO;o.dBusReset();
    let err=null;try{for(let s=0;s<Math.ceil(38/o.STEP88);s++)o.doomStep(o.DOOM_INTRO,.05+s*o.STEP88,s);}catch(e){err=e.message;}
    o.DOOM.bus.gain.cancelScheduledValues(0);o.DOOM.bus.gain.value=.54;
    const buf=await off.startRendering();Object.assign(S,{ctx:save.ctx,master:save.master,noise:save.noise});o.MUS.bus=save.bus;o.MUS.st=save.st;o.dBusReset();
    const ch=buf.getChannelData(0);const secs=[[0,8],[8.2,16.3],[16.4,25.8],[25.9,32.6],[32.8,34],[34,38]];
    return {err,sec:secs.map(([a,b])=>{let sq=0,pk=0;for(let i=Math.floor(a*sr);i<Math.floor(b*sr);i++){sq+=ch[i]*ch[i];pk=Math.max(pk,Math.abs(ch[i]));}return {rms:+Math.sqrt(sq/((b-a)*sr)).toFixed(3),peak:+pk.toFixed(2)};})};});
  console.log(JSON.stringify(r));
};
