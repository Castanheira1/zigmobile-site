import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('preserva links compartilháveis das páginas de produto',()=>{
  for(const id of ['zig-clean','zig-electron','zig-actives','vap','contato']){
    assert.equal([...html.matchAll(new RegExp('\\bid="'+id+'"','g'))].length,1,'âncora ausente ou duplicada: '+id);
  }
});
