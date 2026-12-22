import test from 'node:test'; import assert from 'node:assert/strict'; import estimate, { fits, truncate, chunk } from '../index.js';
test('empty', () => assert.equal(estimate(''), 0));
test('english sane', () => { const n = estimate('The quick brown fox jumps over the lazy dog.'); assert.ok(n >= 8 && n <= 14, n); });
test('cjk heavier', () => assert.ok(estimate('你好世界你好世界') >= 8));
test('fits', () => assert.equal(fits('hello world', 100), true));
test('truncate', () => { const t = 'word '.repeat(500); const r = truncate(t, 50); assert.ok(estimate(r) <= 50); assert.ok(r.endsWith('…')); });
test('truncate from start', () => assert.ok(truncate('a '.repeat(300), 20, { from: 'start' }).startsWith('…')));
test('chunk', () => { const t = Array(20).fill('para '.repeat(40)).join('\n\n'); const c = chunk(t, 150); assert.ok(c.length > 1); assert.ok(c.every((x) => estimate(x) <= 150)); });
