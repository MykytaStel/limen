import test from 'node:test';import assert from 'node:assert/strict';import {fft,seededRandom,median} from '../src/lab-fft.js';import {signal,spectrum} from '../src/lab-math.js';
test('FFT agrees with reference DFT',()=>{const a=signal(7,.3),b=fft(a),c=spectrum(a);assert.ok(b.every((v,i)=>Math.abs(v-c[i])<1e-9));});
test('FFT rejects non-power-of-two input',()=>assert.throws(()=>fft([1,2,3]),RangeError));
test('seeded reproducibility',()=>{const a=seededRandom(42),b=seededRandom(42);assert.deepEqual(Array.from({length:20},a),Array.from({length:20},b));});
test('median',()=>{assert.equal(median([9,1,3,5]),4);assert.equal(median([9,1,3]),3);});
