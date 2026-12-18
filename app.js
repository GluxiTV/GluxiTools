'use strict';
const $ = id => document.getElementById(id);
const tools = [
  ['list','Listen','Listen bereinigen','Entferne Leerzeilen, Leerzeichen am Rand und doppelte Einträge.','M9 6h12M9 12h12M9 18h12M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2',lists],
  ['pdf','PDF','PDF zusammenfügen oder teilen','Wähle eine Datei für einen Auszug oder mehrere zum Zusammenfügen.','M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h5',pdf],
  ['image','Bilder','Bilder konvertieren','Verkleinere ein Bild oder ändere das Dateiformat. JPEG erhält einen weissen Hintergrund.','M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M15 8h1v1h-1z',images],
  ['table','Tabellen','CSV und Excel bearbeiten','Erstes Blatt, nur Werte als Text. Formeln, Formatierung und weitere Blätter werden nicht übernommen.','M3 4h18v16H3zM3 10h18M3 15h18M10 4v16',tables],
  ['qr','QR-Code','QR-Code erstellen','Wandle einen Link oder kurzen Text in ein PNG um.','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4M14 20h2M21 14h.1',qr],
  ['json','JSON','JSON prüfen und formatieren','Prüfe die Syntax und erhalte die Schreibweise grosser Zahlen.','M9 3H7v6l-3 3 3 3v6h2M15 3h2v6l3 3-3 3v6h-2',jsonTool],
  ['password','Passwort','Passwort generieren','Die Zufallswerte entstehen im Browser. Speichere das Ergebnis in deinem Passwortmanager.','M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',secrets],
  ['diff','Vergleich','Texte vergleichen','Vergleiche zwei Texte zeilenweise. Minus bedeutet entfernt, Plus bedeutet hinzugefügt.','M3 7h17l-4-4M21 17H4l4 4M3 7v4M21 17v-4',diff]
];
let active, generation=0;
const urls=[];
const url = blob => {const value=URL.createObjectURL(blob);urls.push(value);return value};
function status(text='',error=false) {
  $('message').textContent=text;
  $('message').className=error?'error':'';
}
function resetLinks() {
  urls.splice(0).forEach(u=>URL.revokeObjectURL(u));
  $('files')?.replaceChildren();
}
function render(index) {
  generation++;
  active=index;
  resetLinks();
  document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  const [id,name,title,hint,path,init]=tools[index];
  $('title').textContent=title;
  $('hint').textContent=hint;
  $('content').replaceChildren();
  status();
  init();
}
function run(id, fn, event='click') {
  const node=$(id);
  node.addEventListener(event,async()=>{
    const token=generation;
    status();
    if (event==='click') node.disabled=true;
    try {await fn(()=>token===generation)}
    catch (err) {if(token===generation) status(err.message || 'Verarbeitung fehlgeschlagen.',true)}
    finally {if(event==='click' && node.isConnected) node.disabled=false}
  });
}
function view(html) { $('content').innerHTML=html; }
function link(blob,name) {
  const a=document.createElement('a');
  a.href=url(blob); a.download=name; a.className='download'; a.textContent=name+' herunterladen';
  $('files').replaceChildren(a);
}
function copy(id) {
  run('copy',async current=>{
    if (!$(id).value) return;
    try {await navigator.clipboard.writeText($(id).value);if(current())status('Kopiert.')}
    catch {if(current()){$(id).select();status('Markiert. Mit Strg+C oder ⌘C kopieren.')}}
  });
}
const btn=(id,text,primary=false)=>'<button id="'+id+'" class="'+(primary?'primary':'')+'">'+text+'</button>';
const opt=(id,text,checked=false)=>'<label><input type="checkbox" id="'+id+'" '+(checked?'checked':'')+'> '+text+'</label>';
const area=(id,label,ro=false)=>'<label>'+label+'<textarea spellcheck="false" id="'+id+'" '+(ro?'readonly':'')+'></textarea></label>';
const file=(types,multi=false)=>'<label>Datei auswählen<input type="file" id="file" accept="'+types+'" '+(multi?'multiple':'')+'></label>';
const bar=html=>'<div class="bar">'+html+'</div>';
const files='<div id="files"></div>';
const columns=(left,right)=>'<div class="cols">'+left+right+'</div>';
function textActions(ext) {
  copy('result');
  run('save',()=>{
    if (!$('result').value) return;
    link(new Blob([$('result').value],{type:'text/plain;charset=utf-8'}),'gluxitools.'+ext);
    $('files').firstChild.click();
  });
}
const actions=btn('copy','Kopieren',true)+btn('save','Speichern');
function lists() {
  view('<div class="options">'+opt('unique','Duplikate entfernen',true)+opt('fold','Gross-/Kleinschreibung ignorieren')+opt('sort','A–Z sortieren')+'</div>'+
    columns(area('source','Eingabe'),area('result','Ergebnis',true))+
    bar(btn('example','Beispiel laden')+btn('clear','Leeren')+actions)+files);
  function update(){
    resetLinks();
    const data=clean($('source').value,{unique:$('unique').checked,fold:$('fold').checked,sort:$('sort').checked});
    $('fold').disabled=!$('unique').checked;
    $('result').value=data.text;
    $('save').disabled=$('copy').disabled=!data.output;
    status(data.input+' Zeilen eingelesen · '+(data.input-data.output)+' entfernt · '+data.output+' übrig');
  }
  for(const id of ['source','unique','fold','sort']) $(id).oninput=update;
  $('example').onclick=()=>{
    if ($('source').value && !confirm('Eingabe ersetzen?')) return;
    $('source').value=' Bern  \nZürich\n\nBern\nBasel\nbasel';update();
  };
  $('clear').onclick=()=>{$('source').value='';update()};
  textActions('txt');update();
}
function jsonTool(){
  view(bar(opt('compact','Kompakt'))+columns(area('source','JSON'),area('result','Ergebnis',true))+bar(btn('format','Prüfen',true)+actions)+files);
  function clear(){resetLinks();$('result').value='';status()}
  $('source').oninput=$('compact').onchange=clear;
  run('format',()=>{
    clear();$('result').value=formatJSON($('source').value,$('compact').checked);status('Gültiges JSON.');
  });
  textActions('json');
}
function secrets(){
  view(bar('<label>Länge <input type="number" id="length" min="16" max="128" value="24"></label>'+opt('symbols','Sonderzeichen erlauben',true))+
    '<input id="secret" type="text" autocomplete="off" spellcheck="false" readonly aria-label="Passwort">'+bar(btn('generate','Generieren',true)+btn('copy','Kopieren')));
  run('generate',()=>{$('secret').value=password(Number($('length').value),$('symbols').checked)});
  copy('secret');
}
function diff(){
  view(columns(area('left','Vorher'),area('right','Nachher'))+bar(btn('compare','Vergleichen',true))+'<div id="diff"></div>');
  $('left').oninput=$('right').oninput=()=>{$('diff').replaceChildren();status()};
  run('compare',()=>{
    let count=0;
    $('diff').replaceChildren();
    for (const [sign,line] of compareLines($('left').value,$('right').value)) {
      const row=document.createElement(sign==='-'?'del':sign==='+'?'ins':'div');
      if (sign!==' ') count++;
      row.textContent=sign+' '+line;
      $('diff').append(row);
    }
    status(count?count+' hinzugefügte oder entfernte Zeilen':'Texte stimmen überein.');
  });
}
function getFiles(max){
  const list=Array.from($('file').files);
  if(!list.length)throw Error('Bitte zuerst eine Datei auswählen.');
  if(list.reduce((n,f)=>n+f.size,0)>max*1024*1024)throw Error('Maximal '+max+' MB auswählen.');
  return list;
}
function pdf(){
  view(file('.pdf',true)+'<ol id="order"></ol><label>Seiten pro Datei <input type="text" id="pages" placeholder="Alle oder z. B. 1, 3-5"></label>'+
    bar(btn('build','PDF erstellen',true))+files+'<small>Bis 50 MB. Nur Seiteninhalte. Signaturen, Formulare und Lesezeichen werden nicht erhalten.</small>');
  let list=[];
  function order(){
    resetLinks();$('order').replaceChildren();
    list.forEach((f,i)=>{
      const li=document.createElement('li');li.textContent=f.name+' ';
      if(i){const up=document.createElement('button');up.textContent='↑ Nach oben';up.onclick=()=>{[list[i-1],list[i]]=[list[i],list[i-1]];order()};li.append(up)}
      $('order').append(li);
    });
  }
  $('file').onchange=()=>{list=Array.from($('file').files);order()};
  $('pages').oninput=resetLinks;
  run('build',async current=>{
    resetLinks();getFiles(50);
    const chosen=list.slice(),spec=$('pages').value;
    const out=await PDFLib.PDFDocument.create();
    for (const f of chosen){
      const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());
      const indexes=pages(spec,src.getPageCount());
      if(out.getPageCount()+indexes.length>2000)throw Error('Maximal 2000 Seiten.');
      for(const p of await out.copyPages(src,indexes))out.addPage(p);
    }
    const data=await out.save();
    if(!current() || spec!==$('pages').value || chosen.length!==list.length || chosen.some((f,i)=>list[i]!==f))return;
    link(new Blob([data],{type:'application/pdf'}),'auszug.pdf');
    status(out.getPageCount()+' Seiten erstellt.');
  });
}
const asBlob=(canvas,type,quality)=>new Promise((resolve,reject)=>canvas.toBlob(b=>b&&b.type===type?resolve(b):reject(Error('Bildformat nicht unterstützt.')),type,quality));
function images(){
  view(file('image/png,image/jpeg,image/webp')+bar('<label>Format <select id="type"><option>webp</option><option>jpeg</option><option>png</option></select></label><label>Max. Breite <input id="width" type="number" min="1" max="8192" value="1600"></label><label>Qualität <input id="quality" type="range" min="10" max="100" value="82"></label>')+
    bar(btn('convert','Konvertieren',true))+files+'<div id="preview"></div>');
  let revision=0;
  for(const id of ['file','width','quality','type']) $(id).oninput=()=>{revision++;resetLinks();$('preview').replaceChildren();$('quality').disabled=$('type').value==='png';status()};
  run('convert',async current=>{
    const rev=revision,[f]=getFiles(25),width=Number($('width').value),ext=$('type').value;
    if(!Number.isInteger(width)||width<1||width>8192)throw Error('Breite von 1 bis 8192 wählen.');
    if(!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error('PNG, JPEG oder WebP auswählen.');
    const image=await createImageBitmap(f);
    try {
      const canvas=document.createElement('canvas');
      canvas.width=Math.min(width,image.width);canvas.height=Math.max(1,Math.round(image.height*canvas.width/image.width));
      if(canvas.width*canvas.height>24000000)throw Error('Bitte kleinere Breite wählen.');
      const ctx=canvas.getContext('2d');
      if(ext==='jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)}
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
      const blob=await asBlob(canvas,'image/'+ext,Number($('quality').value)/100);
      if(!current()||rev!==revision)return;
      resetLinks();link(blob,'bild.'+ext);
      const img=new Image();img.src=url(blob);img.alt='Vorschau';img.className='previewImg';$('preview').replaceChildren(img);
      status(canvas.width+' × '+canvas.height+' px · '+f.size+' → '+blob.size+' Bytes');
    } finally {image.close()}
  });
}
function qr(){
  view(columns(area('source','Text oder URL')+bar(btn('make','QR-Code erzeugen',true))+files,'<div id="preview"></div>'));
  $('source').oninput=()=>{resetLinks();$('preview').replaceChildren();status()};
  run('make',async current=>{
    const text=$('source').value;
    if(!text.trim()||new TextEncoder().encode(text).length>1500)throw Error('Bitte 1 bis 1500 UTF-8-Bytes eingeben.');
    qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
    const code=qrcode(0,'M');code.addData(text);code.make();
    const n=code.getModuleCount(),scale=Math.ceil(600/(n+8));
    const c=document.createElement('canvas');c.width=c.height=(n+8)*scale;
    const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    const blob=await asBlob(c,'image/png');
    if(!current()||text!==$('source').value)return;
    resetLinks();$('preview').replaceChildren(c);link(blob,'qr.png');
  });
}

function tables(){
  view(file('.xlsx,.csv')+bar(btn('read','Einlesen',true)+btn('add','Zeile hinzufügen')+btn('csv','CSV exportieren')+btn('xlsx','XLSX exportieren'))+
    '<div class="scroll"><table id="grid"></table></div>'+files+
    '<small>Bis 2 MB, 500 Zeilen, 50 Spalten und 5000 Zellen. CSV als UTF-8. Beim CSV-Export werden mögliche Formeln mit einem Apostroph entschärft.</small>');
  let cols=0,revision=0;
  function clear(){
    revision++;cols=0;resetLinks();$('grid').replaceChildren();status();
  }
  $('file').onchange=clear;
  $('grid').oninput=()=>{revision++;resetLinks()};
  function add(row){
    const y=$('grid').rows.length;
    if(y>=500||(y+1)*cols>5000)throw Error('Tabellengrenze erreicht.');
    const tr=$('grid').insertRow();
    for(let i=0;i<cols;i++){
      const input=document.createElement('input');
      input.setAttribute('aria-label','Zeile '+(y+1)+' Spalte '+(i+1));
      input.value=String(row[i]??'');
      tr.insertCell().append(input);
    }
  }
  run('read',async current=>{
    const [f]=getFiles(2);
    if(cols&&!confirm('Bearbeitete Tabelle ersetzen?'))return;
    clear();const rev=revision;
    let rows=[];
    if(/\.csv$/i.test(f.name)){
      const parsed=Papa.parse(await f.text(),{skipEmptyLines:true,preview:501});
      if(parsed.errors.some(e=>e.code!=='UndetectableDelimiter'))throw Error('CSV enthält ungültige Anführungszeichen.');
      rows=parsed.data;
    } else if(/\.xlsx$/i.test(f.name)){
      const book=new ExcelJS.Workbook();await book.xlsx.load(await f.arrayBuffer());
      const sheet=book.worksheets[0];
      if(!sheet||sheet.rowCount>500||sheet.columnCount>50||sheet.rowCount*sheet.columnCount>5000)throw Error('Blatt fehlt oder ist zu gross.');
      for(let i=1;i<=sheet.rowCount;i++){
        const row=[];
        for(let j=1;j<=sheet.columnCount;j++){
          const cell=sheet.getCell(i,j);
          row.push(cell.type===ExcelJS.ValueType.Formula?String(cell.result??''):cell.text);
        }
        rows.push(row);
      }
    } else throw Error('CSV oder XLSX auswählen.');
    if(!current()||rev!==revision)return;
    const width=Math.max(0,...rows.map(r=>r.length));
    if(!width||width>50||rows.length>500||rows.length*width>5000)throw Error('Tabelle leer oder zu gross.');
    if(rows.some(r=>r.some(v=>/[\r\n]/.test(v))))throw Error('Mehrzeilige Zellen werden nicht unterstützt.');
    cols=width;rows.forEach(add);status(rows.length+' Zeilen · '+cols+' Spalten');
  });
  run('add',()=>{if(!cols)throw Error('Zuerst eine Tabelle einlesen.');add([]);revision++;resetLinks()});
  for(const ext of ['csv','xlsx']) run(ext,async current=>{
    if(!cols)throw Error('Zuerst eine Tabelle einlesen.');
    const rev=revision;
    const rows=Array.from($('grid').rows,r=>Array.from(r.cells,c=>c.firstChild.value));
    let blob;
    if(ext==='csv'){
      const text=Papa.unparse(rows,{delimiter:';',escapeFormulae:/^\s*[=+\-@\t\r]/});
      blob=new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'});
    } else {
      const book=new ExcelJS.Workbook();book.addWorksheet('Daten').addRows(rows);
      blob=new Blob([await book.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    }
    if(!current()||rev!==revision)return;
    resetLinks();link(blob,'tabelle.'+ext);
  });
}
tools.forEach(([id,name,title,hint,path],index)=>{
  const b=document.createElement('button');
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+name;
  b.onclick=()=>{if(index!==active){location.hash=id;render(index)}};
  document.querySelector('nav').append(b);
});
function route(){
  let index=tools.findIndex(t=>t[0]===location.hash.slice(1));
  if(index<0)index=0;
  if(index!==active)render(index);
}
window.onhashchange=route;
$('reset').onclick=()=>render(active);
route();

