// SPDX-FileCopyrightText: 2026 Christoph Medicus
// SPDX-License-Identifier: MIT
// Deterministic learning simulation. No real machine control or engineering validation.
import {joinery,returnList} from './werkstatt-contracts.js';
export const PROJECTS = {
  box: {name:'Holzbox', length:30, description:'Eine offene Box mit drei Seiten.'},
  holder: {name:'Stiftehalter', length:20, description:'Ein kompakter Halter für deinen Schreibtisch.'},
  stool: {name:'Mini-Hocker', length:40, description:'Ein Modellhocker – nicht als Sitzmöbel geprüft.'}
};
export const MODELS = {tag:'Namensschild',school:'Quinoa-Schulschild',aid:'Erste Hilfe',gear:'Zahnrad',hook:'Werkzeughaken',star:'Stern',keychain:'Schlüsselanhänger',stand:'Handyhalter',cube:'Würfel',rocket:'Mini-Rakete',medal:'Medaille',robot:'Mini-Roboter',molecule:'Molekül-Modell',trophy:'Pokal'};
const PRINT_LAYERS={draft:45,normal:65,fine:90},PRINT_HEAT=4,PRINT_COOL=6;
export const STEPS = [
 ['measure','Holz zuschneiden','Länge abnehmen','Gehäuse an den Holzanfang legen. Erst dann den Haken bis zum Sollmaß ziehen. Lass das Maßband am Holz, bis die Linie angezeichnet ist.','Maßband führen · halten'],
 ['mark','Holz zuschneiden','Mit Lineal anzeichnen','Lege das Stahllineal am ausgezogenen Maßband an. Zeichne die Linie mit dem Bleistift und lege erst danach die Werkzeuge zurück.','Lineal & Stift führen · halten'],
 ['clamp','Holz zuschneiden','Arbeitsplatz vorbereiten & sichern','Zuerst die Säge wählen. Holz und Maschine vorbereiten, dann die Zwinge vom oberen Fach holen und im Uhrzeigersinn spannen.','Vorbereiten · halten'],
 ['saw','Holz zuschneiden','An der Markierung trennen','Griff nach unten ziehen. Danach ausschalten, Stillstand abwarten, Zwinge lösen, Restholz ins Regal legen, Nutzholz von der Säge ziehen und dann die Maschine zurückschieben.','Säge führen · halten'],
 ['sand','Kanten glätten','Schnittkante glätten','Setze den Schleifklotz an der rauen Kante an und führe ihn mehrmals von Ende zu Ende.','Kante schleifen · halten'],
 ['glue','Montage','Leim auf die Kontaktflächen','Führe die Düse links, hinten und rechts am Boden entlang. Die Spur bleibt dort, wo du sie aufträgst.','Leimspur führen · halten'],
 ['assemble','Montage','Seiten ansetzen','Setze die vorbereiteten Teile auf die passenden Kontaktflächen.','Nächstes Teil ausrichten · halten'],
 ['angle','Montage','Winkel kontrollieren','Lege den Anschlagwinkel bündig an die markierte Ecke. R dreht das Werkzeug in 15°-Schritten. Danach wieder auf die Halterung legen.','Winkel anlegen · halten'],
 ['nails','Montage','Nägel ansetzen','Ziehe einen Nagel an einen markierten Stoß. Die Zielpunkte fangen ihn aus deiner Blickrichtung ein.','Nägel ansetzen · halten'],
 ['seat','Montage','Nägel einschlagen','Greife den Metallhammer oder einen Nagelkopf. Führe die Maus zum Nagel hin für den Schlag und vom Nagel weg zum Ausholen.','Hammer führen · halten'],
 ['screws','Verschrauben','Schrauben selbst ansetzen','Ziehe die Schrauben einzeln aus ihrer Schale an die markierten Verbindungen.','Schrauben ansetzen · halten'],
 ['screw','Verschrauben','Schrauben eindrehen','Setze den Schrauber auf einen Schraubenkopf und halte dort gedrückt.','Nächste Schraube · halten'],
 ['print','3D-Druck','Eigenes Bauteil drucken','Wähle Modell, Material, zwei Druckfarben und Schichthöhe. Der Druck ist zeitlich verkürzt.','Druck starten'],
 ['attach','3D-Druck','Bauteil entnehmen & befestigen','Nimm dein Druckteil aus dem abgekühlten, virtuellen Drucker und füge es an.','Druckteil befestigen'],
 ['done','Fertig','Dein Werkstück','Fertig gebaut. Prüfe jetzt noch dein Sicherheitswissen.','Sicherheitsquiz']
];
const PRINTER_STEPS=new Set(['print','attach','done']);
const SAVED_NUMBERS={
 progress:1,measured:90,clampTurns:Math.PI*5,machineTravel:1,angleTime:1.2,glueAge:100000,
 phaseTime:100,printElapsed:120,nozzle:300,bed:120
};
const SAVED_FLAGS=[
 'rulerAligned','clamped','sawChosen','clampPlaced','woodAligned','offcutStored',
 'measureLocked','boardCleared','tapePlaced','boardParked','printing','printed','attached','paused'
];
const SAVED_ARRAYS=['parts','screws','sandCoverage','glueCoverage','nails','nailDepth','screwPlaced'];
const TOOL_IDS=new Set(['tape','ruler','pencil','saw','clamp','sand','glue','angle','seat','drill']);

export class Workshop {
 constructor(project='box'){this.reset(project);}
 reset(project='box') {
  this.project=PROJECTS[project]?project:'box';this.index=0;this.started=false;this.safety=false;
  this.progress=0;this.measured=0;this.parts=[false,false,false,false];this.screws=[0,0,0];this.markBins=new Set();
  this.rulerAligned=false;this.sandCoverage=new Array(12).fill(0);this.glueCoverage=new Array(48).fill(0);this.gluePositions=[];this.nails=[false,false,false];this.nailDepth=[0,0,0];this.lastStrike=-10;this.clock=0;
  this.sawMode='power';this.sawChosen=false;this.power=false;this.rpm=0;this.arm=0;this.cutContact=0;this.clamped=false;this.angleTime=0;this.glueAge=0;
  this.config={model:'tag',material:'PLA',color:'#bd6f3c',accentColor:'#f2eee3',quality:'normal'};
  this.resetPrint();
  this.quiz=0;this.answers=[];
  const j=joinery(this.project);this.nails=j.nails.map(()=>false);this.nailDepth=j.nails.map(()=>0);this.screws=j.screws.map(()=>0);
  this.toolsOut=new Set();this.clampPlaced=false;this.clampTurns=0;this.machineTravel=0;this.woodAligned=false;this.offcutStored=false;
  this.photoGear={glasses:false,ears:false};
  this.measureLocked=false;this.boardCleared=false;
  this.tapePlaced=false;this.boardParked=false;this.screwPlaced=j.screws.map(()=>false);
 }
 resetPrint(){
  this.printing=false;this.printed=false;this.attached=false;this.paused=false;
  this.printPhase='idle';this.phaseTime=0;this.printElapsed=0;this.nozzle=20;this.bed=20;
 }
 repeatPrint(){
  if(!this.started||!this.printed||!PRINTER_STEPS.has(this.step))return false;
  this.resetPrint();this.progress=0;this.index=STEPS.findIndex(([id])=>id==='print');return true;
 }
 checkpoint(){
  const state={project:this.project,step:this.step,config:{...this.config},sawMode:this.sawMode,
   markBins:[...this.markBins],toolsOut:[...this.toolsOut],printPhase:this.printPhase};
  for(const key of [...Object.keys(SAVED_NUMBERS),...SAVED_FLAGS])state[key]=this[key];
  for(const key of SAVED_ARRAYS)state[key]=[...this[key]];
  return state;
 }
 restore(state){
  if(!state||!Object.hasOwn(PROJECTS,state.project))return false;
  const index=STEPS.findIndex(([id])=>id===state.step);
  if(index<0)return false;
  this.reset(state.project);this.start(true,true);this.index=index;
  for(const key of Object.keys(this.config))this.configure(key,key==='model'&&state.config?.model==='logo'?'aid':state.config?.[key]);
  for(const [key,max] of Object.entries(SAVED_NUMBERS)){
   if(Number.isFinite(state[key]))this[key]=Math.max(0,Math.min(max,state[key]));
  }
  for(const key of SAVED_FLAGS)this[key]=state[key]===true;
  for(const key of SAVED_ARRAYS){
   if(Array.isArray(state[key]))this[key]=this[key].map((fallback,i)=>{
    const value=state[key][i];
    return typeof fallback==='boolean'?value===true:Number.isFinite(value)?Math.max(0,Math.min(1,value)):fallback;
   });
  }
  this.sawMode=state.sawMode==='hand'?'hand':'power';
  if(Array.isArray(state.markBins))this.markBins=new Set(state.markBins.filter(i=>Number.isInteger(i)&&i>=0&&i<24));
  if(Array.isArray(state.toolsOut))this.toolsOut=new Set(state.toolsOut.filter(id=>TOOL_IDS.has(id)));
  if(PRINTER_STEPS.has(this.step)){
   this.printPhase=this.printed?'ready':this.printing&&['heat','layers','cool'].includes(state.printPhase)?state.printPhase:'idle';
   this.printing=['heat','layers','cool'].includes(this.printPhase);
   this.paused=this.printing&&this.paused;
   this.attached=this.step==='done'&&this.printed&&this.attached;
  }else this.resetPrint();
  return true;
 }
 get step(){return STEPS[this.index][0];}
 get printRemaining(){return this.printed?0:Math.max(0,PRINT_HEAT+PRINT_LAYERS[this.config.quality]+PRINT_COOL-this.printElapsed);}
 get target(){return PROJECTS[this.project].length;}
 start(glasses,ears){if(!glasses||!ears)return false;this.started=true;this.safety=true;return true;}
 get handSawOut(){return this.step==='saw'&&this.sawMode==='hand'&&this.toolsOut.has('saw');}
 get pendingTools(){return returnList(this.step).filter(t=>this.toolsOut.has(t));}
 get canLeave(){return this.started&&this.progress>=1&&(this.step!=='measure'||this.measureLocked)&&!this.pendingTools.length&&(this.step!=='saw'||(!this.power&&this.rpm<.03&&this.arm<.03&&this.offcutStored&&!this.clampPlaced&&(this.sawMode==='hand'||this.boardCleared&&this.machineTravel<.03)));}
 takeTool(t){this.toolsOut.add(t);}
 returnTool(t){this.toolsOut.delete(t);}
 placeClamp(){if(this.step!=='clamp'||!this.sawChosen||!this.woodAligned||(this.sawMode==='power'&&this.machineTravel<.97))return false;this.clampPlaced=true;return true;}
 turnClamp(delta){if(!this.clampPlaced||!Number.isFinite(delta)||this.power||this.rpm>.03)return;if(this.step==='clamp'){this.clampTurns=Math.min(Math.PI*5,Math.max(0,this.clampTurns+Math.max(-.3,Math.min(.3,delta))));this.progress=Math.min(1,this.clampTurns/(Math.PI*5));}else if(this.step==='saw'&&this.progress>=1&&!this.handSawOut){this.clampTurns=Math.max(0,this.clampTurns+Math.max(-.3,Math.min(.3,delta)));if(this.clampTurns<.12)this.clamped=false;}}
 chooseSaw(mode){if(!['hand','power'].includes(mode)||!['clamp','saw'].includes(this.step)||this.power||this.rpm>.03||this.step==='saw'&&this.progress>0)return false;this.sawMode=mode;this.sawChosen=true;this.index=STEPS.findIndex(s=>s[0]==='clamp');this.progress=0;this.clamped=false;this.clampPlaced=false;this.clampTurns=0;this.woodAligned=false;this.boardParked=false;this.boardCleared=false;this.machineTravel=0;return true;}
 removeClamp(){if(this.step!=='saw'||this.progress<1||this.power||this.rpm>.03||this.clamped||this.handSawOut)return false;this.clampPlaced=false;return true;}
 storeOffcut(){if(this.progress<1||this.step!=='saw'||this.power||this.rpm>.03||this.clampPlaced||this.sawMode==='hand'&&(this.handSawOut||this.toolsOut.has('clamp')))return false;this.offcutStored=true;return true;}
 next(){if(!this.canLeave||this.index>=STEPS.length-1)return false;if(this.step==='clamp')this.clamped=true;this.index++;this.progress=0;if(this.step==='glue')this.parts[0]=true;return true;}
 measure(cm){if(this.step!=='measure'||!this.started)return;this.measured=Math.max(0,Math.min(90,cm));this.progress=Math.abs(this.measured-this.target)<=1?1:0;}
 motion(tool,x,z,distance){
  if(!this.started||!Number.isFinite(distance)||distance<=0||distance>.75)return false;
  const cut=-1.8+this.target/25;
  if(this.step==='mark'&&this.rulerAligned&&tool==='pencil'&&Math.abs(x-cut)<.025&&Math.abs(z)<.425){this.markBins.add(Math.floor((z+.425)/.85*24));this.progress=Math.min(1,this.markBins.size/22);}
  if(this.step==='saw'&&tool==='saw'&&Math.abs(x-cut)<.2&&Math.abs(z)<.75)this.progress=Math.min(1,this.progress+distance/9.6);
  if(this.step==='sand'&&tool==='sand'&&Math.abs(x-cut)<.22&&Math.abs(z)<.46){const i=Math.min(11,Math.floor((z+.46)/.92*12));for(let j=Math.max(0,i-1);j<=Math.min(11,i+1);j++)this.sandCoverage[j]=Math.min(1,this.sandCoverage[j]+distance*(i===j?3.7:2.6));this.progress=this.sandCoverage.reduce((a,b)=>a+b)/12;if(this.progress>.985)this.progress=1;}
  return this.progress>=1;
 }
 placePart(i,distance){if(this.step!=='assemble'||!this.started||!Number.isInteger(i)||i<0||i>3||this.parts[i]||distance>.35)return false;this.parts[i]=true;this.progress=this.parts.filter(Boolean).length/4;return true;}
 placeScrew(i){if(this.step!=='screws'||!Number.isInteger(i)||i<0||i>=this.screws.length)return false;this.screwPlaced[i]=true;this.progress=this.screwPlaced.filter(Boolean).length/this.screws.length;return true;}
 hold(seconds,tool,slot=0){
  if(!this.started||!Number.isFinite(seconds)||seconds<=0)return;
  seconds=Math.min(.06,seconds);
  const durations={};
  if(durations[this.step]&&tool===this.step)this.progress=Math.min(1,this.progress+seconds/durations[this.step]);
  if(this.step==='screw'&&tool==='drill'&&Number.isInteger(slot)&&slot>=0&&slot<this.screws.length&&this.screwPlaced[slot]){this.screws[slot]=Math.min(1,this.screws[slot]+seconds/3.2);this.progress=this.screws.reduce((a,b)=>a+b,0)/this.screws.length;}
 }
 alignRuler(x,yaw=0){if(this.step!=='mark')return false;this.rulerAligned=Math.abs(x-(-1.8+this.target/25))<.075&&Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw)))<.05;return this.rulerAligned;}
 glueAt(t,amount=.1){if(!this.started||this.step!=='glue'||!Number.isFinite(t)||t<0||t>1)return;const i=Math.min(47,Math.floor(t*48));this.glueCoverage[i]=Math.min(1,this.glueCoverage[i]+Math.min(.25,amount));this.progress=this.glueCoverage.filter(x=>x>=.2).length/48;}
 placeNail(i,distance){if(this.step!=='nails'||!this.started||!Number.isInteger(i)||i<0||i>=this.nails.length||!Number.isFinite(distance)||distance>.3)return false;this.nails[i]=true;this.progress=this.nails.filter(Boolean).length/this.nails.length;return true;}
 strike(i,speed,offset){if(this.step!=='seat'||!this.started||!this.nails[i]||speed<.7||offset>.18||this.clock-this.lastStrike<.23)return false;this.lastStrike=this.clock;this.nailDepth[i]=Math.min(1,this.nailDepth[i]+Math.min(.28,speed*.08));this.progress=this.nailDepth.reduce((a,b)=>a+b)/this.nailDepth.length;return true;}
 checkAngle(distance,yaw,seconds){if(this.step!=='angle'||!this.started||this.progress>=1)return;this.angleTime=distance<.13&&Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw)))<.03?this.angleTime+Math.min(.06,seconds):0;this.progress=Math.min(1,this.angleTime/1.2);}
 toggleSaw(){if(this.step!=='saw'||!this.clamped||!this.clampPlaced||!this.woodAligned||this.machineTravel<.97||!this.started||this.sawMode!=='power'||(this.progress>=1&&!this.power))return false;this.power=!this.power;return true;}
 lowerSaw(pressure){if(this.step!=='saw')return;this.arm=Math.max(0,Math.min(1,pressure));}
 configure(key,value){
  if(this.printing||this.printed)return false;
  const valid=key==='model'?Object.hasOwn(MODELS,value):key==='material'?['PLA','PETG','WOOD-PLA','TPU'].includes(value):key==='quality'?['draft','normal','fine'].includes(value):['color','accentColor'].includes(key)?typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value):false;
  if(!valid)return false;this.config[key]=value;return true;
 }
 startPrint(){if(!this.started||this.step!=='print'||this.printing||this.printed)return false;this.printing=true;this.printPhase='heat';this.phaseTime=0;return true;}
 tick(seconds){const dt=Math.max(0,Math.min(.06,seconds));this.clock+=dt;if(this.glueCoverage.some(x=>x>0))this.glueAge+=dt;this.rpm+=((this.power?1:0)-this.rpm)*Math.min(1,dt*3);if(this.rpm<.005)this.rpm=0;if(this.step==='saw'&&this.sawMode==='power'&&this.clamped&&this.power&&this.rpm>.8&&this.cutContact>this.progress)this.progress=Math.min(this.cutContact,this.progress+dt/2.5);if(!this.printing||this.paused)return;
  this.phaseTime+=dt;this.printElapsed+=dt;const heat={PLA:[205,60],PETG:[235,75],'WOOD-PLA':[200,55],TPU:[215,45]}[this.config.material];
  if(this.printPhase==='heat'){const a=Math.min(1,this.phaseTime/PRINT_HEAT);this.nozzle=20+(heat[0]-20)*a;this.bed=20+(heat[1]-20)*a;if(a>=1){this.printPhase='layers';this.phaseTime=0;}return;}
  if(this.printPhase==='cool'){const a=Math.min(1,this.phaseTime/PRINT_COOL);this.nozzle=heat[0]+(35-heat[0])*a;this.bed=heat[1]+(30-heat[1])*a;if(a>=1){this.printing=false;this.printed=true;this.printPhase='ready';}return;}
  const duration=PRINT_LAYERS[this.config.quality];this.progress=Math.min(1,this.progress+dt/duration);if(this.progress>=1){this.printPhase='cool';this.phaseTime=0;}
 }
 attach(){if(this.step!=='attach'||!this.printed)return false;this.attached=true;this.progress=1;return this.next();}
}
