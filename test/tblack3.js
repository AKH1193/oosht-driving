module.exports=async(p,E,shot)=>{let k=0;
  for(const [key,val] of [['gfx','ultra'],['gfx','fast'],['gfx','balanced'],['post','off'],['post','on'],['steer','buttons'],['steer','arrows'],['gfx','ultra']]){
    await E(()=>{document.querySelector('#pauseBtn').click();});await p.waitForTimeout(200);await E(()=>{document.querySelector('#setBtn2').click();});await p.waitForTimeout(200);
    const ok=await E(([key,val])=>{const rows=[...document.querySelectorAll('#setOpts .opt')];const row=rows.find(r=>r.querySelector('span').textContent===({gfx:'Graphics',post:'Cinematic effects',steer:'Steering'}[key]));if(!row)return 'norow';
      const lab={ultra:'Ultra',fast:'Fast',balanced:'Balanced',off:'Off',on:'On',buttons:'Joystick',arrows:'Arrows'}[val];const b=[...row.querySelectorAll('button')].find(b=>b.textContent.includes(lab));b.click();return 'ok';},[key,val]);
    await E(()=>{document.querySelector('#setSave').click();});await p.waitForTimeout(200);await E(()=>{const r=document.querySelector('#resumeBtn')||document.querySelector('[id*=resume]');if(r)r.click();});
    await p.waitForTimeout(1500);await shot('s'+k);console.log(k,key,val,ok,await E(()=>window.__oosht.state));k++;}};
