import test from 'node:test';import assert from 'node:assert/strict';import {createAgents,stepAgents} from '../src/emergence.js';import {atlasNodes} from '../src/atlas.js';
test('deterministic agents',()=>assert.deepEqual(createAgents(42),createAgents(42)));
test('bounded agents',()=>{let a=createAgents(42);for(let i=0;i<100;i++)a=stepAgents(a);assert.ok(a.every(p=>Math.abs(p.x)<=1&&Math.abs(p.y)<=1&&Math.hypot(p.vx,p.vy)<=.02500001));});
test('atlas technology search',()=>assert.equal(atlasNodes([['KHVYLIA','Systems']],'rust').length,1));
