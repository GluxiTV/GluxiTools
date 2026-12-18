'use strict';
function clean(text, options) {
  const lines = text ? text.split(/\r\n?|\n/) : [];
  const seen = new Set();
  const items = [];
  for (const raw of lines) {
    const item = raw.trim();
    if (!item) continue;
    const key = options.fold ? item.toLocaleLowerCase('de-CH') : item;
    if (options.unique && seen.has(key)) continue;
    seen.add(key);
    items.push(item);
  }
  if (options.sort) items.sort(new Intl.Collator('de-CH', {numeric:true}).compare);
  return {input:lines.length, output:items.length, text:items.join('\n')};
}

function pages(spec, total) {
  if (!spec.trim()) return Array.from({length:total}, (_, i) => i);
  const out = [];
  for (const part of spec.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw Error('Seiten als 1, 3-5 eingeben.');
    const a = Number(match[1]), b = Number(match[2] || a);
    if (a < 1 || b < a || b > total || out.length + b - a >= 2000)
      throw Error('Ungültiger Seitenbereich. Maximal 2000 Seiten.');
    for (let i = a; i <= b; i++) out.push(i-1);
  }
  return out;
}

// A bounded longest-common-subsequence table keeps inserted lines aligned.
function compareLines(left, right) {
  const a = left ? left.split('\n') : [], b = right ? right.split('\n') : [];
  if (Math.max(a.length,b.length)>1500) throw Error('Maximal 1500 Zeilen pro Text.');
  const dp = Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for (let i=a.length-1;i>=0;i--) for (let j=b.length-1;j>=0;j--)
    dp[i][j]=a[i]===b[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  const rows=[];
  let i=0,j=0;
  while (i<a.length || j<b.length) {
    if (i<a.length && j<b.length && a[i]===b[j]) { rows.push([' ',a[i++]]); j++; }
    else if (i<a.length && (j===b.length || dp[i+1][j]>=dp[i][j+1])) rows.push(['-',a[i++]]);
    else rows.push(['+',b[j++]]);
  }
  return rows;
}

function password(n, symbols) {
  if (!Number.isInteger(n) || n<16 || n>128) throw Error('Länge von 16 bis 128 wählen.');
  const chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'+(symbols?'!#%&()*+,-./:;=?@[]^_{}~':'');
  const limit=256-256%chars.length;
  let result='';
  while (result.length<n) {
    for (const byte of crypto.getRandomValues(new Uint8Array(n))) {
      if (byte<limit) result+=chars[byte%chars.length];
      if (result.length===n) break;
    }
  }
  return result;
}

// Format validated JSON without changing literal values or large integers.
function formatJSON(text, compact) {
  JSON.parse(text);
  let out='', quoted=false, escaped=false, depth=0, last='';
  const newline=()=>compact?'':'\n'+'  '.repeat(depth);
  for (const c of text) {
    if (quoted) {
      out+=c;
      if (escaped) escaped=false;
      else if (c==='\\') escaped=true;
      else if (c==='"') quoted=false;
      continue;
    }
    if (/\s/.test(c)) continue;
    if (c==='}' || c===']') {
      depth--;
      if (last!=='[' && last!=='{') out+=newline();
    } else if (last==='[' || last==='{' || last===',') out+=newline();
    if ((c==='[' || c==='{') && ++depth>100) throw Error('JSON ist zu tief verschachtelt.');
    if (c==='"') quoted=true;
    out+=c===':' && !compact?': ':c;
    last=c;
    if (out.length>5000000) throw Error('Ausgabe zu gross.');
  }
  return out;
}
if (typeof module!=='undefined') module.exports={clean,pages,compareLines,password,formatJSON};
