// Geometry contract: fasteners cross a shared face between two named parts.
export function joinery(project='box'){
 if(project==='stool'){
  const parts=[[1.6,.16,1.2,0,1.2,0],[.15,1.12,1.02,-.6,.56,0],[.15,1.12,1.02,.6,.56,0],[1.05,.16,.28,0,.38,0]];
  const nails=[];for(const x of [-.6,.6])for(const z of [-.32,.32])nails.push({p:[x,1.28,z],n:[0,1,0],a:0,b:x<0?1:2});
  const screws=[];for(const side of [-1,1])for(const z of [-.08,.08])screws.push({p:[side*.675,.38,z],n:[side,0,0],a:side<0?1:2,b:3});
  return{parts,nails,screws,width:1.6,depth:1.2,height:1.28,angle:[-.81,1.290,-.61]};
 }
 const w=project==='holder'?.8:1.2,d=project==='holder'?.75:.9,h=project==='holder'?1.15:.65,t=.14;
 const parts=[[w,.14,d,0,.07,0],[t,h,d+t,-w/2-t/2,h/2,-t/2],[t,h,d+t,w/2+t/2,h/2,-t/2],[w,h,t,0,h/2,-d/2-t/2]],nails=[],screws=[];
 for(const side of [-1,1])for(const z of [-d*.26,d*.28])nails.push({p:[side*(w/2+t),.07,z],n:[side,0,0],a:side<0?1:2,b:0});
 for(const x of [-w*.28,w*.28])nails.push({p:[x,.07,-d/2-t],n:[0,0,-1],a:3,b:0});
 for(const side of [-1,1])for(const y of [h*.38,h*.78])screws.push({p:[side*(w/2+t),y,-d/2-t/2],n:[side,0,0],a:side<0?1:2,b:3});
 return{parts,nails,screws,width:w+2*t,depth:d+t,height:h,angle:[-w/2-t-.01,h+.010,-d/2-t-.01]};
}
export function returnList(step){return({mark:['ruler','pencil','tape'],saw:['saw','clamp'],sand:['sand'],glue:['glue'],angle:['angle'],seat:['seat'],screw:['drill']})[step]||[];}
export function wrapAngle(a){return Math.atan2(Math.sin(a),Math.cos(a));}
export function overlap(a,b,epsilon=.002){return a.min.x<b.max.x-epsilon&&a.max.x>b.min.x+epsilon&&a.min.y<b.max.y-epsilon&&a.max.y>b.min.y+epsilon&&a.min.z<b.max.z-epsilon&&a.max.z>b.min.z+epsilon;}
// Kinematic translation: slide along a contacted surface instead of rejecting
// the whole pointer movement. Checks the travelled axis, not only its endpoint.
export function slideTranslation(box,delta,obstacles,epsilon=.004){
 const moved={min:{...box.min},max:{...box.max}},d={...delta};
 for(const axis of ['y','x','z']){
  let amount=d[axis];
  if(!amount)continue;
  const cross=['x','y','z'].filter(k=>k!==axis);
  for(const b of obstacles){
   if(!cross.every(k=>moved.min[k]<b.max[k]-epsilon&&moved.max[k]>b.min[k]+epsilon))continue;
   if(amount>0&&moved.max[axis]<=b.min[axis]+epsilon){
    amount=Math.min(amount,Math.max(0,b.min[axis]-moved.max[axis]-epsilon));
   }else if(amount<0&&moved.min[axis]>=b.max[axis]-epsilon){
    amount=Math.max(amount,Math.min(0,b.max[axis]-moved.min[axis]+epsilon));
   }else if(overlap(moved,b,epsilon)){
    const exit=Math.sign(moved.min[axis]+moved.max[axis]-b.min[axis]-b.max[axis]);
    if(exit&&Math.sign(amount)!==exit)amount=0;
   }
  }
  d[axis]=amount;moved.min[axis]+=amount;moved.max[axis]+=amount;
 }
 return d;
}
export function lineHitsPart(p,n,part,length=.5){const [w,h,d,x,y,z]=part,min=[x-w/2,y-h/2,z-d/2],max=[x+w/2,y+h/2,z+d/2];let lo=.001,hi=length;for(let i=0;i<3;i++){const dir=-n[i];if(Math.abs(dir)<1e-8){if(p[i]<min[i]-1e-6||p[i]>max[i]+1e-6)return false;}else{const a=(min[i]-p[i])/dir,b=(max[i]-p[i])/dir;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}}return hi>lo;}
