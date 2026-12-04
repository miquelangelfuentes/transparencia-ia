import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const read = p => fs.readFileSync(p,'utf8');
const a=read('index.html'), b=read('mmmlabel.html'), d=read('transparencia-projecte.html');
let count=0;
for(const s of [a,b,d]) for(const m of s.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)){new Function(m[1]); count++;}
const groups=JSON.parse(b.match(/const groups = (\{[^\n]+\});/)[1]);
const listed=Object.values(groups).flat();
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name).split(path.sep).join('/')]);
assert.equal(Object.keys(groups).length,77);assert.equal(listed.length,385);assert.equal(new Set(listed).size,385);assert.deepEqual([...listed].sort(),walk('mmmlabels').sort());
for(const name of ['ICONS_INVERTED','ICONS_GRAY']){const rx=new RegExp('const '+name+' = \\{[\\s\\S]*?\\n    \\};');assert.equal(a.match(rx)[0],b.match(rx)[0]);}
const extract=(x,y)=>a.slice(a.indexOf(x),a.indexOf(y));
const mk=tag=>({tag,children:[],textContent:'',append(n){this.children.push(n)},replaceChildren(){this.children=[]},querySelectorAll(sel){const tags=sel.split(','),nodes=[];function visit(n){if(tags.includes(n.tag))nodes.push(n);n.children.forEach(visit)}this.children.forEach(visit);return nodes}});
const root=mk('div'),zoom=mk('p'),description=mk('p');
const preview=new Function('$','document',extract('    function updateTextPreview','    function pageNavigation')+';return updateTextPreview;')(s=>s==='#slide-text'?root:s==='#slide-description'?description:zoom,{createElement:mk});
const base={heading:'Ús de la IA',byline:'Títol - Nom',page:0,pageTotal:1,markedCount:0,confirm:false,humanLabel:{name:'Sense IA',desc:'Sense IA generativa'},credit:'Font MMM',note:'Nota <test>',showHumanLine:false,columns:[]};
preview(base);assert.match(zoom.textContent,/Classifiqueu les tasques/);assert.ok(zoom.textContent.includes('Nota <test>'));
preview({...base,confirm:true});assert.ok(zoom.textContent.includes('Sense IA: Sense IA generativa'));
preview({...base,page:1,pageTotal:3,markedCount:2,showDescriptions:true,showHumanLine:true,humanText:'Resta: Sense IA',columns:[{labelName:'Cocreació',desc:'Treball conjunt',empty:false,drawnItems:['Recerca','Text <test>']},{labelName:'Majoritàriament IA',desc:'Predomini IA',empty:true}]});
for(const x of ['2 de 3','Cocreació','Treball conjunt','Recerca','Text <test>','Cap tasca','Resta: Sense IA','Font MMM'])assert.ok(zoom.textContent.includes(x),x);assert.equal(root.querySelectorAll('li').length,2);assert.equal(description.textContent,zoom.textContent);
const z=new Function(extract('    const CRC_TABLE =','    function buildPptxParts')+';return {buildZip,crc32};')();
assert.equal(z.crc32(new TextEncoder().encode('123456789')),0xcbf43926);
const files=[{name:'à.txt',data:new Uint8Array([1,2,3])},{name:'b.txt',data:new Uint8Array([4,5])}];
const out=z.buildZip(files),dv=new DataView(out.buffer),end=out.length-22;
assert.equal(dv.getUint32(0,true),0x04034b50);assert.equal(dv.getUint16(6,true),0x800);assert.equal(dv.getUint32(end,true),0x06054b50);assert.equal(dv.getUint16(end+10,true),2);assert.equal(dv.getUint32(dv.getUint32(end+16,true),true),0x02014b50);assert.equal(dv.getUint32(14,true),z.crc32(files[0].data));
console.log(JSON.stringify({scripts:count,assetPaths:listed.length,groups:Object.keys(groups).length,previewCases:3,crc32:'pass',zip:'pass',invertedMaps:'identical'},null,2));

for(const source of [a,b,read('examples/diapositiva-exemple.svg')]) {
  assert.ok(source.includes('menys mediació de la IA'));
  assert.ok(source.includes('més mediació de la IA'));
  assert.ok(!/menys IA|més IA/i.test(source));
}
