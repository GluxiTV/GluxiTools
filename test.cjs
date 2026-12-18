'use strict';
const assert=require('node:assert/strict');
const {clean,pages,compareLines,password,formatJSON}=require('./core.js');
const cases=[
  ['', {}, ''],
  ['  \r\n\t', {}, ''],
  ['  Bern \r\nBasel\rBern', {unique:true}, 'Bern\nBasel'],
  ['Bern\nbern', {unique:true}, 'Bern\nbern'],
  ['ZÜRICH\nZürich', {unique:true,fold:true}, 'ZÜRICH'],
  ['Zug 10\nZug 2\nBasel', {sort:true}, 'Basel\nZug 2\nZug 10'],
  ['A  B\nA  B', {fold:true}, 'A  B\nA  B'],
  [' Bern  \nZürich\n\nBern\nBasel\nbasel', {unique:true,fold:true,sort:true}, 'Basel\nBern\nZürich']
];
for(const [input,options,expected] of cases)assert.equal(clean(input,options).text,expected);
assert.deepEqual(pages('3,1-2',3),[2,0,1]);
assert.deepEqual(pages('',2),[0,1]);
for(const v of ['0','3-1','1-4','test'])assert.throws(()=>pages(v,3));
assert.deepEqual(compareLines('a\nc','a\nb\nc'),[[' ','a'],['+','b'],[' ','c']]);
assert.deepEqual(compareLines('a',''),[['-','a']]);
assert.throws(()=>password(15,true));
assert.match(password(128,false),/^[a-zA-Z0-9]{128}$/);
assert.equal(password(24,true).length,24);
assert.throws(()=>formatJSON('{',false));
const sample='{"a":[1,{},null,"a \\"b\\""],"b":9007199254740993}';
assert.equal(formatJSON(formatJSON(sample,false),true),sample);
console.log('Core checks passed');
