// SPDX-FileCopyrightText: 2026 Christoph Medicus
// SPDX-License-Identifier: MIT
// Geometry, contact calibration and bounded camera. Educational, not engineering physics.
import {joinery} from './werkstatt-contracts.js';
export function orbitPosition(target,yaw,pitch,radius,bounds={x:12.4,z:12.4,y:11.2}){
 const d={x:Math.sin(yaw)*Math.cos(pitch),y:Math.sin(pitch),z:Math.cos(yaw)*Math.cos(pitch)};
 let r=radius;
 for(const axis of ['x','z'])if(Math.abs(d[axis])>.0001)r=Math.min(r,(bounds[axis]-Math.sign(d[axis])*target[axis])/Math.abs(d[axis]));
 if(d.y>0)r=Math.min(r,(bounds.y-target.y)/d.y);
 r=Math.max(.5,r);
 return{x:target.x+d.x*r,y:target.y+d.y*r,z:target.z+d.z*r};
}
export function calibrateDrill(T,m,scale=5.2){
 m.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(m),points=[];
 m.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position,p=new T.Vector3();for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(p.x<bounds.min.x+.002)points.push(p.clone());}});
 const tip=points.length?points.reduce((a,p)=>a.add(p),new T.Vector3()).multiplyScalar(1/points.length):new T.Vector3(bounds.min.x,bounds.getCenter(new T.Vector3()).y,0);
 tip.x=bounds.min.x;
 const pivot=new T.Group();m.scale.setScalar(scale);m.position.copy(tip).multiplyScalar(-scale);pivot.rotation.z=Math.PI/2;pivot.add(m);return pivot;
}
export function makeRoom({T,scene,box,cyl,group,mat,wood,iron,label,base,texLoader}){
 const room=group(),plaster=mat('#b9ac92'),wallLow=mat('#897e68'),floor=mat('#9a8d75');
 box(28,.15,28,floor,0,-.08,0,room);
 for(const z of [-14,14]){box(28,12,.2,plaster,0,6,z,room);box(28,2.4,.24,wallLow,0,1.2,z,room);}
 for(const x of [-14,14]){box(.2,12,28,plaster,x,6,0,room);box(.24,2.4,28,wallLow,x,1.2,0,room);}
 for(const z of [-10,-6,-2,2,6,10])box(28,.008,.015,mat('#746b5b'),0,.015,z,room);
 const frame=mat('#d8cbb1');
 function windowView(file,x,y,z,yaw,width){
  const window=group(x,y,z,room);window.rotation.y=yaw;
  const map=texLoader.load(new URL('assets/'+file,base).href);map.colorSpace=T.SRGBColorSpace;
  const glass=new T.Mesh(new T.PlaneGeometry(width,4.1),new T.MeshBasicMaterial({map,color:'#e6edf2'}));
  window.add(glass);
  for(const dx of [-width/2,0,width/2])box(.13,4.3,.24,frame,dx,0,.07,window);
  for(const dy of [-2.05,.17,2.05])box(width+.18,.13,.26,frame,0,dy,.08,window);
  box(width+.34,.15,.44,frame,0,-2.14,.11,window);
 }
 windowView('fenster-schulhof.jpg',-4.9,6.6,-13.77,0,7.2);
 windowView('fenster-schulgarten.jpg',-13.77,6,-5.7,Math.PI/2,6.8);
 const cabinetBlue=mat('#34555b',.72),trim=mat('#dec8a8'),door=group(10.3,0,-13.72,room);
 for(const x of [-1.36,1.36])box(.15,6,.22,trim,x,3,0,door);
 box(2.87,.15,.22,trim,0,6,0,door);box(2.59,5.91,.15,cabinetBlue,0,2.96,0,door);
 box(.88,1.28,.025,mat('#819b9e',.24,.15),-.28,4.65,.087,door);
 box(.28,.07,.17,iron,-.96,2.7,.12,door);
 function wallPicture(file,w,h,x,y){
  box(w+.18,h+.18,.11,trim,x,y,-13.79,room);
  const map=texLoader.load(new URL('assets/'+file,base).href);map.colorSpace=T.SRGBColorSpace;
  const image=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:file.endsWith('.png')}));
  image.position.set(x,y,-13.72);room.add(image);
 }
 wallPicture('quinoa-bildung-logo.png',3.6,.955,3.2,6.27);
 box(4.5,.63,.12,iron,3.2,7.38,-13.81,room);
 const boardLabel=label('LERNWERKSTATT',4.38,.54,'#fff1d8','#284449');
 boardLabel.position.set(3.2,7.38,-13.743);room.add(boardLabel);
 const rearBoard=group(-3.2,5.6,13.78,room);rearBoard.rotation.y=Math.PI;
 const wallRail=group(-13.78,4.9,1.8,room);wallRail.rotation.y=Math.PI/2;
 const cork=mat('#a88961',.92),sheet=mat('#e4decd'),metal=mat('#637475',.56,.35);
 box(4.05,2.55,.14,frame,0,0,0,rearBoard);box(3.84,2.33,.034,cork,0,0,.084,rearBoard);
 for(const x of [-1.17,0,1.17]){
  box(.97,1.41,.016,sheet,x,-.22,.117,rearBoard);
  box(.075,.075,.035,metal,x,.43,.134,rearBoard);
  for(const [y,width] of [[.09,.6],[-.14,.65],[-.37,.48]])box(width,.015,.008,metal,x,y,.13,rearBoard);
 }
 const notice=label('WERKSTATTPLAN',3.13,.37,'#efe8d6','#3c5a58');notice.position.set(0,.84,.116);rearBoard.add(notice);
 box(3.45,.21,.23,wood,0,0,0,wallRail);
 for(const x of [-1.34,-.67,0,.67,1.34])box(.065,.13,.23,metal,x,.04,.16,wallRail);
 for(const x of [-.67,.67]){
  box(.36,.58,.12,mat('#677e82'),x,-.33,.23,wallRail);
  box(.36,.04,.21,metal,x,-.09,.24,wallRail);
 }
 const rearShelf=group(6,1.13,13.16,room);
 for(const x of [-1.38,1.38])box(.12,2.26,.81,iron,x,0,0,rearShelf);
 box(2.77,.12,.87,wood,0,.92,0,rearShelf);box(2.77,.11,.86,wood,0,-.57,0,rearShelf);
 for(const x of [-.88,0,.88])box(.65,.46,.61,mat('#586e70'),x,1.23,.02,rearShelf);
 const supplyBoard=group(13.78,4.96,-7.2,room);supplyBoard.rotation.y=-Math.PI/2;
 box(3.2,1.45,.07,mat('#728080'),0,0,0,supplyBoard);
 const railMaterial=mat('#334847',.72),bottleMaterial=mat('#9a9170',.7);
 box(3.37,.1,.63,wood,0,-.58,.29,supplyBoard);
 for(const x of [-1.25,1.25])box(.095,.33,.5,railMaterial,x,-.75,.23,supplyBoard);
 for(const x of [-.9,-.35,.17]){
  cyl(.155,.17,.42,bottleMaterial,x,-.32,.30,supplyBoard,18);
  cyl(.11,.11,.08,railMaterial,x,-.075,.30,supplyBoard,18);
 }
 box(.78,.28,.44,railMaterial,.89,-.39,.31,supplyBoard);
 // Useful supply rack beside the bench, instead of decorative blocks on the work surface.
 const rack=group(-3.9,0,-3.15);for(const x of [-.65,.65])box(.1,5.3,.1,iron,x,2.65,0,rack);for(const y of [.5,2.2,3.7,5.2])box(1.6,.12,1,wood,0,y,0,rack);
 const stock=[];for(let i=0;i<4;i++){const p=box(1.2,.1,.7,wood,0,3.85+i*.13,0,rack);stock.push(p);}
 const peg=group(-2.8,4.65,-2.05);box(1.8,1.45,.1,mat('#9d8060'),0,0,0,peg);for(const x of [-.6,.6]){cyl(.025,.025,.25,iron,x,.45,.13,peg).rotation.x=Math.PI/2;}
 return{room,rack,stock,peg};
}
// Original palette and the bird's color boundaries from the straightened reference image.
export const SCHOOL_SIGN_PALETTE=['#d5d2c8','#6d813b','#bf9564','#315563','#6399af'];
const SIGN_WIDTH=.98,SIGN_WIDTH_MM=144,SIGN_PLATE_MM=2.8;
const birdCrown=[[950,151],[960,141],[970,124],[980,110],[990,99],[1000,89],[1010,83],[1020,79],[1030,77],[1050,77],[1060,81],[1070,87],[1076,127]];
const birdWing=[[918,214],[937,176],[950,151],[970,155],[990,159],[1010,160],[1030,158],[1050,150],[1060,143],[1070,132],[1076,127]];

function boundaryHeight(points,x){
 for(let i=1;i<points.length;i++){
  const [right,y]=points[i], [left,start]=points[i-1];
  if(x<=right)return start+(y-start)*Math.max(0,(x-left)/(right-left));
 }
 return points.at(-1)[1];
}
function schoolMotifIndex(x,y){
 if(x<887)return 1;
 if(x>1076)return 2;
 if(y>=boundaryHeight(birdWing,x))return 4;
 return x>=950&&y>=boundaryHeight(birdCrown,x)?3:2;
}
export function schoolSignColorIndex(x,y,z){
 if(y<=SIGN_PLATE_MM*SIGN_WIDTH/SIGN_WIDTH_MM+.00001)return 0;
 const scale=1152/SIGN_WIDTH;
 return schoolMotifIndex(576+x*scale,200+z*scale);
}
export function schoolSignTexture(T){
 const width=576,height=200,pixels=new Uint8Array(width*height*4);
 const palette=SCHOOL_SIGN_PALETTE.map(color=>parseInt(color.slice(1),16));
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const color=palette[schoolMotifIndex(x*2+1,y*2+1)], offset=(y*width+x)*4;
  pixels.set([color>>16,(color>>8)&255,color&255,255],offset);
 }
 const texture=new T.DataTexture(pixels,width,height);
 texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearFilter;texture.needsUpdate=true;
 return texture;
}
// The bundled binary STL uses Z as its up axis. The printer scene uses Y.
export function schoolSignGeometry(T,buffer){
 const bytes=new DataView(buffer);
 if(bytes.byteLength<84)throw new Error('Das Quinoa-Schulschild enthält keinen gültigen STL-Kopf.');
 const count=bytes.getUint32(80,true);
 if(!count||bytes.byteLength!==84+count*50)throw new Error('Die STL-Datei des Quinoa-Schulschilds ist unvollständig.');
 const vertices=new Float32Array(count*9),geometry=new T.BufferGeometry();
 let groupStart=0,groupMaterial=0;
 for(let i=0;i<count;i++){
  const start=96+i*50;
  for(let j=0;j<9;j++){
   const value=bytes.getFloat32(start+j*4,true);
   if(!Number.isFinite(value))throw new Error('Das Quinoa-Schulschild enthält ungültige Koordinaten.');
   vertices[i*9+j]=value;
  }
  const offset=i*9,relief=vertices[offset+2]>SIGN_PLATE_MM+.001||vertices[offset+5]>SIGN_PLATE_MM+.001||vertices[offset+8]>SIGN_PLATE_MM+.001;
  const materialIndex=relief?1:0;
  if(materialIndex!==groupMaterial){
   if(i*3>groupStart)geometry.addGroup(groupStart,i*3-groupStart,groupMaterial);
   groupStart=i*3;groupMaterial=materialIndex;
  }
 }
 geometry.addGroup(groupStart,count*3-groupStart,groupMaterial);
 geometry.setAttribute('position',new T.BufferAttribute(vertices,3));
 geometry.rotateX(-Math.PI/2);
 geometry.computeBoundingBox();
 const bounds=geometry.boundingBox,center=bounds.getCenter(new T.Vector3()),width=bounds.max.x-bounds.min.x;
 geometry.translate(-center.x,-bounds.min.y,-center.z);
 const scale=SIGN_WIDTH/width;
 geometry.scale(scale,scale,scale);
 const uv=new Float32Array(count*6);
 for(let i=0;i<vertices.length/3;i++){
  uv[i*2]=.5+vertices[i*3]/SIGN_WIDTH;
  uv[i*2+1]=.5+vertices[i*3+2]/(50*scale);
 }
 geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
 geometry.computeVertexNormals();
 geometry.computeBoundingBox();
 return geometry;
}
export function slicePreview(T,object,layers=60){
 object.updateWorldMatrix(true,true);const triangles=[],bounds=new T.Box3().setFromObject(object);
 object.traverse(m=>{if(!m.isMesh||!m.geometry||m.material?.isMeshBasicMaterial)return;const a=m.geometry.attributes.position,index=m.geometry.index,n=index?index.count:a.count;for(let i=0;i<n;i+=3){const p=[];for(let j=0;j<3;j++)p.push(new T.Vector3().fromBufferAttribute(a,index?index.getX(i+j):i+j).applyMatrix4(m.matrixWorld));triangles.push({points:p,filament:m.userData.filament});}});
 const paths=[];
 for(let layer=0;layer<layers;layer++){const y=bounds.min.y+(bounds.max.y-bounds.min.y)*(layer+.5)/layers;for(const {points:tri,filament} of triangles){const crosses=[];for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3];if((a.y<=y&&b.y>y)||(b.y<=y&&a.y>y))crosses.push(a.clone().lerp(b,(y-a.y)/(b.y-a.y)));}if(crosses.length===2&&crosses[0].distanceTo(crosses[1])>.001)paths.push({a:crosses[0],b:crosses[1],layer,filament});}}
 return{paths,layers,bounds};
}
export function buildDetails(c){
 const {T,scene,tools,game,box,cyl,group,mat,wood,steel,iron,rubber,label,clearGroup,product,register,gltf,base,renderer}=c;
 const meshes={},pickables=[],warnings=[],loaded={};
 const pick=(g,id,name)=>{g.userData.pick=id;g.userData.name=name;pickables.push(g);return g;};
 // Metal ruler: one centimetre is 0.04 scene units, with millimetre ticks.
 function scaleTexture(cm=30,width=1536,bg='#c2c8c8'){const cv=document.createElement('canvas');cv.width=width;cv.height=160;const x=cv.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,width,160);x.fillStyle='#182421';x.strokeStyle='#25302c';x.lineWidth=1.5;for(let i=0;i<=cm*10;i++){let p=i/(cm*10)*width,h=i%10===0?54:i%5===0?35:18;x.beginPath();x.moveTo(p,4);x.lineTo(p,h);x.stroke();if(i%10===0){x.font='25px sans-serif';x.textAlign=i===0?'left':i===cm*10?'right':'center';x.fillText(String(i/10),p,92);}}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
 const ruler=pick(group(-3.65,4.15,-1.3),'ruler','Stahllineal · auf das Sollmaß legen');box(.19,.012,1.2,steel,0,0,0,ruler);const face=new T.Mesh(new T.PlaneGeometry(.18,1.2),new T.MeshStandardMaterial({map:scaleTexture(),roughness:.45,metalness:.45}));face.rotation.x=-Math.PI/2;face.rotation.z=Math.PI/2;face.scale.set(1.2/.18,.18/1.2,1);face.position.y=.008;ruler.add(face);ruler.rotation.x=.95;
 // Pencil point is the tool origin, so the trace is at the graphite rather than beside it.
 clearGroup(tools.pencil);const pencil=tools.pencil,red=mat('#8c382a',.6),lead=mat('#262729',.85),cedar=wood.clone();cedar.color.set('#ccaa71');
 cyl(.026,.026,.85,red,0,.62,0,pencil,6);cyl(.026,.004,.2,cedar,0,.1,0,pencil,6);cyl(.004,0,.035,lead,0,.0175,0,pencil,8);const stamp=label('HB · QUINOA',.48,.055,'#d7c7a4','#8c382a');stamp.position.set(0,.64,.027);stamp.rotation.z=-Math.PI/2;pencil.add(stamp);pencil.position.set(-3.65,3.7,-1.35);pencil.rotation.z=-.12;
 const cup=group(-3.65,3.61,-1.35);cyl(.19,.16,.43,mat('#8b7b62',.62),0,.22,0,cup,32);cyl(.168,.168,.006,mat('#3c362d'),0,.44,0,cup,32);
 // Cork sanding block wrapped in abrasive paper; tiny irregular grain instead of loose cubes.
 clearGroup(tools.sand);const abrasiveCanvas=document.createElement('canvas');abrasiveCanvas.width=256;abrasiveCanvas.height=256;const ac=abrasiveCanvas.getContext('2d');ac.fillStyle='#9c7d52';ac.fillRect(0,0,256,256);let seed=731;for(let i=0;i<7000;i++){seed=(seed*1664525+1013904223)>>>0;const a=seed%256;seed=(seed*1664525+1013904223)>>>0;const b=seed%256;ac.fillStyle=i%2?'#b6996e':'#71583d';ac.fillRect(a,b,1,1);}const gritMap=new T.CanvasTexture(abrasiveCanvas);gritMap.colorSpace=T.SRGBColorSpace;const abrasive=new T.MeshStandardMaterial({map:gritMap,roughness:.98,bumpMap:gritMap,bumpScale:.008});box(.46,.19,.3,mat('#b19970'),0,.12,0,tools.sand);box(.47,.035,.32,abrasive,0,.025,0,tools.sand);for(const x of [-.23,.23])box(.018,.19,.32,abrasive,x,.1,0,tools.sand);const gritLabel=label('P 120',.26,.085,'#503b26','#b19970');gritLabel.rotation.x=-Math.PI/2;gritLabel.position.set(0,.218,0);tools.sand.add(gritLabel);tools.sand.position.set(-3.15,3.65,1.35);
 // Inverted glue bottle: nozzle/contact at origin, body above it.
 clearGroup(tools.glue);const profile=[[0,0],[.012,0],[.035,.13],[.075,.18],[.13,.25],[.16,.33],[.16,.69],[.13,.79],[0,.81]].map(([x,y])=>new T.Vector2(x,y));const bottle=new T.Mesh(new T.LatheGeometry(profile,32),new T.MeshStandardMaterial({color:'#e9e5d6',roughness:.28}));tools.glue.add(bottle);cyl(.065,.012,.18,mat('#b97833'),0,.09,0,tools.glue);const glueLabel=label('HOLZLEIM · PVA',.31,.2,'#263b38','#d2ba77');glueLabel.position.set(0,.5,.161);tools.glue.add(glueLabel);tools.glue.position.set(1.7,3.65,1.4);
 // Graduated, L-shaped engineer's square, with visible engraved scales.
 clearGroup(tools.angle);box(.12,.045,1.1,iron,0,0,0,tools.angle);box(.7,.018,.14,steel,.31,.015,.48,tools.angle);const angleFace=new T.Mesh(new T.PlaneGeometry(.12,1.05),new T.MeshStandardMaterial({map:scaleTexture(25,1024),roughness:.4,metalness:.5}));angleFace.rotation.x=-Math.PI/2;angleFace.rotation.z=Math.PI/2;angleFace.scale.set(1.05/.12,.12/1.05,1);angleFace.position.y=.03;tools.angle.add(angleFace);tools.angle.position.set(3.35,3.66,1.35);
 // PPE stand: both items can be dragged onto the head, not just ticked in a form.
 const safety=group(0,3.65,0),head=group(0,.73,-.4,safety);const headMesh=new T.Mesh(new T.SphereGeometry(.31,24,16),mat('#bd9a70'));headMesh.scale.set(.85,1.1,.9);head.add(headMesh);box(.55,.35,.23,wood,0,-.47,0,head);
 const glasses=pick(group(-1.1,.25,.35,safety),'gear-glasses','Schutzbrille · auf den Kopf ziehen');const lens=new T.MeshPhysicalMaterial({color:'#b8d7dc',metalness:0,roughness:.12,transparent:true,opacity:.38,depthWrite:false});for(const x of [-.16,.16]){const rim=new T.Mesh(new T.TorusGeometry(.14,.014,8,32),iron);rim.scale.y=.7;rim.position.x=x;glasses.add(rim);box(.25,.16,.025,lens,x,0,.006,glasses);}box(.07,.025,.04,iron,0,0,0,glasses);for(const x of [-.3,.3])box(.025,.025,.35,iron,x,.02,-.16,glasses);
 const ears=pick(group(1.1,.3,.35,safety),'gear-ears','Gehörschutz · auf den Kopf ziehen');const band=new T.Mesh(new T.TorusGeometry(.3,.035,10,32,Math.PI),rubber);band.rotation.z=0;band.position.y=.08;ears.add(band);for(const x of [-.3,.3]){const e=new T.Mesh(new T.SphereGeometry(.13,16,12),mat('#ad672e'));e.scale.set(.7,1.4,.75);e.position.set(x,.03,0);ears.add(e);}
 const headTarget=pick(head,'gear-target','Schutzbrille und Gehörschutz hier anlegen');let wornGlasses=false,wornEars=false;
 function wear(id){if(id==='gear-glasses'){wornGlasses=true;glasses.position.set(0,.78,-.13);}if(id==='gear-ears'){wornEars=true;ears.position.set(0,.93,-.4);}return wornGlasses&&wornEars;}
 // Nails and physically located screw heads. The tips/heads have a shared world-space contact.
 const nails=[],nailMarkers=[],screwMaterials=[];
 const nailTray=pick(group(.85,3.65,1.4),'nails','Nagelschale · Nagel greifen');box(.53,.05,.35,steel,0,.02,0,nailTray);for(let i=0;i<5;i++){const n=group(-.18+i*.085,.06,0,nailTray);cyl(.006,.006,.2,steel,0,.1,0,n);cyl(.025,.025,.015,steel,0,.2,0,n);n.rotation.x=1.35;}
 function rebuildFasteners(screwTargets){for(const n of nails)product.remove(n);for(const n of nailMarkers)product.remove(n);nails.length=nailMarkers.length=0;const j=joinery(game.project);
  j.nails.forEach((f,i)=>{const n=pick(group(0,0,0,product),'nail'+i,'Nagel '+(i+1));cyl(.006,.006,.2,steel,0,-.1,0,n,12);cyl(.022,.022,.012,steel,0,0,0,n,20);cyl(.006,0,.025,steel,0,-.212,0,n,12);n.add(new T.Mesh(new T.SphereGeometry(.13,12,8),new T.MeshBasicMaterial({visible:false})));n.userData.contact=new T.Vector3(...f.p);n.userData.normal=new T.Vector3(...f.n);n.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n.userData.normal);nails.push(n);const marker=new T.Mesh(new T.RingGeometry(.045,.065,24),new T.MeshBasicMaterial({color:'#dfb15d',side:T.DoubleSide}));marker.position.copy(n.userData.contact).addScaledVector(n.userData.normal,.004);marker.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n.userData.normal);marker.visible=false;product.add(marker);nailMarkers.push(marker);});
  screwTargets.forEach((s,i)=>{const f=j.screws[i];clearGroup(s);cyl(.012,.012,.25,steel,0,-.14,0,s,16);cyl(.038,.018,.035,steel,0,0,0,s,24);box(.048,.004,.008,rubber,0,.02,0,s);box(.008,.004,.048,rubber,0,.02,0,s);const helix=[];for(let k=0;k<=90;k++){const a=k/90*Math.PI*18;helix.push(new T.Vector3(Math.cos(a)*.016,-.025-k/90*.24,Math.sin(a)*.016));}s.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(helix),90,.003,4,false),steel));s.userData.contact=new T.Vector3(...f.p);s.userData.normal=new T.Vector3(...f.n);s.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),s.userData.normal);});
 }
 const bit=group(0,0,0,tools.drill);cyl(.012,.012,.1,steel,0,.055,0,bit,12);box(.025,.016,.006,steel,0,.008,0,bit);box(.006,.016,.025,steel,0,.008,0,bit);
 // U-shaped glue bead: individual local deposits, age/amount influence gloss and opacity.
 const glueMat=new T.MeshStandardMaterial({color:'#f8f4dc',roughness:.13,transparent:true,opacity:.95,depthWrite:false}),beads=new T.InstancedMesh(new T.SphereGeometry(1,8,6),glueMat,48),beadTimes=new Array(48).fill(-1),helper=new T.Object3D();scene.add(beads);beads.count=48;
 function gluePoint(t){const j=joinery(game.project),basePart=j.parts[0],w=basePart[0],d=basePart[2],y=product.position.y+basePart[4]+basePart[1]/2+.008,left=product.position.x-w/2,right=product.position.x+w/2,front=product.position.z+d/2,back=product.position.z-d/2;
  if(game.project==='stool'){const corner=Math.min(3,Math.floor(t*4)),f=t*4-corner,x=corner%2? .6:-.6,z=(corner<2?-.32:.32);return new T.Vector3(product.position.x+x,product.position.y+1.12,product.position.z+z+(f-.5)*.24);}
  if(t<1/3)return new T.Vector3(left,y,front+(back-front)*t*3);if(t<2/3)return new T.Vector3(left+(right-left)*(t*3-1),y,back);return new T.Vector3(right,y,back+(front-back)*(t*3-2));}
 function applyGlue(p,dt){let nearest=Infinity,t=0;for(let i=0;i<48;i++){const q=gluePoint((i+.5)/48),d=Math.hypot(p.x-q.x,p.z-q.z);if(d<nearest){nearest=d;t=(i+.5)/48;}}if(nearest<.05){const i=Math.min(47,Math.floor(t*48));if(!game.gluePositions[i])game.gluePositions[i]={x:p.x,z:p.z};game.glueAt(t,Math.min(.25,dt*4));return true;}return false;}
 const ink=new T.InstancedMesh(new T.BoxGeometry(.016,.002,.036),mat('#29272a'),24);scene.add(ink);const fibres=new T.InstancedMesh(new T.ConeGeometry(.006,.085,4),wood,36);scene.add(fibres);
 // Actual guarded pivoting machine; hand saw is stored on the peg rather than floating on the bench.
 const machine=group(0,3.6,.15);box(1.4,.09,1.75,mat('#40515a',.4,.5),0,.045,0,machine);for(const side of [-1,1]){
  const disc=new T.Shape();
  const r=.67,angle=Math.acos(.032/r);
  for(let i=0;i<=32;i++){const a=-angle+i/32*2*angle,x=side*Math.cos(a)*r,z=Math.sin(a)*r;if(i===0)disc.moveTo(x,z);else disc.lineTo(x,z);}
  disc.closePath();
  const insert=new T.Mesh(new T.ExtrudeGeometry(disc,{depth:.059,bevelEnabled:false}),steel);
  insert.rotation.x=-Math.PI/2;insert.position.y=.071;insert.castShadow=true;insert.receiveShadow=true;machine.add(insert);
 }for(const x of [-.62,.62])box(.1,.07,1.2,steel,x,.095,-.25,machine);const fence=box(1.4,.36,.1,steel,0,.25,-.49,machine);
 const arm=pick(group(0,1.3,-1,machine),'power-arm','Kappsäge · Griff zum Absenken ziehen');box(.2,.2,1.1,iron,0,0,.48,arm);const blade=cyl(.62,.62,.025,steel,0,0,1,arm,64);blade.rotation.z=Math.PI/2;
 const guard=new T.Mesh(new T.CylinderGeometry(.66,.66,.12,48,1,false,0,Math.PI),mat('#66727a',.4,.6));guard.rotation.z=Math.PI/2;guard.position.set(0,0,1);arm.add(guard);const shield=new T.Mesh(new T.CylinderGeometry(.68,.68,.15,48),new T.MeshPhysicalMaterial({color:'#b8c5c6',roughness:.15,transparent:true,opacity:.18,depthWrite:false}));shield.rotation.z=Math.PI/2;shield.position.set(0,0,1);arm.add(shield);cyl(.28,.28,.48,mat('#38505a',.42,.5),.3,0,.65,arm).rotation.z=Math.PI/2;const armGrip=box(.13,.14,.55,rubber,.23,.22,1.05,arm);for(const z of [.85,1.24])box(.15,.23,.11,iron,.23,.095,z,arm);box(.30,.13,.26,iron,.12,.015,1.18,arm);
 const on=pick(group(.60,.17,.81,machine),'saw-power','Maschine ein / aus');cyl(.08,.08,.05,mat('#3d8065'),0,0,0,on);const off=pick(group(-.60,.17,.81,machine),'saw-off','Maschine ausschalten');cyl(.08,.08,.05,mat('#a7513b'),0,0,0,off);
 const extractionCurve=new T.CatmullRomCurve3([new T.Vector3(.12,.83,-1),new T.Vector3(.46,.79,-1.13),new T.Vector3(.60,.54,-1.11),new T.Vector3(.57,.132,-.68)]);const hose=new T.Mesh(new T.TubeGeometry(extractionCurve,30,.09,8,false),rubber);machine.add(hose);cyl(.13,.13,.125,iron,.57,.10,-.68,machine);
 // Progressive local model loading never blocks the greeting or the renderer.
 async function model(file,target,type){try{const {scene:m}=await gltf.loadAsync(new URL('assets/'+file,base).href);clearGroup(target);if(type==='hammer')target.add(calibrateDrill(T,m,4.2));else{m.scale.setScalar(4);m.rotation.y=Math.PI/2;target.add(m);}m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});target.visible=true;loaded[type]=true;renderer.shadowMap.needsUpdate=true;return true;}catch(e){warnings.push(file);console.warn(file,e);return false;}}
 const jobs={};function load(type){jobs[type]??=(type==='hammer'?model('hammer.glb',tools.seat,type):model('tape.glb',tools.tape,type)).then(ok=>{if(!ok)delete jobs[type];return ok;});return jobs[type];}
 const bandMap=scaleTexture(90,1536,'#dbc575');bandMap.wrapS=T.RepeatWrapping;
 const cutMat=box(3.72,.04,.96,mat('#686353',.98),0,3.61,.15),assemblyMat=box(2.1,.06,1.6,mat('#777160',.96),.25,3.62,.1);
 tools.pencil.position.y=3.62;tools.sand.position.y=3.585;tools.angle.position.y=3.615;tools.glue.position.set(1.7,4.404,1.4);tools.glue.rotation.z=Math.PI;tools.seat.position.set(2.4,3.594,1.3);tools.seat.visible=true;tools.drill.visible=true;
 const homes={};for(const id of Object.keys(tools))homes[id]={p:tools[id].position.clone(),r:tools[id].rotation.clone()};
 tools.saw.position.set(-2.2,4.75,-1.85);tools.saw.rotation.y=Math.PI/2;homes.saw={p:tools.saw.position.clone(),r:tools.saw.rotation.clone()};
 function reset(){wornGlasses=wornEars=false;glasses.position.set(-1.1,.25,.35);ears.position.set(1.1,.3,.35);safety.visible=true;beadTimes.fill(-1);}
 return{roomBounds:{x:12.4,z:12.4,y:11.2},cup,ruler,safety,glasses,ears,headTarget,wear,get worn(){return{glasses:wornGlasses,ears:wornEars};},nails,nailMarkers,nailTray,pickables,meshes,homes,bit,beads,gluePoint,applyGlue,ink,fibres,machine,fence,arm,armGrip,blade,bandMap,loaded,warnings,load,rebuildFasteners,reset,
  tick(dt){safety.visible=!game.started;const cut=-1.8+game.target/25;cutMat.visible=game.started&&['measure','mark','clamp','saw','sand'].includes(game.step);assemblyMat.visible=game.started&&!['measure','mark','clamp','saw','sand'].includes(game.step);
   for(let i=0;i<24;i++){helper.position.set(cut,3.8105,.15+(i+.5)/24*.85-.425);helper.scale.setScalar(game.markBins.has(i)?1:0);helper.rotation.set(0,0,0);helper.updateMatrix();ink.setMatrixAt(i,helper.matrix);}ink.visible=['mark','clamp','saw','sand'].includes(game.step);ink.instanceMatrix.needsUpdate=true;
   for(let i=0;i<36;i++){const bin=i%12,amount=1-game.sandCoverage[bin];helper.position.set(cut+(i%3)*.008,3.73+(i%3-.8)*.04,.15+(bin+.5)/12*.85-.425);helper.rotation.set(.5+(i%3)*.5,0,1.3);helper.scale.setScalar(amount*(.6+(i%3)*.15));helper.updateMatrix();fibres.setMatrixAt(i,helper.matrix);}fibres.visible=game.step==='sand';fibres.instanceMatrix.needsUpdate=true;
   for(let i=0;i<48;i++){const amount=game.glueCoverage[i];if(amount>0&&beadTimes[i]<0)beadTimes[i]=game.clock;const age=Math.min(1,(game.clock-beadTimes[i])/22),p=gluePoint((i+.5)/48),actual=game.gluePositions[i];if(actual){p.x=actual.x;p.z=actual.z;}helper.position.copy(p);helper.rotation.set(0,0,0);helper.scale.set(amount>0?.025+amount*.008:0,amount>0?.006+amount*.006:0,amount>0?.027:0);helper.updateMatrix();beads.setMatrixAt(i,helper.matrix);beads.setColorAt(i,new T.Color().setRGB(1-age*.16,.98-age*.14,.91-age*.13));}beads.instanceMatrix.needsUpdate=true;if(beads.instanceColor)beads.instanceColor.needsUpdate=true;beads.visible=game.glueCoverage.some(x=>x>0);glueMat.roughness=.13+Math.min(1,game.glueAge/25)*.5;glueMat.opacity=.95-Math.min(1,game.glueAge/25)*.42;
   machine.visible=game.step==='saw'&&game.sawMode==='power';machine.position.x=cut;arm.rotation.x=.5-game.arm*1.12;blade.rotation.y+=game.rpm*dt*42;
   nails.forEach((n,i)=>{n.visible=game.nails[i]&&['nails','seat','screw','print','attach','done'].includes(game.step);n.position.copy(n.userData.contact).addScaledVector(n.userData.normal,.2*(1-game.nailDepth[i]));});nailTray.visible=game.step==='nails';
  }
 };
}
