import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const url=process.env.QA_URL||'http://127.0.0.1:8000/';
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
const page=await context.newPage();
const report={url,scans:[],externalRequests:[],pageErrors:[],checks:[],errors:[]};
const origin=new URL(url).origin;
await context.route('**/*',route=>{const u=new URL(route.request().url());if(/^https?:$/.test(u.protocol)&&u.origin!==origin){report.externalRequests.push(u.href);return route.abort();}return route.continue();});
page.on('pageerror',e=>report.pageErrors.push(e.message));
async function scan(name){await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});if(!(await page.evaluate(()=>typeof window.axe!=='undefined')))await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const r=await page.evaluate(()=>axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));report.scans.push({name,violations:r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});}
async function check(name,fn){try{await fn();report.checks.push({name,status:'pass'});}catch(e){report.checks.push({name,status:'fail',error:e.message});}}
async function chooseRadio(name,value){const input=page.locator('input[name="'+name+'"][value="'+value+'"]');await input.locator('..').click();assert.ok(await input.isChecked(),name+' '+value);}
async function noOverflow(){const result=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed';}).slice(0,15).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className),right:Math.round(e.getBoundingClientRect().right)}))}));assert.ok(result.scrollWidth<=result.width+2,JSON.stringify(result));}
try{
 await page.goto(url);await page.locator('#aspects .chip').first().waitFor();
 await scan('generator initial');
 await check('keyboard classification',async()=>{const chip=page.locator('#aspects .chip').first();const id=await chip.getAttribute('data-id');await chip.focus();await page.keyboard.press('Enter');await page.locator('#picker').waitFor({state:'visible'});await page.keyboard.press('1');await page.waitForFunction(id=>JSON.parse(localStorage.getItem('transparencia-ia-diapositiva-v1')).marks[id]===1,id);});
 await check('persisted form and text preview',async()=>{await page.locator('#talk-title').fill('Prova VCER');await page.locator('#presenter').fill('');await page.locator('#note').fill('Nota de prova');await page.reload();assert.equal(await page.locator('#talk-title').inputValue(),'Prova VCER');await page.locator('.text-preview summary').click();assert.match(await page.locator('#slide-text').innerText(),/Prova VCER/);assert.match(await page.locator('#slide-text').innerText(),/Nota de prova/);});
 for(const theme of ['light','dark','black','white']){await chooseRadio('ui-theme',theme);await chooseRadio('theme',theme);await scan('generator populated '+theme);}
 await check('PNG and PPTX downloads',async()=>{for(const [sel,signature] of [['#download','89504e470d0a1a0a'],['#download-pptx','504b0304']]){const [dl]=await Promise.all([page.waitForEvent('download'),page.locator(sel).click()]);const bytes=await fs.readFile(await dl.path());assert.ok(bytes.toString('hex',0,signature.length/2)===signature);}});
 for(const width of [390,320]){await page.setViewportSize({width,height:844});await page.locator('[data-workspace-view="tasks"]').click();await scan('generator mobile tasks '+width);await check('mobile tasks '+width,()=>noOverflow());await page.locator('[data-workspace-view="preview"]').click();await page.locator('#slide').waitFor({state:'visible'});await check('mobile preview '+width,()=>noOverflow());await scan('generator mobile preview '+width);}
 for(const width of [320,390,560,700,860,861,1000,1280,1440]){
   await page.setViewportSize({width,height:844});
   if(width<=1000)await page.locator('[data-workspace-view="tasks"]').click();
   await check('task column layout '+width,async()=>{
     const cards=await page.locator('#columns > .column').evaluateAll(nodes=>nodes.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,bottom:r.bottom,width:r.width};}));
     assert.equal(cards.length,4);
     const counts=await page.locator('.group-toggle-btn .count').evaluateAll(nodes=>nodes.map(e=>{const r=document.createRange();r.selectNodeContents(e);return {text:e.textContent,lines:r.getClientRects().length,nowrap:getComputedStyle(e).whiteSpace};}));
     assert.ok(counts.length>0);
     assert.ok(counts.every(c=>c.lines===1&&c.nowrap==='nowrap'),JSON.stringify(counts));
     assert.ok(cards.every(c=>c.width>0));
     if(width<=860){
       assert.ok(cards.every((c,i)=>Math.abs(c.x-cards[0].x)<1&&(!i||c.y>=cards[i-1].bottom)),JSON.stringify(cards));
       assert.ok(await page.locator('.axis-vertical').isVisible());
       await noOverflow();
     }else{
       assert.ok(cards[1].x>cards[0].x&&Math.abs(cards[1].y-cards[0].y)<1,JSON.stringify(cards));
       assert.ok(!(await page.locator('.axis-vertical').isVisible()));
     }
   });
 }
 await page.setViewportSize({width:320,height:844});
 await page.goto(new URL('mmmlabel.html',url).href);await scan('guide mobile 320');await check('guide mobile 320',()=>noOverflow());await page.setViewportSize({width:390,height:844});await scan('guide mobile 390');await check('guide mobile 390',()=>noOverflow());
 await page.setViewportSize({width:1280,height:900});
 for(const theme of ['light','dark','black','white']){await chooseRadio('ui-theme',theme);await scan('guide '+theme);}
 await check('guide ZIP download',async()=>{await page.locator('#download-variant').selectOption('color-inverted');const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#download-selection').click()]);const bytes=await fs.readFile(await dl.path());assert.equal(bytes.toString('hex',0,4),'504b0304');});
 await page.goto(new URL('transparencia-projecte.html',url).href);await scan('disclosure');
}catch(e){report.errors.push(e.stack||e.message);}
finally{await browser.close();await fs.writeFile('vcer-browser-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));}
if(report.errors.length||report.pageErrors.length||report.externalRequests.length||report.checks.some(c=>c.status==='fail')||report.scans.some(s=>s.violations.length))process.exitCode=1;
