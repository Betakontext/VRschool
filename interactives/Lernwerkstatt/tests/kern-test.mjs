import assert from 'node:assert/strict';
import {Workshop,STEPS,PROJECTS} from '../werkstatt/werkstatt-core.js';
import {joinery,lineHitsPart} from '../werkstatt/werkstatt-contracts.js';
for(const name of Object.keys(PROJECTS))for(const mode of ['power','hand']){
 const g=new Workshop(name),j=joinery(name),motion=t=>{for(let i=0;i<2400&&g.progress<1;i++)g.motion(t,-1.8+g.target/25,Math.sin(i*.18)*.415,.05);};for(const kind of ['nails','screws'])for(const f of j[kind]){assert(lineHitsPart(f.p,f.n,j.parts[f.a]));assert(lineHitsPart(f.p,f.n,j.parts[f.b]));}
 assert(g.start(true,true));g.takeTool('tape');g.measure(g.target);assert(!g.next());g.measureLocked=true;assert(g.next());assert(g.toolsOut.has('tape'));g.alignRuler(-1.8+g.target/25);motion('pencil');assert(!g.next());g.returnTool('tape');assert(g.next());assert(g.chooseSaw(mode));g.machineTravel=mode==='power'?1:0;g.woodAligned=true;assert(g.placeClamp());for(let i=0;i<160;i++)g.turnClamp(.1);assert(g.next());
 if(mode==='power'){assert(g.toggleSaw());g.arm=1;for(let i=0;i<100;i++)g.tick(.05);assert.equal(g.progress,0);g.cutContact=.5;for(let i=0;i<100;i++)g.tick(.05);assert.equal(g.progress,.5);g.cutContact=1;for(let i=0;i<100;i++)g.tick(.05);g.toggleSaw();g.arm=0;for(let i=0;i<100;i++)g.tick(.05);}else{
  g.takeTool('saw');motion('saw');const tight=g.clampTurns;
  g.turnClamp(-.3);assert.equal(g.clampTurns,tight);assert(!g.removeClamp());
  g.returnTool('saw');
 }
 assert(!g.next());assert(!g.removeClamp());for(let i=0;i<160;i++)g.turnClamp(-.1);assert(g.removeClamp());assert(g.storeOffcut());g.machineTravel=0;if(mode==='power')assert(!g.next());g.boardCleared=true;assert(g.next());motion('sand');assert(g.next());for(let i=0;i<48;i++)g.glueAt((i+.5)/48,.25);assert(g.next());for(let i=0;i<4;i++)g.placePart(i,0);assert(!g.placePart(1,0));assert(g.next());for(let i=0;i<30;i++)g.checkAngle(0,0,.05);assert(g.next());for(let i=0;i<g.nails.length;i++)g.placeNail(i,0);assert(g.next());for(let i=0;i<g.nails.length;i++)for(let n=0;n<4;n++){for(let k=0;k<6;k++)g.tick(.05);g.strike(i,5,0);}assert(g.next());assert.equal(g.step,'screws');for(let i=0;i<g.screws.length;i++)g.placeScrew(i);assert(g.next());for(let i=0;i<g.screws.length;i++)for(let k=0;k<70;k++)g.hold(.05,'drill',i);assert(g.next());assert(g.startPrint());for(let i=0;i<1600;i++)g.tick(.05);assert(g.printed);assert(g.next());assert(g.attach());assert.equal(g.step,STEPS.at(-1)[0]);console.log('PASS',name,mode);
}

const timer=new Workshop();
timer.start(true,true);timer.index=STEPS.findIndex(s=>s[0]==='print');
assert(timer.startPrint());assert.equal(timer.printRemaining,75);
for(let i=0;i<40;i++)timer.tick(.05);
assert(Math.abs(timer.printElapsed-2)<.00001);
timer.paused=true;for(let i=0;i<40;i++)timer.tick(.05);
assert(Math.abs(timer.printElapsed-2)<.00001);
timer.paused=false;for(let i=0;i<1600;i++)timer.tick(.05);
assert(timer.printed);assert.equal(timer.printRemaining,0);
console.log('PASS print countdown, progress and pause.');

const printJob=new Workshop('holder');
printJob.start(true,true);printJob.index=STEPS.findIndex(([id])=>id==='print');
printJob.parts.fill(true);printJob.screws.fill(1);
assert.equal(printJob.step,'print');
assert.equal(printJob.project,'holder');
assert(printJob.parts.every(Boolean));
assert(printJob.screws.every(depth=>depth===1));
assert(!printJob.repeatPrint());
assert(printJob.configure('model','school'));
assert(printJob.configure('material','PETG'));
assert(printJob.configure('quality','draft'));
assert(printJob.configure('color','#82bcac'));
assert(printJob.configure('accentColor','#ecdaa5'));
assert(!printJob.configure('accentColor','green'));
assert(printJob.startPrint());
for(let i=0;i<200;i++)printJob.tick(.05);
printJob.paused=true;
const resumed=new Workshop();
assert(resumed.restore(JSON.parse(JSON.stringify(printJob.checkpoint()))));
assert.deepEqual(resumed.checkpoint(),printJob.checkpoint());
resumed.paused=false;
for(let i=0;i<1100;i++)resumed.tick(.05);
assert(resumed.printed);
assert(resumed.next());
assert(resumed.attach());
assert(resumed.repeatPrint());
assert.equal(resumed.step,'print');
assert.equal(resumed.printPhase,'idle');
assert.equal(resumed.printElapsed,0);
assert(!resumed.attached);
assert(resumed.parts.every(Boolean));
assert.deepEqual(resumed.config,printJob.config);
assert(resumed.configure('color','#234567'));
assert(resumed.startPrint());

const sawCheckpoint=new Workshop();
sawCheckpoint.start(true,true);
sawCheckpoint.index=STEPS.findIndex(([id])=>id==='saw');
Object.assign(sawCheckpoint,{power:true,arm:1,rpm:1,clamped:true,machineTravel:1,clampPlaced:true,woodAligned:true});
const safeResume=new Workshop();
assert(safeResume.restore(sawCheckpoint.checkpoint()));
assert(safeResume.clamped&&safeResume.clampPlaced&&safeResume.woodAligned);
assert(!safeResume.power);
assert.equal(safeResume.arm,0);
assert.equal(safeResume.rpm,0);
console.log('PASS printer checkpoint restore, repeat print and safe saw resume.');

const legacy=new Workshop();
const oldPrinterSave=printJob.checkpoint();
delete oldPrinterSave.config.accentColor;
oldPrinterSave.config.model='logo';
assert(legacy.restore(oldPrinterSave));
assert.equal(legacy.config.model,'aid');
assert.equal(legacy.config.color,'#82bcac');
assert.equal(legacy.config.accentColor,'#f2eee3');
console.log('PASS two saved filament colors and migration of legacy logo selection.');
