import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateInput} from './validation.mjs';

test('normalizes valid local render input',()=>{
  assert.deepEqual(validateInput({title:' 제목 ',seconds:3}),{title:'제목',subtitle:'',seconds:3});
});
test('rejects invalid inputs',()=>{
  for(const v of [null,[],{}, {title:''},{title:'a',seconds:31},{title:'a',seconds:1.5},{title:'a',subtitle:4}]) {
    assert.throws(()=>validateInput(v));
  }
});
