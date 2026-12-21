import {inBalanceBand} from './tide.js';
import {grade} from './world.js';
const WHITE='#eaf1e8',GOLD='#ffe0a0',MUTED='#9db6ae',GREEN='#9ce0a1';
function text(c,s,x,y,size,color=WHITE,align='left'){c.font=`700 ${size}px system-ui`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)}
export function drawHud(c,g){
 const {state:s,inventory:i,locks:l,step,entry,modal,variant:v,feedback:f}=g;
 const labels=['1  Read the gauge','2  Keypad code','3  Flood & float the crate','4  Balance the tide','5  Crank the door'];
 // A compact five-step checklist sits in the waterline footer, clear of room props.
 const short=['READ GAUGE','KEYPAD CODE','FLOAT CRATE','BALANCE TIDE','CRANK DOOR'];
 short.forEach((line,n)=>{const x=18+n*248;const done=[i.note,l.keypad,l.crate,inBalanceBand(g.tide,v)&&l.crankFit,l.doorOpen][n];const active=n===step;c.fillStyle=active?'#315447':'#102a2c';c.fillRect(x,535,238,48);text(c,done?'✓  '+line:(n+1)+'  '+line,x+12,559,19,done?GREEN:active?GOLD:WHITE)});
 c.fillStyle='#102a2c';c.fillRect(12,628,1256,82);text(c,'INVENTORY',24,646,18,MUTED);
 const items=[['note','GAUGE NOTE','▤'],['key','BRASS KEY','⚿'],['crank','CRANK','✣'],['lantern','LANTERN','◉']];
 items.forEach(([id,name,icon],n)=>{const x=150+n*190;const owned=Boolean(i[id]);c.fillStyle=i.selected===id?'#466852':'#19383a';c.fillRect(x,639,180,55);c.strokeStyle=i.selected===id?GOLD:'#385557';c.lineWidth=i.selected===id?3:1;c.strokeRect(x,639,180,55);text(c,owned?icon:'○',x+22,666,i.selected===id?33:25,owned?GOLD:'#506765');text(c,name,x+45,666,i.selected===id?20:19,owned?WHITE:'#81908c');});
 text(c,'N NEW SEED  •  H HINT  •  M REDUCE MOTION',1250,699,17,MUTED,'right');
 // always-visible, honest combinatorial strip
 c.fillStyle='#173638';c.fillRect(0,584,1280,40);text(c,'12 DIAL CODES  ×  9 CLUE SLOTS  ×  12 TIDE BANDS  =  1,296 ESCAPES',640,604,20,GOLD,'center');
 if(s.keypadOpen){c.fillStyle='#173638';c.fillRect(416,112,448,420);c.strokeStyle=GOLD;c.lineWidth=4;c.strokeRect(416,112,448,420);text(c,'LOCK 1  •  KEYPAD',640,145,27,GOLD,'center');text(c,'Read four brass markers from top to bottom',640,174,19,WHITE,'center');c.fillStyle='#071719';c.fillRect(532,192,216,52);text(c,entry.padEnd(4,'_').split('').join('  '),640,218,34,GOLD,'center');for(let n=1;n<=9;n++){let col=(n-1)%3,row=Math.floor((n-1)/3),x=478+col*108,y=254+row*52;c.fillStyle='#34524d';c.fillRect(x,y,88,42);text(c,String(n),x+44,y+21,26,WHITE,'center');}c.fillStyle='#34524d';c.fillRect(586,412,88,42);text(c,'0',630,433,26,WHITE,'center');c.fillStyle='#6a3c38';c.fillRect(478,466,126,44);c.fillStyle='#36553f';c.fillRect(676,466,126,44);text(c,'CLEAR',541,488,19,WHITE,'center');text(c,'ENTER ↵',739,488,20,GREEN,'center');}
 if(f.hint){c.fillStyle='#314a3a';c.fillRect(370,489,860,40);text(c,f.hint,800,509,19,GOLD,'center');}
 if(f.toast&&!l.doorOpen){c.fillStyle=f.error?'#712f2a':'#264d3e';c.fillRect(340,82,890,48);text(c,f.toast,785,106,19,f.error?'#ffe0d0':GOLD,'center');}
 if(f.pickup){const p=f.pickup,u=1-p.life,x=p.x+((({note:260,key:450,crank:640,lantern:830})[p.item]??782)-p.x)*u,y=p.y+(666-p.y)*u;c.save();c.globalAlpha=p.life;text(c,{note:'▤',key:'⚿',crank:'✣'}[p.item]??'◉',x,y,40,GOLD,'center');c.restore();}
 if(l.doorOpen){c.fillStyle='rgba(2,9,10,.74)';c.fillRect(248,198,610,256);c.fillStyle='#183638';c.fillRect(270,216,574,220);c.strokeStyle=GOLD;c.lineWidth=5;c.strokeRect(270,216,574,220);text(c,'ESCAPED',557,250,38,GOLD,'center');text(c,'THE TIDE GIVES WAY',557,291,24,WHITE,'center');text(c,`TIME  ${s.elapsed.toFixed(1)}s`,557,333,22,WHITE,'center');text(c,`MOVES  ${s.moves}     GRADE  ${grade(g)}`,557,369,22,GREEN,'center');text(c,'CLICK / R REPLAY   •   N NEW SEED',557,408,19,WHITE,'center');}
}
export function getNextStep(g){if(!g.inventory.note)return 0;if(!g.locks.keypad)return 1;if(!g.locks.crate)return 2;if(!g.locks.doorKey)return 3;if(!g.locks.doorOpen)return 4;return 4;}
