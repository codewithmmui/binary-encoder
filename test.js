const assert = require('node:assert');
const { transform } = require('./index');
assert.strictEqual(String(transform('A')), '01000001');
console.log('test passed');
