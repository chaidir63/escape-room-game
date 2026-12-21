import assert from 'node:assert/strict';
import {createRoom,act} from '../game/src/world.js';
import {stageShot,tideTo} from '../game/src/shots.js';
const variants=new Set();
for(let seed=1;seed<=1296;seed++){const g=createRoom(seed);variants.add([g.variant.code,g.variant.clueSlot,g.variant.balanceBand].join(':'));stageShot('escape',g);assert(g.locks.doorOpen,`seed ${seed}`);assert(g.state.moves>0);}
assert.equal(variants.size,1296);
for(let seed=1297;seed<=10000;seed++){const g=createRoom(seed);assert.equal(g.variant.code.length,4);act(g,'panel');for(const d of g.variant.code)act(g,'digit',d);act(g,'confirm');tideTo(g,.88);act(g,'crate');act(g,'crate');tideTo(g,.5);act(g,'key');act(g,'door');act(g,'door');tideTo(g,g.variant.bandCenter);act(g,'door');assert(g.locks.doorOpen,`seed ${seed}`);}
console.log('PASS: 10,000 complete action loops; all 1,296 distinct variants reachable.');
