import {t,g,h,frames,fire,ptr,at,pickup,tools,details,project,T,check,core} from './interaktion-test.mjs';
const stage=s=>{g.index=core.STEPS.findIndex(x=>x[0]===s);g.progress=0;h.cancel();frames(4);};
stage('seat');g.nailDepth.fill(0);g.nails.fill(true);frames(4);pickup(tools.seat);check(h.active?.id==='seat');const np=project(details.nails[0].getWorldPosition(new T.Vector3()));ptr('pointermove',np.x,np.y);const slot=h.active.slot;check(slot>=0);ptr('pointermove',np.x+150,np.y-60);check(h.active.slot===slot,'hammer cannot jump to adjacent nail during one stroke');ptr('pointerup',np.x+150,np.y-60);
for(let i=0;i<details.nails.length;i++){const {p,n}=h.worldPose(details.nails[i]);h.hammerPose(p,n,.02);const b=h.collisionBox(tools.seat);check(b.min.y>=3.59,'hammer handle above bench '+i+' min='+b.min.y);}
for(let i=0;i<t.screwTargets.length;i++){h.driver(i);const b=h.collisionBox(tools.drill);check(b.min.y>=3.59,'driver above bench '+i+' min='+b.min.y);}
stage('saw');g.sawMode='power';g.sawChosen=true;g.power=false;g.rpm=0;g.progress=1;g.clampPlaced=true;g.clamped=true;g.clampTurns=Math.PI*5;frames(2);
const r=h.turnHint.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;fire(h.turnHint,'pointerdown',{clientX:cx+60,clientY:cy,pointerId:6});for(let i=1;i<=110;i++){const a=-i*.18;fire(h.turnHint,'pointermove',{clientX:cx+Math.cos(a)*60,clientY:cy+Math.sin(a)*60,pointerId:6});}fire(h.turnHint,'pointerup',{clientX:cx+60,clientY:cy,pointerId:6});check(!g.clamped,'counterclockwise HTML knob releases clamp');
g.clampTurns=Math.PI*5;g.clamped=true;frames(2);check(!h.releaseClamp.hidden);fire(h.releaseClamp,'keydown',{code:'Space'});frames(75);fire(h.releaseClamp,'keyup',{code:'Space'});check(!g.clamped,'release helper actually releases');g.power=true;g.clampTurns=5;g.clamped=true;fire(h.releaseClamp,'keydown',{code:'Space'});frames(5);fire(h.releaseClamp,'keyup',{code:'Space'});check(g.clampTurns===5,'release remains blocked while powered');g.power=false;g.rpm=0;
for(const rail of h.railBase.children)check(h.collisionBox(rail).min.y>3.59,'rails above tabletop');
stage('measure');g.measureLocked=false;g.power=false;g.rpm=0;g.takeTool('tape');tools.tape.position.set(1,4,0);h.store('tape');const home=t.homes.tape.p.clone();check(tools.tape.position.distanceTo(home)<1e-8);frames(2);check(tools.tape.position.distanceTo(home)<1e-8);frames(15);check(tools.tape.position.distanceTo(home)<1e-8,'no delayed up/back/down animation');
console.log('PASS targeted regressions: stable target, tool clearance, reverse knob, release helper, visible rails, no return flight.');
stage('sand');g.sandCoverage.fill(0);g.progress=0;pickup(tools.sand);check(h.active?.id==='sand');for(let pass=0;pass<12&&g.progress<1;pass++){
 for(let i=0;i<=36&&g.progress<1;i++){
  const f=pass%2?1-i/36:i/36;at('pointermove',h.sandEdge().add(new T.Vector3(0,0,-.42+.84*f)));if(i%6===0)frames(1);
 }
 if(pass===0)check(g.progress<.8,'one sweep cannot finish sanding');
}check(g.progress>=1,'real pointer strokes complete sanding without guide');check(g.step==='sand','completed sanding waits for manual return');check(h.collisionBox(tools.sand).min.y>=3.59,'sander above bench');
const sandHome=t.homes.sand.p.clone(),sandDock=project(sandHome);
ptr('pointermove',sandDock.x+104,sandDock.y+20);frames(1);
check(h.active?.returnPreview,'sander settles flat in wide return zone without changing height');
check(tools.sand.position.distanceTo(sandHome)<.001&&Math.abs(tools.sand.rotation.z)<.001,'sander previews its stable storage pose');
ptr('pointermove',sandDock.x+132,sandDock.y+22);
check(h.active?.returnPreview,'sand return keeps its snap with nearby pointer drift');
ptr('pointerup',sandDock.x+132,sandDock.y+22);
check(!g.toolsOut.has('sand'),'sander is put away by releasing the mouse');
const {slideTranslation}=await import('../werkstatt/werkstatt-contracts.js'),b={min:{x:0,y:0,z:0},max:{x:1,y:1,z:1}},wall={min:{x:2,y:-1,z:-1},max:{x:2.1,y:3,z:3}},delta=slideTranslation(b,{x:5,y:.2,z:.3},[wall]);check(delta.x<1&&delta.x>.99,'swept movement cannot tunnel through thin wall');check(delta.y===.2&&delta.z===.3,'surface contact preserves sliding axes');console.log('PASS actual sanding and swept sliding.');

stage('sand');g.progress=0;g.sandCoverage.fill(0);g.toolsOut.clear();h.store('sand');frames(20);
const sand=tools.sand;
pickup(sand);check(h.active?.id==='sand','block can be carried');
const n=t.camera.getWorldDirection(new T.Vector3());
for(let i=0;i<30;i++)h.wheel({deltaY:-70,deltaMode:0,preventDefault(){}});
check(h.collisionBox(sand).min.y>=3.585,'wheel movement stops above the worktop');
check(sand.position.y>=3.58&&n.y<0,'wheel tested toward the table');
h.cancel();h.store('sand');

stage('glue');g.glueCoverage.fill(0);g.gluePositions=[];g.toolsOut.clear();h.store('glue');frames(22);
pickup(tools.glue);check(h.active?.id==='glue','glue bottle picked');
for(let i=0;i<48;i++)at('pointermove',details.gluePoint((i+.5)/48));
check(g.progress===1,'continuous point-and-drag applies the whole glue bead');
const bottleHome=tools.glue.position.clone().copy(t.homes.glue.p);
const bottleScreen=project(bottleHome.clone().setY(3.599));ptr('pointermove',bottleScreen.x+118,bottleScreen.y+19);
check(h.active?.returnPreview,'glue docks on the larger approach area');ptr('pointerup',bottleScreen.x+118,bottleScreen.y+19);
check(!g.toolsOut.has('glue')&&tools.glue.position.distanceTo(bottleHome)<.001,'glue returns by direct drop');
check(Math.abs(tools.glue.rotation.z-Math.PI)<.001,'returned bottle is upright');
console.log('PASS wheel collision, continuous glue drawing and upright mouse return.');

stage('sand');h.cancel();frames(8);
tools.sand.position.set(.9,3.74,-.99);tools.sand.rotation.set(0,0,0);
h.free(tools.sand,new T.Vector3(4.1,3.74,-.99));
check(h.collisionBox(tools.sand).max.x<1.753,'swept carry cannot pass through the printer base');
h.store('sand');
console.log('PASS printer base blocks carried tools.');

stage('seat');g.nailDepth.fill(0);g.nails.fill(true);g.toolsOut.clear();h.store('seat');frames(35);
pickup(tools.seat);check(h.active?.id==='seat'&&h.active.slot>=0,'hammer is ready on pickup');
const targetId=h.active.slot;frames(30);
const contact=h.worldPose(details.nails[targetId]),impact=project(contact.p),raised=project(tools.seat.position);
const stepX=raised.x-impact.x,stepY=raised.y-impact.y;
const x=h.active.x,y=h.active.y;
for(let i=0;i<5;i++){
 ptr('pointermove',x+stepX,y+stepY);
 check(h.active.prevHeight>.28,'moving away from the head raises hammer');
 frames(7);
 ptr('pointermove',x-stepX,y-stepY);
 frames(7);
 if(i===0)check(g.nailDepth[targetId]>0,'moving toward the head strikes');
 if(g.nailDepth[targetId]>=1)break;
}
check(g.nailDepth[targetId]>=1,'several deliberate strokes seat the nail');
ptr('pointerup',x-stepX,y-stepY);
g.nailDepth.fill(1);g.progress=1;frames(48);
pickup(tools.seat);check(h.active?.id==='seat','finished hammer can be grabbed freely');
const hammerHome=project(t.homes.seat.p);
ptr('pointermove',hammerHome.x+57,hammerHome.y+15);
check(h.active.returnPreview,'large pegboard zone previews hammer return');
ptr('pointerup',hammerHome.x+57,hammerHome.y+15);
check(!g.toolsOut.has('seat'),'hammer parks on direct mouse release');
console.log('PASS screen-aligned hammer strokes and broad pegboard return zone.');
