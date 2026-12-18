const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const clean = vm.runInNewContext(script.split('const el =')[0] + 'clean');
const cases = [
  ['', {}, ''],
  ['  \r\n\t', {}, ''],
  ['  Bern \r\nBasel\rBern', {unique:true}, 'Bern\nBasel'],
  ['Bern\nbern', {unique:true}, 'Bern\nbern'],
  ['ZÜRICH\nZürich', {unique:true,fold:true}, 'ZÜRICH'],
  ['Zug 10\nZug 2\nBasel', {sort:true}, 'Basel\nZug 2\nZug 10'],
  ['A  B\nA  B', {fold:true}, 'A  B\nA  B'],
  [' Bern  \nZürich\n\nBern\nBasel\nbasel', {unique:true,fold:true,sort:true}, 'Basel\nBern\nZürich']
];
for (const [input,options,expected] of cases) {
  const result = clean(input, options);
  assert.equal(result.text, expected);
  assert.equal(result.output, expected ? expected.split('\n').length : 0);
}
console.log(cases.length + ' Tests bestanden');

const elements = {};
for (const match of html.matchAll(/id="([^"]+)"/g)) {
  elements[match[1]] = {value:'', checked:false, focus() {}};
}
let refresh;
const document = {
  getElementById: id => elements[id],
  addEventListener(event, callback) {
    if (event === 'input') refresh = callback;
  }
};
elements.unique.checked = true;
vm.runInNewContext(script, { document });
assert.equal(elements.save.disabled, true);
elements.example.onclick();
assert.equal(elements.result.value, 'Bern\nZürich\nBasel\nbasel');
elements.fold.checked = elements.sort.checked = true;
refresh();
assert.equal(elements.result.value, 'Basel\nBern\nZürich');
assert.equal(elements.copy.disabled, false);
elements.clear.onclick();
assert.equal(elements.result.value, '');
assert.equal(elements.copy.disabled, true);
console.log('Beispiel, Optionen und Leeren mit simulierten Seitenelementen geprüft');
