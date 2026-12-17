const assert=require('node:assert/strict'), {study}=require('./model.js');
assert.deepEqual(study(0,'CA',365000,5,2),{value:1,joint:2,gapDays:1,unfunded:365000,prefundCost:123,bridgeCost:123});
assert.equal(study(0,'US',365000,5,2).unfunded,0);
assert.equal(study(1,'US',365000,5,2).unfunded,365000);
assert.equal(study(1,'CA',365000,5,2).unfunded,0);
assert.equal(study(2,'US',365000,5,2).joint,1);
assert.equal(study(1,'US',730000,5,2).prefundCost,246);
assert.equal(study(1,'US',365000,10,0).bridgeCost,100);
console.log('7 deterministic fixture assertions passed');
