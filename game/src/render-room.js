import { gaugeMarkers } from './clues.js';
import { crateOnShelf } from './tide.js';
const C={ink:'#08171a',stone:'#183337',stone2:'#224347',edge:'#42605a',brass:'#d1a45d',gold:'#ffe0a0',water:'#167989',foam:'#77d5ce',amber:'#ffc46f',white:'#e9f1e7',red:'#e36b5f',green:'#9ce0a1'};
function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function label(c,s,x,y,size=20,color=C.white,align='left'){c.font=`700 ${size}px system-ui`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)}
function panel(c,x,y,w,h){box(c,x,y,w,h,'#0d2225');c.strokeStyle=C.edge;c.lineWidth=4;c.strokeRect(x,y,w,h)}
function drawWheel(c,x,y,angle){
 c.save();c.translate(x,y);c.rotate(angle);
 c.fillStyle='rgba(0,0,0,.36)';c.beginPath();c.arc(4,7,76,0,Math.PI*2);c.fill();
 c.strokeStyle='#7d6845';c.lineWidth=20;c.beginPath();c.arc(0,0,65,0,Math.PI*2);c.stroke();
 c.strokeStyle=C.gold;c.lineWidth=8;c.beginPath();c.arc(0,0,65,0,Math.PI*2);c.stroke();
 c.strokeStyle='#b58b4c';c.lineWidth=10;for(let n=0;n<6;n++){const a=n*Math.PI/3;c.beginPath();c.moveTo(Math.cos(a)*16,Math.sin(a)*16);c.lineTo(Math.cos(a)*57,Math.sin(a)*57);c.stroke();}
 for(let n=0;n<6;n++){const a=n*Math.PI/3;c.fillStyle='#594a34';c.beginPath();c.arc(Math.cos(a)*68,Math.sin(a)*68,8,0,Math.PI*2);c.fill();c.fillStyle=C.brass;c.beginPath();c.arc(Math.cos(a)*68,Math.sin(a)*68,5,0,Math.PI*2);c.fill();}
 c.fillStyle='#735b39';c.beginPath();c.arc(0,0,25,0,Math.PI*2);c.fill();c.fillStyle=C.gold;c.beginPath();c.arc(0,0,17,0,Math.PI*2);c.fill();
 c.fillStyle='#57442a';c.beginPath();c.roundRect(-7,-98,14,33,5);c.fill();c.fillStyle=C.brass;c.beginPath();c.arc(0,-91,8,0,Math.PI*2);c.fill();
 c.restore();
}
function drawKey(c,x,y){
 const glow=c.createRadialGradient(x,y,3,x,y,62);glow.addColorStop(0,'rgba(255,220,132,.82)');glow.addColorStop(.52,'rgba(255,196,111,.3)');glow.addColorStop(1,'rgba(255,196,111,0)');box(c,x-62,y-62,124,124,glow);
 c.save();c.shadowColor=C.gold;c.shadowBlur=24;c.fillStyle=C.gold;c.strokeStyle='#714c1e';c.lineWidth=5;
 c.beginPath();c.arc(x-25,y,23,0,Math.PI*2);c.fill();c.stroke();c.fillStyle='#132d30';c.beginPath();c.arc(x-25,y,11,0,Math.PI*2);c.fill();
 box(c,x-6,y-8,78,16,C.gold);c.strokeStyle='#714c1e';c.lineWidth=3;c.strokeRect(x-6,y-8,78,16);
 box(c,x+29,y+5,10,21,C.brass);box(c,x+53,y+5,10,21,C.brass);
 c.restore();
}
function drawCrate(c,y,opened,hasCrank){
 const x=724,w=116,h=75;
 // Heavy iron tub, bright rim and visible inside when the lid has been lifted.
 box(c,x,y,w,h,'#263c3e');box(c,x+9,y+13,w-18,h-21,opened?'#101c1d':'#34484a');
 c.strokeStyle='#85918b';c.lineWidth=4;c.strokeRect(x,y,w,h);c.strokeStyle=C.brass;c.lineWidth=6;c.strokeRect(x+2,y+2,w-4,10);
 for(let dx=13;dx<w;dx+=27){box(c,x+dx,y+14,5,h-19,'#708079');}
 if(opened){
  c.strokeStyle='#89948a';c.lineWidth=5;c.beginPath();c.moveTo(x+8,y+3);c.lineTo(x+21,y-25);c.lineTo(x+w-15,y-25);c.lineTo(x+w-7,y+3);c.stroke();
  if(hasCrank){c.strokeStyle=C.gold;c.lineWidth=9;c.beginPath();c.moveTo(x+43,y+38);c.lineTo(x+75,y+38);c.lineTo(x+75,y+18);c.stroke();c.fillStyle=C.gold;c.beginPath();c.arc(x+43,y+38,9,0,Math.PI*2);c.fill();}
 }
}
function drawDoorLocks(c,g){
 const {locks:l,inventory:i}=g;
 const states=[l.keypad,l.doorKey,l.crankFit||l.doorOpen],xs=[1008,1073,1138],names=['KEYPAD','KEY','CRANK'];
 states.forEach((done,n)=>{
  const color=done?C.green:C.brass,x=xs[n],y=337;c.strokeStyle=done?C.green:'#9d7940';c.fillStyle=done?'#376447':'#755b35';c.lineWidth=7;
  if(n===0){c.beginPath();c.arc(x,y-10,19,Math.PI,Math.PI*2);c.stroke();c.fillRect(x-24,y-10,48,43);c.fillStyle=done?'#1c3828':'#17282a';c.beginPath();c.arc(x,y+8,6,0,Math.PI*2);c.fill();box(c,x-3,y+9,6,12,color);}
  else if(n===1){c.beginPath();c.arc(x,y,26,0,Math.PI*2);c.fill();c.stroke();c.fillStyle=done?'#1c3828':'#17282a';c.beginPath();c.arc(x,y-5,7,0,Math.PI*2);c.fill();box(c,x-4,y+1,8,17,color);}
  else {c.beginPath();c.arc(x,y,27,0,Math.PI*2);c.stroke();for(let k=0;k<4;k++){const a=k*Math.PI/2;c.beginPath();c.moveTo(x+Math.cos(a)*8,y+Math.sin(a)*8);c.lineTo(x+Math.cos(a)*21,y+Math.sin(a)*21);c.stroke();}c.fillStyle=color;c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fill();}
  label(c,names[n],x,405,17,done?C.green:C.white,'center');
 });
}
function drawOpenDoor(c){
 // Radial spill falls into the room; the black aperture and swung leaf make the open state legible.
 const spill=c.createRadialGradient(1070,365,8,1070,365,245);spill.addColorStop(0,'rgba(255,244,188,.82)');spill.addColorStop(.35,'rgba(255,202,105,.28)');spill.addColorStop(1,'rgba(255,202,105,0)');box(c,820,205,410,335,spill);
 box(c,953,190,243,349,'#6a5a40');box(c,970,207,208,315,'#061114');
 const light=c.createLinearGradient(978,0,1112,0);light.addColorStop(0,'#fff1b1');light.addColorStop(.65,'#ffe3a0');light.addColorStop(1,'#8a7047');box(c,978,211,139,307,light);
 // Perspective floor boards beyond the threshold.
 c.strokeStyle='rgba(91,70,37,.65)';c.lineWidth=3;for(let y=245;y<518;y+=44){c.beginPath();c.moveTo(980,y);c.lineTo(1116,y);c.stroke();}
 // Door leaf swung toward the right jamb, leaving a wide illuminated opening.
 c.fillStyle='#293e3d';c.strokeStyle='#809087';c.lineWidth=5;c.beginPath();c.moveTo(1115,211);c.lineTo(1168,230);c.lineTo(1168,495);c.lineTo(1115,518);c.closePath();c.fill();c.stroke();
 for(let y=246;y<490;y+=43){c.strokeStyle='#64736d';c.lineWidth=3;c.beginPath();c.moveTo(1124,y);c.lineTo(1159,y+4);c.stroke();}
 c.fillStyle=C.gold;c.beginPath();c.arc(1144,363,7,0,Math.PI*2);c.fill();
 box(c,948,190,11,350,'#a78a58');box(c,1190,190,10,350,'#a78a58');box(c,948,190,252,13,'#c1a16a');box(c,948,529,252,11,'#b38d51');
}
export function drawRoom(c,g){
 const {state:s,variant:v,tide:t,locks:l,inventory:i,feedback}=g;
 box(c,0,0,1280,720,'#07171a');box(c,34,82,1212,510,'#13292c');box(c,48,96,1184,486,'#1b3739');
 // Uneven masonry courses and small chipped highlights give the chamber a hand-built surface.
 c.strokeStyle='#315052';c.lineWidth=2;for(let y=108;y<580;y+=48){c.beginPath();c.moveTo(50,y);c.lineTo(1230,y);c.stroke();for(let x=70+(y%96?0:62);x<1230;x+=124){c.beginPath();c.moveTo(x,y-46);c.lineTo(x,y);c.stroke();}}
 const stoneShades=['#244246','#28484a','#132e31','#355254'];for(let n=0;n<96;n++){const x=58+(n*83)%1155,y=105+(n*47)%408,w=3+(n%5)*2;box(c,x,y,w,2,stoneShades[n%stoneShades.length]);}
 // Riveted pressure pipe follows the ceiling and turns down the far wall.
 box(c,57,91,1163,13,'#304b4c');box(c,57,89,1163,4,'#778274');box(c,57,103,1163,4,'#102326');box(c,1207,91,13,438,'#304b4c');box(c,1207,91,4,438,'#778274');
 for(let x=78;x<1200;x+=82){c.fillStyle=C.brass;c.beginPath();c.arc(x,97,4,0,Math.PI*2);c.fill();c.fillStyle='#594a34';c.beginPath();c.arc(x-1,96,1.5,0,Math.PI*2);c.fill();}
 for(let y=121;y<530;y+=62){c.fillStyle=C.brass;c.beginPath();c.arc(1213,y,4,0,Math.PI*2);c.fill();}
 // Porthole, sea light and a real hanging cage lantern.
 c.fillStyle='#091b1f';c.beginPath();c.arc(1111,161,59,0,Math.PI*2);c.fill();c.strokeStyle=C.brass;c.lineWidth=10;c.stroke();c.fillStyle='#287987';c.beginPath();c.arc(1111,161,49,0,Math.PI*2);c.fill();c.fillStyle='#9bd4d1';c.beginPath();c.arc(1094,145,18,0,Math.PI*2);c.fill();
 const lanternGlow=c.createRadialGradient(890,178,4,890,178,116);lanternGlow.addColorStop(0,'rgba(255,192,83,.55)');lanternGlow.addColorStop(1,'rgba(255,192,83,0)');box(c,774,62,232,232,lanternGlow);
 c.strokeStyle='#8d754b';c.lineWidth=4;c.beginPath();c.moveTo(890,107);c.lineTo(890,137);c.stroke();box(c,872,137,36,45,'#9c7945');box(c,878,143,24,32,'#ffe2a0');c.strokeStyle=C.brass;c.lineWidth=3;c.strokeRect(872,137,36,45);box(c,881,182,18,7,'#ba914d');
 // Tide title plaque is below the message banner and remains unobstructed.
 panel(c,432,139,416,48);label(c,'TIDELOCK',640,163,31,C.gold,'center');
 // Low-water room floor: stone slabs and dark board seams disappear under the tide.
 box(c,50,516,1180,25,'#344646');box(c,50,519,1180,4,'#69766c');for(let x=50;x<1230;x+=74){box(c,x,522,68,3,'#192b2d');box(c,x+67,516,4,25,'#6d725e');}
 const waterTop=582-t.level*350;const water=c.createLinearGradient(0,waterTop,0,590);water.addColorStop(0,'rgba(22,121,137,.84)');water.addColorStop(1,'rgba(6,54,67,.96)');box(c,50,waterTop,1180,540-waterTop,water);
 c.strokeStyle=C.foam;c.lineWidth=4;c.beginPath();for(let x=50;x<=1230;x+=8){const y=waterTop+Math.sin(x*.025+t.phase*2)*4;if(x===50)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();
 // Surface bubbles, larger rising beads, and rings around floating objects.
 for(let n=0;n<12;n++){const x=84+(n*97)%1080,y=waterTop+16+(n*29)%82+Math.sin(t.phase+n)*5,r=4+(n%4)*2;c.strokeStyle='rgba(145,225,215,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();c.fillStyle='rgba(196,242,224,.24)';c.beginPath();c.arc(x-r/3,y-r/3,Math.max(2,r/3),0,Math.PI*2);c.fill();}
 for(const [x,rx] of [[875,48],[770,63],[1055,72]]){c.strokeStyle='rgba(145,225,215,.55)';c.lineWidth=2;c.beginPath();c.ellipse(x,waterTop+7,rx,7,0,0,Math.PI*2);c.stroke();}
 // Tide gauge with nine selectable wall slots and four large round brass marker plates.
 box(c,76,105,16,430,'#60736a');box(c,91,105,8,430,'#ba9a5d');for(let y=118;y<526;y+=42)box(c,70,y,42,3,C.brass);
 label(c,'TIDE GAUGE',132,105,22,C.gold);label(c,'SEA LEVEL',132,128,17,C.foam);
 for(let row=0;row<9;row++){const sy=178+row*32;c.fillStyle=row===v.clueSlot?C.gold:'#345353';c.beginPath();c.arc(134,sy+11,11,0,Math.PI*2);c.fill();label(c,String(row+1),134,sy+11,14,row===v.clueSlot?'#132629':C.foam,'center');}
 const markerTop=164+v.clueSlot*16;gaugeMarkers(v).forEach((m,j)=>{const my=markerTop+j*57;c.fillStyle='#714f25';c.beginPath();c.arc(204,my,29,0,Math.PI*2);c.fill();c.fillStyle=C.brass;c.beginPath();c.arc(202,my-2,25,0,Math.PI*2);c.fill();c.strokeStyle=C.gold;c.lineWidth=3;c.beginPath();c.arc(202,my-2,20,0,Math.PI*2);c.stroke();label(c,String(m.digit),202,my-2,46,'#102126','center');});
 const gaugeWater=Math.max(175,waterTop);if(gaugeWater<505){box(c,170,gaugeWater,67,505-gaugeWater,'rgba(8,78,88,.72)');c.strokeStyle=C.foam;c.lineWidth=3;c.beginPath();c.moveTo(168,gaugeWater);c.lineTo(239,gaugeWater+Math.sin(t.phase)*3);c.stroke();}
 label(c,'READ ↓',200,495,21,C.gold,'center');
 // Twelve-position balance gauge with a moving pointer and seed-specific green band.
 const gx=302,gy=196,gh=300;box(c,gx,gy,28,gh,'#0b1c1e');const bandY=gy+gh*(1-v.bandCenter);box(c,gx-6,bandY-gh*v.bandHalf,40,gh*v.bandHalf*2,'#467c53');
 for(let n=0;n<12;n++){const yy=gy+n*(gh/11);box(c,gx+29,yy,13,2,C.brass);label(c,String(12-n),gx+53,yy,18,C.foam);}
 box(c,gx+1,gy+gh*(1-t.level)-5,31,10,C.gold);label(c,'BALANCE',294,518,19,C.gold,'right');
 // Numbered keypad remains a large first lock; brass chain drops away after entry.
 panel(c,392,201,170,191);label(c,'LOCK 1',477,220,21,C.gold,'center');label(c,'KEYPAD',477,246,23,C.white,'center');box(c,414,264,126,47,'#071314');label(c,l.keypad?'OPEN':'••••',477,288,26,l.keypad?C.green:C.brass,'center');
 for(let row=0;row<3;row++)for(let col=0;col<3;col++)box(c,419+col*36,321+row*18,30,13,l.keypad?C.edge:'#45615c');
 if(!l.keypad){c.strokeStyle=C.brass;c.lineWidth=4;for(let n=0;n<8;n++){const y=340+n*9;c.beginPath();c.ellipse(568+n*7,y,7,11,-.7,0,Math.PI*2);c.stroke();}}
 // Sluice wheel now has a heavy ring, six spokes, hub and rotating handle.
 drawWheel(c,620,328,s.wheelAngle);label(c,'SLUICE WHEEL',620,423,20,C.gold,'center');label(c,'CLICK / DRAG  •  ↑ ↓',620,446,17,C.foam,'center');label(c,Math.round(t.level*100)+'% WATER',620,475,21,C.foam,'center');label(c,'↑ RAISE   ↓ LOWER',620,500,18,C.gold,'center');
 // Shelf and iron crate: first click opens the lid, second click takes the visible crank.
 label(c,'LOCK 2  •  FLOAT CRATE',779,199,19,C.gold,'center');box(c,684,278,180,20,'#77644b');box(c,684,298,180,9,C.brass);
 const crateY=crateOnShelf(t)?234:Math.min(460,waterTop-22);drawCrate(c,crateY,l.crateOpen,i.crank);
 // Decorative corner stores: riveted barrel hoops and a squat stone supply crate.
 c.fillStyle='#574536';c.beginPath();c.ellipse(367,480,21,30,0,0,Math.PI*2);c.fill();c.strokeStyle=C.brass;c.lineWidth=4;for(const y of [461,480,499]){c.beginPath();c.ellipse(367,y,21,5,0,0,Math.PI*2);c.stroke();}
 box(c,344,504,46,24,'#4a5148');c.strokeStyle='#8a8063';c.lineWidth=3;c.strokeRect(344,504,46,24);box(c,365,505,4,22,'#1c2b2d');
 // Floating key stays in the gap between the crate and door and is drawn above every prop.
 const keyY=Math.max(224,Math.min(520,waterTop-8));if(!i.key&&!l.doorKey){drawKey(c,870,keyY);label(c,'BRASS KEY',870,keyY+43,19,C.gold,'center');}
 // Riveted sluice door or a clear bright doorway with the leaf swung open.
 if(l.doorOpen){drawOpenDoor(c);}else{
  panel(c,952,197,242,337);box(c,970,215,206,301,'#283b3b');c.strokeStyle='#718078';c.lineWidth=5;c.strokeRect(970,215,206,301);
  for(let y=228;y<515;y+=39){c.strokeStyle='#506363';c.lineWidth=3;c.beginPath();c.moveTo(978,y);c.lineTo(1168,y);c.stroke();}
  for(const [x,y] of [[985,230],[1160,230],[985,499],[1160,499]]){c.fillStyle=C.brass;c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();}
  label(c,'LOCK 3',1073,239,21,C.gold,'center');label(c,'SLUICE DOOR',1073,265,22,C.white,'center');drawDoorLocks(c,g);
 }
 if(l.wrong>0||l.jam>0){c.strokeStyle=C.red;c.lineWidth=8;c.strokeRect(l.wrong>0?392:952,l.wrong>0?201:197,l.wrong>0?170:242,l.wrong>0?191:337);}
 box(c,0,0,1280,78,'rgba(5,15,17,.88)');label(c,'TIDELOCK  /  FLOOD THE ROOM, FLOAT THE KEY',26,25,22,C.gold);label(c,`SEED ${v.seed}   ${s.elapsed.toFixed(1)}s   MOVES ${s.moves}`,1250,52,19,C.white,'right');
 box(c,0,590,1280,130,'#081719');box(c,12,600,1256,108,'#102628');
 if(feedback.shake>0){c.save();c.translate(Math.sin(feedback.phase*40)*feedback.shake*5,0);c.restore();}
}
