import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('a landing carrega o script de demonstração existente',()=>{
  const local=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(x=>x[1].split('?')[0]);
  assert.ok(local.includes('demos.js'),'script de demonstração ausente na entrada');
  assert.ok(existsSync(new URL('../demos.js',import.meta.url)),'arquivo da demonstração ausente');
});
