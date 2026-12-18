const {chromium}=require('playwright-core');
const {pathToFileURL}=require('url');
const assert=require('node:assert/strict');
const fs=require('fs');
(async()=>{
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
const page=await browser.newPage({viewport:{width:1280,height:860},acceptDownloads:true});
const errors=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))});
page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
page.setDefaultTimeout(4500);
await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
const click=id=>page.click('#'+id);
const tool=name=>page.getByRole('button',{name,exact:true}).click();
const upload=(name,mimeType,buffer)=>page.setInputFiles('#file',{name,mimeType,buffer:Buffer.from(buffer)});
async function data(){
 await page.waitForSelector('#files a');
 return Buffer.from(await page.evaluate(async()=>Array.from(new Uint8Array(await (await fetchBlob()).arrayBuffer()))));
}
await page.evaluate(()=>{window.fetchBlob=()=>new Promise((resolve,reject)=>{
 const a=document.querySelector('#files a');const original=URL.createObjectURL;
 if(!window.blobs.has(a.href))return reject(Error('No blob'));
 resolve(window.blobs.get(a.href));
});window.blobs=new Map();const create=URL.createObjectURL.bind(URL);URL.createObjectURL=blob=>{const u=create(blob);window.blobs.set(u,blob);return u}});
try{
await click('example');await click('fold');await click('sort');
assert.equal(await page.inputValue('#result'),'Basel\nBern\nZürich');

await page.setViewportSize({width:390,height:844});

assert(await page.evaluate(()=>document.documentElement.scrollWidth<=390));
await page.setViewportSize({width:1280,height:860});
await tool('QR-Code');await page.fill('#source','Grüezi Zürich');await click('make');
const png=await data();assert.equal(png[1],80);
await tool('Bilder');await upload('qr.png','image/png',png);await page.fill('#width','300');await click('convert');
assert.equal((await data()).toString('ascii',8,12),'WEBP');
await tool('Tabellen');await upload('a.csv','text/csv','A;B\n1;Bern\n2;Zürich');await click('read');
await page.fill('#grid tr:nth-child(2) td:nth-child(2) input','Basel');await click('xlsx');
const xlsx=await data();assert.equal(xlsx[0],80);
await upload('a.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',xlsx);await click('read');await page.waitForSelector('#grid input');
await click('csv');assert.match((await data()).toString(),/1;Basel/);
await tool('PDF');
const input=await page.evaluate(async()=>{const pdf=await PDFLib.PDFDocument.create();pdf.addPage();pdf.addPage();return Array.from(await pdf.save())});
await page.setInputFiles('#file',['a.pdf','b.pdf'].map(name=>({name,mimeType:'application/pdf',buffer:Buffer.from(input)})));
await page.fill('#pages','2');await click('build');const pdf=await data();
assert.equal(await page.evaluate(async arr=>(await PDFLib.PDFDocument.load(new Uint8Array(arr))).getPageCount(),Array.from(pdf)),2);
await tool('Passwort');await click('generate');assert.equal((await page.inputValue('#secret')).length,24);
await tool('JSON');await page.fill('#source','{"x": 1}');await click('format');assert.match(await page.inputValue('#result'),/"x": 1/);
await tool('Vergleich');await page.fill('#left','A\nB');await page.fill('#right','A\nC');await click('compare');assert.equal(await page.textContent('ins'),'+ C');
assert.deepEqual(errors,[]);console.log('All eight tools passed local Edge checks');
} catch(e){console.log(errors,await page.textContent('#message'));throw e}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

