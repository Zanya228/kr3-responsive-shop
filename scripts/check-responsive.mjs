import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = resolve(import.meta.dirname, '..');
const profile = await mkdtemp(resolve(tmpdir(), 'kr3-edge-'));
const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = spawn(edge, ['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=9339',`--user-data-dir=${profile}`,'about:blank'], {windowsHide:true,stdio:'ignore'});
let ws, seq=0;
const pending=new Map(), errors=[], results=[];
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function send(method,params={}) {return new Promise((resolve,reject)=>{const id=++seq; const timer=setTimeout(()=>{pending.delete(id);reject(Error(`Timeout: ${method}`))},15000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}));});}
async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
try {
 let tabs;
 for(let i=0;i<80;i++){try{tabs=await (await fetch('http://127.0.0.1:9339/json/list')).json();break;}catch{await pause(100);}}
 if(!tabs)throw Error('Edge debugging endpoint unavailable');
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true});});
 ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.id){const p=pending.get(d.id);if(p){clearTimeout(p.timer);pending.delete(d.id);d.error?p.reject(Error(JSON.stringify(d.error))):p.resolve(d.result);}}if(d.method==='Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.text);});
 await send('Page.enable');await send('Runtime.enable');
 for(const width of [360,430,768,1024,1440]) {
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  for(const page of ['index.html','catalog.html','product.html','order.html','contacts.html']){
   await send('Page.navigate',{url:pathToFileURL(resolve(root,page)).href});
   for(let i=0;i<80;i++){if(await evaluate('document.readyState === "complete"'))break;await pause(50);}
   await pause(120);
   const data=await evaluate(`(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))); const grid=document.querySelector('.products-grid');return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,columns:grid?getComputedStyle(grid).gridTemplateColumns.split(' ').length:null,brokenImages:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),hero:document.querySelector('.hero__image')?.currentSrc,tableScroll:document.querySelector('.table-wrapper')?document.querySelector('.table-wrapper').scrollWidth>document.querySelector('.table-wrapper').clientWidth:null}})()`);
   if(data.scrollWidth>width || data.brokenImages.length)throw Error(JSON.stringify({page,width,...data}));
   if(page==='index.html'&&data.columns!==(width<768?1:width<1024?2:4))throw Error('Wrong home grid');
   if(page==='catalog.html'&&data.columns!==(width<768?1:width<1200?2:3))throw Error('Wrong catalog grid');
   if(page==='product.html'&&width<768&&!data.tableScroll)throw Error('Table should scroll');
   if(page==='index.html' && [360,1440].includes(width)){const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile(resolve(root,`preview-${width}.png`),Buffer.from(shot.data,'base64'));}
   if(['index.html','catalog.html','product.html'].includes(page)){
    const modal=await evaluate(`(()=>{document.querySelector('[data-product]').click();const d=document.querySelector('dialog'),r=d.getBoundingClientRect();const ok=d.open&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight+1&&d.scrollHeight>=d.clientHeight;d.close();return ok})()`);
    if(!modal)throw Error(`Modal overflow ${page} ${width}`);
   }
   if(page==='order.html'){
    const form=await evaluate(`(()=>{const f=document.querySelector('form'); f.requestSubmit();const invalid=f.querySelectorAll('[aria-invalid="true"]').length;document.querySelector('#order-name').value='Александр';document.querySelector('#order-email').value='student@example.com';document.querySelector('#order-phone').value='+7 (900) 000-00-00';document.querySelector('#order-topic').value='product';document.querySelector('#order-agreement').checked=true;const valid=f.checkValidity();f.requestSubmit();return {invalid,valid,success:!document.querySelector('#success-message').hidden}})()`);
    if(!form.invalid||!form.valid||!form.success)throw Error(JSON.stringify(form));
   }
   results.push({page,width,...data});
  }
 }
 for(const id of ['ps5','laptop','airpods']){
  await send('Page.navigate',{url:pathToFileURL(resolve(root,'product.html')).href+'?id='+id});await pause(250);
  const ok=await evaluate(`(async()=>{const i=document.querySelector('.product-details__image');await i.decode();document.querySelector('[data-product]').click();const f=document.querySelector('form');document.querySelector('#order-name').value='Александр';document.querySelector('#order-email').value='student@example.com';document.querySelector('#order-phone').value='+7 (900) 000-00-00';document.querySelector('#order-topic').value='product';document.querySelector('#order-agreement').checked=true;f.requestSubmit();return i.naturalWidth>0&&!document.querySelector('dialog').open&&!document.querySelector('#success-message').hidden})()`);
  if(!ok)throw Error('Product or modal submission failed '+id);
 }
 if(errors.length)throw Error(JSON.stringify(errors));
 await writeFile(resolve(root,'checks.json'),JSON.stringify({browser:'Microsoft Edge headless',widths:[360,430,768,1024,1440],results,errors},null,2));
 console.log('PASS: 25 page/viewport checks, images, grids, tables, dialogs, validation and 3 product submissions.');
} finally { ws?.close();browser.kill(); }
