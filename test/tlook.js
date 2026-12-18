module.exports=async(p,E,shot)=>{
  const tag=process.env.TAG||'a';
  for(const k of['noon','evening','night']){await E(k=>{const O=window.__oosht;O.setTod(k);},k);await p.waitForTimeout(2500);await shot('look_'+tag+'_'+k);}
};
