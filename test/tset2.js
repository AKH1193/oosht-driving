module.exports=async(p,E,shot)=>{await E(()=>{document.querySelector('#pauseBtn').click();});await p.waitForTimeout(300);await E(()=>{document.querySelector('#setBtn2').click();});await p.waitForTimeout(400);
 const r=await E(()=>{const t=document.querySelector('#setOpts').innerText;return t.split('\n').filter(Boolean).slice(0,80);});console.log(JSON.stringify(r));
 await E(()=>{const c=document.querySelector('#settings .card');c.scrollTop=c.scrollHeight;});await p.waitForTimeout(300);await shot('set_bottom');};
