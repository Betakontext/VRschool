/* Nur Kunstraum: geöffneter Textkasten mittig über dem vorhandenen Info-Symbol. */
(() => {
 let observer=null,tries=0;
 const tuple=value=>{if(typeof value==='object'&&value)return value;const a=String(value||'0 0 0').trim().split(/\s+/).map(Number);return{x:a[0]||0,y:a[1]||0,z:a[2]||0};};
 function install(){
  const scene=document.querySelector('a-scene'),icon=document.getElementById('info-icon-Kunstraum'),box=document.getElementById('infobox-Kunstraum');
  if(!scene?.hasLoaded||!icon||!box)return false;
  function align(){
   // Der Referenzindex verwendet denselben Elternknoten. Bei anderer Struktur
   // nichts raten: vorhandene Position bleibt dann erhalten.
   if(icon.parentElement!==box.parentElement)return;
   const p=tuple(icon.getAttribute('position')),rotation=tuple(icon.getAttribute('rotation'));
   const plane=box.querySelector('a-plane'),height=Number(plane?.getAttribute('height'))||2;
   box.setAttribute('position',{x:p.x,y:p.y+height/2+.55,z:p.z+.08});
   box.setAttribute('rotation',{x:rotation.x,y:rotation.y,z:rotation.z});
  }
  align();observer=new MutationObserver(align);observer.observe(icon,{attributes:true,attributeFilter:['position','rotation']});observer.observe(box,{attributes:true,attributeFilter:['visible']});return true;
 }
 const poll=setInterval(()=>{try{if(install()||++tries>=120)clearInterval(poll);}catch(e){clearInterval(poll);console.warn('[Kunstraum] Infobox-Position nicht angepasst.',e);}},500);
 window.addEventListener('pagehide',()=>{clearInterval(poll);observer?.disconnect();},{once:true});
})();
