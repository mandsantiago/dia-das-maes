import { test } from 'node:test';
import assert from 'node:assert/strict';
import { diaDasMaes, proximoDiaDasMaes } from './datas.mjs';

const iso = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

test('2º domingo de maio', () => {
  assert.equal(iso(diaDasMaes(2026)), '2026-5-10');
  assert.equal(iso(diaDasMaes(2027)), '2027-5-9');
  assert.equal(iso(diaDasMaes(2028)), '2028-5-14');
  assert.equal(iso(diaDasMaes(2033)), '2033-5-8'); // 1º de maio cai num domingo
});

test('próximo Dia das Mães', () => {
  assert.equal(iso(proximoDiaDasMaes(new Date(2026, 11, 3))), '2027-5-9');
  assert.equal(iso(proximoDiaDasMaes(new Date(2027, 4, 9, 15))), '2027-5-9');
  assert.equal(iso(proximoDiaDasMaes(new Date(2027, 4, 10))), '2028-5-14');
});
