module.exports=async(p,E,shot)=>{await p.waitForTimeout(2500);
  await E(()=>{const O=window.__oosht;O.openVenue({name:'Taco Loco',kind:'juice',x:O.P.x,y:O.P.y});});await p.waitForTimeout(400);
  console.log(await E(()=>{const b=document.querySelector('#vnItems .vitem');const cs=getComputedStyle(b);const box=getComputedStyle(document.getElementById('vnItems'));
    const rules=[];for(const ss of document.styleSheets){let rs;try{rs=ss.cssRules}catch(e){continue}for(const r of rs){if(r.selectorText&&b.matches(r.selectorText)&&/height|block-size|flex|grid-auto|max-h/.test(r.style.cssText))rules.push(r.selectorText+' {'+r.style.cssText.slice(0,160)+'}');}}
    return JSON.stringify({h:cs.height,min:cs.minHeight,max:cs.maxHeight,disp:box.display,gar:box.gridAutoRows,boxH:box.height,rules});}));
  await shot('tmenu');};
