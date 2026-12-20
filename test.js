const {diffLines}=require('./diff.js');const assert=require('assert');
let r=diffLines('a\nb\nc','a\nx\nc\nd');assert.strictEqual(r.added,2);assert.strictEqual(r.removed,1);
r=diffLines('same','same');assert.strictEqual(r.added+r.removed,0);
r=diffLines('','new');assert.strictEqual(r.added,1);assert.strictEqual(r.removed,1);
console.log('3 tests pass');
