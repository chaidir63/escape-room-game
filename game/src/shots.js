import {act,advanceRoom} from './world.js';
export function waitRoom(g,seconds){for(let n=0;n<Math.round(seconds*60);n++)advanceRoom(g,1/60);}
export function tideTo(g,target){while(Math.abs(g.tide.target-target)>.011){act(g,'wheel',g.tide.target<target?1:-1);}waitRoom(g,3);}
/** All scenes replay ordinary actions; counters and grades come from those actions. */
export function stageShot(name,g){waitRoom(g,5);act(g,'note');waitRoom(g,2);act(g,'panel');for(const digit of g.variant.code.slice(0,2)){act(g,'digit',digit);waitRoom(g,.4);}if(name==='keypad')return;for(const digit of g.variant.code.slice(2)){act(g,'digit',digit);waitRoom(g,.4);}act(g,'confirm');waitRoom(g,4);if(name==='cover')return;tideTo(g,.88);waitRoom(g,2);if(name==='float'){act(g,'crate');return;}act(g,'crate');act(g,'crate');tideTo(g,.50);act(g,'key');act(g,'door');act(g,'door');tideTo(g,g.variant.bandCenter);act(g,'door');}
