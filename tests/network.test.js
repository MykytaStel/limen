import test from 'node:test';
import assert from 'node:assert/strict';
import {links,neighbors,signalPhase,searchProjects,readDiscoveries,discover} from '../src/network.js';
test('links are valid and unique',()=>{assert.equal(new Set(links.map(([a,b])=>[a,b].sort().join(':'))).size,links.length);assert.ok(links.every(([a,b])=>a!==b&&a>=0&&b>=0&&a<11&&b<11));});
test('neighbors are symmetric',()=>{for(const [a,b] of links){assert.ok(neighbors(a).includes(b));assert.ok(neighbors(b).includes(a));}});
test('phase is bounded',()=>{for(let t=-10;t<100;t++)assert.ok(signalPhase(t,3)>=0&&signalPhase(t,3)<1);});
test('search is case insensitive',()=>assert.deepEqual(searchProjects([['NEXUS','Systems'],['SOVA','Research']],' nexus '),[0]));
test('discovery survives storage',()=>{let value;const storage={getItem:()=>value,setItem:(_,v)=>value=v};const set=readDiscoveries(storage);discover(storage,set,3);discover(storage,set,3);assert.deepEqual([...readDiscoveries(storage)],[3]);});
test('corrupt storage is ignored',()=>assert.equal(readDiscoveries({getItem:()=>'{'}).size,0));
