import test from 'node:test';import assert from 'node:assert/strict';import {flightPoint,smoothstep} from '../src/camera-path.js';
test('flight endpoints',()=>{assert.deepEqual(flightPoint([0,0,0],[2,3,4],0,2),[0,0,0]);assert.deepEqual(flightPoint([0,0,0],[2,3,4],1,0),[2,3,4]);});
test('cinematic midpoint',()=>assert.deepEqual(flightPoint([0,0,0],[2,0,4],.5,2),[1,2,2]));
test('clamped easing',()=>{assert.equal(smoothstep(-1),0);assert.equal(smoothstep(2),1);});
