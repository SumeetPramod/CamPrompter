// Run: node test.js
require('./match.js');
const assert = require('assert');
const { normalizeWord, findPosition } = globalThis;

const words = (s) => s.split(/\s+/).map(normalizeWord).filter(Boolean);
const script = words('The quick brown fox jumps over the lazy dog.');

assert.strictEqual(normalizeWord('Fox,'), 'fox');
assert.strictEqual(normalizeWord("Don't"), 'dont');
assert.strictEqual(normalizeWord('—'), '');

assert.strictEqual(findPosition(script, words('the quick brown'), 0), 3, 'exact match');
assert.strictEqual(findPosition(script, words('brown fox jumps'), 3), 5, 'keeps following');
assert.strictEqual(findPosition(script, words('jumps over the'), 0), 7, 'skipped words');
assert.strictEqual(findPosition(script, words('um so basically'), 3), 3, 'ad-lib does not move');
assert.strictEqual(findPosition(script, words('the quick brown'), 7), 7, 'never jumps backwards');
assert.strictEqual(findPosition(script, words('THE QUICK, BROWN!'), 0), 3, 'case and punctuation');
assert.strictEqual(findPosition(script, [], 4), 4, 'nothing heard');
assert.strictEqual(findPosition(script, words('xyz lazy'), 6), 8, 'single word near cursor');
assert.strictEqual(findPosition(script, words('xyz dog'), 0), 0, 'single word too far ahead');
assert.strictEqual(findPosition(script, words('xyz the'), 5), 5, 'short single word ignored');

const repeat = words('we will win we will win again');
assert.strictEqual(findPosition(repeat, words('we will win'), 0), 3, 'nearest repeat');
assert.strictEqual(findPosition(repeat, words('we will win'), 3), 3, 'interim repeat holds');
assert.strictEqual(findPosition(repeat, words('will win again'), 3), 7, 'moves on with next word');

console.log('all matcher checks pass');
