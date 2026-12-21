export function createAudio() {
 let ctx = null;
 function tone(freq, duration = .09, type = 'sine', gain = .045) { try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); const o=ctx.createOscillator(), g=ctx.createGain(); o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(gain,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+duration); } catch {} }
 return { click:()=>tone(240,.045,'triangle'), beep:()=>tone(520,.06,'sine'), wheel:()=>tone(82,.14,'sawtooth',.025), splash:()=>tone(110,.18,'sine',.05), clunk:()=>tone(68,.22,'square',.035), success:()=>{tone(392,.4);setTimeout(()=>tone(494,.5),100);setTimeout(()=>tone(587,.6),220);} };
}
