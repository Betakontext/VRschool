// Original 3D geometry for the virtual printer. Coordinates use Y as up.
// Meshes marked as accents use the second filament along their entire surface.
const GLYPHS={
 A:['01110','11011','11011','11111','11011','11011','11011'],
 E:['11111','11000','11000','11110','11000','11000','11111'],
 F:['11111','11000','11000','11110','11000','11000','11000'],
 H:['11011','11011','11011','11111','11011','11011','11011'],
 I:['111','010','010','010','010','010','111'],
 L:['11000','11000','11000','11000','11000','11000','11111'],
 N:['11001','11101','11101','11011','11011','11001','11001'],
 O:['01110','11011','11011','11011','11011','11011','01110'],
 Q:['01110','11011','11011','11011','11111','01110','00011'],
 R:['11110','11011','11011','11110','11100','11010','11011'],
 S:['01111','11000','11000','01110','00011','00011','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 U:['11011','11011','11011','11011','11011','11011','01110']
};

export function buildPrintModel(T,group,materials,model,box,cylinder){
 const materialFor=role=>role==='accent'?materials.accent:materials.base;

 function mesh(geometry,role){
  const piece=new T.Mesh(geometry,materialFor(role));
  piece.castShadow=true;piece.receiveShadow=true;piece.userData.filament=role;group.add(piece);
  return piece;
 }
 function body(w,h,d,x,y,z,role='base'){
  const piece=box(w,h,d,materialFor(role),x,y,z,group);
  piece.userData.filament=role;return piece;
 }
 function round(top,bottom,height,x,y,z,role='base'){
  const piece=cylinder(top,bottom,height,materialFor(role),x,y,z,group,32);
  piece.userData.filament=role;return piece;
 }
 function shape(points){
  const path=new T.Shape();
  points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();
  return path;
 }
 function roundedRect(w,h,r){
  const path=new T.Shape(),x=w/2,y=h/2;
  path.moveTo(-x+r,-y);path.lineTo(x-r,-y);path.quadraticCurveTo(x,-y,x,-y+r);
  path.lineTo(x,y-r);path.quadraticCurveTo(x,y,x-r,y);path.lineTo(-x+r,y);
  path.quadraticCurveTo(-x,y,-x,y-r);path.lineTo(-x,-y+r);
  path.quadraticCurveTo(-x,-y,-x+r,-y);return path;
 }
 function circle(x,y,r,hole=false){
  const path=hole?new T.Path():new T.Shape();
  path.absarc(x,y,r,0,Math.PI*2,hole);return path;
 }
 function extrusion(path,depth,bevel,role){
  return mesh(new T.ExtrudeGeometry(path,{depth,bevelEnabled:bevel>0,bevelSize:bevel,
   bevelThickness:bevel,bevelSegments:2,steps:1,curveSegments:18}),role);
 }
 function flat(path,depth,x,y,z,role='base',bevel=.004){
  const piece=extrusion(path,depth,bevel,role);
  piece.rotation.x=-Math.PI/2;piece.position.set(x,y+bevel,z);return piece;
 }
 function star(radius,inner){
  return Array.from({length:10},(_,i)=>{
   const angle=Math.PI/2+i*Math.PI/5,r=i%2?inner:radius;
   return [Math.cos(angle)*r,Math.sin(angle)*r];
  });
 }
 function turned(profile,role='base'){
  return mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),40),role);
 }
 function tube(points,r,role='base'){
  const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
  return mesh(new T.TubeGeometry(path,28,r,12,false),role);
 }
 function sphere(r,x,y,z,role,scale){
  const piece=mesh(new T.SphereGeometry(r,28,18),role);
  piece.position.set(x,y,z);if(scale)piece.scale.set(...scale);return piece;
 }
 function textOnPlate(text,width,height,x,y,z){
  const columns=[...text].reduce((count,ch)=>count+(GLYPHS[ch]?.[0].length??3)+1, -1);
  const cell=Math.min(width/columns,height/7);
  let left=x-columns*cell/2;
  for(const char of text){
   const glyph=GLYPHS[char];
   if(!glyph){left+=4*cell;continue;}
   glyph.forEach((row,i)=>{
    for(const segment of row.matchAll(/1+/g)){
     const length=segment[0].length;
     body(length*cell,.016,cell,left+(segment.index+length/2)*cell,y+.008,z+(i-3)*cell,'accent');
    }
   });
   left+=(glyph[0].length+1)*cell;
  }
 }

 switch(model){
  case 'tag': {
   const plate=roundedRect(1.02,.37,.09);
   for(const x of [-.446,.446])plate.holes.push(circle(x,0,.033,true));
   flat(plate,.07,0,0,0);
   textOnPlate('QUINOA',.73,.19,0,.073,0);
   break;
  }
  case 'aid': {
   const plate=roundedRect(1.02,.47,.055);
   for(const x of [-.444,.444])for(const y of [-.17,.17])plate.holes.push(circle(x,y,.019,true));
   flat(plate,.086,0,0,0);
   const cross=shape([[-.05,-.15],[.05,-.15],[.05,-.05],[.15,-.05],[.15,.05],[.05,.05],
    [.05,.15],[-.05,.15],[-.05,.05],[-.15,.05],[-.15,-.05],[-.05,-.05]]);
   flat(cross,.024,-.26,.088,0,'accent');
   textOnPlate('ERSTE',.52,.118,.139,.088,-.078);
   textOnPlate('HILFE',.52,.118,.139,.088,.078);
   break;
  }
  case 'keychain': {
   const fob=new T.Shape();
   fob.moveTo(-.53,0);fob.quadraticCurveTo(-.53,.145,-.395,.145);
   fob.quadraticCurveTo(-.30,.145,-.235,.19);fob.lineTo(-.08,.235);
   fob.quadraticCurveTo(.41,.34,.47,.08);fob.quadraticCurveTo(.56,-.27,.15,-.28);
   fob.quadraticCurveTo(-.11,-.29,-.25,-.17);fob.quadraticCurveTo(-.30,-.145,-.395,-.145);
   fob.quadraticCurveTo(-.53,-.145,-.53,0);
   fob.holes.push(circle(-.387,0,.069,true));
   flat(fob,.092,0,0,0);
   const rim=circle(-.387,0,.103);rim.holes.push(circle(-.387,0,.069,true));
   flat(rim,.018,0,.094,0,'accent',.002);
   flat(shape(star(.181,.081)),.031,.15,.094,.008,'accent');
   break;
  }
  case 'gear': {
   const toothCount=13,points=[],pitch=2*Math.PI/toothCount;
   const profile=[[-.50,.349],[-.33,.349],[-.20,.452],[-.11,.469],
    [.11,.469],[.20,.452],[.33,.349]];
   for(let tooth=0;tooth<toothCount;tooth++)for(const [offset,r] of profile){
    const a=(tooth+offset)*pitch;points.push([Math.cos(a)*r,Math.sin(a)*r]);
   }
   const gear=shape(points);gear.holes.push(circle(0,0,.102,true));
   for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5;gear.holes.push(circle(.228*Math.cos(a),.228*Math.sin(a),.051,true));
   }
   flat(gear,.121,0,0,0);
   const boss=circle(0,0,.164);boss.holes.push(circle(0,0,.102,true));
   flat(boss,.049,0,.123,0,'accent');
   break;
  }
  case 'hook': {
   const plate=roundedRect(.43,.88,.09);
   for(const y of [-.31,.31])plate.holes.push(circle(0,y,.048,true));
   flat(plate,.085,0,0,0);
   const hook=new T.Shape();
   hook.moveTo(-.24,.076);hook.lineTo(-.24,.161);
   hook.bezierCurveTo(-.20,.35,-.087,.47,.087,.455);
   hook.bezierCurveTo(.203,.443,.277,.363,.284,.239);
   hook.quadraticCurveTo(.29,.181,.235,.184);
   hook.quadraticCurveTo(.189,.184,.174,.241);
   hook.bezierCurveTo(.152,.338,.076,.368,.001,.322);
   hook.bezierCurveTo(-.09,.264,-.105,.161,-.105,.076);
   hook.closePath();
   const curved=extrusion(hook,.148,.014,'accent');
   curved.rotation.y=Math.PI/2;curved.position.x=-.074;
   break;
  }
  case 'star': {
   const points=star(.46,.22);
   flat(shape(points),.095,0,0,0,'base',.012);
   const crown=[];
   points.forEach(([x,y],i)=>{
    const [nextX,nextY]=points[(i+1)%points.length];
    crown.push(0,.229,0,x*.96,.102,-y*.96,nextX*.96,.102,-nextY*.96);
   });
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.Float32BufferAttribute(crown,3));
   geometry.computeVertexNormals();mesh(geometry,'accent');
   break;
  }
  case 'stand': {
   flat(roundedRect(.82,.77,.081),.084,0,0,0);
   const back=shape([[-.304,.083],[-.304,.644],[-.254,.684],[-.184,.652],
    [.171,.142],[.276,.142],[.276,.083]]);
   const rest=extrusion(back,.72,.012,'base');
   rest.rotation.y=-Math.PI/2;rest.position.x=.36;
   for(const x of [-.246,.246]){
    const lip=body(.27,.145,.116,x,.14,.274,'accent');lip.rotation.x=-.14;
   }
   break;
  }
  case 'cube': {
   body(.609,.609,.609,0,0,0);
   const pip=.139,diagonal=[[-pip,pip],[pip,-pip]],middle=[[0,0]];
   const corners=[...diagonal,[pip,pip],[-pip,-pip]];
   const layouts=[middle,diagonal,[...diagonal,...middle],corners,[...corners,...middle],[...corners,[-pip,0],[pip,0]]];
   const normals=[[0,1,0],[0,0,1],[1,0,0],[-1,0,0],[0,0,-1],[0,-1,0]];
   normals.forEach(([x,y,z],i)=>{
    const normal=new T.Vector3(x,y,z),rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),normal);
    const face=roundedRect(.612,.612,.048);
    for(const [u,v] of layouts[i])face.holes.push(circle(u,v,.056,true));
    const wall=extrusion(face,.032,.007,'base');
    wall.quaternion.copy(rotation);wall.position.copy(normal).multiplyScalar(.297);
    for(const [u,v] of layouts[i]){
     const pipDisk=extrusion(circle(0,0,.055),.007,0,'accent');pipDisk.quaternion.copy(rotation);
     pipDisk.position.set(u,v,.306).applyQuaternion(rotation);
    }
   });
   break;
  }
  case 'rocket': {
   turned([[0,.074],[.098,.074],[.113,.113],[.186,.198],[.195,.584],[.176,.65],
    [.143,.72],[.096,.804],[.048,.868],[0,.917]]);
   turned([[.066,.046],[.089,.046],[.108,.066],[.109,.112],[.085,.115],[.066,.069],[.066,.046]],'accent');
   turned([[.173,.57],[.2,.57],[.199,.6],[.178,.626],[.171,.626]],'accent');
   const fin=shape([[.10,.109],[.113,.456],[.229,.321],[.333,.111],[.321,.05],[.241,.074]]);
   for(let i=0;i<3;i++){
    const part=extrusion(fin,.048,.009,'accent'),angle=i*2*Math.PI/3;
    part.rotation.y=angle;part.position.set(-Math.sin(angle)*.024,0,-Math.cos(angle)*.024);
   }
   const rim=round(.085,.085,.037,0,.463,.178,'accent');rim.rotation.x=Math.PI/2;
   sphere(.061,0,.463,.202,'base',[1,1,.28]);
   break;
  }
  case 'medal': {
   const medallion=circle(0,-.071,.39);
   flat(medallion,.083,0,0,0);
   const eye=circle(0,.361,.121);eye.holes.push(circle(0,.38,.058,true));
   flat(eye,.083,0,0,0);
   const border=circle(0,-.071,.369);border.holes.push(circle(0,-.071,.325,true));
   flat(border,.021,0,.087,0,'accent');
   flat(shape(star(.209,.1)),.03,0,.086,.071,'accent');
   break;
  }
  case 'robot': {
   body(.39,.34,.23,0,.377,0);
   body(.335,.234,.245,0,.706,.007);
   round(.08,.08,.102,0,.539,0);
   body(.237,.103,.028,0,.715,.139,'accent');
   for(const x of [-.064,.064]){
    const eye=round(.027,.027,.014,x,.718,.158,'base');eye.rotation.x=Math.PI/2;
   }
   body(.068,.063,.029,0,.397,.132,'accent');
   for(const side of [-1,1]){
    const x=side*.216;
    sphere(.07,x,.49,0,'accent');
    body(.091,.195,.121,side*.257,.381,0).rotation.z=side*.14;
    sphere(.066,side*.27,.271,0,'accent',[1,.86,.92]);
    body(.125,.196,.14,side*.105,.146,0);
    body(.157,.095,.231,side*.105,.053,.034,'accent');
   }
   round(.023,.026,.097,0,.848,0,'accent');sphere(.044,0,.906,0,'accent');
   break;
  }
  case 'molecule': {
   const oxygen=new T.Vector3(0,.253,-.092),bondLength=.389,halfAngle=52.25*Math.PI/180;
   sphere(.253,oxygen.x,oxygen.y,oxygen.z,'base');
   for(const side of [-1,1]){
    const hydrogen=new T.Vector3(side*bondLength*Math.sin(halfAngle),.157,oxygen.z+bondLength*Math.cos(halfAngle));
    sphere(.161,hydrogen.x,hydrogen.y,hydrogen.z,'accent');
    const direction=hydrogen.clone().sub(oxygen),mid=oxygen.clone().addScaledVector(direction,.5);
    const bond=round(.049,.064,direction.length(),mid.x,mid.y,mid.z,'base');
    bond.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize());
   }
   break;
  }
  case 'trophy': {
   flat(roundedRect(.498,.422,.044),.103,0,0,0);
   const plinth=body(.257,.061,.029,0,.061,.221,'accent');
   plinth.rotation.x=-.03;
   turned([[0,.104],[.163,.104],[.163,.136],[.09,.173],[.066,.326],[.131,.384],
    [.222,.451],[.286,.555],[.307,.707],[.322,.751],[.322,.779],[.283,.779],
    [.279,.708],[.264,.56],[.2,.462],[.103,.412],[0,.402]],'accent');
   for(const side of [-1,1])tube([[side*.293,.715,0],[side*.425,.694,0],
    [side*.437,.59,0],[side*.361,.505,0],[side*.226,.473,0]],.03,'accent');
   break;
  }
  default: throw new Error('Unbekanntes Druckmodell: '+model);
 }
}
