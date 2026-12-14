// SPDX-FileCopyrightText: 2026 Christoph Medicus
// SPDX-License-Identifier: MIT
// Three-dimensional learning simulation; original loader and classic game preserved.
(() => {
 'use strict';
 if(window.__werkstatt3DInstalled)return;window.__werkstatt3DInstalled=true;
 const base=new URL('.',document.currentScript.src),root=document.getElementById('workshopOverlay');
 const PREPARATION_MS=2800;
 let requested=parent===window,initialized=false,visible=false,engine=null,preparationStarted=false;
 let endPreparation;
 const preparation=new Promise(resolve=>{endPreparation=resolve;});
 const message=type=>{if(parent!==window)parent.postMessage({type},location.origin);};
 function open(){
  requested=true;root.style.display='block';root.setAttribute('aria-hidden','false');
  if(!preparationStarted){
   preparationStarted=true;
   requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(endPreparation,PREPARATION_MS)));
  }
  if(initialized){visible=true;engine?.resize();}
 }
 function close(){requested=false;visible=false;engine?.stop();root.style.display='none';root.setAttribute('aria-hidden','true');message('werkstatt-close');}
 window.openWorkshop=open;window.startWorkshopExperience=open;window.closeWorkshop=close;window.wsClose=close;
 window.addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin)return;if(e.data?.type==='werkstatt-open')open();if(e.data?.type==='werkstatt-close')close();});
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('werkstatt-v5.css',base);document.head.append(css);
 root.classList.add('ws3-root');
 root.innerHTML=`<div class="ws3-preflight" role="status" style="position:absolute;inset:0;z-index:11;display:grid;place-content:center;background:#e6e1d7;color:#423c34;text-align:center;font-family:system-ui"><img src="${new URL('assets/ws-quinoa-logo.jpg',base)}" alt="Quinoa" style="width:90px;margin:0 auto 20px"><h1>Lernwerkstatt</h1><p>Deine Werkbank wird vorbereitet.</p><span class="ws3-thinload" aria-hidden="true"></span></div>`;
 const preflight=root.querySelector('.ws3-preflight');
 if(requested)open();else message('werkstatt-ready');
 async function boot(){try{
  const [T,core,{GLTFLoader},detailModule,{joinery},{createHandling,showWelcome,showSafetyPhoto},{buildPrintModel}]=await Promise.all([import(new URL('assets/three.module.js',base)),import(new URL('werkstatt-core.js',base)),import(new URL('assets/GLTFLoader.js',base)),import(new URL('werkstatt-details.js',base)),import(new URL('werkstatt-contracts.js',base)),import(new URL('werkstatt-handling.js',base)),import(new URL('werkstatt-print-models.js',base))]);
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.outputColorSpace=T.SRGBColorSpace;renderer.localClippingEnabled=true;
  const game=new core.Workshop(),stations=['Holz zuschneiden','Kanten glätten','Montage','Verschrauben','3D-Druck'];
  const printerSteps=new Set(['print','attach','done']),saveKey='quinoa-lernwerkstatt:v1:'+base.pathname;
  let saveTime=-Infinity,savedWorkshop=null;
  try{
   const state=JSON.parse(window.localStorage.getItem(saveKey))?.workshop;
   if(state&&Object.hasOwn(core.PROJECTS,state.project)&&core.STEPS.some(([id])=>id===state.step))savedWorkshop=state;
  }catch{}
  function saveCheckpoint(){
   if(!game.started)return;
   savedWorkshop=game.checkpoint();saveTime=performance.now();
   try{window.localStorage.setItem(saveKey,JSON.stringify({workshop:savedWorkshop}));}catch{}
  }
  root.insertAdjacentHTML('beforeend',`<div class="ws3-app" inert aria-hidden="true"><header class="ws3-header"><img class="ws3-logo" src="${new URL('assets/ws-quinoa-logo.jpg',base)}" alt="Quinoa"><div><span class="ws3-eyebrow">QUINOA</span><h1>Lernwerkstatt</h1></div><div class="ws3-header-actions"><button class="ws3-btn ws3-extra" data-action="reset">Neu beginnen</button><button class="ws3-btn" data-action="help">Bedienung</button><button class="ws3-btn ws3-iconbtn" data-action="close" aria-label="Werkstatt schließen">×</button></div></header>
   <aside class="ws3-side"><div><label for="ws3Project">WERKSTÜCK</label><select class="ws3-project" id="ws3Project">${Object.entries(core.PROJECTS).map(([v,p])=>`<option value="${v}">${p.name}</option>`).join('')}</select></div><ol class="ws3-path">${stations.map((s,i)=>`<li data-station="${i}"><b>${i+1}</b><span>${s}</span></li>`).join('')}</ol><div class="ws3-side-note"><strong>Material & Werkzeug</strong>Maße in Zentimetern.<br>Werkzeuge aus der Ablage nehmen.<br><br>Lernsimulation · Zeiten verkürzt.</div></aside>
   <main class="ws3-main"><div class="ws3-view"><div class="ws3-viewbar"><div class="ws3-badge"><strong id="ws3SceneTitle">Die Werkbank</strong><br><span id="ws3Measure">Sollmaß: 30 cm</span></div><div class="ws3-views" aria-label="Kamera"><button data-view="work" aria-pressed="true">Werkbank</button><button data-view="top" aria-pressed="false">Von oben</button><button data-view="room" aria-pressed="false">Raum</button></div></div><div class="ws3-tooltip" id="ws3Tip">Werkzeug greifen · Mausrad schiebt näher / weiter</div><div class="ws3-loading" id="ws3Loading"><div><b>Holz, Licht und Werkzeug.</b>Die lokalen Modelle werden geladen …</div></div></div>
   <section class="ws3-task" aria-labelledby="ws3Title"><div><span class="ws3-stepcount" id="ws3StepCount"></span><h2 id="ws3Title"></h2><p id="ws3Instruction"></p><div class="ws3-printcontrols" hidden id="ws3Print"><label>Modell<select data-setting="model">${Object.entries(core.MODELS).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label><label>Material<select data-setting="material"><option>PLA</option><option>PETG</option><option>WOOD-PLA</option><option>TPU</option></select></label><label>Schichthöhe<select data-setting="quality"><option value="draft">0,28 mm · schnell</option><option value="normal" selected>0,20 mm · normal</option><option value="fine">0,12 mm · fein</option></select></label><label data-filament-color><span id="ws17BaseLabel">Grundfarbe</span><input type="color" data-setting="color" value="#bd6f3c" aria-labelledby="ws17BaseLabel"></label><label data-filament-color><span id="ws17AccentLabel">Akzentfarbe</span><input type="color" data-setting="accentColor" value="#f2eee3" aria-labelledby="ws17AccentLabel"></label><img id="ws15SchoolPreview" class="ws15-school-preview" src="${new URL('assets/Quinoa-Schule-3D-Vorschau.webp',base)}" alt="Vorschau des Quinoa-Schulschilds mit erhabener Schrift und Vogelmotiv" hidden></div><div class="ws3-progress" role="progressbar" aria-label="Arbeitsschritt" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="ws3-readout" id="ws3Readout" aria-live="polite"></div></div><div class="ws3-taskbuttons"><button class="ws3-btn ws3-hold" id="ws3Assist">Geführte Bedienung</button><small class="ws3-assist-note" id="ws3AssistNote">Alternative: gedrückt halten</small><button class="ws3-btn" id="ws16PrintAgain" hidden>Nochmal drucken</button><button class="ws3-btn ws3-primary" id="ws3Next">Weiter</button></div></section></main></div><div class="ws3-modal" id="ws3Modal" hidden></div>`);
  const $=s=>root.querySelector(s),app=$('.ws3-app'),view=$('.ws3-view'),modal=$('#ws3Modal');view.prepend(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','3D-Werkbank. Werkzeuge ziehen oder die geführte Bedienung darunter benutzen.');
  const scene=new T.Scene();scene.background=new T.Color('#b6a78e');scene.fog=new T.Fog('#b6a78e',26,48);
  const camera=new T.PerspectiveCamera(43,1,.05,65),ray=new T.Raycaster(),pointer=new T.Vector2(),plane=new T.Plane(new T.Vector3(0,1,0),-3.82),texLoader=new T.TextureLoader(),gltf=new GLTFLoader();
  const woodMap=texLoader.load(new URL('assets/wood-color.jpg',base).href);woodMap.colorSpace=T.SRGBColorSpace;woodMap.wrapS=woodMap.wrapT=T.RepeatWrapping;woodMap.repeat.set(2,1);woodMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const normal=texLoader.load(new URL('assets/wood-normal.jpg',base).href);normal.wrapS=normal.wrapT=T.RepeatWrapping;normal.repeat.set(2,1);
  const benchWood=new T.MeshStandardMaterial({map:woodMap,normalMap:normal,normalScale:new T.Vector2(.22,.22),roughness:.76,color:'#b9b2a1'}),wood=benchWood.clone(),darkWood=benchWood.clone();wood.map=texLoader.load(new URL('assets/oak-color.jpg',base).href);wood.map.colorSpace=T.SRGBColorSpace;wood.normalMap=texLoader.load(new URL('assets/oak-normal.jpg',base).href);wood.color.set('#c59b63');wood.normalScale.set(.5,.5);wood.roughness=.76;darkWood.color.set('#bbb09b');
  const steel=new T.MeshStandardMaterial({color:'#9fa9aa',metalness:.85,roughness:.3}),iron=new T.MeshStandardMaterial({color:'#263d38',metalness:.65,roughness:.48}),rubber=new T.MeshStandardMaterial({color:'#252c2a',roughness:.95});
  const mat=(color,roughness=.7,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  function box(w,h,d,m,x=0,y=0,z=0,parent=scene){let geo;const r=Math.min(w,h,d)*.11;if(r>.012&&Math.max(w,h,d)<10){const shape=new T.Shape(),a=w/2-r,b=h/2-r;shape.moveTo(-a,-b);shape.lineTo(a,-b);shape.lineTo(a,b);shape.lineTo(-a,b);shape.closePath();geo=new T.ExtrudeGeometry(shape,{depth:d-2*r,steps:1,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:2});geo.translate(0,0,-(d-2*r)/2);}else geo=new T.BoxGeometry(w,h,d);const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function cyl(r1,r2,h,m,x,y,z,parent=scene,segments=24){const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,segments),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function group(x=0,y=0,z=0,parent=scene){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
  function label(text,w=1.8,h=.35,color='#e7e4d6',bg='#29483d',fontSize=35){const c=document.createElement('canvas');c.width=512;c.height=100;const cx=c.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,512,100);cx.fillStyle=color;cx.font=`600 ${fontSize}px sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(text,256,51);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}));}
  function clearGroup(g){for(const c of [...g.children]){g.remove(c);c.traverse(o=>o.geometry?.dispose());}}
  scene.add(new T.HemisphereLight('#fff1d2','#827364',2));const sun=new T.DirectionalLight('#fff2d6',2.7);sun.position.set(-5,12,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});sun.shadow.normalBias=.02;sun.shadow.bias=-.00015;sun.shadow.radius=3;scene.add(sun);const fill=new T.DirectionalLight('#dae3e6',1.3);fill.position.set(6,7,-4);scene.add(fill);
  // Architectural scene: window, shelving, stored timber, and a solid wood bench.
  const room=detailModule.makeRoom({T,scene,box,cyl,group,mat,wood:benchWood,iron,label,base,texLoader});
  const bench=group();box(8.7,.35,4.7,darkWood,0,3.25,0,bench);box(8.8,.18,4.8,benchWood,0,3.5,0,bench);for(const x of [-3.6,3.6])for(const z of [-1.65,1.65])box(.38,3.15,.38,darkWood,x,1.62,z,bench);box(7.5,.14,3.25,darkWood,0,.7,0,bench);for(let i=0;i<9;i++)for(const z of [-1.65,1.65])cyl(.045,.045,.01,iron,-3.3+i*.8,3.602,z,bench,12);
  const tools={},interact=[],toolNames={tape:'Maßband · Haken greifen',pencil:'Bleistift',saw:'Handsäge · vor und zurück',sand:'Schleifklotz',clamp:'Schraubzwinge',drill:'Akkuschrauber',dowel:'Holzdübel',glue:'Holzleim',seat:'Gummihammer',angle:'Anschlagwinkel'};
  function register(g,id){g.userData.pick=id;g.userData.name=toolNames[id];interact.push(g);tools[id]=g;return g;}
  const tape=register(group(-2.6,3.68,1.33),'tape');box(.45,.32,.38,rubber,0,.16,0,tape);box(.4,.25,.32,mat('#cf9b42'),0,.18,0,tape);const tapeFace=label('5 m',.26,.12,'#273d30','#e6bb65');tapeFace.position.set(0,.18,.18);tape.add(tapeFace);
  const tapeRibbon=box(.01,.012,.12,mat('#e8cd81'),-1.8,3.805,.63),hook=box(.025,.12,.19,steel,-1.8,3.8,.63);hook.userData.pick='tape-hook';hook.userData.name='Maßband-Haken';interact.push(hook);
  const ruler=group(-1.8,3.815,.64);
  const pencil=register(group(-1.25,3.68,1.38),'pencil');cyl(.035,.035,1.18,mat('#bb7633'),0,.04,0,pencil,6).rotation.z=Math.PI/2;cyl(0,.034,.15,wood,-.665,.04,0,pencil,6).rotation.z=Math.PI/2;cyl(.045,.045,.12,mat('#b77b74'),.65,.04,0,pencil,6).rotation.z=Math.PI/2;
  const sand=register(group(.15,3.67,1.34),'sand');box(.55,.18,.36,wood,0,.13,0,sand);box(.57,.055,.38,mat('#9a8159'),0,.025,0,sand);
  const clamp=register(group(-.9,3.66,-.05),'clamp');box(.12,.61,.18,steel,0,.23,0,clamp);box(.60,.036,.23,iron,.24,-.053,0,clamp);box(.6,.11,.24,iron,.24,.5,0,clamp);const clampRod=cyl(.038,.038,.5,steel,.47,.61,0,clamp),clampPad=cyl(.13,.13,.06,steel,.47,.34,0,clamp),clampGrip=cyl(.09,.09,.3,mat('#b26e39'),.47,.94,0,clamp);
  const dowel=register(group(.8,3.68,1.38),'dowel');for(let i=0;i<3;i++)cyl(.055,.055,.4,wood,i*.16,0,0,dowel,12).rotation.x=Math.PI/2;
  const glue=register(group(1.6,3.68,1.34),'glue');box(.3,.52,.25,mat('#e6e5d6'),0,.26,0,glue);cyl(.035,.1,.23,mat('#c6883f'),0,.63,0,glue);const gl=label('LEIM',.23,.14,'#335c42','#eeeada');gl.position.set(0,.3,.131);glue.add(gl);
  const hammer=register(group(2.4,3.68,1.3),'seat');cyl(.055,.045,.8,wood,0,.07,0,hammer).rotation.z=Math.PI/2;cyl(.15,.15,.48,rubber,-.4,.13,0,hammer).rotation.x=Math.PI/2;
  const angle=register(group(3.2,3.68,1.15),'angle');box(.1,.05,.8,steel,0,0,0,angle);box(.5,.09,.11,darkWood,.21,0,.4,angle);
  const saw=register(group(-2.7,3.73,-1.25),'saw'),drill=register(group(3.15,3.66,-.25),'drill');box(.045,.37,1.8,steel,0,.25,0,saw);box(.12,.5,.45,darkWood,0,.25,-.9,saw);box(.3,.65,.22,mat('#a8b643'),0,.6,0,drill);box(.27,.2,.28,rubber,0,.15,0,drill);cyl(.025,.025,.3,steel,0,0,0,drill);
  const homes={};Object.keys(tools).forEach(id=>homes[id]={p:tools[id].position.clone(),r:tools[id].rotation.clone()});
  const assetWarnings=[];
  async function loadTool(file,g,isDrill){try{const {scene:m}=await gltf.loadAsync(new URL('assets/'+file,base).href);clearGroup(g);m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});if(isDrill){g.add(detailModule.calibrateDrill(T,m));g.add(details.bit);const activeP=g.position.clone(),activeR=g.rotation.clone();g.rotation.set(0,0,-Math.PI/2);g.position.set(3,4.4,-.25);g.position.y+=3.594-new T.Box3().setFromObject(g).min.y;homes.drill={p:g.position.clone(),r:g.rotation.clone()};if(game.step==='screw'){g.position.copy(activeP);g.rotation.copy(activeR);}}else{m.scale.setScalar(4);const b=new T.Box3().setFromObject(m),c=b.getCenter(new T.Vector3());m.position.sub(c);m.position.y+=.3;g.add(m);}g.visible=true;g.userData.originalModel=file;renderer.shadowMap.needsUpdate=true;return true;}catch(e){assetWarnings.push(file);console.warn('Lokales Werkzeugmodell nicht geladen:',file,e);return false;}}
  const product=group(.25,3.89,.1);
  const fixture=group(.25,3.59,.1);
  box(1.86,.24,1.31,iron,0,.12,0,fixture);box(1.79,.035,1.26,rubber,0,.282,0,fixture);
  for(const x of [-.83,.83])for(const z of [-.57,.57])cyl(.028,.028,.025,steel,x,.277,z,fixture,12);
  fixture.visible=false;
  const parts=[],ghosts=[],partHomes=[],screwTargets=[];
  const ghostMat=new T.MeshStandardMaterial({color:'#d5b172',transparent:true,opacity:.2,depthWrite:false,roughness:.7});
  function buildProduct(){clearGroup(product);parts.length=ghosts.length=partHomes.length=screwTargets.length=0;const stool=game.project==='stool',holder=game.project==='holder';
   const specs=joinery(game.project).parts;
   specs.forEach(([w,h,d,x,y,z],i)=>{const ghost=box(w,h,d,ghostMat,x,y,z,product);ghosts.push(ghost);const p=box(w,h,d,wood,0,0,0,product);p.position.set([-4.55,-4.6,-4.1,-4.15][i],h/2+.11,i===3?-3.7:-3.25);p.userData.pick='part'+i;p.userData.name=['Boden / Sitz','Linke Seite','Rechte Seite','Verbindung'][i];parts.push(p);partHomes.push(p.position.clone());});
   joinery(game.project).screws.forEach((f,i)=>{const sg=group(...f.p,product);sg.userData.pick='screw'+i;sg.userData.name='Schraube '+(i+1);screwTargets.push(sg);});
  }
  let board,cutGuide,markLine,cutWaste,splinters;
  function buildBoard(){if(board){scene.remove(board,cutGuide,markLine,cutWaste,splinters);[board,cutGuide,markLine,cutWaste].forEach(o=>o.geometry?.dispose());clearGroup(splinters);}board=box(3.6,.18,.85,wood,0,3.72,.15);cutWaste=box(1,.18,.85,wood,0,3.72,.15);cutWaste.visible=false;const cut=-1.8+game.target/25;cutGuide=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(cut,3.818,-.29),new T.Vector3(cut,3.818,.59)]),new T.LineDashedMaterial({color:'#e4e6cc',dashSize:.07,gapSize:.04}));cutGuide.computeLineDistances();scene.add(cutGuide);markLine=box(.019,.007,.85,mat('#4b4232'),cut,3.822,.15);markLine.scale.z=.001;splinters=group(cut,3.74,.15);for(let i=0;i<15;i++){const sp=box(.04,.04,.05+Math.random()*.07,wood,0,(Math.random()-.5)*.13,(Math.random()-.5)*.8,splinters);sp.rotation.x=Math.random();sp.rotation.z=Math.random();}splinters.visible=false;clamp.position.x=cut-.75;}
  const dustCount=220,dust=new T.InstancedMesh(new T.BoxGeometry(.045,.018,.022),mat('#c6a06b'),dustCount),dustData=[],dummy=new T.Object3D();dust.instanceMatrix.setUsage(T.DynamicDrawUsage);dust.count=0;scene.add(dust);
  function emitDust(x,z,fine=false,y=3.88){if(dustData.length>dustCount-5)return;for(let i=0;i<5;i++){const side=i%2?1:-1;dustData.push({x,y,z,vx:side*(fine?.3:.85+Math.random()*1.25),vy:.45+Math.random()*.95,vz:(Math.random()-.5)*1.3,life:.45+Math.random()*.55,s:fine?.17:.38+Math.random()*.95});}}
  const chipLimit=144,chipsLive=[];
  const chips=new T.InstancedMesh(new T.TetrahedronGeometry(.066,0),mat('#dfb47d',.88),chipLimit);
  chips.instanceMatrix.setUsage(T.DynamicDrawUsage);chips.count=0;chips.frustumCulled=false;scene.add(chips);
  function emitChips(x,y,z,quantity=10){
   for(let i=0;i<quantity&&chipsLive.length<chipLimit;i++){
    const side=i%2?1:-1;const hue=.075+Math.random()*.04;
    const chip={x:x+(Math.random()-.5)*.032,y:y+.013,z:z+(Math.random()-.5)*.09,
     vx:side*(1.15+Math.random()*2.2),vy:.68+Math.random()*1.34,vz:(Math.random()-.5)*1.6,
     life:.64+Math.random()*.44,spin:(Math.random()-.5)*15,angle:Math.random()*6.28,size:.39+Math.random()*.89,aspect:.78+Math.random()*1.04,color:new T.Color().setHSL(hue,.47,.50+Math.random()*.20)};
    chipsLive.push(chip);
   }
  }
  function updateChips(dt){
   for(let i=chipsLive.length-1;i>=0;i--){
    const chip=chipsLive[i];
    chip.life-=dt;
    if(chip.life<=0||chip.y<3.30){chipsLive.splice(i,1);continue;}
    const aboveBench=chip.y>3.595;
    chip.vy-=dt*6.8;chip.x+=chip.vx*dt;chip.y+=chip.vy*dt;chip.z+=chip.vz*dt;
    if(aboveBench&&chip.y<3.596&&Math.abs(chip.x)<4.4&&Math.abs(chip.z)<2.4){
     chip.y=3.596;chip.vy*= -.22;chip.vx*=.43;chip.vz*=.43;chip.spin*=.3;
    }
    chip.angle+=dt*chip.spin;
   }
   for(let i=0;i<chipsLive.length;i++){
    const chip=chipsLive[i],size=chip.size*Math.min(1,chip.life*5);
    dummy.position.set(chip.x,chip.y,chip.z);dummy.scale.set(size*1.48*chip.aspect,size*.28,size*.76);
    dummy.rotation.set(chip.angle,chip.angle*1.31,chip.angle*-.76);dummy.updateMatrix();
    chips.setMatrixAt(i,dummy.matrix);chips.setColorAt(i,chip.color);
   }
   if(chips.count||chipsLive.length){
    chips.count=chipsLive.length;chips.instanceMatrix.needsUpdate=true;
    if(chips.instanceColor)chips.instanceColor.needsUpdate=true;
   }
  }
  const printer=group(2.65,3.63,-1.1);box(1.8,.16,1.55,iron,0,.08,0,printer);box(1.3,.09,1.1,steel,0,.28,0,printer);for(const x of [-.78,.78]){box(.12,2.3,.14,iron,x,1.2,-.55,printer);cyl(.028,.028,2,steel,x*.8,1.2,-.51,printer);}box(1.75,.15,.18,iron,0,2.3,-.55,printer);
  const rail=box(1.65,.09,.1,steel,0,.5,-.35,printer),head=group(0,.5,0,printer);box(.23,.25,.25,mat('#bb713e'),0,0,0,head);cyl(.015,.07,.15,steel,0,-.18,0,head);const spool=group(1.12,1.9,-.55,printer);spool.rotation.z=Math.PI/2;
  for(const y of [-.135,.135])cyl(.30,.30,.035,rubber,0,y,0,spool,48);
  cyl(.075,.075,.36,steel,0,0,0,spool);
  const filament=cyl(.248,.248,.232,mat('#c88e56',.63),0,0,0,spool,48);
  const filamentRings=[];for(let i=0;i<17;i++){const ring=new T.Mesh(new T.TorusGeometry(.248,.003,6,48),filament.material);ring.rotation.x=Math.PI/2;ring.position.y=(i-8)*.013;spool.add(ring);filamentRings.push(ring);}
  box(.29,.12,.17,iron,.91,1.9,-.55,printer);
  const feedGuide=group(.64,2.38,-.54,printer);cyl(.038,.038,.105,steel,0,0,0,feedGuide);
  const printClip=new T.Plane(new T.Vector3(0,-1,0),3.94),printedHolder=group(0,.34,0,printer);
  const printBase=printer.position.y+.34;
  let printMat,accentMat,schoolGeometry,schoolTexture,printHeight=.85,activeFilament='';

  function printInstruction(){
   $('#ws3Instruction').textContent=game.config.model==='school'
    ?'Das Schulschild wird in Originalfarben gedruckt. Wähle Material und Schichthöhe.'
    :core.STEPS[game.index][3];
  }
  function makePrint(){
   clearGroup(printedHolder);printMat?.dispose();accentMat?.dispose();
   const {model,material,color,accentColor}=game.config,school=model==='school',signModel=model==='aid';
   const finish={roughness:material==='TPU'?.94:.82,clippingPlanes:[printClip],clipShadows:true};
   printMat=new T.MeshStandardMaterial(finish);
   $('#ws15SchoolPreview').hidden=!school;
   root.querySelectorAll('[data-filament-color]').forEach(label=>label.hidden=school);
   if(game.step==='print')printInstruction();
   $('#ws17BaseLabel').textContent=signModel?'Plattenfarbe':'Grundfarbe';
   $('#ws17AccentLabel').textContent=signModel?'Motivfarbe':'Akzentfarbe';
   const design=group(0,0,0,printedHolder);
   if(school&&schoolGeometry){
    printMat.color.set(detailModule.SCHOOL_SIGN_PALETTE[0]);
    schoolTexture??=detailModule.schoolSignTexture(T);
    accentMat=new T.MeshStandardMaterial({...finish,map:schoolTexture});
    const sign=new T.Mesh(schoolGeometry.clone(),[printMat,accentMat]);
    sign.name='Quinoa-Schulschild';sign.castShadow=true;sign.receiveShadow=true;design.add(sign);
   }else{
    printMat.color.set(color).multiplyScalar(.78);
    accentMat=new T.MeshStandardMaterial({...finish,color:new T.Color(accentColor).multiplyScalar(.71)});
    buildPrintModel(T,design,{base:printMat,accent:accentMat},school?'tag':model,box,cyl);
   }

   const bounds=new T.Box3().setFromObject(design),size=bounds.getSize(new T.Vector3());
   const origin=printedHolder.getWorldPosition(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
   const scale=school?1:Math.min(1.25,1.08/size.x,.93/size.z,.99/size.y);
   design.scale.setScalar(scale);
   design.position.set(-(center.x-origin.x)*scale,-(bounds.min.y-origin.y)*scale,-(center.z-origin.z)*scale);
   printedHolder.userData.printSize=size.multiplyScalar(scale);
   printHeight=printedHolder.userData.printSize.y;
   activeFilament=school?detailModule.SCHOOL_SIGN_PALETTE[0]:color;
   printedHolder.visible=false;
  }
  const seam=box(1.5,.012,.025,mat('#efdfaf'),.25,3.85,-.37),checkAngle=group(.25,3.85,.1);seam.visible=false;box(.9,.035,.07,steel,0,0,0,checkAngle);box(.07,.035,.8,steel,-.42,0,.37,checkAngle);checkAngle.visible=false;
  buildBoard();buildProduct();makePrint();
  scene.remove(dowel,seam,checkAngle);interact.splice(interact.indexOf(dowel),1);delete tools.dowel;clearGroup(ruler);
  const details=detailModule.buildDetails({T,scene,tools,game,box,cyl,group,mat,wood,steel,iron,rubber,label,clearGroup,product,register,gltf,base,renderer});details.rebuildFasteners(screwTargets);Object.assign(homes,details.homes);tapeRibbon.material.map=details.bandMap;
  const machineUI=document.createElement('div');machineUI.className='ws3-machine-ui';machineUI.hidden=true;machineUI.innerHTML='<button class="ws3-btn" data-action="saw-mode">Werkzeug: Kappsäge</button><button class="ws3-btn" data-action="saw-power">Maschine EIN</button>';view.append(machineUI);
  const screenCanvas=document.createElement('canvas');screenCanvas.width=512;screenCanvas.height=256;const screenContext=screenCanvas.getContext('2d'),screenMap=new T.CanvasTexture(screenCanvas);screenMap.colorSpace=T.SRGBColorSpace;screenMap.minFilter=T.LinearFilter;
  const lcdPanel=group(.40,.31,.73,printer);lcdPanel.rotation.x=-.44;
  box(.63,.27,.25,iron,.45,.17,.62,printer);
  box(1.48,.78,.15,rubber,0,0,0,lcdPanel);
  const lcd=new T.Mesh(new T.PlaneGeometry(1.34,.665),new T.MeshBasicMaterial({map:screenMap}));
  lcd.position.z=.081;lcdPanel.add(lcd);
  printedHolder.userData.pick='printed-part';printedHolder.userData.name='Druckteil entnehmen';const printerPause=group(.64,.15,.78,printer);cyl(.075,.075,.05,mat('#c49651'),0,0,0,printerPause).rotation.x=Math.PI/2;printerPause.userData.pick='printer-pause';printerPause.userData.name='Druck pausieren / fortsetzen';interact.push(printerPause);
  function printTime(seconds,round=Math.ceil){
   const t=Math.max(0,round(seconds));
   return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
  }
  function updatePrinterDisplay(){
   const progress=game.printed?1:game.printing?game.progress:0;
   const pct=Math.round(progress*100),phase=game.paused?'PAUSE':{idle:'BEREIT',heat:'HEIZT AUF',layers:'DRUCKT',cool:'KÜHLT AB',ready:'ENTNAHME'}[game.printPhase];
   const ctx=screenContext;
   ctx.fillStyle='#10231e';ctx.fillRect(0,0,512,256);
   ctx.fillStyle='#b9eed1';ctx.font='bold 32px monospace';ctx.fillText(phase,20,43);
   ctx.fillStyle='#fff9dc';ctx.font='bold 49px monospace';ctx.textAlign='right';ctx.fillText(pct+'%',492,46);ctx.textAlign='left';
   ctx.fillStyle='#547869';ctx.fillRect(20,62,472,11);ctx.fillStyle='#e7d588';ctx.fillRect(20,62,472*progress,11);
   ctx.fillStyle='#e1ecdd';ctx.font='bold 25px monospace';
   ctx.fillText('ZEIT '+printTime(game.printElapsed,Math.floor)+'   REST '+printTime(game.printRemaining),20,105);
   ctx.fillText(`DÜSE ${Math.round(game.nozzle)}°    BETT ${Math.round(game.bed)}°`,20,136);
   ctx.fillStyle='#426258';ctx.fillRect(20,151,472,1);
   const {model,material,quality,color,accentColor}=game.config;
   const layers={draft:'0,28',normal:'0,20',fine:'0,12'};
   ctx.fillStyle='#fff9dc';ctx.font='bold 31px sans-serif';ctx.fillText(core.MODELS[model],20,188,472);
   ctx.font='bold 24px monospace';
   ctx.fillText(`${material} · ${layers[quality]} mm`,20,228);
   if(model==='school'){
    detailModule.SCHOOL_SIGN_PALETTE.forEach((value,i)=>{
     ctx.fillStyle=value;ctx.fillRect(306+i*34,204,25,24);
    });
    ctx.fillStyle='#e1ecdd';ctx.font='bold 14px monospace';ctx.fillText('ORIGINALFARBEN',306,247);
   }else for(const [x,filamentColor] of [[306,color],[406,accentColor]]){
    ctx.fillStyle='#d2e7dc';ctx.fillRect(x,204,23,23);
    ctx.fillStyle=filamentColor;ctx.fillRect(x+2,206,19,19);
    ctx.fillStyle='#e1ecdd';ctx.font='bold 14px monospace';ctx.fillText(filamentColor.toUpperCase(),x,245);
   }
   screenMap.needsUpdate=true;
  }
  let printSlices=null,printStrands=null,lastScreen=-1,completionAt=-1,lastUi=-1;const jobs={};
  function ensureModels(step){
   if(step==='measure'){jobs.tape??=details.load('tape');jobs.saw??=loadTool('handsaw.glb',saw,false);}
  }
  async function loadOriginalTools(){
   const hammer=()=>details.load('hammer'),driver=()=>loadTool('drill.glb',drill,true);
   const models=await Promise.all([hammer(),driver()]);
   const ready=await Promise.all([models[0]||hammer(),models[1]||driver()]);
   if(!ready.every(Boolean))throw new Error('Die Originalmodelle für Hammer und Akkuschrauber konnten nicht geladen werden.');
   tools.seat.userData.originalModel='hammer.glb';
  }
  function preparePrint(){
   if(printStrands){scene.remove(printStrands);printStrands.geometry.dispose();printStrands.material.dispose();}
   printSlices=detailModule.slicePreview(T,printedHolder,60);
   const vertices=[],colors=[],{model,color,accentColor}=game.config;
   const palette=new Map();
   for(const path of printSlices.paths){
    const {a,b,filament}=path;
    vertices.push(...a.toArray(),...b.toArray());
    if(model==='school'){
     const index=detailModule.schoolSignColorIndex((a.x+b.x)/2-printer.position.x,a.y-printBase,(a.z+b.z)/2-printer.position.z);
     path.color=detailModule.SCHOOL_SIGN_PALETTE[index];
    }else path.color=filament==='accent'?accentColor:color;
    if(!palette.has(path.color))palette.set(path.color,new T.Color(path.color));
    const shade=palette.get(path.color);
    colors.push(shade.r,shade.g,shade.b,shade.r,shade.g,shade.b);
   }
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
   geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setDrawRange(0,0);
   printStrands=new T.LineSegments(geometry,new T.LineBasicMaterial({vertexColors:true}));scene.add(printStrands);
  }
  let yaw=.12,pitch=.76,radius=10.4,cameraTarget=new T.Vector3(0,3.65,.1),cameraGoal=cameraTarget.clone(),viewYaw=yaw,viewPitch=pitch,viewRadius=radius;
  function selectCameraView(view){root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));}
  function focusSaw(){
   selectCameraView('work');const hand=game.step==='saw'&&game.sawMode==='hand';
   yaw=hand?.75:.34;pitch=hand?.61:.68;radius=hand?9.0:9.7;cameraGoal.set(hand?-1.35:-1.85,4,.13);
  }
  function cameraPreset(v){selectCameraView(v);yaw=v==='room'?.045:v==='top'?0:.12;pitch=v==='top'?1.46:v==='room'?.34:.76;radius=v==='room'?19.4:v==='top'?10:10.4;cameraGoal.set(v==='room'?.6:game.step==='print'?1.9:0,v==='room'?4.8:3.65,v==='room'?-1.5:.1);}
  function focusTool(id,returning){
   const p=homes[id]?.p;if(!p)return;
   if(returning&&(id==='sand'||id==='glue')){
    selectCameraView('work');yaw=-.22;pitch=.68;radius=9.3;
    cameraGoal.set(id==='sand'?-2.4:-1.85,3.98,id==='sand'?.12:-.45);return;
   }
   if(returning)selectCameraView('work');
   yaw=returning?-.13:.09;pitch=returning?.52:.32;radius=returning?10.3:6.25;
   cameraGoal.set(p.x,returning?4.38:p.y,returning?-2.25:-4.7);
  }
  function cameraMove(dt){cameraTarget.lerp(cameraGoal,Math.min(1,dt*7));const blend=Math.min(1,dt*9);viewYaw+=Math.atan2(Math.sin(yaw-viewYaw),Math.cos(yaw-viewYaw))*blend;viewPitch=T.MathUtils.lerp(viewPitch,pitch,blend);viewRadius=T.MathUtils.lerp(viewRadius,radius,blend);const p=detailModule.orbitPosition(cameraTarget,viewYaw,viewPitch,viewRadius,details.roomBounds);camera.position.set(p.x,p.y,p.z);camera.lookAt(cameraTarget);camera.updateMatrixWorld();}
  function resize(){const r=view.getBoundingClientRect();if(r.width<2||r.height<2)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.zoom=Math.min(1.6,Math.max(.7,camera.aspect/1.45));camera.updateProjectionMatrix();}
  const ro=new ResizeObserver(resize);ro.observe(view);
  let drag=null,assist=false,held=false,assistClock=0,lastStep='',lastPercent=-1,lastReadout='',time=0,lastTime=0,raf=0,interaction=null;
  function ancestorVisible(o){let last=null;for(;o;o=o.parent){if(!o.visible)return false;last=o;}return last===scene;}
  function hit(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects([...interact,...parts,...screwTargets,...details.pickables,printedHolder].filter(ancestorVisible),true);for(const h of hits){let o=h.object;while(o&&!o.userData.pick)o=o.parent;if(o&&ancestorVisible(o))return {id:o.userData.pick,object:o};}return null;}
  function point(e,y=3.82){hit(e);plane.constant=-y;return ray.ray.intersectPlane(plane,new T.Vector3());}
  function stop(){interaction?.cancel();if(drag?.preview)scene.remove(drag.preview);drag=null;assist=false;held=false;game.arm=0;}
  function isPlayable(){return visible&&game.started&&modal.hidden;}
  function nearest(p,targets,max=.23){let slot=-1,best=max;targets.forEach((s,i)=>{const w=s.getWorldPosition(new T.Vector3()),d=Math.hypot(w.x-p.x,w.z-p.z);if(d<best){best=d;slot=i;}});return slot;}
  function driverAt(i){drill.position.copy(screwTargets[i].getWorldPosition(new T.Vector3()));drill.position.y+=.022;drill.rotation.set(0,0,0);}
  function pointerDown(e){if(interaction){interaction.down(e);return;}if(!isPlayable())return;e.preventDefault();renderer.domElement.focus();const h=hit(e),p=point(e);if(h?.id==='saw-power'||h?.id==='saw-off'){if(h.id==='saw-off')game.power=false;else game.toggleSaw();return;}if(h?.id==='printer-pause'){if(game.printing)game.paused=!game.paused;return;}
   drag={id:h?.id||'camera',object:h?.object,startX:e.clientX,startY:e.clientY,last:p?.clone(),point:p?.clone(),offset:new T.Vector3(),slot:-1,headY:5.1};
   if(h?.id.startsWith('part'))drag.offset.copy(h.object.getWorldPosition(new T.Vector3())).sub(p||new T.Vector3());
   if(h?.id.startsWith('screw')){drag.slot=Number(h.id.slice(5));drag.id='drill';driverAt(drag.slot);}else if(h?.id==='drill'&&game.step==='screw')drag.slot=nearest(drill.position,screwTargets);
   if(h?.id.startsWith('nail')&&h.id!=='nails'&&game.step==='seat'){drag.id='seat';drag.slot=Number(h.id.slice(4));const w=details.nails[drag.slot].getWorldPosition(new T.Vector3());drag.headY=w.y+.65;hammer.position.copy(w);hammer.position.y=drag.headY;hammer.rotation.set(0,0,0);}
   if(h?.id==='nails'&&game.step==='nails'){drag.slot=game.nails.findIndex(x=>!x);if(drag.slot>=0){drag.preview=details.nails[drag.slot].clone();drag.preview.visible=true;scene.add(drag.preview);}}
   held=true;renderer.domElement.setPointerCapture(e.pointerId);
  }
  function pointerMove(e){if(interaction){interaction.move(e);return;}if(!isPlayable())return;if(!drag){const h=hit(e);$('#ws3Tip').textContent=h?.object.userData.name||'Werkzeug greifen · Mausrad schiebt näher / weiter';return;}const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;drag.startX=e.clientX;drag.startY=e.clientY;
   if(drag.id==='camera'){yaw-=dx*.006;pitch=T.MathUtils.clamp(pitch+dy*.004,.28,1.49);return;}
   const y=drag.id.startsWith('gear-')?4.38:drag.id==='drill'?screwTargets[0].getWorldPosition(new T.Vector3()).y:drag.id==='nails'||drag.id==='seat'?details.nails[0].getWorldPosition(new T.Vector3()).y:3.82,p=point(e,y);if(!p)return;const distance=drag.last?Math.min(.7,Math.abs(p.z-drag.last.z)):0;drag.last=p.clone();drag.point=p.clone();
   if(drag.id==='gear-glasses'||drag.id==='gear-ears'){const local=details.safety.worldToLocal(p.clone());(drag.id==='gear-glasses'?details.glasses:details.ears).position.copy(local);return;}
   if(!game.started)return;
   if(drag.id==='tape'&&game.step==='measure')game.measure((p.x+1.8)*25);
   if(drag.id==='ruler'&&game.step==='mark'){details.ruler.rotation.set(0,0,0);details.ruler.position.set(p.x,3.818,.15);if(game.alignRuler(p.x+.1)){details.ruler.position.x=-1.9+game.target/25;}}
   if(drag.id==='pencil'&&game.step==='mark'){const cut=-1.8+game.target/25,x=game.rulerAligned&&Math.abs(p.x-cut)<.08?cut:p.x;pencil.rotation.set(0,0,-.3);pencil.position.set(x,3.812,p.z);game.motion('pencil',x,p.z-.15,distance);}
   if(drag.id==='saw'&&game.step==='saw'&&game.sawMode==='hand'){saw.position.set(p.x,3.82,p.z);saw.rotation.set(0,0,0);game.motion('saw',p.x,p.z-.15,distance);emitDust(p.x,p.z);}
   if(drag.id==='power-arm'&&game.step==='saw')game.arm=T.MathUtils.clamp(game.arm+dy*.008,0,1);
   if(drag.id==='sand'&&game.step==='sand'){const cut=-1.8+game.target/25;sand.position.set(Math.abs(p.x-cut)<.22?cut-.0075:p.x,3.72,p.z);sand.rotation.set(0,0,-Math.PI/2);sand.scale.set(.35,1,1.4);const before=game.progress;game.motion('sand',p.x,p.z-.15,distance);if(game.progress>before)emitDust(p.x,p.z,true);}
   if(drag.id==='glue'&&game.step==='glue'){tools.glue.rotation.set(0,0,0);tools.glue.position.set(p.x,3.792,p.z);}
   if(drag.id==='nails'&&drag.preview){drag.preview.position.copy(p);drag.preview.position.y+=.2;}
   if(drag.id==='seat'&&game.step==='seat'){if(drag.slot<0)drag.slot=nearest(p,details.nails,.3);if(drag.slot>=0){const w=details.nails[drag.slot].getWorldPosition(new T.Vector3()),old=drag.headY;drag.headY=T.MathUtils.clamp(old-dy*.014,w.y-.05,w.y+1);hammer.position.set(w.x,drag.headY,w.z);hammer.rotation.set(0,0,0);if(drag.headY<=w.y+.025&&old>w.y+.025)game.strike(drag.slot,Math.max(.7,dy*.3),0);}}
   if(drag.id==='angle'&&game.step==='angle')tools.angle.position.set(p.x,3.8,p.z);
   if(drag.id.startsWith('part')&&game.step==='assemble'){const i=Number(drag.id.slice(4));if(!game.parts[i]){const goal=p.clone().add(drag.offset);product.worldToLocal(goal);parts[i].position.set(T.MathUtils.clamp(goal.x,-5,3.8),ghosts[i].position.y,T.MathUtils.clamp(goal.z,-3.9,1.8));}}
   if(drag.id==='drill'&&game.step==='screw'){drag.slot=nearest(p,screwTargets,.16);if(drag.slot>=0)driverAt(drag.slot);else drill.position.copy(p);}
   if(drag.id==='printed-part'&&game.step==='attach'){printedHolder.position.copy(printer.worldToLocal(p.clone()));}
  }
  function pointerUp(e){if(interaction){interaction.up(e);renderer.shadowMap.needsUpdate=true;return;}if(drag?.id.startsWith('gear-')&&drag.point&&Math.hypot(drag.point.x,drag.point.z+.4)<.65){details.wear(drag.id);gearUI();}
   if(drag?.id==='nails'&&drag.point){const i=nearest(drag.point,details.nails,.2);if(i>=0)game.placeNail(i,0);}
   if(drag?.id.startsWith('part')&&game.step==='assemble'){const i=Number(drag.id.slice(4));if(game.placePart(i,parts[i].position.distanceTo(ghosts[i].position)))parts[i].position.copy(ghosts[i].position);else if(!game.parts[i])parts[i].position.copy(partHomes[i]);}
   if(drag?.id==='printed-part'&&game.step==='attach'&&drag.point&&Math.hypot(drag.point.x-.25,drag.point.z-.1)<.7)next();stop();}
  renderer.domElement.addEventListener('pointerdown',pointerDown);renderer.domElement.addEventListener('pointermove',pointerMove);renderer.domElement.addEventListener('pointerup',pointerUp);renderer.domElement.addEventListener('pointercancel',stop);renderer.domElement.addEventListener('lostpointercapture',stop);renderer.domElement.addEventListener('wheel',e=>{if(!isPlayable())return;if(interaction?.wheel(e))return;e.preventDefault();radius=T.MathUtils.clamp(radius+e.deltaY*.008,6.5,21);},{passive:false});
  function stepVisuals(){renderer.shadowMap.needsUpdate=true;completionAt=-1;const s=game.step,i=game.index;board.visible=i<=4;if(s!=='sand')board.scale.setScalar(1);cutGuide.visible=s==='mark';markLine.visible=false;cutWaste.visible=s==='sand';splinters.visible=false;tapeRibbon.visible=hook.visible=false;ruler.visible=false;clamp.visible=['clamp','saw','sand'].includes(s);product.visible=i>=5;fixture.visible=i>=5;
   parts.forEach((p,j)=>{p.visible=i>=5;p.position.copy(game.parts[j]?ghosts[j].position:partHomes[j]);});ghosts.forEach((g,j)=>g.visible=s==='assemble'&&!game.parts[j]);screwTargets.forEach((t,j)=>t.visible=!!game.screwPlaced[j]);room.stock.forEach(p=>p.visible=i<5);seam.visible=checkAngle.visible=false;
   for(const id of ['pencil','saw','sand','drill','glue','seat','angle']){if(game.toolsOut.has(id))continue;tools[id].position.copy(homes[id].p);tools[id].rotation.copy(homes[id].r);tools[id].scale.setScalar(1);}
   if(s==='measure'&&!interaction)tools.tape.position.set(-2.04,3.59,.63);
   details.ruler.visible=['measure','mark'].includes(s);machineUI.hidden=s!=='saw';if(game.started)ensureModels(s);
   if(s==='print'||s==='attach'){
    yaw=.21;pitch=printedHolder.userData.printSize.y<.30?.70:.47;
    radius=s==='attach'?7.9:5.2;cameraGoal.set(s==='attach'?1.45:2.65,4.62,-.51);
   }
   else if(s==='done'){
    const height=printedHolder.userData.printSize.y*printedHolder.scale.y,flat=height<.30;
    selectCameraView('work');yaw=flat?.08:.36;
    pitch=game.project==='stool'?(flat?.94:.68):flat?1.13:.92;
    radius=flat?3.45:3.85;cameraGoal.copy(interaction.attachmentGoal());cameraGoal.y+=height*.46;
   }
   else if(s==='seat'||s==='screw'||s==='angle')focusTool(s==='seat'?'seat':s==='angle'?'angle':'drill',false);
   else if(s==='assemble'){yaw=-.46;pitch=.68;radius=11;cameraGoal.set(-2.3,4,.1);}
   else if(s==='saw'&&game.sawMode==='hand'&&!game.toolsOut.has('saw'))focusTool('saw',false);
   else if(s==='clamp'||s==='saw')focusSaw();
   else if(s==='sand'||s==='glue'||i<2){yaw=s==='angle'?-.45:s==='glue'?-.26:.12;pitch=s==='angle'?.66:.83;radius=s==='glue'?8:s==='angle'?9.5:9.3;cameraGoal.set(i<2?-1.35:s==='sand'?-2.1:s==='angle'?.08:-.3,s==='angle'?4.3:3.88,s==='sand'?.85:.1);}
  }
  function sync(){const step=core.STEPS[game.index];if(lastStep!==game.step){lastStep=game.step;stop();stepVisuals();saveCheckpoint();$('#ws3Title').textContent=step[2];$('#ws3Instruction').textContent=game.step==='saw'&&game.sawMode==='hand'?'Sägeblatt an der Schnittlinie vor und zurück bewegen. Danach zuerst die Handsäge zurücklegen, dann die Zwinge lösen und das Restholz ablegen.':step[3];if(game.step==='print')printInstruction();$('#ws3StepCount').textContent=game.step==='done'?'PROJEKT ABGESCHLOSSEN':`SCHRITT ${game.index+1} / ${core.STEPS.length-1} · ${step[1].toUpperCase()}`;$('#ws3SceneTitle').textContent=game.step==='print'?'Der 3D-Drucker':'Die Werkbank';$('#ws3Print').hidden=game.step!=='print';
    const assistSteps=['measure','mark','clamp','saw','sand','assemble','nails','screws','glue','seat','angle','screw'];$('#ws3Assist').hidden=!assistSteps.includes(game.step);$('#ws3AssistNote').hidden=!assistSteps.includes(game.step);$('#ws3Assist').textContent=step[4];$('#ws3Next').hidden=!['print','done'].includes(game.step);$('#ws3Next').textContent=game.step==='print'?'Druck starten':'Sicherheitsquiz';
    root.querySelectorAll('[data-station]').forEach((li,i)=>{const current=Math.min(4,stations.indexOf(step[1]));li.classList.toggle('active',i===current);li.classList.toggle('finished',i<current||game.step==='done');});resize();}
   if(game.printed){
    for(const material of [printMat,accentMat]){
     if(material?.clippingPlanes?.length){material.clippingPlanes=[];renderer.shadowMap.needsUpdate=true;}
    }
   }
   $('#ws16PrintAgain').hidden=!game.printed||!printerSteps.has(game.step);
   if(printerSteps.has(game.step)&&game.printing&&performance.now()-saveTime>=1000)saveCheckpoint();
   if(game.step==='print'&&game.printed&&!savedWorkshop?.printed)saveCheckpoint();
   const pct=Math.round(game.progress*100);if(pct!==lastPercent){lastPercent=pct;$('.ws3-progress>i').style.width=pct+'%';$('.ws3-progress').setAttribute('aria-valuenow',String(pct));}
   $('#ws3Next').disabled=game.step==='print'?game.printing:game.step==='attach'||game.step==='done'?false:game.progress<1;
   if(game.step==='print'){$('#ws3Next').textContent=game.printing?'Druck läuft …':game.printed?'Bauteil entnehmen':'Druck starten';$('#ws3Print').querySelectorAll('input,select').forEach(el=>el.disabled=game.printing||game.printed);}
   machineUI.querySelector('[data-action="saw-mode"]').textContent=game.sawMode==='power'?'Werkzeug: Kappsäge':'Werkzeug: Handsäge';machineUI.querySelector('[data-action="saw-power"]').hidden=game.sawMode!=='power';machineUI.querySelector('[data-action="saw-power"]').textContent=game.power?'○ Ausschalten':'I Einschalten';
   let readout=game.step==='measure'?`Istmaß ${game.measured.toFixed(1)} cm · Sollmaß ${game.target} cm`:game.step==='mark'?game.rulerAligned?'Lineal liegt an · Bleistiftspitze führen':'Stahllineal aus dem Becher nehmen':game.step==='assemble'?`${game.parts.filter(Boolean).length} / 4 Teile eingesetzt`:game.step==='nails'?`${game.nails.filter(Boolean).length} / 3 Nägel angesetzt`:game.step==='seat'?`${game.nailDepth.filter(x=>x>=1).length} / 3 Nagelköpfe bündig`:game.step==='screw'?`${game.screws.filter(x=>x>=1).length} / 3 Schraubenköpfe bündig`:game.step==='print'?`${game.config.material} · ${game.paused?'pausiert':{idle:'bereit',heat:'Aufheizen',layers:'Schichtaufbau',cool:'Abkühlen',ready:'Entnahme bereit'}[game.printPhase]} · ${pct}% · Laufzeit ${printTime(game.printElapsed,Math.floor)} · Rest ${printTime(game.printRemaining)}`:game.step==='angle'?game.progress>=1?'90,0° · Anschlag liegt bündig':'Anschlagwinkel an der Ecke ausrichten':game.step==='done'?'Werkstück fertig.':game.step==='saw'&&game.progress>=1?game.sawMode==='hand'?'Schnitt fertig · Handsäge und Holz abräumen':'Schnitt fertig · Griff loslassen und Maschine ausschalten':game.progress>=1?'Arbeitsschritt abgeschlossen.':`${pct}% · ${game.step==='saw'?game.sawMode==='hand'?'Säge entlang der Schnittlinie führen':'Holz gesichert · Schutz bleibt geschlossen':game.step==='glue'?'Weißleim: frisch glänzend, später transluzenter · Zeitraffer':game.step==='sand'?'Die ganze Schnittkante bearbeiten':'Werkzeug greifen und führen'}`;
   if(readout!==lastReadout){lastReadout=readout;$('#ws3Readout').textContent=readout;}$('#ws3Measure').textContent=`${core.PROJECTS[game.project].name} · Sollmaß ${game.target} cm`;
  }
  function guided(dt){if(interaction?.guide(dt))return;assistClock+=dt;const s=game.step,cut=-1.8+game.target/25,z=.15+Math.sin(assistClock*6)*.43;
   if(s==='measure')game.measure(Math.min(game.target,game.measured+dt*game.target/2));
   if(s==='mark'){details.ruler.position.set(cut-.1,3.818,.15);details.ruler.rotation.set(0,0,0);game.alignRuler(cut);pencil.position.set(cut,3.812,z);pencil.rotation.set(0,0,-.3);game.motion('pencil',cut,z-.15,dt*2);}
   if(s==='saw'&&game.sawMode==='power'){if(game.power&&game.progress<1)game.arm=Math.min(1,game.arm+dt*.75);else game.arm=Math.max(0,game.arm-dt*3);}
   if((s==='saw'&&game.sawMode==='hand')||s==='sand'){const tool=s==='saw'?saw:sand;tool.position.set(s==='sand'?cut-.0075:cut,s==='sand'?3.72:3.82,z);tool.rotation.set(0,0,s==='sand'?-Math.PI/2:0);if(s==='sand')tool.scale.set(.35,1,1.4);game.motion(s==='saw'?'saw':'sand',cut,z-.15,dt*2);if(Math.random()<.35)emitDust(cut,z,s==='sand');}
   if(s==='glue'){const p=details.gluePoint(Math.min(.999,(assistClock*.14)%1));tools.glue.position.copy(p);tools.glue.rotation.set(0,0,0);details.applyGlue(p,dt);}
   if(s==='assemble'){const j=game.parts.findIndex(p=>!p);if(j>=0){parts[j].position.lerp(ghosts[j].position,dt*3);if(parts[j].position.distanceTo(ghosts[j].position)<.05)game.placePart(j,0);}}
   if(s==='nails'){const j=game.nails.findIndex(x=>!x);if(j>=0&&assistClock>.65){game.placeNail(j,0);assistClock=0;}}
   if(s==='seat'){const j=game.nailDepth.findIndex(x=>x<1);if(j>=0){const w=details.nails[j].getWorldPosition(new T.Vector3()),phase=assistClock%.85,t=Math.max(0,phase-.23),height=phase<.23?.75*phase/.23:Math.max(0,.75-10*t*t),previous=hammer.userData.previousHeight||0;hammer.position.set(w.x,w.y+height,w.z);hammer.rotation.set(0,0,0);if(height===0&&previous>0)game.strike(j,20*t,0);hammer.userData.previousHeight=height;}}
   if(s==='angle'){tools.angle.position.lerp(angleGoal(),dt*4);tools.angle.rotation.set(0,0,0);game.checkAngle(tools.angle.position.distanceTo(angleGoal()),0,dt);}
   if(s==='screw'){const j=game.screws.findIndex(p=>p<1);if(j>=0){driverAt(j);game.hold(dt,'drill',j);}}
   if(s==='clamp')game.hold(dt,s);
  }
  function angleGoal(){const depth=game.project==='holder'?.75:game.project==='stool'?1.2:.9;return new T.Vector3(.25-game.target/50+.07,3.8,.1+depth/2-.07-.48);}
  function next(){if(game.step==='print'){if(game.printed)game.next();else if(game.startPrint()){preparePrint();saveCheckpoint();}}else if(game.step==='done')quiz();else game.next();sync();}
  $('#ws3Next').addEventListener('click',next);
  $('#ws16PrintAgain').addEventListener('click',()=>{
   if(!game.repeatPrint())return;
   stop();clearPrintScene();makePrint();updatePrinterDisplay();lastStep='';sync();
   $('[data-setting="model"]').focus();
  });
  const assistBtn=$('#ws3Assist');assistBtn.addEventListener('pointerdown',e=>{if(!isPlayable())return;e.preventDefault();assist=true;assistClock=0;assistBtn.setPointerCapture(e.pointerId);});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>assistBtn.addEventListener(ev,stop));assistBtn.addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='Enter')&&!e.repeat&&isPlayable()){e.preventDefault();assist=true;assistClock=0;}});assistBtn.addEventListener('keyup',stop);assistBtn.addEventListener('blur',stop);
  root.addEventListener('change',e=>{if(e.target.dataset.setting){if(e.target.closest('[data-filament-color][hidden]'))return;if(e.target.dataset.setting==='model'&&e.target.value==='school'&&!schoolGeometry)return;if(game.configure(e.target.dataset.setting,e.target.value)){makePrint();updatePrinterDisplay();if(game.step==='print')saveCheckpoint();if(game.step==='print'&&e.target.dataset.setting==='model')pitch=printedHolder.userData.printSize.y<.30?.70:.47;}}if(e.target.id==='ws3Project'){const old=game.project;if(game.started&&!confirm('Projekt wechseln? Der aktuelle Baufortschritt wird zurückgesetzt.')){e.target.value=old;return;}reset(e.target.value);}});
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.view){cameraPreset(b.dataset.view);return;}const a=b.dataset.action;if(a==='close')close();if(a==='help')help();if(a==='reset'&&confirm('Dieses Werkstück neu beginnen?'))reset(game.project);if(a==='dismiss')hideModal();if(a==='reload')location.reload();if(a==='saw-power')game.toggleSaw();});
  renderer.domElement.addEventListener('keydown',e=>{if(interaction?.key(e))return;if(e.code==='KeyR'&&game.step==='angle'){tools.angle.rotation.y+=Math.PI/2;e.preventDefault();}});
  function showModal(html){game.power=false;stop();modal.innerHTML='<section class="ws3-dialog" role="dialog" aria-modal="true" aria-labelledby="ws3DialogTitle">'+html+'</section>';modal.hidden=false;modal.querySelector('button,input,select')?.focus();}
  function hideModal(){modal.hidden=true;renderer.domElement.focus();}
  modal.addEventListener('keydown',e=>{if(e.key==='Escape'&&game.started){hideModal();return;}if(e.key==='Tab'){const els=[...modal.querySelectorAll('button:not(:disabled),input,select,a[href]')],first=els[0],last=els[els.length-1];if(!first)return;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  function gearUI(){const worn=details.worn,start=$('#ws3Begin');if(!start)return;start.disabled=!(worn.glasses&&worn.ears);const g=$('[data-action="wear-glasses"]'),e=$('[data-action="wear-ears"]');g.textContent=worn.glasses?'Schutzbrille sitzt ✓':'Schutzbrille anlegen';e.textContent=worn.ears?'Gehörschutz sitzt ✓':'Gehörschutz anlegen';g.setAttribute('aria-pressed',String(worn.glasses));e.setAttribute('aria-pressed',String(worn.ears));}
  function enterWorkshop(){
   root.querySelector('.ws3-safety-room')?.remove();
   app.removeAttribute('inert');app.removeAttribute('aria-hidden');root.classList.remove('ws3-preparing');hideModal();lastStep='';sync();
  }
  function welcome(){
   hideModal();details.safety.visible=false;app.setAttribute('inert','');app.setAttribute('aria-hidden','true');root.classList.add('ws3-preparing');
   showWelcome({root,base,onContinue:()=>showSafetyPhoto({root,base,game,onBegin:enterWorkshop,onBack:welcome}),
    onHelp:help});
  }
  function help(){showModal(`<span class="ws3-eyebrow">KURZ ERKLÄRT</span><h2 id="ws3DialogTitle">Greifen. Arbeiten. Zurücklegen.</h2><div class="ws3-help-grid"><div><b>Bewegen</b><p>Werkzeug mit der Maus greifen und ziehen. Es folgt dem Blickbild. Mausrad beim Tragen: vor/zurück. R: Werkzeug drehen.</p><b>Zurücklegen</b><p>Zum Becher oder Haken ziehen und loslassen. Alternativ die beschriftete Ablagetaste nutzen. Erst danach folgt der nächste Schritt.</p></div><div><b>Kamera</b><p>Freie Fläche ziehen: Blick drehen. Mausrad ohne Werkzeug: zoomen. Für Verbindungen helfen Links, Rechts und Rückseite.</p><b>Wenn du Hilfe brauchst</b><p>Die Führungstaste zeigt den Arbeitsschritt, solange du sie hältst. Umräumen und Zurücklegen bleiben deine Aufgabe.</p></div></div><p><strong>Sicher arbeiten:</strong> Schutz tragen · Werkstück sichern · vor Umräumen ausschalten und Stillstand abwarten. Echte Maschinen nur nach Einweisung und unter Aufsicht. Druck, Kleben und Kollisionen sind vereinfacht simuliert.</p><footer><button class="ws3-btn ws3-primary" id="ws3HelpBack">Verstanden</button></footer>`);$('#ws3HelpBack').addEventListener('click',()=>{hideModal();if(!game.started)$('[data-welcome-help]')?.focus();});}
  const questions=[['Warum wird Holz vor dem Sägen festgespannt?',['Damit es beim Sägen nicht wegrutscht.','Damit die Säge schneller wird.','Damit kein Sägemehl entsteht.'],0,'Ein gesichertes Werkstück lässt sich kontrollierter bearbeiten.'],['Warum wird eine frisch gesägte Kante geschliffen?',['Damit das Holz schwerer wird.','Um Splitter und raue Stellen zu entfernen.','Damit man nicht mehr messen muss.'],1,'Schleifen glättet raue Kanten. Es ersetzt keine genaue Bearbeitung.'],['Ist ein fertiges virtuelles Modell automatisch ein sicheres echtes Möbelstück?',['Ja, jedes Modell hält.','Ja, wenn es gut aussieht.','Nein. Material, Konstruktion und Belastbarkeit müssen geprüft werden.'],2,'Eine Visualisierung ist kein Belastungsnachweis. Echte Projekte brauchen Anleitung und Prüfung.']];
  function quiz(i=0,score=0){if(i>=questions.length){showModal(`<span class="ws3-eyebrow">GUT GEBAUT.</span><h2 id="ws3DialogTitle">Dein ${core.PROJECTS[game.project].name} ist fertig.</h2><p>Du hast das Holz bearbeitet, das Werkstück montiert und ein individuelles Bauteil gedruckt.</p><p><strong>${score} / ${questions.length} Wissensfragen beim ersten Versuch richtig.</strong></p><footer><button class="ws3-btn" id="ws3Again">Neues Werkstück</button><button class="ws3-btn ws3-primary" data-action="dismiss">Werkstück ansehen</button></footer>`);$('#ws3Again').addEventListener('click',()=>reset(game.project));return;}const [q,options,correct,note]=questions[i];showModal(`<span class="ws3-eyebrow">WERKSTATT-WISSEN · ${i+1} / ${questions.length}</span><h2 id="ws3DialogTitle">${q}</h2>${options.map((o,j)=>`<button class="ws3-answer" data-answer="${j}">${o}</button>`).join('')}<p class="ws3-quiz-note" id="ws3QuizNote"></p><footer><button class="ws3-btn ws3-primary" id="ws3QuizNext" disabled>Weiter</button></footer>`);let answered=false;modal.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{if(answered)return;answered=true;const right=Number(b.dataset.answer)===correct;if(right)score++;b.classList.add(right?'correct':'wrong');modal.querySelector(`[data-answer="${correct}"]`).classList.add('correct');$('#ws3QuizNote').textContent=note;$('#ws3QuizNext').disabled=false;}));$('#ws3QuizNext').addEventListener('click',()=>quiz(i+1,score));}
  function clearPrintScene(){
   printer.add(printedHolder);printedHolder.position.set(0,.34,0);printedHolder.rotation.set(0,0,0);
   printedHolder.scale.setScalar(1);printedHolder.visible=false;printedHolder.userData.name='Druckteil entnehmen';
   if(printStrands){
    scene.remove(printStrands);printStrands.geometry.dispose();printStrands.material.dispose();printStrands=null;
   }
   printSlices=null;head.position.set(.65,1.8,-.4);rail.position.y=1.8;spool.rotation.y=0;
  }
  function rebuildWorkshop(){
   details.reset();interaction.reset();clearPrintScene();$('#ws3Project').value=game.project;
   $('#ws3Print').querySelectorAll('[data-setting]').forEach(el=>{el.value=game.config[el.dataset.setting];el.disabled=false;});
   dustData.length=0;chipsLive.length=0;chips.count=0;
   buildBoard();buildProduct();details.rebuildFasteners(screwTargets);makePrint();
   lastStep='';lastPercent=-1;cameraPreset('work');
  }
  function reset(project){
   stop();game.reset(project);rebuildWorkshop();sync();welcome();
  }
  function update(dt){time+=dt;if(isPlayable()&&game.started){if(assist||drag||interaction?.dragging||interaction?.animating||game.printing)renderer.shadowMap.needsUpdate=true;if(assist)guided(dt);interaction?.preTick(dt);if(drag&&held){if(drag.id==='clamp')game.hold(dt,'clamp');if(drag.id==='glue'&&game.step==='glue')details.applyGlue(tools.glue.position,dt);if(drag.id==='drill'&&drag.slot>=0){driverAt(drag.slot);game.hold(dt,'drill',drag.slot);details.bit.rotation.y+=dt*35;}}game.tick(dt);
    if(game.progress>=1&&!['print','attach','done'].includes(game.step)){const safe=game.canLeave;if(safe){if(completionAt<0)completionAt=time;if(time-completionAt>.95&&!drag&&!interaction?.dragging)next();}else completionAt=-1;}else completionAt=-1;
    if(time-lastUi>.12||lastStep!==game.step){sync();lastUi=time;}
   }
   tapeRibbon.scale.x=Math.max(.01,game.measured/25/.01);tapeRibbon.position.x=-1.8+game.measured/50;hook.position.x=-1.8+game.measured/25;details.bandMap.repeat.x=Math.max(.001,game.measured/90);
   const s=game.step;if(s==='mark')markLine.scale.z=Math.max(.001,game.progress);if(s==='saw'){markLine.scale.x=1+game.progress;markLine.position.y=3.823;}
   if(s==='clamp'){clampGrip.rotation.y=game.progress*Math.PI*8;clampGrip.position.y=.94-game.progress*.16;clampPad.position.y=.34-game.progress*.16;clampRod.position.y=.61-game.progress*.16;}
   if(s==='sand'){const length=game.target/25,cut=-1.8+length;board.scale.x=length/3.6;board.position.x=-1.8+length/2;cutWaste.scale.x=3.6-length;cutWaste.position.set(cut+(3.6-length)/2+.14,3.72,.29);}splinters.visible=markLine.visible=false;
   if(!interaction)screwTargets.forEach((g,i)=>{g.position.y=g.userData.surface+.3*(1-game.screws[i])-.018;g.rotation.y=game.screws[i]*Math.PI*18;});
   if(s==='print'||s==='attach'){printedHolder.visible=game.printPhase!=='idle'&&game.printPhase!=='heat';const p=game.progress;let y=printBase+printHeight*(game.printed?1:p);if(printSlices?.paths.length){const count=Math.min(printSlices.paths.length,Math.floor(p*printSlices.paths.length)),segment=printSlices.paths[Math.min(printSlices.paths.length-1,count)];if(printStrands){printStrands.visible=game.step==='print'&&game.printPhase==='layers';printStrands.geometry.setDrawRange(0,count*2);}if(game.printPhase==='layers'&&segment){activeFilament=segment.color;const t=(p*printSlices.paths.length)%1,pos=segment.a.clone().lerp(segment.b,t);y=pos.y;head.position.set(pos.x-printer.position.x,pos.y-printer.position.y+.255,pos.z-printer.position.z);rail.position.y=head.position.y;}}printClip.constant=y+.002;if(game.printPhase!=='layers'){head.position.set(.65,1.8,-.4);rail.position.y=1.8;}if(game.printPhase==='layers'&&!game.paused)spool.rotateY(-dt*.46);}
   if(time-lastScreen>.2){lastScreen=time;updatePrinterDisplay();}
   details.tick(dt);
   interaction?.postTick(dt);
   if(game.attached)printedHolder.visible=true;
   for(let i=dustData.length-1;i>=0;i--)if((dustData[i].life-=dt)<=0)dustData.splice(i,1);
   updateChips(dt);
   dustData.forEach((p,i)=>{p.vy-=dt*2;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y=Math.max(3.615,p.y+p.vy*dt);dummy.position.set(p.x,p.y,p.z);dummy.scale.setScalar(p.s*Math.min(1,p.life));dummy.rotation.set(p.x*3,p.z*4,p.life);dummy.updateMatrix();dust.setMatrixAt(i,dummy.matrix);});dust.count=dustData.length;dust.instanceMatrix.needsUpdate=true;cameraMove(dt);interaction?.updateGuidance();
  }
  function frame(now){raf=requestAnimationFrame(frame);const busy=interaction?.dragging||interaction?.animating||assist||game.printing||game.rpm>.03||cameraTarget.distanceToSquared(cameraGoal)>.002||Math.abs(viewRadius-radius)>.04||Math.abs(Math.sin((viewYaw-yaw)/2))>.01;if(now-lastTime<(busy?16:40))return;const dt=Math.min(.05,Math.max(0,(now-lastTime)/1000));lastTime=now;if(!visible||document.hidden||!game.started)return;update(dt);renderer.render(scene,camera);}
  function saveOnExit(){
   if(game.started&&(printerSteps.has(game.step)||lastStep!==game.step))saveCheckpoint();
  }
  window.addEventListener('pagehide',saveOnExit);
  function suspend(){saveOnExit();game.power=false;stop();}window.addEventListener('blur',suspend);document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();lastTime=performance.now();});
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();suspend();showModal('<h2 id="ws3DialogTitle">Grafik-Verbindung unterbrochen.</h2><p>Der Browser hat den WebGL-Kontext verloren. Lade die Lernwerkstatt neu.</p><footer><button class="ws3-btn ws3-primary" data-action="reload">Neu laden</button></footer>');});
  interaction=createHandling({T,base,scene,camera,renderer,root,game,tools,details,homes,product,fixture,parts,ghosts,partHomes,screwTargets,room,box,cyl,group,mat,wood,steel,iron,rubber,clearGroup,hit,point,isPlayable,orbit(dx,dy){yaw-=dx*.006;pitch=T.MathUtils.clamp(pitch+dy*.004,.28,1.49);},emitDust,emitChips,focusSaw,focusAssemblyAngle(){yaw=-.45;pitch=.66;radius=8.5;cameraGoal.set(.08,4.3,.1);},getBoard:()=>board,getCutGuide:()=>cutGuide,getWaste:()=>cutWaste,tapeRibbon,hook,printedHolder,printClip,hideStrands(){if(printStrands)printStrands.visible=false;},printer,lcdPanel,head,rail,spool,filament,filamentRings,feedGuide,
   filamentColor:()=>activeFilament,
   next,focusTool,addPick(g,id,name){g.userData.pick=id;g.userData.name=name;interact.push(g);},focusAssembly(){cameraGoal.set(-2.3,4,.1);yaw=-.46;pitch=.68;radius=11;},focusAfterReturn(id,p){
   if(game.step==='saw'&&game.sawMode==='hand'&&(id==='saw'||id==='clamp')){
    selectCameraView('work');yaw=-.29;pitch=.64;radius=11;cameraGoal.set(-2.2,3.98,.12);return;
   }
   if(id==='clamp'&&game.step==='saw'){focusSaw();return;}
   if(!['angle','saw','seat','drill'].includes(id))return;
   cameraGoal.copy(p);cameraGoal.y=Math.max(4,p.y);yaw=.08;pitch=.42;radius=7.8;
  },
   faceView(side,p){const driving=game.step==='screw';yaw=side==='left'?(driving?-1.10:-1.22):side==='right'?(driving?1.10:1.22):side==='top'?.32:side==='back'?2.78:.12;pitch=side==='top'?.96:driving?.51:.63;cameraGoal.set(.25,4.09,.1);if(p&&cameraGoal.distanceTo(p)<2.5)cameraGoal.lerp(p,.24);radius=side==='back'?8.9:8.1;}});
  engine={resize,stop:suspend,dispose(){cancelAnimationFrame(raf);ro.disconnect();renderer.dispose();scene.traverse(o=>o.geometry?.dispose());}};
  window.getWorkshop3DState=()=>({project:game.project,step:game.step,progress:game.progress,started:game.started,parts:[...game.parts],nails:[...game.nails],nailDepth:[...game.nailDepth],rulerAligned:game.rulerAligned,screws:[...game.screws],printing:game.printing,printPhase:game.printPhase,power:game.power,rpm:game.rpm,arm:game.arm,printed:game.printed,config:{...game.config},attached:game.attached,modelWarnings:[...assetWarnings,...details.warnings]});
  async function loadSchoolSign(){
   try{
    const response=await fetch(new URL('assets/Quinoa-Schule-3D-Druck.stl',base));
    if(!response.ok)throw new Error('Quinoa-STL · HTTP '+response.status);
    schoolGeometry=detailModule.schoolSignGeometry(T,await response.arrayBuffer());
   }catch(error){
    assetWarnings.push('Quinoa-Schule-3D-Druck.stl');
    const option=$('[data-setting="model"] option[value="school"]');
    option.disabled=true;option.textContent='Quinoa-Schulschild · Datei fehlt';
    console.warn('Quinoa-Schulschild konnte nicht geladen werden.',error);
   }
  }
  await Promise.all([loadOriginalTools(),details.load('tape'),loadSchoolSign(),preparation]);
  $('#ws3Loading').remove();initialized=true;sync();resize();welcome();preflight.remove();if(requested)open();raf=requestAnimationFrame(frame);
 }catch(error){console.error('3D-Werkstatt:',error);root.innerHTML='<div class="ws3-modal"><section class="ws3-dialog"><h2>Die 3D-Ansicht konnte nicht starten.</h2><p>Bitte über den lokalen HTTP-Server öffnen. WebGL 2 und Hardwarebeschleunigung müssen verfügbar sein. Prüfe, ob der vollständige Ordner kopiert wurde.</p><p>Details stehen in der Browser-Konsole.</p></section></div>';root.style.display='block';message('werkstatt-ready');}}
 boot();
})();
