const fs=require('fs');
module.exports=async(p,E,shot)=>{
  for(const [name,key,len] of [['intro','DOOM_INTRO',38.5],['menu','DOOM_MENU',150.5]]){
  const b64=await E(async([key,len])=>{const o=window.__oosht,S=o.Snd;const sr=32000;const off=new OfflineAudioContext(2,Math.ceil(sr*len),sr);
    const nb=off.createBuffer(1,sr*2,sr);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const save={ctx:S.ctx,master:S.master,noise:S.noise,bus:o.MUS.bus,st:o.MUS.st};S.ctx=off;S.master=off.destination;S.noise=nb;o.MUS.bus={gain:{value:.36}};const st=o[key];o.MUS.st=st;o.dBusReset();
    for(let s=0;s<Math.floor((len-.5)/o.STEP88);s++)o.doomStep(st,.05+s*o.STEP88,s);
    o.DOOM.bus.gain.cancelScheduledValues(0);o.DOOM.bus.gain.value=.54;
    const buf=await off.startRendering();Object.assign(S,{ctx:save.ctx,master:save.master,noise:save.noise});o.MUS.bus=save.bus;o.MUS.st=save.st;o.dBusReset();
    const L=buf.getChannelData(0),R=buf.getChannelData(1),n=L.length;const out=new Int16Array(n*2);for(let i=0;i<n;i++){out[2*i]=Math.max(-1,Math.min(1,L[i]))*32767;out[2*i+1]=Math.max(-1,Math.min(1,R[i]))*32767;}
    const bytes=new Uint8Array(out.buffer);let s='';for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+32768));return btoa(s);},[key,len]);
  fs.writeFileSync('/tmp/'+name+'.raw',Buffer.from(b64,'base64'));console.log(name,'ok');}
};
