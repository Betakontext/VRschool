import './regression-test.mjs';
import {t,g,h,frames,fire,ptr,at,pickup,T,check,core,tools,project} from './interaktion-test.mjs';

g.index=core.STEPS.findIndex(x=>x[0]==='clamp');
g.sawChosen=true;g.sawMode='power';g.progress=0;g.power=false;g.rpm=0;
g.clampPlaced=false;g.clamped=false;g.clampTurns=0;g.machineTravel=0;
g.woodAligned=false;g.boardParked=false;g.toolsOut.clear();h.cancel();frames(35);

const board=t.scene.children.find(x=>x.userData.pick==='work-board');
const slide=t.details.machine.children.find(x=>x.userData.pick==='machine-slide');
const grabSlide=()=>at('pointerdown',slide.getWorldPosition(new T.Vector3()));
const dragTo=p=>{at('pointermove',p);at('pointerup',p);frames(2);};
const snapTo=p=>{
 at('pointermove',p);check(h.active?.placeGoal,'target captures piece as soon as the mouse enters its zone');
 const screen=project(p);ptr('pointermove',screen.x+22,screen.y+9);
 check(h.active?.placeGoal,'snap survives a small extra mouse movement');
 ptr('pointerup',screen.x+22,screen.y+9);frames(2);
};
const park=new T.Vector3(-2.51,3.72,1.78),goal=new T.Vector3(0,3.9,.15);
const label=t.renderer.domElement.ownerDocument.querySelector('.ws12-placement');
const parkArea=h.guidanceDestination;
check(parkArea?.visible&&parkArea.userData.landingArea.fill.material.opacity>.2,'landing area stands out before touching the board');
check(!label.hidden&&label.textContent==='Brettablage','placement label shows before pickup');
frames(30);check(parkArea.visible&&parkArea.userData.landingArea.fill.material.opacity>.2,'destination remains visible between tool pulses');


grabSlide();check(h.active?.id!=='machine-slide','slide blocked before staging');
h.cancel();
at('pointerdown',board.position.clone().add(new T.Vector3(1.29,.09,0)));
check(h.active?.id==='work-board','board picked by its right end');
frames(2);check(h.guidanceDestination===parkArea&&parkArea.visible,'same destination remains when held');
snapTo(park.clone().add(new T.Vector3(.37,0,0)));check(g.boardParked&&!g.woodAligned,'board parks outside rail path');
check(!parkArea.visible&&h.guidanceDestination===null,'completed destination disappears');
pickup(board);const click=project(board.position.clone());ptr('pointerup',click.x,click.y);frames(2);
check(g.boardParked,'a click without moving preserves stage placement');

grabSlide();check(h.active?.id==='machine-slide','slide handle available after staging');
ptr('pointermove',h.active.x,h.active.y+150);ptr('pointerup',720,500);frames(4);
check(g.machineTravel===1,'saw reaches the front end');
check(h.guidanceDestination?.visible&&h.guidanceDestination!==parkArea&&label.textContent==='Sägeauflage','bed with label appears before board is lifted');
check(!h.collisionBox(t.details.machine).intersectsBox(h.collisionBox(board)),'saw does not enter staged board');
at('pointerdown',board.position.clone());
check(h.active?.id==='work-board','board directly picked in staging area');
snapTo(goal.clone().add(new T.Vector3(-.38,0,0)));
check(g.woodAligned,'release seats wood on the machine with no extra lift or assist button');
check(h.collisionBox(board).min.y>=3.809,'placed board rests on upper machine surface');
check(!h.collisionBox(board).intersectsBox(h.collisionBox(t.details.fence)),'wood clears fence');
for(const button of t.details.pickables.filter(p=>['saw-on','saw-off','saw-power'].includes(p.userData.pick))){
 check(!h.collisionBox(board).intersectsBox(h.collisionBox(button)),'controls are outside the timber');
}

const clampGoal=new T.Vector3(-1.53,3.84,.88);
pickup(tools.clamp);check(h.active?.id==='clamp','clamp can be picked from top shelf');
dragTo(clampGoal);check(g.clampPlaced,'clamp drops into its working position');
for(let i=0;i<180;i++)g.turnClamp(.105);frames(35);
check(g.step==='saw','clamp allows progression');
const pad=tools.clamp.children.find(o=>Math.abs((o.geometry?.parameters?.height??0)-.06)<.00001);
check(Math.abs(h.collisionBox(pad).min.y-3.99)<.005,'clamp pad meets the wood surface');

g.progress=1;g.power=false;g.rpm=0;
for(let i=0;i<180;i++)g.turnClamp(-.105);
const sawView=t.camera.position.clone(),doc=t.renderer.domElement.ownerDocument;
fire(doc.querySelector('[data-view="room"]'));frames(40);
check(t.camera.position.distanceTo(sawView)>1,'camera moved away from saw before returning clamp');
fire(h.returnButton);frames(40);
check(!g.clampPlaced,'return button puts away the released clamp');
check(t.camera.position.distanceTo(sawView)<.025,'clamp return restores the saw camera before the cleanup step is complete');
check(doc.querySelector('[data-view="work"]').getAttribute('aria-pressed')==='true','workbench view is selected');
const offcut=t.scene.children.flatMap(o=>o.children).find(o=>o.userData.pick==='offcut');
check(h.guidanceDestination?.visible&&h.guidanceDestination.parent===h.offcutSlot,'rack area appears before picking the offcut');
pickup(offcut);check(h.active?.id==='offcut','offcut can be picked from saw');
const mid=project(new T.Vector3(-3.2,3.54,.8));
ptr('pointermove',mid.x,mid.y);frames(1);
check(h.collisionBox(offcut).min.y>3.97,'plain mouse drag lifts rest wood over the machine controls');
const shelf=project(h.offcutSlot.position.clone().add(new T.Vector3(.25,.07,.04)));
ptr('pointermove',shelf.x,shelf.y+70);
check(h.active.placeGoal,'rest wood finds its shelf even with pointer below the target');
check(Math.abs(offcut.position.y-3.85)<.02,'rest wood is automatically positioned at shelf height');
ptr('pointerup',shelf.x,shelf.y+70);frames(2);
check(g.offcutStored,'rest piece snaps into the rack by mouse');

grabSlide();check(h.active?.id!=='machine-slide','return slide blocked with cut board still on the bed');
h.cancel();
const cutBoard=t.scene.children.flatMap(o=>o.children).find(o=>o.userData.pick==='cut-board');
check(cutBoard?.userData.pick==='cut-board','usable cut piece stays in scene');
check(h.guidanceDestination===parkArea&&parkArea.visible&&label.textContent==='Nutzholzablage','usable board destination appears before grasping');
pickup(cutBoard);check(h.active?.id==='cut-board','cut piece can be picked');
snapTo(new T.Vector3(-2.62,3.72,1.67));check(g.boardCleared,'cut piece placed away from the guide');
grabSlide();check(h.active?.id==='machine-slide','machine can return after clearing workpiece');
ptr('pointermove',h.active.x,h.active.y-150);ptr('pointerup',720,500);frames(35);
check(g.step==='sand','returning the saw advances to sanding');
check(cutBoard.position.z>1.5,'usable board stays where it was parked for sanding');
console.log('PASS off-center pickup, four sticky drop targets, clamp camera, return interlock and sanding on parked timber.');

g.index=core.STEPS.findIndex(s=>s[0]==='assemble');
g.parts=[true,false,false,false];g.progress=.25;frames(42);
const panel=t.parts[1],panelHome=panel.getWorldPosition(new T.Vector3());
pickup(panel);check(h.active?.part===panel,'side is selectable in its rack');
at('pointermove',panelHome.clone().add(new T.Vector3(1.9,1.3,1.5)));
const carried=panel.getWorldPosition(new T.Vector3()),box=h.collisionBox(panel);
check(carried.z>panelHome.z+.60,'panel comes out toward the open front of the rack');
if(carried.x>-4.4)check(box.min.y>=3.59,'panel clears the worktop before crossing edge');
dragTo(t.ghosts[1].getWorldPosition(new T.Vector3()));
check(g.parts[1],'transport from the rack ends at the assembly target');
console.log('PASS carrying a shelf part past the bench edge into the joinery position.');

const lowPanel=t.parts[3],lowHome=lowPanel.getWorldPosition(new T.Vector3());
pickup(lowPanel);check(h.active?.part===lowPanel,'lower shelf piece is selectable');
const lowPointer=project(lowHome);
ptr('pointermove',lowPointer.x+27,lowPointer.y);
check(!h.active.rackCarry,'lower shelf piece automatically lifts during a horizontal drag');
check(h.collisionBox(lowPanel).min.y>=3.99,'lower shelf piece clears the bench and machine rails');
dragTo(t.ghosts[3].getWorldPosition(new T.Vector3()));
check(g.parts[3],'piece from lower shelf can be set without changing heights');
console.log('PASS horizontal pickup from the lower assembly shelf.');

for(const name of Object.keys(core.PROJECTS)){
 t.reset(name);frames(4);
 const screen=h.collisionBox(t.lcdPanel);
 for(const nail of t.details.nails){
  const {p,n}=h.worldPose(nail);
  for(const height of [0,.16,.35,.58,.82]){
   h.hammerPose(p,n,height);
   check(!h.collisionBox(tools.seat).intersectsBox(screen),'hammer avoids printer display throughout stroke: '+name);
  }
 }
}
console.log('PASS hammer sweep avoids the printer display for all three projects.');

t.reset('box');frames(1);
for(const selector of ['[data-welcome-continue]','[data-ppe="glasses"]','[data-ppe="ears"]','[data-safety-start]'])fire(doc.querySelector(selector));
g.index=core.STEPS.findIndex(x=>x[0]==='clamp');frames(36);
fire(doc.querySelector('[data-choice="hand"]'));frames(3);
check(g.woodAligned,'hand saw uses the board on the bench');
pickup(tools.clamp);dragTo(new T.Vector3(-1.53,3.66,.88));
check(g.clampPlaced,'hand-saw timber can be clamped');
for(let i=0;i<180;i++)g.turnClamp(.105);frames(40);
check(g.step==='saw'&&g.sawMode==='hand','manual saw stage available');check(doc.querySelector('.ws9-instruction').textContent.includes('Griff der Handsäge'));check(h.guidanceTarget===tools.saw,'physical handsaw is the active cue');const handShelf=t.camera.position.clone();
pickup(tools.saw);
check(h.active?.id==='saw','hand saw can be grabbed from the wall');
const cut=-1.8+g.target/25;
for(let i=0;i<140&&g.progress<1;i++){
 at('pointermove',new T.Vector3(cut,3.80,.15+(i%2?.39:-.39)));
 if(i%8===0)frames(1);
}
check(g.progress===1,'manual strokes produce a full cut');
ptr('pointerup',500,300);frames(44);
check(h.returnButton.textContent.includes('Handsäge'),'return button prioritizes the handsaw');
check(doc.querySelector('.ws9-instruction').textContent.includes('Werkzeugwand'),'handsaw return cue leads to the wall');
check(h.releaseClamp.hidden&&h.turnHint.hidden,'clamp release stays hidden while the handsaw is out');
const tight=g.clampTurns,returnCamera=t.camera.position.clone();
g.turnClamp(-.3);
check(g.clampTurns===tight&&!h.store('clamp'),'clamp cannot be loosened or stored before the saw');
check(returnCamera.distanceTo(handShelf)>2,'handsaw return has its own wider camera view');
pickup(tools.saw);
check(h.active?.id==='saw','finished saw can be picked up again to put away');
const [sawHome]=h.guidanceTarget.children;
at('pointermove',sawHome.getWorldPosition(new T.Vector3()));
check(h.active?.returnPreview,'saw snaps to its wall mount during mouse return');
at('pointerup',sawHome.getWorldPosition(new T.Vector3()));frames(45);
check(t.camera.position.distanceTo(returnCamera)>2,'camera leaves the wall after putting the saw away');
check(!g.toolsOut.has('saw')&&g.step==='saw','handsaw is parked while cleanup remains available');
check(!h.releaseClamp.hidden,'clamp is available after the saw is parked');
for(let i=0;i<180;i++)g.turnClamp(-.105);
frames(2);
check(h.returnButton.textContent.includes('Zwinge'),'return button offers the loosened clamp');
fire(h.returnButton);frames(42);
const handOffcut=t.scene.children.flatMap(o=>o.children).find(o=>o.userData.pick==='offcut');
check(h.guidanceTarget===handOffcut,'cleanup pulses the actual offcut');
const pieceScreen=project(handOffcut.getWorldPosition(new T.Vector3()));
check(pieceScreen.x>45&&pieceScreen.x<1050&&pieceScreen.y>35&&pieceScreen.y<560,'camera shows leftover wood');
pickup(handOffcut);check(h.active?.id==='offcut','offcut is directly grabbable after returning hand saw');
snapTo(h.offcutSlot.position.clone().add(new T.Vector3(.26,.07,.06)));
check(g.offcutStored,'hand-saw offcut can be put in the rack');
frames(35);check(g.step==='sand');
pickup(tools.sand);frames(1);
const sandingMark=h.guidanceTarget,edge=h.sandEdge();
check(sandingMark.isLine&&sandingMark.material.depthTest,'sanding cue is a depth-tested line');
check(Math.abs(sandingMark.position.x-edge.x)<.016&&sandingMark.position.y>3.76&&Math.abs(sandingMark.position.z-edge.z)<.01,'sanding cue is attached to the cut face, above the bottom of the wood');
console.log('PASS hand saw cut and return, camera recovery, offcut pickup and edge-aligned sanding guidance.');
