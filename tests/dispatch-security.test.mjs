import test from 'node:test';
import assert from 'node:assert/strict';
import {run,operations} from '../engine/core.mjs';
import samples from '../examples/samples.mjs';
import {spawnSync} from 'node:child_process';

test('explicit dispatch preserves every supported operation and report',()=>{
 assert.deepEqual(Object.keys(operations).sort(),Object.keys(samples).sort());
 for(const [name,input] of Object.entries(samples)) {
  const result=run(name,input);
  assert.equal(result.operation,name);
  assert.deepEqual(result,operations[name](input));
 }
 assert.ok(Object.isFrozen(operations));
});
test('dispatch rejects inherited, unknown and non-string operation names',()=>{
 for(const name of ['constructor','__proto__','prototype','toString','valueOf','hasOwnProperty','__defineGetter__','ALIGNMENT','alignment ','',null,undefined,0,true,[],{},Symbol('alignment')]){
  assert.throws(()=>run(name,{}),{message:'Unknown operation'});
 }
});
test('dispatch never coerces an operation object',()=>{
 let coerced=false;
 const name={toString(){coerced=true;return 'alignment'}};
 assert.throws(()=>run(name,samples.alignment),{message:'Unknown operation'});
 assert.equal(coerced,false);
});
test('invalid input rejected for every supported operation',()=>{
 for(const name of Object.keys(samples))for(const input of [null,[],1,'{}'])assert.throws(()=>run(name,input),{message:'Input must be an object'});
});
test('CLI rejects unknown operation names without producing a report',()=>{
 const r=spawnSync(process.execPath,['cli.mjs','constructor'],{input:'{}',encoding:'utf8'});
 assert.equal(r.status,1);assert.equal(r.stdout,'');assert.match(r.stderr,/Unknown operation/);
});
