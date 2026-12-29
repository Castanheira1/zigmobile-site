import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const caminho = new URL('../verificar/ZIG-LIMP-20261229-BE4A1387/index.html', import.meta.url);
test('a página de verificação do documento ZIG-LIMP-20261229-BE4A1387 existe, é noindex e mostra código e hash', () => {
  assert.ok(existsSync(caminho), 'página de verificação do documento ausente');
  const html = readFileSync(caminho, 'utf8');
  assert.match(html, /<meta name="robots" content="noindex">/, 'página de verificação deve ser noindex');
  assert.ok(html.includes('ZIG-LIMP-20261229-BE4A1387'), 'código do documento ausente na página');
  assert.ok(html.includes('58f37f0768809b3088913687c5bf083d477c1a0b511c8c3de0e70160d75ca816'), 'hash SHA-256 do documento ausente na página');
});
