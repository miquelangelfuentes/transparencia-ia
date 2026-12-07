import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const url=process.env.QA_URL||'http://127.0.0.1:8000/';
const dir=process.env.QA_DIR||'accessibility-evidence/local';
await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true,reducedMotion:'reduce'});
const page=await context.newPage();
page.setDefaultTimeout(5000);
const report={url,checks:[],contrasts:[],tabWalks:[],exports:[],pageErrors:[],externalRequests:[]};
page.on('pageerror',e=>report.pageErrors.push(e.message));
await context.route('**/*',r=>{const u=new URL(r.request().url());if(/^https?:$/.test(u.protocol)&&u.origin!==new URL(url).origin){report.externalRequests.push(u.href);return r.abort()}return r.continue()});
const q=s=>page.locator(s);
const key=k=>page.keyboard.press(k);
const active=()=>page.evaluate(()=>({id:document.activeElement.id,tag:document.activeElement.tagName,level:document.activeElement.dataset.level,text:document.activeElement.innerText?.trim().slice(0,100)}));
const mark=id=>page.evaluate(id=>JSON.parse(localStorage.getItem('transparencia-ia-diapositiva-v1')).marks[id]||0,id);
async function check(name,fn){try{await fn();report.checks.push({name,status:'pass'})}catch(e){report.checks.push({name,status:'fail',error:e.message})}}
async function press(s,k='Enter'){await q(s).focus();await key(k)}
async function radio(name,value){const input=q('input[name="'+name+'"][value="'+value+'"]');await input.focus();await key('Space');assert.ok(await input.isChecked(),name+' '+value)}
async function settle(){await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})}
async function contrast(selector,theme){
 const res=await q(selector).evaluate(el=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const rgba=color=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data].map(x=>x/255)};
  const blend=(a,b)=>{const alpha=a[3]+b[3]*(1-a[3]);return [...a.slice(0,3).map((v,i)=>alpha?(v*a[3]+b[i]*b[3]*(1-a[3]))/alpha:0),alpha]};
  const chain=[];let node=el;while(node){const cs=getComputedStyle(node);if(cs.backgroundImage!=='none'||Number(cs.opacity)!==1)throw Error('Nonuniform background or opacity: '+node.tagName);chain.push(rgba(cs.backgroundColor));node=node.parentElement}
  let bg=[1,1,1,1];for(const c of chain.reverse())bg=blend(c,bg);const style=getComputedStyle(el),fg=blend(rgba(style.color),bg);
  const lum=c=>c.slice(0,3).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);const a=lum(fg),b=lum(bg);
  const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  const threshold=parseFloat(style.fontSize)>=24||(parseFloat(style.fontSize)>=18.667&&parseInt(style.fontWeight)>=700)?3:4.5;
  return {ratio,threshold,foreground:fg.slice(0,3).map(v=>Math.round(v*255)),background:bg.slice(0,3).map(v=>Math.round(v*255)),fontSize:style.fontSize,fontWeight:style.fontWeight}
 });report.contrasts.push({selector,theme,...res});assert.ok(res.ratio>=res.threshold,JSON.stringify(res));
}
async function tabWalk(name){
 const entries=await page.evaluate(()=>[...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')].filter(e=>e.tabIndex>=0&&!e.disabled&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').filter(e=>e.type!=='radio'||e.checked).map(e=>({tag:e.tagName,id:e.id,text:e.textContent.trim().slice(0,70),name:e.getAttribute('aria-label')||e.name||'',type:e.type||''})));
 const visits=[];await page.evaluate(()=>{document.activeElement?.blur();document.body.tabIndex=-1;document.body.focus()});
 let first;for(let i=0;i<entries.length+8;i++){await key('Tab');const a=await page.evaluate(()=>{const e=document.activeElement;return {tag:e.tagName,id:e.id,text:e.textContent.trim().slice(0,70),name:e.getAttribute('aria-label')||e.name||'',type:e.type||'',visible:e.matches(':focus-visible'),outline:getComputedStyle(e).outlineStyle}});if(a.tag==='BODY'){if(visits.length)break;continue}const sig=JSON.stringify({...a,visible:undefined,outline:undefined});if(first===sig)break;if(!first)first=sig;visits.push(a)}
 report.tabWalks.push({name,expected:entries.length,visited:visits.length,entries,visits});assert.ok(visits.length>=entries.length-1,'Expected '+entries.length+', visited '+visits.length);
 const noFocus=visits.filter(v=>!v.visible);assert.equal(noFocus.length,0,'Focus-visible missing: '+JSON.stringify(noFocus));
}
async function axSnapshot(name){const cdp=await context.newCDPSession(page);await cdp.send('Accessibility.enable');const {nodes}=await cdp.send('Accessibility.getFullAXTree');await fs.writeFile(path.join(dir,name+'-ax.json'),JSON.stringify(nodes,null,2));await cdp.detach();return nodes.filter(n=>!n.ignored)}
// Blink throttles bursts of downloads. Pace this stress test like separate user actions.
let lastDownload=0;
async function download(selector,file){try{const pause=Math.max(0,1200-(Date.now()-lastDownload));if(pause)await new Promise(r=>setTimeout(r,pause));const [dl]=await Promise.all([page.waitForEvent('download',{timeout:30000}),press(selector)]);await dl.saveAs(path.join(dir,file));lastDownload=Date.now();return file}catch(e){const status=await q('#status,#download-status').first().textContent().catch(()=>null);throw Error(file+': '+e.message+'; status='+status)}}
try{
 await page.goto(url);await q('#aspects .chip').first().waitFor();
 await check('generator full Tab traversal',()=>tabWalk('generator'));
 await check('generator accessible names and live region',async()=>{const ax=await axSnapshot('generator');assert.ok(ax.some(n=>n.role?.value==='textbox'&&n.name?.value));assert.ok(ax.some(n=>n.role?.value==='button'&&n.name?.value?.includes('Amplieu')));assert.equal(await q('#announce').getAttribute('aria-live'),'polite');assert.equal(await q('#slide').getAttribute('aria-describedby'),'slide-description')});
 const id=await q('#aspects .chip').first().getAttribute('data-id');const chip='.chip[data-id="'+id+'"]';
 await check('picker focus, arrows, Escape and focus return',async()=>{await press(chip);assert.ok(await q('#picker').isVisible());assert.equal((await active()).level,'1');await key('ArrowDown');assert.equal((await active()).level,'2');await key('Escape');assert.ok(!(await q('#picker').isVisible()));assert.equal(await q(chip).evaluate(e=>e===document.activeElement),true)});
 await check('all classification shortcuts and live announcements',async()=>{for(const n of [1,2,3,4,-1,0]){await press(chip,n===-1?'n':String(n));assert.equal(await mark(id),n);assert.ok((await q('#announce').textContent()).trim())}await press(chip,'1')});
 await check('collapse and expand groups with keyboard',async()=>{const s='#aspects .group-toggle-btn';const b=q(s).first();await b.focus();const before=await b.getAttribute('aria-expanded');await key('Enter');assert.notEqual(await b.getAttribute('aria-expanded'),before);await key('Enter');assert.equal(await b.getAttribute('aria-expanded'),before)});
 await check('search and custom task keyboard',async()=>{await q('#search').focus();await page.keyboard.type('zzzzxyz');assert.equal(await q('#aspects .chip:visible').count(),0);await key('Control+a');await key('Backspace');assert.ok(await q('#aspects .chip:visible').count()>0);await q('#custom-name').focus();await page.keyboard.type('Tasca QA');await key('Enter');const custom=q('.chip').filter({hasText:'Tasca QA'});assert.equal(await custom.count(),1);await custom.focus();await key('Enter');await press('#picker [data-delete]');assert.equal(await custom.count(),0)});
 await check('keyboard zoom and dialog focus',async()=>{await press('#expand-preview');assert.ok(await q('#zoom-dialog').isVisible());await q('#zoom-range').focus();await key('End');assert.equal(await q('#zoom-range').inputValue(),'200');await key('Tab');assert.equal((await active()).id,'close-zoom');await key('Escape');assert.ok(!(await q('#zoom-dialog').isVisible()));assert.equal((await active()).id,'expand-preview')});
 await check('keyboard radio options and toggles',async()=>{for(const [name,values] of [['register',['informal','custom','formal']],['shape',['4:3','16:9']],['font',['system','inter']],['icon-border',['white','black','gray','transparent','inverted','auto']]])for(const value of values)await radio(name,value);for(const sel of ['#confirm','#transparent','#icon-frame','#group-sections','#show-descriptions']){const before=await q(sel).isChecked();await press(sel,'Space');assert.notEqual(await q(sel).isChecked(),before);await press(sel,'Space');assert.equal(await q(sel).isChecked(),before)}});
 await q('#talk-title').fill('Prova VCER');await q('#note').fill('Nota de prova');
 await check('keyboard text alternative and accessibility tree',async()=>{const hasDesc=ax=>ax.some(n=>n.role?.value==='image'&&/diapositiva/i.test(n.name?.value||'')&&/Prova VCER/.test(n.description?.value||'')&&/Nota de prova/.test(n.description?.value||''));if(await q('.text-preview').getAttribute('open')!==null)await press('.text-preview summary');assert.ok(hasDesc(await axSnapshot('populated-collapsed')),'Canvas accessible description missing when collapsed');await press('.text-preview summary');assert.match(await q('#slide-text').innerText(),/Prova VCER/);assert.ok(hasDesc(await axSnapshot('populated')),'Canvas accessible description missing when expanded');await press('#expand-preview');assert.ok(hasDesc(await axSnapshot('zoom-dialog')),'Zoom canvas accessible description missing');await key('Escape')});
 for(const theme of ['light','dark','black','white']){
  await radio('ui-theme',theme);await radio('theme',theme);await settle();
  for(const s of ['.preview-heading > h2','#expand-preview'])await check('contrast '+theme+' '+s,()=>contrast(s,theme));
  for(const transparent of [false,true]){
   if(await q('#transparent').isChecked()!==transparent)await press('#transparent','Space');await settle();
   const label=theme+(transparent?'-transparent':'-opaque');
   await check('exports '+label,async()=>{const png=await download('#download',label+'.png'),pptx=await download('#download-pptx',label+'.pptx');const meta=await page.evaluate(()=>{const c=document.querySelector('#slide');return {width:c.width,height:c.height,corner:[...c.getContext('2d').getImageData(0,0,1,1).data]}});assert.equal(meta.corner[3],transparent?0:255);if(theme==='white'&&!transparent)assert.deepEqual(meta.corner,[255,255,255,255]);report.exports.push({theme,transparent,png,pptx,...meta});await q('#slide').screenshot({path:path.join(dir,label+'-preview.png')})});
  }
 }
 if(await q('#transparent').isChecked())await press('#transparent','Space');
 await check('keyboard reset',async()=>{page.once('dialog',d=>d.accept());await press('#reset');assert.equal(await q('#talk-title').inputValue(),'');assert.equal(await mark(id),0)});
 for(const theme of ['light','dark','black','white']){await radio('ui-theme',theme);await page.setViewportSize({width:320,height:844});await press('[data-workspace-view="preview"]');await settle();await check('mobile contrast '+theme,()=>contrast('button[data-workspace-view="preview"]',theme));await check('mobile keyboard view switching '+theme,async()=>{assert.equal((await active()).tag,'H2');await press('[data-workspace-view="tasks"]');assert.equal(await q('[data-workspace-view="tasks"]').getAttribute('aria-pressed'),'true');assert.equal((await active()).tag,'H1')});await page.setViewportSize({width:1280,height:900})}
 await page.goto(new URL('mmmlabel.html',url).href);await check('guide full Tab traversal',()=>tabWalk('guide'));
 await check('guide accessible group and controls',async()=>{const ax=await axSnapshot('guide');assert.ok(ax.some(n=>n.role?.value==='group'&&/Descarregueu una etiqueta/.test(n.name?.value||'')));assert.ok(ax.some(n=>n.role?.value==='combobox'&&n.name?.value))});
 await check('guide keyboard format and variant',async()=>{await q('#download-format').focus();await key('End');assert.equal(await q('#download-format').inputValue(),'pdf');assert.ok(!(await q('#download-size').isVisible()));await key('Home');assert.equal(await q('#download-format').inputValue(),'png');assert.ok(await q('#download-size').isVisible());await q('#download-variant').focus();await key('Home');assert.equal(await q('#download-variant').inputValue(),'color');await key('End');assert.equal(await q('#download-variant').inputValue(),'white')});
 for(const theme of ['light','dark','black','white']){await radio('ui-theme',theme);await settle();for(const s of ['.primary[href="index.html"][target="_blank"]','#download-selection'])await check('guide contrast '+theme+' '+s,()=>contrast(s,theme))}
 await check('guide keyboard ZIP export',()=>download('#download-selection','guide.zip'));
 await page.goto(new URL('transparencia-projecte.html',url).href);await check('disclosure full Tab traversal',()=>tabWalk('disclosure'));await axSnapshot('disclosure');
}catch(e){report.fatal=e.stack||e.message}
finally{await browser.close();await fs.writeFile(path.join(dir,'extended-report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({...report,tabWalks:report.tabWalks.map(({entries,visits,...rest})=>rest)},null,2))}
if(report.fatal||report.pageErrors.length||report.externalRequests.length||report.checks.some(c=>c.status==='fail'))process.exitCode=1;
