/* Ruhige Materialkarten und Werkzeugproben, ohne doppelte Mal-Logik. */
(() => {
 const ready=window.kunstAppReady||Promise.resolve();
 ready.then(()=>{
  const studio=document.getElementById('artStudio');if(!studio)return;
  const names=['Elfenbeinschwarz','Titanweiß','Karminrot','Orange','Zitronengelb','Gelbgrün','Smaragdgrün','Türkis','Ultramarin','Violett','Magenta','Umbra'];
  studio.querySelectorAll('.art-color').forEach((button,n)=>{
   const color=button.style.backgroundColor||button.style.background;
   button.style.setProperty('--pigment',color);button.style.removeProperty('background');button.style.removeProperty('background-color');
   const swatch=document.createElement('span');swatch.className='pro-pigment';
   const label=document.createElement('small');label.textContent=names[n]||'Pigment';
   button.append(swatch,label);button.title=label.textContent;button.setAttribute('aria-label',label.textContent);
  });
  const labels={round:['Rundpinsel','Weiche, runde Kontur'],flat:['Flachpinsel','Breite, kantige Striche'],chalk:['Kreide','Körniger Farbauftrag'],spray:['Tupfer','Feine, verteilte Farbpunkte'],eraser:['Radiergummi','Entfernt Farbe auf der Leinwand']};
  studio.querySelectorAll('[data-tip]').forEach(button=>{
   const type=button.dataset.tip,[name,description]=labels[type]||['Werkzeug',''];
   button.textContent='';const sample=document.createElement('canvas');sample.width=170;sample.height=55;sample.className='pro-tool-sample';sample.setAttribute('aria-hidden','true');
   const c=sample.getContext('2d');c.fillStyle='#fcfbf6';c.fillRect(0,0,170,55);c.strokeStyle='#586e59';c.fillStyle='#586e59';c.lineWidth=type==='flat'?15:11;c.lineCap=type==='flat'?'square':'round';
   if(type==='eraser'){c.fillStyle='#b8bcaa';c.fillRect(15,13,140,28);c.fillStyle='#fcfbf6';c.beginPath();c.arc(85,27,19,0,7);c.fill();}else if(type==='spray'||type==='chalk'){let seed=23;const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};for(let i=0;i<230;i++){c.globalAlpha=.18+random()*.5;c.fillRect(15+random()*140,18+random()*20,1+random()*2,1+random()*2);}}else{c.beginPath();c.moveTo(20,33);c.bezierCurveTo(55,8,105,47,150,22);c.stroke();}
   const text=document.createElement('span');const strong=document.createElement('b');strong.textContent=name;const small=document.createElement('small');small.textContent=description;text.append(strong,small);button.append(sample,text);
  });
  studio.querySelector('.art-mix-result').textContent='Digitale Farbmischung · vereinfachte Simulation';
  const brushState=studio.querySelector('.atelier-brush-state'),water=studio.querySelector('#artWater');
  if(brushState&&water){const rinse=document.createElement('div');rinse.className='pro-rinse';brushState.before(rinse);rinse.append(brushState,water);}
  studio.querySelector('.art-tip b')?.parentElement?.classList.add('pro-help');
 });
})();
