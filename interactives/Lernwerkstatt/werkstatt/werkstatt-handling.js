// SPDX-FileCopyrightText: 2026 Christoph Medicus
// SPDX-License-Identifier: MIT
import {joinery,wrapAngle,slideTranslation} from './werkstatt-contracts.js';

const goggles=`<svg viewBox="0 0 100 40" aria-hidden="true"><defs><linearGradient id="glens" x2="0" y2="1"><stop stop-color="#dff2f4" stop-opacity=".8"/><stop offset="1" stop-color="#93acb0" stop-opacity=".25"/></linearGradient></defs><path d="M3 9Q22 1 43 9L46 14H54L57 9Q78 1 97 9L94 31Q77 39 58 31L54 22H46L42 31Q23 39 6 31Z" fill="url(#glens)" stroke="#35444a" stroke-width="3"/><path d="M9 10 39 10M61 10 91 10" stroke="#f3faf9" stroke-width="2" opacity=".8"/></svg>`;
const earmuffs=`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M14 54V28C14 0 66 0 66 28V54" fill="none" stroke="#252e33" stroke-width="9"/><path d="M14 44V28C14 7 66 7 66 28V44" fill="none" stroke="#6e777c" stroke-width="3"/><rect x="5" y="42" width="19" height="30" rx="8" fill="#252a2d"/><rect x="8" y="43" width="11" height="26" rx="5" fill="#b27534"/><rect x="56" y="42" width="19" height="30" rx="8" fill="#252a2d"/><rect x="61" y="43" width="11" height="26" rx="5" fill="#b27534"/></svg>`;
const controlsPreview=`<div class="ws13-preview" aria-label="Steuerung vor dem Start">
 <figure>
  <svg viewBox="0 0 152 58" role="img" aria-label="Blau markiertes Maßband neben einem Holzbrett">
   <path fill="#f3e7d2" d="M0 0h152v58H0z"/>
   <path fill="#bf9262" d="M63 16h72v24H63z"/><path stroke="#a77c51" d="M69 23h56m-51 9h52"/>
   <path d="M17 37V25a9 9 0 0 1 9-9h16a9 9 0 0 1 9 9v12H17z" fill="#35b8b0" stroke="#154d55" stroke-width="2"/>
   <path fill="#f9da87" d="M26 23h12v10H26z"/><path stroke="#f9da87" stroke-width="3" d="M50 33h12"/>
   <path stroke="#268e92" stroke-linecap="round" stroke-width="2" d="M16 12l-4-4m23 4V7m15 6l4-4"/>
  </svg>
  <figcaption><strong>Blaue Markierung</strong><span>Sie zeigt dir, was als Nächstes dran ist. Lies dazu den Hinweis oben im Bild.</span></figcaption>
 </figure>
 <figure>
  <svg viewBox="0 0 152 58" role="img" aria-label="Mausrad mit Pfeil nach oben für weiter weg und Pfeil nach unten für näher">
   <path fill="#e1ebe7" d="M0 0h152v58H0z"/>
   <rect x="61" y="6" width="30" height="46" rx="14" fill="#fffdf3" stroke="#355657" stroke-width="2"/>
   <rect x="73" y="14" width="6" height="15" rx="3" fill="#35b8b0" stroke="#355657"/>
   <path d="M49 32V16m-5 5 5-5 5 5m49 5v16m-5-5 5 5 5-5" fill="none" stroke="#217b76" stroke-linecap="round" stroke-width="2"/>
   <path d="M66 33h20" stroke="#b3c2b9"/>
  </svg>
  <figcaption><strong>Mausrad beim Greifen</strong><span>Rolle hoch für weiter weg, runter für näher zu dir.</span></figcaption>
 </figure>
</div>`;

function showEntryScene(root,titleId,content){
 root.querySelector('.ws3-safety-room')?.remove();
 const scene=document.createElement('section');
 scene.className='ws3-safety-room';scene.setAttribute('aria-labelledby',titleId);
 scene.innerHTML=content;root.append(scene);
 return scene;
}

export function showWelcome({root,base,onContinue,onHelp}){
 const host=showEntryScene(root,'ws21WelcomeTitle',`
  <div class="ws21-welcome-card">
   <img class="ws21-welcome-photo" src="${new URL('assets/werkbank-foto.jpg',base)}" alt="Werkbank mit Holz, Hammer, Winkel und Akkuschrauber">
   <div class="ws21-welcome-copy">
    <img class="ws3-safety-logo" src="${new URL('assets/ws-quinoa-logo.jpg',base)}" alt="Quinoa">
    <h2 id="ws21WelcomeTitle">Herzlich willkommen in der Lernwerkstatt.</h2>
    ${controlsPreview}
    <footer class="ws21-entry-actions">
     <button type="button" class="ws3-btn ws3-primary" data-welcome-continue>Weiter zur Schutzausrüstung</button>
     <button type="button" class="ws3-btn" data-welcome-help>Bedienung</button>
     <button type="button" class="ws3-btn" data-safety-close>Zur Tour</button>
    </footer>
   </div>
  </div>`);
 const next=host.querySelector('[data-welcome-continue]');
 next.onclick=onContinue;
 host.querySelector('[data-welcome-help]').onclick=onHelp;
 host.querySelector('[data-safety-close]').onclick=()=>window.closeWorkshop();
 next.focus();
}

export function showSafetyPhoto({root,base,game,onBegin,onBack}){
 const gear=game.photoGear;
 const host=showEntryScene(root,'ws21SafetyTitle',`
  <div class="ws3-safety-card ws21-safety-card">
   <div class="ws3-person-photo">
    <div class="ws4-photo-window" role="img" aria-label="Drei Ausrüstungsstufen">
     <img src="${new URL('assets/safety-stages.png',base)}" alt="Handwerker ohne Schutz, mit Schutzbrille und mit Schutzbrille und Gehörschutz">
    </div>
    <small>KI-generierte Lernvisualisierung</small>
   </div>
   <div class="ws3-safety-text">
    <h2 id="ws21SafetyTitle">Schutzbrille und Gehörschutz</h2>
    <div class="ws3-photo-gear">
     <button type="button" data-ppe="glasses">Schutzbrille anziehen</button>
     <button type="button" data-ppe="ears">Gehörschutz anziehen</button>
    </div>
    <p class="ws3-safety-status" role="status"></p>
    <ul class="ws4-rules">
     <li>Ruhig arbeiten und den Arbeitsplatz frei halten.</li>
     <li>Holz sichern. Hände vom Schnittbereich fernhalten.</li>
     <li>Vor Umräumen oder Entnehmen die Maschine ausschalten und den Stillstand abwarten.</li>
    </ul>
    <small>Echte Maschinen nur nach Einweisung und unter Aufsicht benutzen.</small>
    <footer class="ws21-entry-actions">
     <button type="button" class="ws3-btn ws3-primary" data-safety-start>Werkstatt betreten</button>
     <button type="button" class="ws3-btn" data-safety-back>Zur Begrüßung</button>
    </footer>
   </div>
  </div>`);

 const glasses=host.querySelector('[data-ppe="glasses"]'),ears=host.querySelector('[data-ppe="ears"]');
 const status=host.querySelector('.ws3-safety-status'),start=host.querySelector('[data-safety-start]');
 const photo=host.querySelector('.ws4-photo-window img');
 function sync(){
  glasses.setAttribute('aria-pressed',String(gear.glasses));ears.setAttribute('aria-pressed',String(gear.ears));
  ears.disabled=!gear.glasses;start.disabled=!(gear.glasses&&gear.ears);
  photo.style.transform=`translateX(-${gear.ears?200/3:gear.glasses?100/3:0}%)`;
  status.textContent=gear.ears?'Gut vorbereitet. Du kannst beginnen.':gear.glasses?'Jetzt den Gehörschutz anziehen.':'Beginne mit der Schutzbrille.';
 }
 glasses.onclick=()=>{gear.glasses=true;sync();};
 ears.onclick=()=>{if(!ears.disabled){gear.ears=true;sync();}};
 start.onclick=()=>{if(game.start(gear.glasses,gear.ears))onBegin();};
 host.querySelector('[data-safety-back]').onclick=onBack;
 sync();(gear.ears?start:gear.glasses?ears:glasses).focus();
}

export function createHandling(c){
 const {T,scene,camera,renderer,root,game,tools,details,homes,product,parts,ghosts,partHomes,screwTargets,room,box,cyl,group,mat,wood,steel,iron,rubber,clearGroup,hit,point,isPlayable,orbit,emitDust,emitChips,getBoard,getWaste,printer}=c,canvas=renderer.domElement,Y=new T.Vector3(0,1,0);
 const tapeDock=new T.Vector3(-2.04,3.59,.63);
 const other={ruler:details.ruler,...tools};let active=null,step='',guideClock=0,lastGeo='',toolIntro=false,returnView='',workOffset=new T.Vector3();const homeCache=new Map(),dragRay=new T.Raycaster(),ndc=new T.Vector2();
 function rayPoint(e,plane){const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);dragRay.setFromCamera(ndc,camera);return dragRay.ray.intersectPlane(plane,new T.Vector3());}
 function anchor(a,e){a.plane=new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new T.Vector3()),a.g.getWorldPosition(new T.Vector3()));const p=rayPoint(e,a.plane);a.offset=p?a.g.getWorldPosition(new T.Vector3()).sub(p):new T.Vector3();}
 function carryPoint(e){const p=active?.plane&&rayPoint(e,active.plane);return p?p.add(active.offset):point(e,active?.lift||4.15);}
 const loader=new T.TextureLoader(),floor=room.room.children[0];floor.material=mat('#ded8c8',.97);floor.material.map=loader.load(new URL('assets/floor-color.jpg',c.base).href);floor.material.map.colorSpace=T.SRGBColorSpace;floor.material.normalMap=loader.load(new URL('assets/floor-normal.jpg',c.base).href);for(const t of [floor.material.map,floor.material.normalMap]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3.5,3.5);}floor.material.normalScale=new T.Vector2(.18,.18);
 const {filament,filamentRings,feedGuide}=c;
 const feed=new T.Mesh(new T.CylinderGeometry(.012,.012,1,8),new T.MeshStandardMaterial({color:game.config.color}));
 const guideTube=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([
  new T.Vector3(1.12,2.13,-.55),new T.Vector3(.98,2.38,-.55),feedGuide.position.clone()
 ]),18,.021,8,false),mat('#a3b4b1',.55));
 printer.add(feed,guideTube);
 const furniture=group(6.7,0,-12.9);box(4,3.2,1.8,mat('#647077',.65,.3),0,1.68,0,furniture);for(const x of [-1.6,1.6])for(const z of [-.6,.6])box(.13,.25,.13,rubber,x,.125,z,furniture);for(let i=0;i<4;i++){box(3.75,.65,.08,mat('#87949a',.6,.35),0,.52+i*.72,.95,furniture);box(1.25,.06,.12,steel,0,.62+i*.72,1.04,furniture);}
 const bin=group(13.13,0,-13.02);
 box(1.05,1.22,.91,mat('#495c62',.78,.22),0,.64,0,bin);
 box(1.11,.16,.98,rubber,0,1.31,0,bin);
 box(.59,.032,.24,mat('#22292c'),0,1.395,.05,bin);
 const v=p=>new T.Vector3(...p),bladeSpin=group(0,0,1,details.arm);details.arm.remove(details.blade);details.blade.position.set(0,0,0);details.blade.rotation.set(0,0,Math.PI/2);bladeSpin.add(details.blade);
 // Mounted board with feet; shelves are beside it, never behind it.
 room.peg.position.set(0,5.08,-5.36);clearGroup(room.peg);box(6.6,2.1,.12,mat('#9f8262'),0,0,0,room.peg);for(const x of [-3.1,3.1])box(.13,5.8,.14,iron,x,-2.2,-.08,room.peg);box(6.8,.15,.5,wood,0,-1.1,.1,room.peg);
 
 clearGroup(room.rack);room.rack.position.set(-6,0,-.5);for(const x of [-1.45,1.45])box(.1,5.3,.12,iron,x,2.65,0,room.rack);for(const y of [.5,2.2,3.7,5.2])box(3,.12,1.1,wood,0,y,0,room.rack);room.stock.forEach(o=>o.visible=false);
 const offcutSlot=group(-6,3.78,-.5);
 const railBase=group();
 for(let i=0;i<2;i++)box(.10,.065,3.45,steel,0,3.635,-1.17,railBase);
 const extension=box(3.85,.18,2.05,wood,-.62,3.5,-3.425);
 box(3.85,.18,.04,iron,-.62,3.5,-2.405);
 for(const x of [-2.31,.99])box(.16,3.41,.16,iron,x,1.705,-4.17);
 const boardHome=new T.Vector3(0,3.72,.15),boardPark=new T.Vector3(-2.51,3.72,1.78);
 const workBed=new T.Vector3(0,3.90,.15),cutRest=new T.Vector3(-2.73,3.72,1.78);
 const controls=.96;
 function surfaceMark(points,color='#5ee2ce',loop=false,parent=scene){
  const Geometry=loop?T.LineLoop:T.LineSegments;
  const line=new Geometry(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color,transparent:true,opacity:.52,depthWrite:false}));
  parent.add(line);line.visible=false;return line;
 }
 function footprint(w,d,parent=scene){
  return surfaceMark([v([-w/2,0,-d/2]),v([w/2,0,-d/2]),v([w/2,0,d/2]),v([-w/2,0,d/2])],'#5ee2ce',true,parent);
 }
 function landingArea(w,d,parent=scene){
  const area=footprint(w,d,parent);
  const border=area.material;
  border.color.set('#ffda79');
  border.opacity=1;
  const fill=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
   color:'#edaa35',transparent:true,opacity:.30,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  }));
  fill.rotation.x=-Math.PI/2;fill.position.y=-.002;area.add(fill);
  const stripMaterial=new T.MeshBasicMaterial({color:'#ffe29a',depthWrite:false});
  for(const z of [-d/2,d/2]){
   const mesh=new T.Mesh(new T.PlaneGeometry(w,.025),stripMaterial);
   mesh.rotation.x=-Math.PI/2;mesh.position.set(0,.001,z);area.add(mesh);
  }
  for(const x of [-w/2,w/2]){
   const mesh=new T.Mesh(new T.PlaneGeometry(.025,d),stripMaterial);
   mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.001,0);area.add(mesh);
  }
  area.userData.landingArea={fill,border,stripMaterial,anchor:new T.Vector3(0,0,d/2)};
  return area;
 }
 const stageMark=landingArea(3.6,.85),bedMark=landingArea(1.37,.78);
 const tapeBay=footprint(.53,.48),sandBay=footprint(.53,.48);
 const printMark=footprint(1,1);
 const screwMark=surfaceMark([
  v([-.031,0,0]),v([.031,0,0]),v([0,0,-.031]),v([0,0,.031])
 ]);
 const slotOutline=landingArea(1,.85,offcutSlot);slotOutline.position.y=-.014;
 const tapeMark=footprint(.46,.29);tapeMark.position.set(tapeDock.x,3.597,tapeDock.z);
 const clampMark=footprint(.21,.22);
 const edgeMark=surfaceMark([v([0,0,-.405]),v([0,0,.405]),v([0,-.061,-.405]),v([0,-.061,.405])]);
 const handMark=surfaceMark([v([0,0,-.415]),v([0,0,.415])]);
 const angleMark=surfaceMark([v([0,0,0]),v([.33,0,0]),v([0,0,0]),v([0,0,.36])]);
 const glueMark=surfaceMark([new T.Vector3(),new T.Vector3()]);
 const glueDock=surfaceMark(Array.from({length:28},(_,i)=>v([.168*Math.cos(i/28*Math.PI*2),0,.168*Math.sin(i/28*Math.PI*2)])),'#d2aa57',true);
 glueDock.position.set(-4,3.599,-.9);
 const localMarks=[stageMark,bedMark,slotOutline,tapeMark,tapeBay,sandBay,printMark,screwMark,clampMark,edgeMark,handMark,angleMark,glueMark,glueDock];
 const machineGrip=box(.13,.13,.35,rubber,1.05,.155,.895,details.machine);c.addPick(machineGrip,'machine-slide','Kappsäge auf der Schiene vorziehen');
 box(1.82,.055,1.64,steel,0,.004,0,details.machine);
 box(1.05,.12,.43,iron,0,.08,-.83,details.machine);
 box(.32,1.24,.30,iron,0,.69,-1,details.machine);
 cyl(.14,.14,.5,steel,0,1.3,-1,details.machine).rotation.z=Math.PI/2;
 box(.43,.11,.15,iron,.87,.105,.76,details.machine);box(.10,.10,.26,iron,1.05,.105,.89,details.machine);
 for(const g of details.pickables.filter(o=>['saw-power','saw-off'].includes(o.userData.pick))){
  g.position.z=controls;box(.39,.12,.32,iron,g.position.x,.105,controls,details.machine);
 }
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,tooth=box(.012,.055,.07,steel,0,Math.cos(a)*.62,Math.sin(a)*.62,bladeSpin);tooth.rotation.x=-a;}
 const powerOn=details.pickables.find(g=>g.userData.pick==='saw-power');
 const powerOff=details.pickables.find(g=>g.userData.pick==='saw-off');
 const glyph=mat('#f9efcc');
 for(const b of [powerOn,powerOff])cyl(.107,.107,.04,rubber,0,-.019,0,b);
 box(.028,.009,.085,glyph,0,.03,0,powerOn);
 const offSymbol=new T.Mesh(new T.TorusGeometry(.046,.008,8,24),glyph);
 offSymbol.rotation.x=-Math.PI/2;offSymbol.position.y=.031;powerOff.add(offSymbol);
 c.addPick(tools.clamp,'clamp','Schraubzwinge aus der Ablage nehmen');const turnProxy=new T.Mesh(new T.SphereGeometry(.19,16,12),new T.MeshBasicMaterial({visible:false}));turnProxy.position.set(.47,.94,0);tools.clamp.add(turnProxy);c.addPick(turnProxy,'clamp-grip','Im Uhrzeigersinn drehen');
 const clampHand=tools.clamp.children.find(o=>o.geometry?.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-.3)<.001),clampRod=tools.clamp.children.find(o=>o.geometry?.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-.5)<.001),clampPad=tools.clamp.children.find(o=>o.geometry?.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-.06)<.001);
 c.addPick(getBoard(),'work-board','Holzplatte an der Schnittmarkierung ausrichten');
 const hint=document.createElement('div');hint.className='ws9-instruction';hint.setAttribute('role','status');hint.hidden=true;
 const targetLabel=document.createElement('span');targetLabel.className='ws12-placement';targetLabel.hidden=true;
 targetLabel.setAttribute('aria-hidden','true');
 root.querySelector('.ws3-view').append(hint,targetLabel);
 let controlHint=null,highlighted=null,destination=null,highlightMaterials=[],pulseAt=0;
 const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)'),glow=new T.Color('#42f3db');
 const counter=document.createElement('div');counter.className='ws3-live-measure';counter.setAttribute('role','status');root.querySelector('.ws3-view').append(counter);const turnHint=document.createElement('button');turnHint.type='button';turnHint.className='ws3-turn-hint';turnHint.textContent='↻';turnHint.setAttribute('aria-label','Zwinge durch kreisförmiges Ziehen spannen oder lösen');root.querySelector('.ws3-view').append(turnHint);let knob=null;turnHint.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const r=turnHint.getBoundingClientRect();knob={x:r.left+r.width/2,y:r.top+r.height/2};knob.a=Math.atan2(e.clientY-knob.y,e.clientX-knob.x);turnHint.setPointerCapture(e.pointerId);});turnHint.addEventListener('pointermove',e=>{if(!knob)return;e.preventDefault();const a=Math.atan2(e.clientY-knob.y,e.clientX-knob.x);game.turnClamp(wrapAngle(a-knob.a));knob.a=a;});for(const type of ['pointerup','pointercancel','lostpointercapture'])turnHint.addEventListener(type,()=>knob=null);
 const releaseClamp=document.createElement('button');releaseClamp.className='ws3-btn ws5-release';releaseClamp.textContent='Zwinge lösen · halten';releaseClamp.hidden=true;let loosen=false;releaseClamp.addEventListener('pointerdown',e=>{e.preventDefault();loosen=true;releaseClamp.setPointerCapture(e.pointerId);});for(const type of ['pointerup','pointercancel','lostpointercapture'])releaseClamp.addEventListener(type,()=>loosen=false);releaseClamp.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();loosen=true;}});releaseClamp.addEventListener('keyup',()=>loosen=false);root.querySelector('.ws3-view').append(releaseClamp);
 const returnButton=document.createElement('button');returnButton.className='ws3-btn ws3-return-tool';returnButton.textContent='Werkzeug zur Ablage zurücklegen';returnButton.hidden=true;returnButton.onclick=()=>{const id=toolToReturn();if(id)store(id);cancel();};root.querySelector('.ws3-view').append(returnButton);
 const sideButtons=document.createElement('div');sideButtons.className='ws3-side-views';sideButtons.innerHTML='<span>Verbindung ansehen:</span><button data-side="left">Links</button><button data-side="right">Rechts</button><button data-side="back">Rückseite</button>';sideButtons.addEventListener('click',e=>{const side=e.target.dataset.side;if(side)c.faceView(side);});root.querySelector('.ws3-view').append(sideButtons);
 const sawChoice=document.createElement('section');sawChoice.className='ws4-saw-choice';sawChoice.hidden=true;sawChoice.setAttribute('role','dialog');sawChoice.setAttribute('aria-label','Säge auswählen');sawChoice.innerHTML=`<div><span class="ws3-eyebrow">VOR DEM EINRICHTEN</span><h2>Wie möchtest du sägen?</h2><p>Die gewählte Säge bestimmt den Arbeitsplatz.</p><div class="ws4-saw-cards"><button data-choice="hand"><img src="${new URL('assets/saw-hand-photo.jpg',c.base)}" alt="Foto einer Handsäge"><b>Handsäge</b><span>Werkstück an der Bank sichern</span></button><button data-choice="power"><img src="${new URL('assets/saw-power-photo.jpg',c.base)}" alt="Foto einer Kappsäge"><b>Virtuelle Kappsäge</b><span>Maschinenplatz vorbereiten</span></button></div><small>Fotos: Asmith6980 · CC BY-SA 3.0; Ewen Roberts / Luigi Chiesa · CC BY 2.0. Quellen im Paket.</small></div>`;root.append(sawChoice);sawChoice.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(!b||!game.chooseSaw(b.dataset.choice))return;workOffset.set(0,0,0);game.woodAligned=game.sawMode==='hand';sawChoice.hidden=true;cancel();});
 const chooseButton=document.createElement('button');chooseButton.className='ws3-btn ws4-rechoose';chooseButton.textContent='Säge neu wählen';chooseButton.onclick=()=>{if(game.power||game.rpm>.03||game.step==='saw'&&game.progress>0)return;sawChoice.hidden=false;};root.querySelector('.ws3-view').append(chooseButton);
 sawChoice.querySelector('small').textContent='Fotos: Mnemosine / Bigforrap · Public Domain; Ewen Roberts / Luigi Chiesa · CC BY 2.0. Quellen im Paket.';
 const screwTray=group(1.65,3.59,1.45);box(.63,.055,.44,steel,0,.028,0,screwTray);
 function trayRim(g,w,d,color,height=.14){
  const m=mat(color,.77);
  for(const x of [-w/2,w/2])box(.045,height,d+.04,m,x,height/2,0,g);
  for(const z of [-d/2,d/2])box(w,height,.04,m,0,height/2,z,g);
 }
 details.nailTray.position.y=3.59;
 trayRim(details.nailTray,.58,.42,'#33615e');trayRim(screwTray,.67,.47,'#586875');
 const toolTray=group(-2.65,3.59,-1.60);
 box(1.24,.03,.62,mat('#516361'),0,.015,0,toolTray);trayRim(toolTray,1.27,.64,'#3c4d4d',.077);
 box(.036,.054,.60,iron,-.01,.047,0,toolTray);c.addPick(screwTray,'screws-tray','Schraube aus der Schale nehmen');const stockScrews=[],stockNails=[];
 for(let i=0;i<8;i++){const n=group(-.18+(i%4)*.11,.07,Math.floor(i/4)*.13-.07,details.nailTray);cyl(.008,.008,.18,steel,0,0,0,n);cyl(.025,.025,.015,steel,0,.09,0,n);n.rotation.x=1.5;stockNails.push(n);const s=group(-.2+(i%4)*.13,.09,Math.floor(i/4)*.14-.07,screwTray);cyl(.012,.012,.2,steel,0,0,0,s);cyl(.03,.02,.025,steel,0,.11,0,s);s.rotation.x=1.5;stockScrews.push(s);}details.nailTray.children.slice(1,6).forEach(o=>o.visible=false);
 // A genuinely open cup: outer wall, rim, inner wall and a recessed floor.
 clearGroup(details.cup);details.cup.position.set(-3.65,3.59,-1.55);const profile=[[0,0],[.16,0],[.195,.44],[.17,.44],[.143,.045],[0,.045]].map(([x,y])=>new T.Vector2(x,y));const cupMesh=new T.Mesh(new T.LatheGeometry(profile,48),mat('#798b90',.42,.5));cupMesh.castShadow=cupMesh.receiveShadow=true;details.cup.add(cupMesh);const rim=new T.Mesh(new T.TorusGeometry(.181,.008,8,48),steel);rim.rotation.x=Math.PI/2;rim.position.y=.44;details.cup.add(rim);
 // Square corner is the tool origin; both arms are above the timber, not inside it.
 for(const child of [...tools.glue.children])if(child.geometry?.type==='PlaneGeometry'){tools.glue.remove(child);child.geometry.dispose();child.material.map?.dispose();child.material.dispose();}
 const labelCanvas=document.createElement('canvas');labelCanvas.width=2048;labelCanvas.height=640;const labelContext=labelCanvas.getContext('2d');labelContext.fillStyle='#ded1ac';labelContext.fillRect(0,0,2048,640);labelContext.fillStyle='#294347';labelContext.textAlign='center';labelContext.font='bold 142px sans-serif';labelContext.fillText('HOLZLEIM',1024,220);labelContext.font='110px sans-serif';labelContext.fillText('PVA',1024,390);labelContext.font='65px sans-serif';labelContext.fillText('250 ml · Werkstatt',1024,520);const bottleMap=new T.CanvasTexture(labelCanvas);bottleMap.colorSpace=T.SRGBColorSpace;const wrappedLabel=new T.Mesh(new T.CylinderGeometry(.161,.161,.28,64,1,true),new T.MeshStandardMaterial({map:bottleMap,roughness:.7}));wrappedLabel.position.y=.5;wrappedLabel.rotation.set(0,Math.PI,Math.PI);tools.glue.add(wrappedLabel);
 clearGroup(tools.angle);box(.12,.018,.94,steel,.06,0,.47,tools.angle);box(.78,.018,.12,steel,.39,0,.06,tools.angle);box(.15,.018,.22,iron,.075,0,.11,tools.angle);
 function rulerMap(cm,w=1800,bg='#c8cfd0'){const cv=document.createElement('canvas');cv.width=w;cv.height=180;const cx=cv.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,w,180);cx.strokeStyle='#131b1c';cx.fillStyle='#11191b';cx.lineWidth=2;for(let i=0;i<=cm*10;i++){let x=i/(cm*10)*w;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,i%10===0?62:i%5===0?39:23);cx.stroke();if(i%10===0){cx.font='bold '+(cm>40?32:40)+'px sans-serif';cx.textAlign=i===0?'left':i===cm*10?'right':'center';cx.fillText(String(i/10),x,124);}}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t;}
 for(const [w,d,x,z,cm] of [[.105,.87,.06,.47,20],[.68,.105,.39,.06,15]]){const face=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:rulerMap(cm),roughness:.5,metalness:.3}));face.rotation.x=-Math.PI/2;face.position.set(x,.019,z);tools.angle.add(face);}
 const bandMap=rulerMap(90,4096,'#e1c772'),bandFace=new T.Mesh(new T.PlaneGeometry(1,.17),new T.MeshBasicMaterial({map:bandMap}));bandFace.rotation.x=-Math.PI/2;scene.add(bandFace);
 const split=group(),left=box(1,.18,.85,wood,0,3.72,.15,split),right=box(1,.18,.85,wood,0,3.72,.15,split),bridge=box(.018,.18,.85,wood,0,3.72,.15,split);c.addPick(right,'offcut','Abgetrenntes Restholz ins Regal legen');c.addPick(left,'cut-board','Zugeschnittenes Holz von der Säge nehmen');
 // Continuous bead, interpolated between visited cells instead of disconnected large dots.
 const glueLine=new T.InstancedMesh(new T.CylinderGeometry(.015,.015,1,10),new T.MeshStandardMaterial({color:'#efe9d2',roughness:.2,transparent:true,opacity:.85}),96);scene.add(glueLine);const tmp=new T.Object3D();glueLine.count=96;
 function pose(g,contact,normal,offset){g.position.copy(contact).addScaledVector(normal,offset);g.quaternion.setFromUnitVectors(Y,normal);}
 function worldPose(g,offset=0){const normal=g.userData.normal.clone().transformDirection(product.matrixWorld),p=g.getWorldPosition(new T.Vector3()).addScaledVector(normal,offset);return{p,n:normal};}
 function targetScreen(e,targets,limit=55,filter=()=>true){let index=-1,best=limit;targets.forEach((g,i)=>{if(!filter(i))return;const p=g.getWorldPosition(new T.Vector3()).project(camera),r=canvas.getBoundingClientRect(),d=Math.hypot((p.x+1)*r.width/2+r.left-e.clientX,(1-p.y)*r.height/2+r.top-e.clientY);if(d<best){best=d;index=i;}});return index;}
 function setHome(id,center,rotation){const g=other[id];if(!g)return;const oldP=g.position.clone(),oldQ=g.quaternion.clone();g.rotation.set(...rotation);g.position.set(0,0,0);const b=new T.Box3().setFromObject(g);if(b.isEmpty()||!Number.isFinite(b.min.x)){g.position.copy(oldP);g.quaternion.copy(oldQ);return;}g.position.copy(v(center).sub(b.getCenter(new T.Vector3())));homes[id]={p:g.position.clone(),r:g.rotation.clone()};if(game.toolsOut.has(id)||(active?.id===id)){g.position.copy(oldP);g.quaternion.copy(oldQ);}}
 function calibrateHomes(){for(const [id,p,r] of [['saw',[-1.9,5.05,-5.1],[0,Math.PI/2,0]],['seat',[.05,5.12,-5.1],[0,0,-Math.PI/2]],['drill',[1.25,4.95,-4.95],[0,0,-Math.PI/2]],['angle',[2.7,5.25,-5.1],[Math.PI/2,0,0]]]){const g=other[id];let sig='';g.traverse(o=>{if(o.isMesh&&!o.userData.pickProxy)sig+=o.geometry.uuid;});if(homeCache.get(id)!==sig){homeCache.set(id,sig);for(const child of [...g.children])if(child.userData.pickProxy){g.remove(child);child.geometry.dispose();child.material.dispose();}setHome(id,p,r);g.updateWorldMatrix(true,true);const b=visibleBox(g).applyMatrix4(g.matrixWorld.clone().invert()),size=b.getSize(new T.Vector3()).addScalar(.22),proxy=new T.Mesh(new T.BoxGeometry(Math.max(.24,size.x),Math.max(.24,size.y),Math.max(.24,size.z)),new T.MeshBasicMaterial({visible:false}));proxy.position.copy(b.getCenter(new T.Vector3()));proxy.userData={pickProxy:true,pick:id,name:id==='seat'?'Metallhammer':g.userData.name};g.add(proxy);}}
  homes.pencil={p:new T.Vector3(-3.74,3.635,-1.55),r:new T.Euler(0,0,-.08)};homes.ruler={p:new T.Vector3(-3.58,4.231,-1.55),r:new T.Euler(Math.PI/2,0,0)};homes.tape={p:new T.Vector3(-2.95,3.595,-1.6),r:new T.Euler(0,0,0)};homes.sand={p:new T.Vector3(-2.35,3.585,-1.6),r:new T.Euler(0,0,0)};homes.glue={p:new T.Vector3(-4,4.404,-.9),r:new T.Euler(0,0,Math.PI)};homes.clamp={p:new T.Vector3(-6,5.38,-.5),r:new T.Euler(Math.PI/2,0,0)};
 }
 function park(id){const g=other[id],h=homes[id];if(g&&h){g.position.copy(h.p);g.rotation.copy(h.r);g.scale.setScalar(1);}}
 function toolToReturn(){
  if(game.step==='saw'&&game.sawMode==='hand'&&game.progress>=1){
   if(game.handSawOut)return 'saw';
   if(!game.clamped&&(game.clampPlaced||game.toolsOut.has('clamp')))return 'clamp';
   return null;
  }
  return other[active?.id]?active.id:[...game.toolsOut].at(-1);
 }
 function store(id){const g=other[id];if(!g||!homes[id])return false;
  if(id==='clamp'&&game.handSawOut){
   root.querySelector('#ws3Readout').textContent='Zuerst die Handsäge zurücklegen.';return false;
  }
  if(id==='tape'&&(game.measureLocked&&game.step==='measure'||game.step==='mark'&&game.progress<1)){
   root.querySelector('#ws3Readout').textContent='Das Maßband bleibt bis zum Ende der Markierung am Holz.';return false;
  }
  if(id==='clamp'&&game.clampPlaced&&!game.removeClamp()){root.querySelector('#ws3Readout').textContent=game.power||game.rpm>.03?'Erst ausschalten und Stillstand abwarten.':'Die Zwinge ist noch gespannt. Pfeil gegen den Uhrzeigersinn ziehen oder „Zwinge lösen“ halten.';return;}park(id);game.returnTool(id);if(id==='ruler'&&game.progress<1)game.rulerAligned=false;if(id==='tape')game.tapePlaced=false;returnButton.hidden=true;renderer.shadowMap.needsUpdate=true;c.focusAfterReturn(id,homes[id].p);return true;}
 function visibleBox(g){g.updateWorldMatrix(true,true);const b=new T.Box3();g.traverse(o=>{if(o.isMesh&&o.visible&&o.material?.visible!==false&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});return b;}
 function collisionMeshes(g,exclude=[]){
  return g.children.filter(o=>o.visible&&!exclude.includes(o)).map(visibleBox).filter(b=>!b.isEmpty());
 }
 function free(g,p,lowShelf=false){
  const parent=g.parent,local=parent!==scene&&parent!==split;
  const old=g.position.clone(),oldWorld=g.getWorldPosition(new T.Vector3());
  const goal=p.clone();goal.x=T.MathUtils.clamp(goal.x,-7.2,4.35);goal.z=T.MathUtils.clamp(goal.z,-5.1,2.18);goal.y=T.MathUtils.clamp(goal.y,lowShelf?.55:3.54,8.35);
  const oldBox=visibleBox(g),floor=lowShelf?.06:3.59;
  goal.y=Math.max(goal.y,floor+oldWorld.y-oldBox.min.y);
  const useCup=g===details.ruler||g===tools.pencil;
  if(useCup&&active?.extracting&&oldBox.min.y+goal.y-oldWorld.y<4.05){goal.x=oldWorld.x;goal.z=oldWorld.z;}
  const lumber=[getBoard(),...(split.visible?[left,right].filter(o=>o.visible):[])];
  const obstacles=[...Object.values(other),...parts.filter(o=>o.visible),...lumber]
   .filter(o=>o&&o!==g&&o.visible&&!(useCup&&(o===tools.pencil||o===details.ruler))).map(visibleBox);
  obstacles.push(...collisionMeshes(printer,[feed,c.printedHolder]),...collisionMeshes(details.machine),
   ...(c.fixture?.visible?collisionMeshes(c.fixture):[]),...collisionMeshes(railBase),...collisionMeshes(room.rack),...collisionMeshes(room.peg),visibleBox(extension));
  const delta=slideTranslation(oldBox,goal.sub(oldWorld),obstacles);
  const actual=oldWorld.add(new T.Vector3(delta.x,delta.y,delta.z));
  g.position.copy(local?parent.worldToLocal(actual):actual);
  if(useCup&&active?.extracting&&visibleBox(g).min.y>=4.049)active.extracting=false;
  return g.position.distanceToSquared(old)>1e-10;
 }
 function settleBoard(g,goal){
  const old=g.position.clone();
  for(const lift of [4.42,4.31,4.51]){
   g.position.copy(old);
   free(g,new T.Vector3(old.x,lift,old.z));
   free(g,new T.Vector3(goal.x,lift,goal.z));
   if(Math.hypot(g.position.x-goal.x,g.position.z-goal.z)>.035)continue;
   free(g,goal);
   if(g.position.distanceTo(goal)<.034){g.position.copy(goal);return true;}
  }
  g.position.copy(old);
  return false;
 }
 function project(p){const v=p.clone().project(camera),r=canvas.getBoundingClientRect();return{x:(v.x+1)*r.width/2,y:(1-v.y)*r.height/2};}
 function cursor(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
 function screenDistance(e,p){const a=cursor(e),b=project(p);return Math.hypot(a.x-b.x,a.y-b.y);}
 function returnAnchor(id){
  if(id==='ruler'||id==='pencil')return details.cup.position.clone().add(new T.Vector3(0,.5,0));
  const support=supports.get(id)?.g;
  return support?visibleBox(support).getCenter(new T.Vector3()):homes[id]?.p;
 }
 function benchReturn(id){
  return game.progress>=1&&game.step===id&&(id==='sand'||id==='glue');
 }
 function benchReturnNear(e,id,hysteresis){
  const dock=project((id==='sand'?sandBay:glueDock).position),mouse=cursor(e),r=canvas.getBoundingClientRect();
  const radius=T.MathUtils.clamp(Math.min(r.width,r.height)*.24,93,159)*(hysteresis?1.18:1);
  // Mouse clicks can land on the surface mark or on the tool above it.
  const dx=(mouse.x-dock.x)/radius,dy=(mouse.y-dock.y)/(radius*.69);
  const tool=project(homes[id].p);
  return dx*dx+dy*dy<=1||Math.hypot((mouse.x-tool.x)/radius,(mouse.y-tool.y)/(radius*.69))<=1;
 }
 function homeNear(e,id,hysteresis=false){
  if(benchReturn(id))return benchReturnNear(e,id,hysteresis);
  const p=returnAnchor(id);if(!p)return false;
  const r=canvas.getBoundingClientRect(),size=Math.min(r.width,r.height);
  const wide=['glue','seat','drill','angle','saw'].includes(id);
  const limit=id==='angle'&&game.progress>=1?T.MathUtils.clamp(size*.24,104,171):wide?T.MathUtils.clamp(size*.169,69,id==='glue'?124:113):T.MathUtils.clamp(size*.105,39,68);
  return screenDistance(e,p)<(id==='pencil'||id==='ruler'?Math.max(limit,54):limit)*(hysteresis?1.2:1);
 }
 function anchorWood(a,e){
  a.carryY=a.g.position.y;
  a.startX=e.clientX;a.startY=e.clientY;
  const p=point(e,a.carryY);
  a.grip=p?a.g.position.clone().sub(p):new T.Vector3();
  a.grip.y=0;
 }
 function boardGoal(id){
  if(id==='offcut')return offcutSlot.position.clone().add(new T.Vector3(0,.07,0));
  if(id==='cut-board')return cutRest;
  if(game.sawMode==='hand')return boardHome;
  return game.machineTravel<.97?boardPark:workBed;
 }
 function passAt(g,x,y,z,tolerance=.048){
  free(g,new T.Vector3(x,y,z));
  return Math.abs(g.position.x-x)<tolerance&&Math.abs(g.position.y-y)<tolerance&&Math.abs(g.position.z-z)<tolerance;
 }
 function settleOffcut(g,goal){
  const origin=g.position.clone();
  for(const height of [4.13,4.29,4.44]){
   for(const front of [1.33,1.65]){
    g.position.copy(origin);
    if(!passAt(g,origin.x,height,origin.z)||!passAt(g,origin.x,height,front))continue;
    if(!passAt(g,goal.x,height,front)||!passAt(g,goal.x,goal.y+.008,front))continue;
    if(!passAt(g,goal.x,goal.y+.004,goal.z))continue;
    g.position.copy(goal);return true;
   }
  }
  g.position.copy(origin);return false;
 }
 function carryOffcut(a,e){
  if(!travelled(a,e,11)&&!a.placeGoal)return;
  const g=a.g,goal=boardGoal('offcut'),p=point(e,goal.y);
  if(!p)return;
  const r=canvas.getBoundingClientRect();
  const along=Math.min(1.58,visibleBox(g).getSize(new T.Vector3()).x*.55+.21);
  const close=Math.abs(p.x-goal.x)<along&&Math.abs(p.z-goal.z)<1.02||
   screenDistance(e,goal)<T.MathUtils.clamp(r.height*.24,86,145)*(a.placeGoal?1.22:1);
  if(close&&(a.placeGoal||settleOffcut(g,goal))){
   a.placeGoal=goal;root.querySelector('#ws3Tip').textContent='Restholz liegt im Fach · loslassen';return;
  }
  a.placeGoal=null;
  const height=T.MathUtils.clamp(a.carryY+.18,4.13,4.50);
  p.add(a.grip);
  free(g,new T.Vector3(g.position.x,height,g.position.z));
  const front=p.x<-.92?Math.max(1.33,p.z):p.z;
  if(g.position.x>p.x+.24&&p.x<-.92)free(g,new T.Vector3(g.position.x,height,front));
  free(g,new T.Vector3(p.x,height,front));
 }
 function carryWood(a,e){
  if(a.id==='offcut'){carryOffcut(a,e);return;}
  const goal=boardGoal(a.id),p=point(e,a.carryY);
  if(!p)return;
  p.add(a.grip);
  const dims=visibleBox(a.g).getSize(new T.Vector3());
  const over=point(e,goal.y);
  const near=over&&Math.abs(over.x-goal.x)<dims.x*.53+.33&&Math.abs(over.z-goal.z)<.64;
  const gripTarget=goal.clone().sub(a.grip);
  const sticky=a.placeGoal!=null,r=canvas.getBoundingClientRect(),range=T.MathUtils.clamp(r.height*.116,56,94);
  const within=near||screenDistance(e,goal)<range||screenDistance(e,gripTarget)<range*(sticky?1.5:1);
  const moved=Math.hypot(e.clientX-a.startX,e.clientY-a.startY)>13;
  if(!moved&&!sticky)return;
  if(a.id==='work-board'){game.woodAligned=false;game.boardParked=false;}
  if(within&&(moved||sticky)&&(sticky||settleBoard(a.g,goal))){
   a.placeGoal=goal;
   root.querySelector('#ws3Tip').textContent='Holz liegt an der Markierung · loslassen';
  }else{
   a.placeGoal=null;
   if(p.x<-4.42&&a.g.position.x>-4.6)p.x=-4.42;
   free(a.g,p);
  }
  if(a.id==='work-board')workOffset.copy(a.g.position).sub(boardHome);
 }
 function takeAngle(a,e){
  const g=a.g,home=homes.angle.p;
  if(g.position.distanceTo(home)>.22)return;
  a.fromAngleRack=true;
  const p=g.position.clone();p.z+=.45;
  free(g,p);
  anchor(a,e);
 }
 function carryAngle(a,e,p){
  const goal=product.localToWorld(v(joinery(game.project).angle));
  if(game.progress<1&&screenDistance(e,goal)<(a.locked?116:96)){
   a.g.position.copy(goal);a.g.rotation.set(0,0,0);a.locked=true;
   a.fromAngleRack=false;return;
  }
  a.locked=false;
  if(a.fromAngleRack){
   if(!travelled(a,e,11))return;
   const g=a.g;
   const desired=point(e,5.25)||p;
   const clearance=new T.Vector3(g.position.x,5.28,Math.max(g.position.z,-4.42));
   free(g,clearance);
   if(g.position.z>-4.52){
    g.rotation.set(0,0,0);
    desired.y=5.28;
    free(g,desired);
    if(g.position.distanceTo(desired)>.35){
     free(g,new T.Vector3(g.position.x,6.32,g.position.z));
     free(g,new T.Vector3(desired.x,6.32,desired.z));
    }
   }
   if(g.position.z>-2.25){a.fromAngleRack=false;anchor(a,e);}
   return;
  }
  free(a.g,p);
 }
 function travelled(a,e,distance=11){
  return Math.hypot(e.clientX-a.startX,e.clientY-a.startY)>distance;
 }
 function preparePart(a,e){
  if(!a.rackCarry)return true;
  if(!travelled(a,e))return false;
  const g=a.part,bounds=visibleBox(g),pos=g.getWorldPosition(new T.Vector3());
  const front=pos.z+(bounds.max.z-bounds.min.z)/2+.43;
  if(bounds.min.z<.39){
   free(g,new T.Vector3(pos.x,pos.y,Math.max(front,.72)),true);
   if(visibleBox(g).min.z<.31)return false;
  }
  g.getWorldPosition(pos);
  const raise=Math.max(0,4.04-visibleBox(g).min.y);
  free(g,new T.Vector3(pos.x,pos.y+raise,pos.z),true);
  if(visibleBox(g).min.y<3.99)return false;
  a.rackCarry=false;
  a.workHeight=g.getWorldPosition(pos).y;
  const pointer=point(e,a.workHeight);
  a.workGrip=pointer?pos.clone().sub(pointer):new T.Vector3();
  return true;
 }
 function carryPart(a,e,p){
  const level=point(e,a.workHeight);
  const goal=level?level.add(a.workGrip):p;
  free(a.part,goal);
 }
 function liftFromCup(a,e){
  if(!a.extracting)return true;
  if(!travelled(a,e))return false;
  const pos=a.g.position.clone();
  pos.y+=Math.max(0,4.14-visibleBox(a.g).min.y);
  free(a.g,pos);
  if(a.extracting)return false;
  anchor(a,e);
  return true;
 }
 function tapeCoordinate(e){
  const start=new T.Vector3(-1.8,3.82,tapeDock.z),end=new T.Vector3(1.8,3.82,tapeDock.z);
  const a=project(start),b=project(end),q=cursor(e),dx=b.x-a.x,dy=b.y-a.y;
  const fraction=T.MathUtils.clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/Math.max(1,dx*dx+dy*dy),-.05,1.05);
  const firstDepth=-start.applyMatrix4(camera.matrixWorldInverse).z,lastDepth=-end.applyMatrix4(camera.matrixWorldInverse).z;
  const depth=lastDepth+fraction*(firstDepth-lastDepth);
  return 90*fraction*firstDepth/Math.max(.05,depth);
 }
 function pullTape(e){
  const raw=tapeCoordinate(e)+active.tapeOffset;
  const close=Math.abs(raw-game.target)<(active.tapeDetent?1.15:.57);
  active.tapeDetent=close;
  game.measure(close?game.target:raw);
 }
 function take(id,e){const g=other[id];if(!g)return;const extracting=(id==='ruler'||id==='pencil')&&!game.toolsOut.has(id);game.takeTool(id);active={id,g,x:e.clientX,y:e.clientY,last:null,point:null,slot:-1,lift:Math.max(4.05,g.position.y),locked:id==='tape'&&game.tapePlaced,prevHeight:.65,extracting,leftCup:!extracting};anchor(active,e);canvas.setPointerCapture(e.pointerId);active.startX=e.clientX;active.startY=e.clientY;returnButton.hidden=false;returnButton.textContent=`${{seat:'Hammer',ruler:'Lineal',pencil:'Bleistift',angle:'Anschlagwinkel',drill:'Akkuschrauber',tape:'Maßband',sand:'Schleifklotz',glue:'Leimflasche'}[id]||'Werkzeug'} zurücklegen`;}
 const contactRoll=new Map();
 let focusKey='';const supports=new Map();
 function nextFastener(type){
  const done=type==='nail'?(game.step==='seat'?game.nailDepth.map(x=>x>=1):game.nails):game.step==='screw'?game.screws.map(x=>x>=1):game.screwPlaced;
  return done.findIndex(x=>!x);
 }
 function focusFastener(type,i=nextFastener(type)){
  const g=(type==='nail'?details.nails:screwTargets)[i];if(!g)return;
  toolIntro=false;
  const n=g.userData.normal,side=n.x<-.5?'left':n.x>.5?'right':n.y>.5?'top':'back',key=game.step+side;
  if(focusKey===key)return;
  focusKey=key;c.faceView(side,g.getWorldPosition(new T.Vector3()));
 }
 function mountSupports(){
  for(const id of ['saw','seat','angle','drill']){
   const g=other[id],key=g.children.map(o=>o.uuid).join();
   if(supports.get(id)?.key===key)continue;
   const old=supports.get(id),holder=old?.g||group();
   clearGroup(holder);
   const p=g.position.clone(),q=g.quaternion.clone();park(id);
   const b=visibleBox(g),size=b.getSize(new T.Vector3()),center=b.getCenter(new T.Vector3());
   const back=-5.29,front=b.max.z+.045,depth=Math.max(.15,front-back);
   const top=b.min.y-.005;
   box(Math.max(.23,size.x+.04),.064,depth,rubber,center.x,top-.032,back+depth/2,holder);
   box(Math.max(.23,size.x+.04),.24,.04,iron,center.x,top-.105,back,holder);
   if(id==='angle')box(.055,.20,.07,steel,b.max.x+.037,top+.045,b.max.z-.03,holder);
   supports.set(id,{key,g:holder});g.position.copy(p);g.quaternion.copy(q);
  }
 }
 let displayBounds;
 function safeContact(g,p,n,h=0){
  pose(g,p,n,h);
  const hammer=g===tools.seat;
  const key=g.uuid+':'+g.children.map(x=>x.uuid).join()+':'+n.toArray().join(',')+':'+p.toArray().map(x=>x.toFixed(2)).join(',');
  let contact=contactRoll.get(key);
  if(!contact){
   let best=-Infinity;
   const axis=new T.Vector3(),q=new T.Quaternion(),shift=new T.Vector3();
   if(hammer)displayBounds??=visibleBox(c.lcdPanel).expandByScalar(.012);
   for(const tilt of [0,.16,.3,.44,.60]){
    axis.copy(n).addScaledVector(Y,tilt).normalize();
    q.setFromUnitVectors(Y,axis);
    g.position.copy(p);
    for(let i=0;i<24;i++){
     g.quaternion.copy(q);g.rotateY(i*Math.PI/12);
     const bounds=visibleBox(g),low=bounds.min.y-tilt*.18;
     let reach=.82;
     if(hammer){
      const intersects=d=>bounds.clone().union(bounds.clone().translate(shift.copy(axis).multiplyScalar(d))).intersectsBox(displayBounds);
      while(reach>.001&&intersects(reach))reach=Math.max(0,reach-.08);
      if(intersects(0))continue;
     }
     const score=low+Math.min(0,low-3.604)*12+(hammer?reach*1.25:0);
     if(score>best){best=score;contact={q:g.quaternion.clone(),axis:axis.clone(),reach,low};}
    }
    if(contact&&contact.low>=3.604&&contact.reach>=.819)break;
   }
   contact??={q:g.quaternion.clone(),axis:n.clone(),reach:0};
   contactRoll.set(key,contact);
  }
  g.quaternion.copy(contact.q);
  g.position.copy(p).addScaledVector(contact.axis,Math.min(h,contact.reach));
 }
 function driver(i){const {p,n}=worldPose(screwTargets[i],.022);safeContact(tools.drill,p,n,0);}
 function hammerPose(p,n,h){safeContact(tools.seat,p,n,h);}
 function raiseHammer(e,slot){
  active.slot=slot;active.locked=true;active.prevHeight=.58;active.stamp=e.timeStamp;
  const {p,n}=worldPose(details.nails[slot]);hammerPose(p,n,.58);focusFastener('nail',slot);
 }
 function returnToolFromWork(a,e){
  const id=a.id;
  const cup=id==='ruler'||id==='pencil';
  if(cup&&!homeNear(e,id,true))a.leftCup=true;
  if(cup&&(!a.leftCup||a.extracting))return false;
  if(!['ruler','pencil','glue','seat','drill','angle','saw'].includes(id)&&!benchReturn(id))return false;
  if(!homeNear(e,id,a.returnPreview))return false;
  if(!cup&&!travelled(a,e,benchReturn(id)?11:16))return false;
  if(id==='angle'&&a.fromAngleRack&&game.progress<1)return false;
  if(a.slot>=0&&game.progress<1)return false;
  if(id==='glue'&&game.progress<1&&!a.returnPreview)return false;
  park(id);a.returnPreview=true;a.placeGoal=null;a.locked=false;a.glueIndex=null;a.sandT=null;
  root.querySelector('#ws3Tip').textContent='Loslassen zum Zurücklegen';
  return true;
 }
 function hammerStroke(e,dx,dy){
  const a=active,slot=a.slot,{p,n}=worldPose(details.nails[slot]);
  const old=a.prevHeight;
  hammerPose(p,n,.58);
  const top=project(tools.seat.position),tip=project(p),x=top.x-tip.x,y=top.y-tip.y,span=Math.max(18,Math.hypot(x,y));
  const along=(x/span)*dx+(y/span)*dy;
  const height=T.MathUtils.clamp(old+along*.58/span,0,.82);
  const seconds=T.MathUtils.clamp((e.timeStamp-(a.stamp??e.timeStamp-16))/1000,.012,.09);
  if(height<.045&&old>=.045&&along<0&&a.raised!==false){
   const struck=game.strike(slot,Math.max(.82,(old-height)/seconds),0);
   if(struck)a.raised=false;
  }
  if(height>.20)a.raised=true;
  const contact=worldPose(details.nails[slot]);
  hammerPose(contact.p,contact.n,height);
  a.prevHeight=height;a.stamp=e.timeStamp;
  if(game.progress>=1){
   a.slot=-1;a.locked=false;anchor(a,e);
  }
 }
 function attachmentGoal(){const j=joinery(game.project);return product.localToWorld(new T.Vector3(0,j.parts[0][4]+j.parts[0][1]/2+.012,j.parts[0][5]));}
 function liftPrintForTransfer(a){
  const {g,lift,clearanceZ}=a;
  free(g,new T.Vector3(g.position.x,lift,g.position.z));
  if(g.position.y<lift-.02){
   // A tall print clears the rail on the front side before rising over the seat.
   free(g,new T.Vector3(g.position.x,g.position.y,Math.max(g.position.z,clearanceZ)));
   free(g,new T.Vector3(g.position.x,lift,g.position.z));
  }
 }
 function attachmentScale(){
  const [width,,depth]=joinery(game.project).parts[0],size=c.printedHolder.userData.printSize;
  return Math.min(.94,(width-.075)/size.x,(depth-.075)/size.z);
 }
 function placePrintOnWorkpiece(){
  const {printedHolder}=c;
  scene.add(printedHolder);printedHolder.position.copy(attachmentGoal());
  printedHolder.scale.setScalar(attachmentScale());printedHolder.rotation.set(0,0,0);
  printedHolder.visible=true;
  printedHolder.userData.name=game.config.model==='school'?'Quinoa-Schulschild':'Befestigtes Druckteil';
  root.querySelector('#ws3Tip').textContent=printedHolder.userData.name;
 }
 function cutOffset(){return game.sawMode==='power'&&(game.step==='saw'||game.step==='clamp'&&game.woodAligned)?.18:0;}
 function sandEdge(){const cut=-1.8+game.target/25;return game.sawMode==='power'&&game.boardCleared?new T.Vector3(cutRest.x+(game.target/25-.009)/2,3.79,cutRest.z):new T.Vector3(cut-.005,3.79,.15);}
 function clampPosition(){return new T.Vector3(-1.53,3.66+cutOffset(),.88);}
 function clampPose(){
  tools.clamp.position.copy(clampPosition());
  tools.clamp.rotation.set(0,Math.PI/2,0);
 }
 function setupMachine(){const cut=-1.8+game.target/25;details.machine.position.set(cut,3.68,-2.8+game.machineTravel*2.95);details.arm.rotation.x=-.55+game.arm*1.16;railBase.children.forEach((g,i)=>g.position.x=cut+(i===0?-.82:.82));details.machine.updateWorldMatrix(true,true);}
 function down(e){if(!isPlayable()||!game.started)return;e.preventDefault();canvas.focus();const h=hit(e);if(h?.id==='saw-power'||h?.id==='saw-off'){if(h.id==='saw-off')game.power=false;else if(!game.power)game.toggleSaw();return;}if(h?.id==='printer-pause'){if(game.printing)game.paused=!game.paused;return;}
  if(!sawChoice.hidden)return;let id=h?.id;
  const handSawAvailable=game.step==='saw'&&game.sawMode==='hand'&&(game.progress<1||game.handSawOut);
  const wanted=handSawAvailable?'saw':({seat:'seat',screw:'drill',angle:'angle',sand:'sand'})[game.step];if(wanted&&!id?.startsWith('nail')&&!id?.startsWith('screw')){const center=visibleBox(other[wanted]).getCenter(new T.Vector3()),s=project(center),r=canvas.getBoundingClientRect();if(Math.hypot(e.clientX-r.left-s.x,e.clientY-r.top-s.y)<55||wanted==='saw'&&screenDistance(e,sawGrip())<53)id=wanted;}
  if(id==='saw'&&!handSawAvailable)return;
  if(id==='power-arm'&&(game.step!=='saw'||game.sawMode!=='power'))return;
  if(id==='machine-slide'&&(game.sawMode!=='power'||!['clamp','saw'].includes(game.step)||!game.sawChosen))return;
  if(id==='machine-slide'&&(game.step==='clamp'&&(!game.boardParked||game.woodAligned)||
    game.step==='saw'&&(!game.offcutStored||!game.boardCleared)))return;
  if(id==='cut-board'&&(game.step!=='saw'||game.progress<1||game.power||game.rpm>.03||game.clampPlaced||game.boardCleared||game.sawMode!=='power'))return;
  if((id==='work-board'||id==='machine-slide')&&(game.power||game.rpm>.03||game.clamped||id==='machine-slide'&&game.clampPlaced))return;if(id==='work-board'&&(game.step!=='clamp'||game.clampPlaced))return;
  if(id==='clamp'&&game.clampPlaced&&game.step==='saw'){if(game.clamped||!game.removeClamp())return;}
  if(id==='offcut'&&(game.step!=='saw'||game.progress<1||game.power||game.rpm>.03||game.clampPlaced||game.sawMode==='hand'&&(game.handSawOut||game.toolsOut.has('clamp'))))return;
  if(id==='tape-hook'){
   if(!game.tapePlaced||game.measureLocked||game.step!=='measure')return;
   take('tape',e);active.id='tape-hook';active.tapeOffset=game.measured-tapeCoordinate(e);
   return;
  }
  if(id==='tape'&&game.measureLocked&&['measure','mark'].includes(game.step)){
   if(game.step==='mark'&&game.progress>=1)store('tape');
   return;
  }
  if(id==='printed-part'&&game.step==='attach'){
   const g=c.printedHolder;scene.attach(g);
   const lift=Math.max(g.position.y,attachmentGoal().y+.16),pointer=point(e,lift);
   const grip=pointer?g.position.clone().sub(pointer):new T.Vector3();grip.y=0;
   const backReach=g.position.z-visibleBox(g).min.z;
   const clearanceZ=printer.position.z+c.rail.position.z+.13+backReach;
   active={id,g,x:e.clientX,y:e.clientY,lift,grip,clearanceZ};
   liftPrintForTransfer(active);
   canvas.setPointerCapture(e.pointerId);c.hideStrands();return;
  }
  if(game.step==='screw'){
   const near=id==='drill'?nextFastener('screw'):targetScreen(e,screwTargets,50,i=>game.screwPlaced[i]&&game.screws[i]<1);
   if(near>=0){take('drill',e);active.slot=near;driver(near);focusFastener('screw',near);return;}
  }
  if(game.step==='seat'){
   const near=id==='seat'?nextFastener('nail'):targetScreen(e,details.nails,48,i=>game.nails[i]&&game.nailDepth[i]<1);
   if(near>=0&&(id?.startsWith('nail')||!id||id==='seat')){
    take('seat',e);raiseHammer(e,near);return;
   }
  }
  if(id?.startsWith('part')&&(game.step!=='assemble'||game.parts[Number(id.slice(4))]))return;
  if(id==='clamp-grip'&&game.clampPlaced){if(game.handSawOut)return;const p=project(tools.clamp.localToWorld(new T.Vector3(.47,.9,0)));active={id:'clamp-turn',x:e.clientX,y:e.clientY,cx:p.x,cy:p.y,angle:Math.atan2(e.clientY-canvas.getBoundingClientRect().top-p.y,e.clientX-canvas.getBoundingClientRect().left-p.x)};canvas.setPointerCapture(e.pointerId);return;}
  if(other[id]){
   take(id,e);
   if(id==='angle'){takeAngle(active,e);if(game.progress<1)c.focusAssemblyAngle();}
   if(id==='saw'&&game.progress<1)c.focusSaw();
  }else active={id:id||'camera',x:e.clientX,y:e.clientY,last:null,slot:-1};
  if(id==='nails'){active.slot=game.nails.findIndex(x=>!x);if(active.slot>=0){active.preview=details.nails[active.slot].clone();active.preview.visible=true;scene.add(active.preview);}}
  if(id==='screws-tray'&&game.step==='screws'){active.slot=game.screwPlaced.findIndex(x=>!x);if(active.slot>=0){active.preview=screwTargets[active.slot].clone();active.preview.visible=true;scene.add(active.preview);}}
  if(id?.startsWith('part')){
   active.part=active.g=parts[Number(id.slice(4))];
   active.startX=e.clientX;active.startY=e.clientY;active.rackCarry=true;
   anchor(active,e);
  }
  if(id==='offcut'||id==='cut-board'){active.g=id==='offcut'?right:left;anchorWood(active,e);}
  if(id==='work-board'){active.g=getBoard();anchorWood(active,e);}
  canvas.setPointerCapture(e.pointerId);
 }
 function move(e){if(!isPlayable())return;if(!active){const h=hit(e);root.querySelector('#ws3Tip').textContent=h?.object.userData.name||'Werkzeug greifen · Mausrad beim Greifen = näher / weiter · R = drehen';return;}const dx=e.clientX-active.x,dy=e.clientY-active.y;active.x=e.clientX;active.y=e.clientY;active.event=e;
  if(active.id==='camera'){orbit(dx,dy);return;}if(active.id==='clamp-turn'){const r=canvas.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-active.cy,e.clientX-r.left-active.cx);game.turnClamp(wrapAngle(a-active.angle));active.angle=a;return;}
  if(active.id==='machine-slide'&&!game.power&&!game.clampPlaced){game.machineTravel=T.MathUtils.clamp(game.machineTravel+dy*.01,0,1);return;}
  if(active.id==='power-arm'&&game.step==='saw'){game.arm=T.MathUtils.clamp(game.arm+dy*.01,0,1);return;}
  if(returnToolFromWork(active,e))return;
  if(active.returnPreview){
   active.returnPreview=false;active.extracting=active.id==='ruler'||active.id==='pencil';
   anchor(active,e);
  }
  if(active.id==='tape-hook'){pullTape(e);return;}
  if(!liftFromCup(active,e))return;
  if(active.id==='seat'&&game.step==='seat'&&game.progress<1){
   if(active.slot<0){
    const slot=targetScreen(e,details.nails,40,i=>game.nails[i]&&game.nailDepth[i]<1);
    if(slot>=0){raiseHammer(e,slot);return;}
   }else{hammerStroke(e,dx,dy);return;}
  }
  if(active.id==='drill'&&game.step==='screw'&&active.slot>=0){
   if(game.progress>=1){active.slot=-1;anchor(active,e);}else{driver(active.slot);return;}
  }
  if(['work-board','cut-board','offcut'].includes(active.id)){carryWood(active,e);return;}
  if(active.id==='nails'&&active.preview){active.target=targetScreen(e,details.nailMarkers,65,i=>!game.nails[i]);if(active.target>=0){const goal=details.nails[active.target].getWorldPosition(new T.Vector3());active.preview.position.copy(goal);active.preview.quaternion.copy(details.nails[active.target].getWorldQuaternion(new T.Quaternion()));return;}}
  if(active.id==='screws-tray'&&active.preview){active.target=targetScreen(e,screwTargets,70,i=>!game.screwPlaced[i]);if(active.target>=0){const g=screwTargets[active.target];active.preview.position.copy(g.getWorldPosition(new T.Vector3()));active.preview.quaternion.copy(g.getWorldQuaternion(new T.Quaternion()));return;}}
  if(active.id==='printed-part'){
   const goal=attachmentGoal(),previouslyLocked=active.locked;
   active.locked=screenDistance(e,goal)<(previouslyLocked?99:85);
   if(active.locked){
    active.g.position.copy(goal);active.g.rotation.set(0,0,0);
   }else{
    const p=point(e,active.lift);
    if(p){
     p.add(active.grip);
     if(active.g.position.x>printer.position.x-1.24){
      liftPrintForTransfer(active);
      p.z=Math.max(p.z,active.clearanceZ);
     }
     free(active.g,p);
    }
   }
   return;
  }
  const p=active.g?carryPoint(e):point(e,active.lift||4.15);if(!p)return;active.point=p.clone();
  if(active.id==='tape'&&game.step==='measure'){
   const near=screenDistance(e,tapeDock)<(active.locked?79:57);
   if(near){
    tools.tape.position.copy(tapeDock);tools.tape.rotation.set(0,0,0);active.locked=true;
   }else{
    if(active.locked){active.locked=false;game.tapePlaced=false;game.measure(0);anchor(active,e);return;}
    free(tools.tape,p);
   }
   return;
  }
  if(active.id==='ruler'&&game.step==='mark'){
   if(!travelled(active,e))return;
   const goal=new T.Vector3(-1.9+game.target/25,3.818,.15);
   if(screenDistance(e,goal)<(active.placeGoal?83:59)){
    active.placeGoal=goal;details.ruler.position.copy(goal);details.ruler.rotation.set(0,0,0);
    root.querySelector('#ws3Tip').textContent='Loslassen: Lineal anlegen';
   }else{active.placeGoal=null;free(details.ruler,p);}
   game.rulerAligned=false;return;
  }
  if(active.id==='pencil'&&game.step==='mark'&&game.rulerAligned&&game.progress<1){
   const cut=-1.8+game.target/25,q=point(e,3.815);if(!q)return;
   if(active.locked||Math.abs(q.x-cut)<.26&&q.z>-.52&&q.z<.82){
    active.locked=true;active.markTarget=T.MathUtils.clamp(q.z,-.274,.574);
    active.markZ??=active.markTarget;
    pencilPose(cut,active.markZ);
    return;
   }
  }
  if(active.id==='angle'&&game.step==='angle'){carryAngle(active,e,p);return;}
  if(active.id==='clamp'&&game.step==='clamp'){
   const goal=clampPosition(),q=project(goal),r=canvas.getBoundingClientRect();
   active.locked=game.woodAligned&&(game.sawMode==='hand'||game.machineTravel>=.97)&&Math.hypot(e.clientX-r.left-q.x,e.clientY-r.top-q.y)<78;
   if(active.locked)clampPose();else free(tools.clamp,p);
   return;
  }
  if(active.id==='saw'&&game.step==='saw'&&game.sawMode==='hand'&&game.progress<1){
   if(!handStroke(e))free(tools.saw,p);
   return;
  }
  if(active.id==='sand'&&game.step==='sand'&&game.progress<1){
   const cut=-1.8+game.target/25,edge=sandEdge(),a=edge.clone().add(new T.Vector3(0,0,-.425)),b=edge.clone().add(new T.Vector3(0,0,.425));
   const pa=project(a),pb=project(b),q=cursor(e),x=pb.x-pa.x,y=pb.y-pa.y,length=Math.max(1,Math.hypot(x,y));
   const u=((q.x-pa.x)*x+(q.y-pa.y)*y)/(length*length);
   const side=Math.abs((q.x-pa.x)*y-(q.y-pa.y)*x)/length;
   const near=side<(active.sandT==null?64:112)&&u>-1.30&&u<2.30;
   if(near){
    const t=T.MathUtils.clamp(u,0,1),p=a.clone().lerp(b,t),from=active.sandT??t;
    const steps=Math.max(1,Math.ceil(Math.abs(t-from)*30));
    tools.sand.position.copy(p);tools.sand.rotation.set(0,0,-Math.PI/2);tools.sand.rotateY(Math.PI/2);
    const bb=visibleBox(tools.sand);tools.sand.position.x+=edge.x+.004-bb.min.x;
    if(bb.min.y<3.605)tools.sand.position.y+=3.605-bb.min.y;
    for(let i=1;i<=steps;i++){
     const f=from+(t-from)*i/steps;game.motion('sand',cut,-.425+f*.85,Math.abs(t-from)*.85/steps);
    }
    active.sandT=t;if(Math.abs(t-from)>.016)emitDust(edge.x,p.z,true);
    if(game.progress>=1){active.sandT=null;anchor(active,e);}
   }else{active.sandT=null;free(tools.sand,p);}
   return;
  }
  if(active.id==='glue'&&homeNear(e,'glue'))active.glueIndex=null;
  if(active.id==='glue'&&game.step==='glue'&&game.progress<1&&!homeNear(e,'glue')){
   let best=active.glueIndex==null?53:82,index=-1;
   const r=canvas.getBoundingClientRect();
   for(let i=0;i<48;i++){
    const q=project(details.gluePoint((i+.5)/48));
    const d=Math.hypot(e.clientX-r.left-q.x,e.clientY-r.top-q.y);
    if(d<best){best=d;index=i;}
   }
   if(index>=0){
    const from=active.glueIndex??index;
    const sameTrack=game.project!=='stool'||Math.floor(from/12)===Math.floor(index/12);
    if(sameTrack&&Math.abs(index-from)<=12){
     for(let i=Math.min(from,index);i<=Math.max(from,index);i++)game.glueAt((i+.5)/48,.22);
    }else game.glueAt((index+.5)/48,.22);
    active.glueIndex=index;
    const goal=details.gluePoint((index+.5)/48);
    tools.glue.position.copy(goal);tools.glue.rotation.set(0,0,0);active.point=goal;
   }else{active.glueIndex=null;free(tools.glue,p);}
   return;
  }
  if(active.part){
   if(!preparePart(active,e))return;
   const i=parts.indexOf(active.part),goal=ghosts[i].getWorldPosition(new T.Vector3());
   if(screenDistance(e,goal)<(active.locked?108:82)){active.part.position.copy(ghosts[i].position);active.locked=true;}
   else{carryPart(active,e,p);active.locked=false;}
   return;
  }
  if(active.preview){active.preview.position.copy(p);return;}if(active.g)free(active.g,p);
 }
 function up(e){
  if(!active)return;
  const a=active;
  if(e&&benchReturn(a.id)&&!a.returnPreview)returnToolFromWork(a,e);
if(a.id==='tape'&&a.locked)game.tapePlaced=true;if(a.id==='tape-hook'&&game.progress>=1){game.measure(game.target);game.measureLocked=true;}if(other[a.id]&&(a.returnPreview||a.event&&!(a.slot>=0&&['seat','drill'].includes(a.id))&&homeNear(a.event,a.id)&&Math.hypot(a.event.clientX-a.startX,a.event.clientY-a.startY)>16)){store(a.id);cancel();return;}
  if(a.id==='work-board'&&a.placeGoal){
   game.boardParked=a.placeGoal===boardPark;game.woodAligned=!game.boardParked;
   workOffset.copy(a.g.position).sub(boardHome);
  }
  if(a.id==='cut-board'){
   game.boardCleared=!!a.placeGoal;
  }
  if(a.id==='clamp'&&a.locked)game.placeClamp();
  if(a.id==='ruler'&&a.placeGoal){details.ruler.position.copy(a.placeGoal);details.ruler.rotation.set(0,0,0);game.alignRuler(-1.8+game.target/25);}
  if(a.id==='nails'&&a.target>=0)game.placeNail(a.target,0);
  if(a.id==='screws-tray'&&a.target>=0)game.placeScrew(a.target);
  if(a.id==='printed-part'&&a.locked&&game.attach()){placePrintOnWorkpiece();c.hideStrands();}
  if(a.part){const i=parts.indexOf(a.part);if(a.locked)game.placePart(i,0);else a.part.position.copy(partHomes[i]);}
  if(a.id==='offcut'&&a.placeGoal)game.storeOffcut();
  cancel();if(!toolIntro&&['nails','seat'].includes(game.step))finishFastener('nail');if(!toolIntro&&['screws','screw'].includes(game.step))finishFastener('screw');
 }
 function cancel(){
  if(active?.preview)scene.remove(active.preview);
  if(active?.id==='printed-part'&&!game.attached){
   const {printedHolder}=c;
   printer.add(printedHolder);printedHolder.position.set(0,.34,0);printedHolder.rotation.set(0,0,0);printedHolder.scale.setScalar(1);
  }
  active=null;game.arm=0;
 }
 function finishFastener(type){
  const next=nextFastener(type);if(next<0)return;
  focusFastener(type,next);
  if(game.step==='seat'&&game.nailDepth.some(depth=>depth>=1)){
   const {p,n}=worldPose(details.nails[next]);hammerPose(p,n,.58);
  }
  if(game.step==='screw'&&game.screws.some(depth=>depth>=1))driver(next);
 }
 function wheel(e){
  if(!active?.g)return false;
  e.preventDefault();
  if(active.part||active.id==='printed-part'||active.extracting||active.returnPreview||active.placeGoal||active.id==='tape-hook'||active.locked||active.slot>=0&&['seat','drill'].includes(active.id)||active.sandT!=null||active.glueIndex!=null)return true;
  const direction=active.plane?.normal||camera.getWorldDirection(new T.Vector3()),old=active.g.getWorldPosition(new T.Vector3());
  const d=-T.MathUtils.clamp(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?120:1)*.003,-.8,.8);
  free(active.g,old.clone().addScaledVector(direction,d));
  const position=active.g.getWorldPosition(new T.Vector3());
  if(active.plane)active.plane.constant-=direction.dot(position.clone().sub(old));
  if(active.id==='work-board')workOffset.copy(active.g.position).sub(boardHome);
  if(active.carryY!=null){
   active.carryY=position.y;
   const underPointer=point({clientX:active.x,clientY:active.y},position.y);
   if(underPointer)active.grip.copy(position).sub(underPointer);
  }
  return true;
 }
 function key(e){if(active?.g&&e.code==='KeyR'&&active.id!=='work-board'&&active.id!=='offcut'&&active.id!=='cut-board'&&active.id!=='tape-hook'){const q=active.g.quaternion.clone(),before=visibleBox(active.g);active.g.rotation.y+=Math.PI/12;const after=visibleBox(active.g);if(after.min.y<Math.min(before.min.y,3.59)||[getBoard(),details.machine,printer].some(g=>g!==active.g&&g.visible&&after.intersectsBox(visibleBox(g))&&!before.intersectsBox(visibleBox(g))))active.g.quaternion.copy(q);active.locked=false;e.preventDefault();return true;}return false;}
 function pencilPose(cut,z){
  tools.pencil.position.set(cut,3.815,z);tools.pencil.rotation.set(0,0,-.3);
 }
 function advancePencil(dt){
  const a=active;if(a?.id!=='pencil'||!a.locked||!game.rulerAligned||game.progress>=1)return;
  const cut=-1.8+game.target/25,old=a.markZ;
  const next=old+T.MathUtils.clamp(a.markTarget-old,-dt*.62,dt*.62);
  const distance=Math.abs(next-old);
  if(distance>0){
   const steps=Math.max(1,Math.ceil(distance/.014));
   for(let i=1;i<=steps;i++)game.motion('pencil',cut,old+(next-old)*i/steps-.15,distance/steps);
   a.markZ=next;pencilPose(cut,next);
  }
  if(game.progress>=1){a.locked=false;if(a.event)anchor(a,a.event);}
 }
 function sawGrip(){
  const bounds=visibleBox(tools.saw),center=bounds.getCenter(new T.Vector3());
  return center.set(bounds.min.x+(bounds.max.x-bounds.min.x)*.18,center.y,bounds.max.z);
 }
 function handSawPose(z){
  const cut=-1.8+game.target/25,saw=tools.saw;
  saw.position.set(cut,3.81,z);saw.rotation.set(0,0,0);
  const bounds=visibleBox(saw);
  saw.position.x+=cut-bounds.getCenter(new T.Vector3()).x;
  saw.position.y+=3.81-.18*game.progress-bounds.min.y;
 }
 function handStroke(e){
  const cut=-1.8+game.target/25,a=project(new T.Vector3(cut,3.81,-.29)),
   b=project(new T.Vector3(cut,3.81,.59)),q=cursor(e);
  const x=b.x-a.x,y=b.y-a.y,length=Math.max(1,Math.hypot(x,y));
  const across=Math.abs((q.x-a.x)*y-(q.y-a.y)*x)/length;
  const fraction=((q.x-a.x)*x+(q.y-a.y)*y)/(length*length);
  const engaged=active.sawPath!=null;
  if(across>(engaged?95:58)||fraction<(engaged?-1.1:-.42)||fraction>(engaged?2.1:1.42)){
   if(engaged){active.sawPath=null;anchor(active,e);}
   return false;
  }
  const z=T.MathUtils.clamp(-.29+fraction*.88,-.43,.73),from=active.sawPath??z;
  active.sawPath=z;
  const distance=Math.min(.59,Math.abs(z-from));
  if(distance>.003){
   game.motion('saw',cut,z-.15,distance);
   active.sawChips=(active.sawChips||0)+distance;
   if(active.sawChips>.18){
    emitChips(cut,3.81,T.MathUtils.clamp(z,-.235,.535),6);active.sawChips=0;
   }
  }
  handSawPose(z);
  if(game.progress>=1)anchor(active,e);
  return true;
 }
 let lastPowerCut=0,nextChipBurst=0;
 function powerChips(){
  const p=game.step==='saw'&&game.sawMode==='power'?game.progress:0;
  if(p>lastPowerCut&&game.power&&game.clock>=nextChipBurst){
   const blade=details.blade.getWorldPosition(new T.Vector3());
   const z=T.MathUtils.clamp(blade.z,-.24,.54);
   emitChips(blade.x,3.81+cutOffset(),z,12);
   nextChipBurst=game.clock+.09;
  }
  lastPowerCut=p;
 }
 function preTick(dt){setupMachine();advancePencil(dt);if(loosen)game.turnClamp(-dt*5);const center=details.blade.getWorldPosition(new T.Vector3()),bottom=center.y-.62;game.cutContact=T.MathUtils.clamp((3.81+cutOffset()-bottom)/.18,0,1);if(game.step==='saw'&&game.power&&game.rpm>.8&&game.cutContact>0&&game.progress<1)emitDust(-1.8+game.target/25,.15,false,3.84+cutOffset());if(active?.id==='drill'&&active.slot>=0&&game.step==='screw'){driver(active.slot);game.hold(dt,'drill',active.slot);details.bit.rotation.y+=dt*24;}if(game.step==='angle'){const goal=product.localToWorld(v(joinery(game.project).angle));game.checkAngle(tools.angle.position.distanceTo(goal),tools.angle.rotation.y,dt);}}
 function guide(dt){guideClock+=dt;const s=game.step,cut=-1.8+game.target/25,z=.15+Math.sin(guideClock*5)*.41;
  if(game.progress>=1&&s!=='measure')return true;
  if(s==='measure'){game.takeTool('tape');tools.tape.position.copy(tapeDock);game.tapePlaced=true;game.measure(Math.min(game.target,game.measured+dt*game.target/2.5));if(game.progress>=1){game.measure(game.target);game.measureLocked=true;}return true;}
  if(s==='mark'){const z=.15+Math.sin(guideClock*2.15)*.413;game.takeTool('ruler');game.takeTool('pencil');details.ruler.position.set(cut-.1,3.818,.15);details.ruler.rotation.set(0,0,0);game.alignRuler(cut);tools.pencil.position.set(cut,3.812,z);tools.pencil.rotation.set(0,0,-.3);game.motion('pencil',cut,z-.15,dt*2);return true;}
  if(s==='clamp'){
   if(!game.sawChosen)return true;
   if(game.sawMode==='power'){
    if(!game.boardParked){game.boardParked=settleBoard(getBoard(),boardPark);workOffset.copy(getBoard().position).sub(boardHome);return true;}
    if(game.machineTravel<1){game.machineTravel=Math.min(1,game.machineTravel+dt*1.25);return true;}
    if(!game.woodAligned){game.woodAligned=settleBoard(getBoard(),workBed);workOffset.copy(getBoard().position).sub(boardHome);return true;}
   }else if(!game.woodAligned){game.woodAligned=settleBoard(getBoard(),boardHome);workOffset.copy(getBoard().position).sub(boardHome);}
   if(game.placeClamp()){clampPose();game.turnClamp(dt*4);}
   return true;
  }
  if(s==='saw'){if(game.sawMode==='power'){game.arm=game.power&&game.progress<1?Math.min(1,game.arm+dt*.18):0;}else{
    game.takeTool('saw');handSawPose(z);game.motion('saw',cut,z-.15,dt*1.25);
    if(game.clock>=nextChipBurst){emitChips(cut,3.81,z,6);nextChipBurst=game.clock+.14;}
   }return true;}
  if(s==='sand'){game.takeTool('sand');const edge=sandEdge();tools.sand.position.set(edge.x,3.72,z+edge.z-.15);tools.sand.rotation.set(0,0,-Math.PI/2);tools.sand.scale.set(.35,1,1.4);game.motion('sand',cut,z-.15,dt*2);return true;}
  if(s==='glue'){game.takeTool('glue');const p=details.gluePoint((guideClock*.13)%1);tools.glue.position.copy(p);tools.glue.rotation.set(0,0,0);details.applyGlue(p,dt);return true;}
  if(s==='angle'){game.takeTool('angle');tools.angle.position.copy(product.localToWorld(v(joinery(game.project).angle)));tools.angle.rotation.set(0,0,0);return true;}
  if(s==='seat'){game.takeTool('seat');const i=game.nailDepth.findIndex(x=>x<1);if(i>=0){const {p,n}=worldPose(details.nails[i]),phase=guideClock%.85,t=Math.max(0,phase-.23),h=phase<.23?.7*phase/.23:Math.max(0,.7-10*t*t),old=tools.seat.userData.lastStroke||0;hammerPose(p,n,h);focusFastener('nail',i);if(h===0&&old>0)game.strike(i,5,0);tools.seat.userData.lastStroke=h;}return true;}
  if(s==='screw'){game.takeTool('drill');const i=game.screws.findIndex(x=>x<1);if(i>=0){driver(i);focusFastener('screw',i);game.hold(dt,'drill',i);details.bit.rotation.y+=dt*24;}return true;}
  return false;
 }
 function postTick(dt){calibrateHomes();details.safety.visible=false;details.ruler.visible=true;room.stock.forEach(o=>o.visible=false);other.seat.userData.name='Metallhammer';details.machine.visible=true;setupMachine();powerChips();details.blade.rotation.set(0,0,Math.PI/2);bladeSpin.rotation.x+=game.rpm*dt*64;tools.clamp.visible=true;turnProxy.position.y=.94-Math.min(1,game.clampTurns/(Math.PI*5))*.16;root.querySelector('.ws3-machine-ui').hidden=game.step!=='saw'||game.sawMode!=='power';root.querySelector('[data-action="saw-mode"]').hidden=true;chooseButton.hidden=!['clamp','saw'].includes(game.step)||game.power||game.progress>0&&game.step==='saw';sideButtons.hidden=!['nails','seat','screws','screw','angle'].includes(game.step);
  const used=game.printed?1:game.printing?game.progress:0,radius=1-used*.095;
  const filamentColor=c.filamentColor();
  filament.scale.set(radius,1,radius);filament.material.color.set(filamentColor);
  for(const ring of filamentRings)ring.scale.set(radius,radius,1);
  feed.material.color.set(filamentColor);
  const headEntry=c.head.position.clone().add(new T.Vector3(0,.125,0)),direction=headEntry.clone().sub(feedGuide.position);
  feed.position.copy(feedGuide.position).addScaledVector(direction,.5);
  feed.quaternion.setFromUnitVectors(Y,direction.clone().normalize());feed.scale.y=direction.length();
  if(c.hook){c.hook.visible=['measure','mark'].includes(game.step)&&game.tapePlaced;c.hook.userData.name=game.measureLocked?'Maßband am Sollmaß':'Maßband-Haken';c.tapeRibbon.visible=false;}
  mountSupports();
  stageMark.position.copy(game.step==='saw'?cutRest:game.sawMode==='hand'?boardHome:boardPark);stageMark.position.y=3.599;
  stageMark.scale.x=game.step==='saw'?(game.target/25)/3.6:1;
  bedMark.position.copy(details.machine.position);bedMark.position.y=3.814;
  slotOutline.scale.x=3.6-game.target/25-.015;
  const clampPoint=clampPosition();
  clampMark.position.set(clampPoint.x,clampPoint.y+.156,clampPoint.z-.47);
  tapeBay.position.set(homes.tape.p.x,3.624,homes.tape.p.z);
  sandBay.position.set(homes.sand.p.x,3.624,homes.sand.p.z);
  const edge=sandEdge();
  handMark.position.set(-1.8+game.target/25,3.817,.15);
  if(game.step==='angle')angleMark.position.copy(product.localToWorld(v(joinery(game.project).angle)));
  const tight=T.MathUtils.clamp(game.clampTurns/(Math.PI*5),0,1);if(clampHand){clampHand.rotation.y=game.clampTurns;clampHand.position.y=.94-tight*.16;}if(clampRod)clampRod.position.y=.61-tight*.16;if(clampPad)clampPad.position.y=.34-tight*.16;
  screwTray.visible=true;stockNails.forEach((g,i)=>g.visible=i<game.nails.filter(x=>!x).length);stockScrews.forEach((g,i)=>g.visible=i<game.screwPlaced.filter(x=>!x).length);details.nailTray.visible=true;
  if(lastGeo!==getBoard().uuid){lastGeo=getBoard().uuid;c.addPick(getBoard(),'work-board','Holzplatte an der Schnittmarkierung ausrichten');}
  parts.forEach((g,i)=>{if(!game.parts[i]&&active?.part!==g){const spec=joinery(game.project).parts[i],shelf=i===3?.56:2.26;partHomes[i].set(-6-product.position.x+(i===1?-.65:i===2?.65:0),spec[1]/2+shelf-product.position.y,-.5-product.position.z);if(step!==game.step)g.position.copy(partHomes[i]);}if(game.parts[i])g.position.copy(ghosts[i].position);});
  if(!game.clampPlaced&&!game.toolsOut.has('clamp'))park('clamp');if(game.clampPlaced)clampPose();
  details.nails.forEach((g,i)=>pose(g,g.userData.contact,g.userData.normal,.2*(1-game.nailDepth[i])));screwTargets.forEach((g,i)=>{pose(g,g.userData.contact,g.userData.normal,.24*(1-game.screws[i])-.014);g.quaternion.multiply(new T.Quaternion().setFromAxisAngle(Y,game.screws[i]*Math.PI*18));});
  if(active?.id==='drill'&&active.slot>=0)driver(active.slot);
  screwTargets.forEach((g,i)=>g.visible=game.screwPlaced[i]);
  const cut=-1.8+game.target/25,p=game.step==='saw'?game.progress:['sand','glue','assemble','angle','nails','seat','screw','print','attach','done'].includes(game.step)?1:0;split.visible=game.started&&['saw','sand'].includes(game.step)&&p>0;getBoard().visible=game.started&&['measure','mark','clamp','saw','sand'].includes(game.step)&&!split.visible;getBoard().position.set(workOffset.x,3.72+workOffset.y,.15+workOffset.z);if(game.step==='saw')getBoard().position.y=3.72+cutOffset();getWaste().visible=false;details.ink.position.copy(workOffset);if(game.step==='saw')details.ink.position.y=cutOffset();if(game.step==='sand'){details.ink.position.set(edge.x-cut,0,edge.z-.15);details.fibres.position.copy(details.ink.position);}
  
  const length=game.target/25;left.scale.x=length-.009;if(active?.id!=='cut-board')left.position.copy(['saw','sand'].includes(game.step)&&game.boardCleared?cutRest:new T.Vector3(-1.8+length/2-.0045,3.72+cutOffset(),.15));right.scale.x=3.6-length-.009;if(active?.id!=='offcut')right.position.set(cut+(3.6-length)/2+.0045+(p>=1?.08:0),3.72,.15);bridge.position.set(cut,3.63+.09*(1-p),.15);bridge.scale.y=Math.max(.001,1-p);right.visible=!game.offcutStored;offcutSlot.visible=game.step==='saw'||game.offcutStored;
  if(active?.id!=='offcut')right.position.y+=cutOffset();bridge.position.y+=cutOffset();
  // The working face belongs to the kept piece, including when it sits in the side area.
  if(game.step==='sand'){
   const cutFace=visibleBox(left);
   edgeMark.position.set(cutFace.max.x+.004,cutFace.max.y-.018,(cutFace.min.z+cutFace.max.z)/2);
  }
  if(game.offcutStored){if(!offcutSlot.userData.filled){const stored=box(3.6-game.target/25,.18,.85,wood,0,.07,0,offcutSlot);stored.userData.stock=true;offcutSlot.userData.filled=stored;}}
  if(['measure','mark'].includes(game.step)&&game.tapePlaced){const cm=game.measured;bandMap.repeat.x=Math.max(.001,cm/90);bandFace.visible=cm>.1;const l=cm/25;bandFace.scale.x=Math.max(.001,l);bandFace.position.set(-1.8+l/2,3.812,.63);counter.hidden=false;counter.textContent=cm.toFixed(1)+' cm';const q=project(tools.tape.position.clone().add(new T.Vector3(0,.35,0)));counter.style.left=q.x+'px';counter.style.top=(q.y-20)+'px';}else{bandFace.visible=false;counter.hidden=true;}
  const cp=project(tools.clamp.localToWorld(new T.Vector3(.47,.88,0)));turnHint.hidden=!['clamp','saw'].includes(game.step)||!game.clampPlaced||game.handSawOut;turnHint.textContent=game.step==='saw'?'↶':'↻';turnHint.style.left=cp.x+'px';turnHint.style.top=cp.y+'px';
  releaseClamp.hidden=game.step!=='saw'||game.progress<1||!game.clamped||game.power||game.rpm>.03||game.handSawOut;releaseClamp.textContent='Zwinge lösen · halten · '+Math.round(Math.max(0,game.clampTurns)/(Math.PI*5)*100)+' %';
  if(clampHand){const q=project(tools.clamp.localToWorld(clampHand.position.clone()));turnHint.style.left=q.x+'px';turnHint.style.top=q.y+'px';}
  for(let i=0;i<96;i++){const a=i/96,b=game.project==='stool'?Math.min((i+1)/96,(Math.floor(i/24)+1)/4-.0001):(i+1)/96,ia=Math.min(47,Math.floor(a*48)),ib=Math.min(47,Math.floor(b*48)),p1=details.gluePoint(a),p2=details.gluePoint(b);const has=game.glueCoverage[ia]>=.15&&game.glueCoverage[ib]>=.15;tmp.position.copy(p1).add(p2).multiplyScalar(.5);tmp.quaternion.setFromUnitVectors(Y,p2.clone().sub(p1).normalize());tmp.scale.set(has?1:0,p1.distanceTo(p2)+.002,has?1:0);tmp.updateMatrix();glueLine.setMatrixAt(i,tmp.matrix);}glueLine.instanceMatrix.needsUpdate=true;glueLine.visible=game.glueCoverage.some(x=>x>0);glueLine.material.roughness=.18+Math.min(1,game.glueAge/25)*.35;glueLine.material.opacity=.9-Math.min(1,game.glueAge/25)*.35;
  if(step!==game.step){step=game.step;toolIntro=step==='seat'||step==='screw';returnView='';cancel();if(step==='sand')workOffset.set(0,0,0);if(step==='measure'){game.machineTravel=0;game.woodAligned=false;game.clampPlaced=false;}if(step==='clamp'&&!game.sawChosen)sawChoice.hidden=false;if(step==='saw'){game.offcutStored=false;game.boardCleared=false;}if(step==='glue'){game.parts[0]=true;parts[0].position.copy(ghosts[0].position);}if(step==='assemble')c.focusAssembly();for(const id of Object.keys(other))if(!game.toolsOut.has(id)&&id!=='clamp')park(id);}
  if(!active&&!toolIntro){
   if(['nails','seat'].includes(game.step))focusFastener('nail');
   if(['screws','screw'].includes(game.step))focusFastener('screw');
   if(game.progress>=1&&returnView!==game.step&&game.pendingTools.length){
    const id=game.handSawOut?'saw':{seat:'seat',screw:'drill',angle:'angle',sand:'sand',glue:'glue'}[game.step];
    if(id){returnView=game.step;c.focusTool(id,true);}
   }
  }
  const names={saw:'Handsäge',tape:'Maßband',ruler:'Lineal',pencil:'Bleistift',seat:'Metallhammer',drill:'Akkuschrauber',angle:'Anschlagwinkel',sand:'Schleifklotz',glue:'Leimflasche',clamp:'Zwinge'},id=toolToReturn();returnButton.hidden=!id;if(id)returnButton.textContent=(names[id]||id)+' zurücklegen';if(id==='tape'&&game.measureLocked&&(game.step==='measure'||game.step==='mark'&&game.progress<1))returnButton.hidden=true;
  const pending=game.pendingTools,read=root.querySelector('#ws3Readout');if(game.progress>=1&&pending.length)read.textContent='Jetzt zurücklegen: '+pending.map(id=>names[id]||id).join(', ');else if(game.step==='nails')read.textContent=`${game.nails.filter(Boolean).length} / ${game.nails.length} Nägel angesetzt · verbleibende Nägel liegen in der Schale`;else if(game.step==='screws')read.textContent=`${game.screwPlaced.filter(Boolean).length} / ${game.screwPlaced.length} Schrauben selbst angesetzt`;else if(game.step==='seat')read.textContent=`${game.nailDepth.filter(x=>x>=1).length} / ${game.nailDepth.length} Nägel eingeschlagen · links/rechts bewegen löst die Führung`;else if(game.step==='screw')read.textContent=`${game.screws.filter(x=>x>=1).length} / ${game.screws.length} Verbindungen verschraubt`;if(game.step==='saw'&&game.progress>=1)read.textContent=game.power||game.rpm>.03?'Maschine ausschalten und Stillstand abwarten.':game.handSawOut?'Handsäge an der Werkzeugwand zurücklegen.':game.clamped?'Pfeilgriff gegen den Uhrzeigersinn drehen.':game.clampPlaced||game.toolsOut.has('clamp')?'Zwinge ins obere Fach zurücklegen.':!game.offcutStored?'Restholz ins mittlere leere Fach ziehen.':game.sawMode==='power'&&!game.boardCleared?'Nutzholz von der Säge auf die freie Fläche vorne links ziehen.':game.machineTravel>.03&&game.sawMode==='power'?'Kappsäge am Schiebegriff nach hinten schieben.':'Werkzeug zurücklegen · Schnitt abgeschlossen.';
  if(game.step==='clamp')read.textContent=!game.sawChosen?'Säge im Auswahlfenster wählen.':game.woodAligned?game.clampPlaced?'Pfeilgriff im Uhrzeigersinn drehen.':'Zwinge aus dem oberen Regalfach holen.':game.sawMode==='hand'?'Holz auf der Werkbank an der Schnittmarkierung ausrichten.':game.machineTravel>=.97?'Holz über der Säge an die Markierung ziehen und loslassen.':game.boardParked?'Kappsäge am Griff bis nach vorne ziehen.':'Holz auf der freien Fläche vorne links ablegen.';
  if(game.step==='measure'&&game.measureLocked)read.textContent=game.target+' cm · Maßband bleibt zum Anzeichnen am Holz.';
  if(game.step==='sand')read.textContent=`${Math.round(game.progress*100)} % geschliffen · ganze Schnittkante bearbeiten, danach Klotz zurücklegen`;
  if(game.step==='seat')read.textContent=`${game.nailDepth.filter(x=>x>=1).length} / ${game.nailDepth.length} Nägel eingeschlagen · Maus zum Nagel hin und zum Ausholen zurück`;
 }
 let glueGuideProject='';
 function setGlueGuide(){
  if(glueGuideProject===game.project)return;
  glueGuideProject=game.project;
  const points=[];
  for(let i=0;i<48;i++){
   const a=i/48,b=(i+1)/48,end=game.project==='stool'?Math.min(b,(Math.floor(i/12)+1)/4-.00001):b;
   for(const t of [a,end]){const p=details.gluePoint(t);p.y+=.004;points.push(p);}
  }
  glueMark.geometry.dispose();glueMark.geometry=new T.BufferGeometry().setFromPoints(points);
 }
 function returnTarget(id){
  if(id==='ruler'||id==='pencil')return details.cup;
  if(id==='glue')return glueDock;
  if(id==='tape')return tapeBay;
  if(id==='sand')return sandBay;
  if(id==='clamp')return room.rack.children.at(-1);
  return supports.get(id)?.g;
 }
 function placementMark(index){
  const fastener=screwTargets[index];if(!fastener)return null;
  const normal=fastener.userData.normal.clone().transformDirection(product.matrixWorld);
  screwMark.position.copy(product.localToWorld(fastener.userData.contact.clone())).addScaledVector(normal,.006);
  screwMark.quaternion.setFromUnitVectors(Y,normal);
  return screwMark;
 }
 function printPlacementMark(){
  printMark.position.copy(attachmentGoal());
  const size=c.printedHolder.userData.printSize;
  const scale=attachmentScale();
  printMark.scale.set(Math.max(.18,size.x*scale),1,Math.max(.18,size.z*scale));
  return printMark;
 }
 const words={tape:'das Maßband',ruler:'das Stahllineal',pencil:'den Bleistift',saw:'die Handsäge',clamp:'die Zwinge',sand:'den Schleifklotz',glue:'die Leimflasche',angle:'den Anschlagwinkel',seat:'den Hammer',drill:'den Akkuschrauber'};
 function cue(){
  const g=game,s=g.step,done=g.progress>=1;
  if(s==='measure'){
   if(g.measureLocked)return ['Maßband am Holz lassen. Gleich wird angezeichnet.'];
   if(g.tapePlaced)return [done?'Haken am Sollmaß loslassen.':'Haken bis '+g.target+' cm ziehen.',c.hook];
   return [active?.id==='tape'?'Maßbandgehäuse am Holzanfang ablegen.':'Maßbandgehäuse an den Holzanfang ziehen.',active?.id==='tape'?null:tools.tape,tapeMark];
  }
  if(s==='clamp'){
   if(!g.sawChosen)return ['Wähle die Handsäge oder die Kappsäge.'];
   if(g.woodAligned)return g.clampPlaced?['Zwinge im Uhrzeigersinn festdrehen.',turnHint]:['Zwinge an der vorderen Holzkante ansetzen.',active?.id==='clamp'?null:tools.clamp,clampMark];
   if(g.sawMode==='power'&&g.machineTravel<.97)return g.boardParked?['Kappsäge am Schiebegriff ganz nach vorne ziehen.',machineGrip]:['Brett auf die goldene Ablage links vorn legen.',active?.id==='work-board'?null:getBoard(),stageMark,'Brettablage'];
   if(g.sawMode==='hand')return ['Brett auf der Werkbank ausrichten.',active?.id==='work-board'?null:getBoard(),stageMark,'Brettauflage'];
   return ['Brett auf die goldene Sägeauflage legen.',active?.id==='work-board'?null:getBoard(),bedMark,'Sägeauflage'];
  }
  if(s==='saw'){
   if(!done&&g.sawMode==='hand')return active?.id==='saw'?['Sägeblatt an die Linie führen und vor und zurück ziehen.',null,handMark]:['Griff der Handsäge an der Werkzeugwand greifen.',tools.saw];
   if(!done)return g.power?['Schneidgriff nach unten ziehen und am Holz halten.',details.armGrip]:['Grünen I-Knopf drücken, um die Kappsäge einzuschalten.',powerOn];
   if(g.power)return ['Roten O-Knopf drücken, um die Kappsäge auszuschalten.',powerOff];
   if(g.rpm>=.03)return ['Warte, bis das Sägeblatt stillsteht.',details.blade];
   if(g.handSawOut)return [active?.returnPreview?'Loslassen zum Zurücklegen.':'Handsäge zurück an die Werkzeugwand legen.',returnTarget('saw')];
   if(g.clamped)return ['Zwinge gegen den Uhrzeigersinn lösen.',turnHint];
   if(g.clampPlaced||g.toolsOut.has('clamp'))return ['Zwinge ins obere Fach zurücklegen.',returnTarget('clamp')];
   if(!g.offcutStored)return ['Restholz ins goldene Regalfach legen.',active?.id==='offcut'?null:right,slotOutline,'Restholzfach'];
   if(g.sawMode==='power'&&!g.boardCleared)return ['Nutzholz auf die goldene Ablage links vorn legen.',active?.id==='cut-board'?null:left,stageMark,'Nutzholzablage'];
   if(g.sawMode==='power'&&g.machineTravel>.03)return ['Kappsäge am Schiebegriff ganz nach hinten schieben.',machineGrip];
  }
  if(done&&g.pendingTools.length){
   const id=g.pendingTools.at(-1),place=returnTarget(id);
   const text=active?.id===id&&active.returnPreview?'Loslassen zum Zurücklegen.':'Lege '+words[id]+' zurück.';
   return [text,localMarks.includes(place)?null:place,localMarks.includes(place)?place:null];
  }
  if(s==='mark'&&!done){
   if(!g.rulerAligned)return ['Stahllineal an die gestrichelte Markierung legen.',active?.id==='ruler'?null:details.ruler,c.getCutGuide()];
   return ['Mit der Bleistiftspitze langsam am Lineal entlangziehen.',active?.id==='pencil'?null:tools.pencil,c.getCutGuide()];
  }
  if(s==='sand'&&!done)return ['Schleifklotz mehrmals von Ende zu Ende führen.',active?.id==='sand'?null:tools.sand,edgeMark];
  if(s==='glue'&&!done){
   setGlueGuide();
   return ['Leim entlang der Kontaktkanten auftragen.',active?.id==='glue'?null:tools.glue,glueMark];
  }
  if(s==='assemble'&&!done){const i=active?.part?parts.indexOf(active.part):g.parts.findIndex(placed=>!placed);return ['Ein Holzteil zur passenden Form ziehen.',active?.part?null:parts[i],ghosts[i]];}
  if(s==='angle'&&!done)return ['Anschlagwinkel an der markierten Ecke anlegen.',active?.id==='angle'?null:tools.angle,angleMark];
  if(s==='nails'&&!done)return ['Ziehe einen Nagel aus der Schale an den markierten Punkt.',active?.id==='nails'?null:details.nailTray,details.nailMarkers[active?.target>=0?active.target:nextFastener('nail')]];
  if(s==='seat'&&!done)return ['Hammer zum Nagel hinführen und wieder ausholen.',g.toolsOut.has('seat')?details.nails[active?.slot>=0?active.slot:nextFastener('nail')]:tools.seat];
  if(s==='screws'&&!done)return ['Ziehe eine Schraube aus der Schale an die Markierung.',active?.id==='screws-tray'?null:screwTray,placementMark(active?.target>=0?active.target:nextFastener('screw'))];
  if(s==='screw'&&!done)return ['Akkuschrauber auf den Schraubenkopf setzen und halten.',g.toolsOut.has('drill')?screwTargets[active?.slot>=0?active.slot:nextFastener('screw')]:tools.drill];
  if(s==='print'){
   if(g.printed)return ['Klicke auf „Bauteil entnehmen“.',root.querySelector('#ws3Next')];
   if(g.printing)return [g.paused?'Druck pausiert. Am Drucker fortsetzen.':'Der Drucker arbeitet. Warte auf die Entnahme.',c.lcdPanel];
   return ['Druckoptionen wählen und „Druck starten“ drücken.',root.querySelector('#ws3Next')];
  }
  if(s==='attach')return ['Druckteil vom Druckbett zur markierten Stelle ziehen.',null,printPlacementMark()];
  if(s==='done')return ['Öffne das Sicherheitsquiz.',root.querySelector('#ws3Next')];
  return ['Fertig. Gleich geht es weiter.'];
 }
 function highlight(target){
  if(target===highlighted)return;
  for(const entry of highlightMaterials){
   if(entry.object.material===entry.material)entry.object.material=entry.original;
   entry.copies.forEach(copy=>copy.dispose());
  }
  highlighted=target;highlightMaterials=[];pulseAt=game.clock;
  if(!target)return;
  target.traverseVisible(object=>{
   const original=object.material;if(!original||original.visible===false||object.userData.pickProxy)return;
   const originals=Array.isArray(original)?original:[original];
   const copies=originals.map(material=>material.clone());
   const material=Array.isArray(original)?copies:copies[0];
   highlightMaterials.push({object,original,material,originals,copies});
   object.material=material;
  });
 }
 function updateGuidance(){
  const open=isPlayable()&&game.started&&sawChoice.hidden;
  hint.hidden=!open;
  const [message,target,place,caption]=open?cue():[''];
  destination=place??null;
  if(hint.textContent!==message)hint.textContent=message;
  const control=target?.nodeType===1?target:null;
  if(control!==controlHint){
   controlHint?.classList.remove('ws9-control');
   control?.classList.add('ws9-control');controlHint=control;
  }
  for(const line of localMarks)line.visible=line===place||line===target;
  const cutGuide=c.getCutGuide();
  cutGuide.visible=cutGuide===place;
  if(game.step==='assemble')for(const ghost of ghosts)ghost.visible=ghost===place;
  for(const mark of details.nailMarkers)mark.visible=mark===place;
  const landing=place?.userData.landingArea;
  if(landing){
   const seated=!!active?.placeGoal;
   const color=seated?'#a1f2ba':'#ffe29a';
   landing.border.color.set(color);landing.stripMaterial.color.set(color);
   landing.fill.material.color.set(seated?'#5daa72':'#edaa35');landing.fill.material.opacity=seated?.44:.30;
  }
  if(place?.isLine&&!landing){place.material.color.set('#ffd47b');place.material.transparent=true;place.material.depthWrite=false;place.material.opacity=.96;}
  const anchor=landing&&caption?place.localToWorld(landing.anchor.clone()).project(camera):null;
  const r=canvas.getBoundingClientRect();
  const atLabel=anchor&&{x:(anchor.x+1)*r.width/2,y:(1-anchor.y)*r.height/2};
  const onScreen=atLabel&&anchor.z>=-1&&anchor.z<=1&&atLabel.x>36&&atLabel.x<r.width-36&&atLabel.y>22&&atLabel.y<r.height-20;
  targetLabel.hidden=!onScreen;
  if(onScreen){
   const text=active?.placeGoal?'Loslassen':caption;
   if(targetLabel.textContent!==text)targetLabel.textContent=text;
   targetLabel.style.left=atLabel.x+'px';targetLabel.style.top=atLabel.y+'px';
  }
  highlight(target?.isObject3D?target:null);
  const phase=(game.clock-pulseAt)%1.65;
  const strength=reducedMotion?.matches ? .72 :
   T.MathUtils.smoothstep(phase,0,.16)*(1-T.MathUtils.smoothstep(phase,.56,.98));
  const isContact=localMarks.includes(highlighted)||highlighted===c.getCutGuide()||details.nailMarkers.includes(highlighted);
  for(const {originals,copies} of highlightMaterials){
   copies.forEach((copy,i)=>{
    const source=originals[i];
    if(copy.color)copy.color.copy(source.color).lerp(glow,(isContact?.92:.22)*strength);
    if(copy.emissive){
     const base=source.emissive,intensity=source.emissiveIntensity,added=.48*strength;
     copy.emissive.setRGB(base.r*intensity+glow.r*added,base.g*intensity+glow.g*added,base.b*intensity+glow.b*added);
     copy.emissiveIntensity=1;
    }
    if(isContact){
     copy.transparent=true;copy.depthWrite=false;copy.opacity=.84*strength;
    }else if(source.transparent)copy.opacity=source.opacity;
   });
  }
 }
 function reset(){cancel();highlight(null);homeCache.clear();step='';focusKey='';toolIntro=false;returnView='';contactRoll.clear();lastPowerCut=0;nextChipBurst=0;workOffset.set(0,0,0);sawChoice.hidden=true;c.printer.add(c.printedHolder);c.printedHolder.rotation.set(0,0,0);if(offcutSlot.userData.filled){offcutSlot.remove(offcutSlot.userData.filled);offcutSlot.userData.filled=null;}}
 calibrateHomes();Object.keys(other).forEach(park);
 return{down,move,up,cancel,wheel,key,preTick,postTick,guide,reset,updateGuidance,get guidanceTarget(){return highlighted??destination;},get guidanceDestination(){return destination;},get dragging(){return!!active;},get animating(){return!!knob||loosen;},get active(){return active;},driver,store,returnButton,offcutSlot,bandFace,counter,bladeSpin,free,worldPose,collisionBox:visibleBox,sawChoice,screwTray,stockNails,stockScrews,attachmentGoal,placePrintOnWorkpiece,setupMachine,hammerPose,sandEdge,releaseClamp,turnHint,railBase};
}
