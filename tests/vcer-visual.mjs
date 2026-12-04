import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const url=process.env.QA_URL||'https://miquelangelfuentes.github.io/transparencia-ia-presentacions/';
const dir=path.resolve(process.env.QA_DIR||'visual-accessibility-evidence');
const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'vcer-zoom-'));
const extension=path.join(tmp,'extension');
await fs.mkdir(extension,{recursive:true});await fs.mkdir(dir,{recursive:true});
await fs.writeFile(path.join(extension,'manifest.json'),JSON.stringify({manifest_version:3,name:'VCER browser zoom test',version:'1.0',permissions:['tabs'],background:{service_worker:'worker.js'}}));
await fs.writeFile(path.join(extension,'worker.js'),'chrome.runtime.onInstalled.addListener(()=>{});');
const report={url,zoom:[],walks:[],checks:[],pageErrors:[],fatal:null};
let context;
try{
 context=await chromium.launchPersistentContext(path.join(tmp,'profile'),{channel:'chromium',headless:true,viewport:null,args:['--window-size=1280,900','--disable-extensions-except='+extension,'--load-extension='+extension],reducedMotion:'reduce'});
 const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker',{timeout:15000});
 const page=context.pages()[0]||await context.newPage();page.setDefaultTimeout(5000);
 page.on('pageerror',e=>report.pageErrors.push(e.message));
 async function zoom(factor){
  const res=await worker.evaluate(async({url,factor})=>{const tabs=await chrome.tabs.query({});const tab=tabs.find(t=>t.url===url);if(!tab)throw Error('Target tab not found: '+url);await chrome.tabs.setZoom(tab.id,factor);return await chrome.tabs.getZoom(tab.id)},{url:page.url(),factor});
  assert.equal(res,factor);await page.waitForTimeout(300);
  const metrics=await page.evaluate(()=>({innerWidth,innerHeight,dpr:devicePixelRatio,scrollWidth:document.documentElement.scrollWidth}));
  report.zoom.push({page:page.url(),factor,actual:res,...metrics});return metrics;
 }
 async function check(name,fn){try{await fn();report.checks.push({name,status:'pass'})}catch(e){report.checks.push({name,status:'fail',error:e.message})}}
 async function shot(name){
  const cdp=await context.newCDPSession(page);
  try{const res=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});await fs.writeFile(path.join(dir,name+'.png'),Buffer.from(res.data,'base64'))}
  finally{await cdp.detach()}
 }
 async function focusInfo(){return page.evaluate(()=>{
  const e=document.activeElement;if(e===document.body)return {body:true};
  const visual=e.type==='radio'?(e.closest('label')||e):e;const r=visual.getBoundingClientRect();const s=getComputedStyle(visual);const original=getComputedStyle(e);
  const left=Math.max(0,r.left),right=Math.min(innerWidth,r.right),top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom);
  const x=(left+right)/2,y=(top+bottom)/2;const hit=left<right&&top<bottom?document.elementFromPoint(x,y):null;
  const unobscured=!!hit&&(visual.contains(hit)||hit.contains(visual)||e.contains(hit));const outline=(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||(original.outlineStyle!=='none'&&parseFloat(original.outlineWidth)>0);
  return {tag:e.tagName,id:e.id,name:e.name||'',label:(e.getAttribute('aria-label')||visual.innerText||e.value||'').trim().slice(0,100),key:e.getAttribute('data-id')||e.getAttribute('data-workspace-view')||'',type:e.type||'',focusVisible:e.matches(':focus-visible'),outline,unobscured,rect:{x:r.x,y:r.y,w:r.width,h:r.height},hit:hit?.tagName||null};
 })}
 async function walk(label){
  await page.evaluate(()=>{document.body.tabIndex=-1;document.body.focus();window.scrollTo(0,0)});
  const visits=[];let first;const captured=new Set();
  for(let i=0;i<180;i++){
   await page.keyboard.press('Tab');await page.waitForTimeout(40);
   const item=await focusInfo();if(item.body){if(visits.length)break;continue}
   const sig=JSON.stringify([item.tag,item.id,item.name,item.label,item.key,item.type]);
   if(sig===first)break;if(!first)first=sig;visits.push(item);
   let kind=item.type==='radio'?'radio':item.type==='checkbox'?'checkbox':item.tag==='INPUT'?'input':item.tag==='SELECT'?'select':item.tag==='SUMMARY'?'summary':item.tag==='BUTTON'?(item.key?'workspace-or-task':'button'):item.tag==='A'?'link':'other';
   if(!captured.has(kind)||['expand-preview','download-pptx','download-selection','close-zoom'].includes(item.id)){captured.add(kind);await shot(label+'-focus-'+String(visits.length).padStart(3,'0')+'-'+kind)}
  }
  const bad=visits.filter(v=>!v.focusVisible||!v.outline||!v.unobscured);
  report.walks.push({label,count:visits.length,bad,visits});
  assert.ok(visits.length>0,'No focus targets');assert.equal(bad.length,0,JSON.stringify(bad));
 }
 async function noOverflow(){const m=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));assert.ok(m.scrollWidth<=m.width+2,JSON.stringify(m))}
 for(const [name,file] of [['generator','index.html'],['guide','mmmlabel.html'],['disclosure','transparencia-projecte.html']]){
  await page.goto(new URL(file,url).href);await page.evaluate(()=>document.fonts.ready);
  const normal=await zoom(1);
  await check(name+' 100% focus',()=>walk(name+'-100'));
  const doubled=await zoom(2);
  await check(name+' actual 200% zoom',async()=>{assert.ok(doubled.innerWidth<=normal.innerWidth*.53,JSON.stringify({normal,doubled}));await noOverflow();await shot(name+'-200-top')});
  if(name==='generator'){
   await page.locator('[data-workspace-view="tasks"]').click();
   await check('generator tasks 200% focus',()=>walk('generator-tasks-200'));
   await page.locator('[data-workspace-view="preview"]').click();
   await check('generator preview 200% reflow',async()=>{await noOverflow();assert.ok(await page.locator('#slide').isVisible());await shot('generator-preview-200')});
   await check('generator preview 200% focus',()=>walk('generator-preview-200'));
   await check('zoom dialog at 200%',async()=>{await page.locator('#expand-preview').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#zoom-dialog').isVisible());await page.locator('#zoom-range').focus();await shot('generator-dialog-200-focus');await page.keyboard.press('Escape');assert.ok(!(await page.locator('#zoom-dialog').isVisible()))});
  }else await check(name+' 200% focus',()=>walk(name+'-200'));
 }
}catch(e){report.fatal=e.stack||e.message}
finally{if(context)await context.close();await fs.writeFile(path.join(dir,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({...report,walks:report.walks.map(({visits,...rest})=>rest)},null,2));await fs.rm(tmp,{recursive:true,force:true})}
if(report.fatal||report.pageErrors.length||report.checks.some(c=>c.status==='fail'))process.exitCode=1;
