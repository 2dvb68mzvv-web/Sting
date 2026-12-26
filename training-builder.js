'use strict';
// Dégradés et halo partagés par les silhouettes du créateur (rouge fixe, indépendant du thème).
const builderArt='<svg id="tb-art" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden"><defs>'+
 '<linearGradient id="tb-skin" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3a414c"/><stop offset="1" stop-color="#1d222a"/></linearGradient>'+
 '<linearGradient id="tb-rest" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#6b727d"/><stop offset=".55" stop-color="#4c525c"/><stop offset="1" stop-color="#353a42"/></linearGradient>'+
 [['1','#f0b3b5','#c77b80'],['2','#f29296','#c9575e'],['3','#f66d73','#cc3640'],['4','#fb4a53','#d0222d'],['5','#ff3b45','#c8101c']].map(([l,a,b])=>'<linearGradient id="tb-red'+l+'" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+
 '<filter id="tb-glow" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feFlood flood-color="#ff1f2d" flood-opacity=".55"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '</defs></svg>';
const bodySide={};
function trainingBuilder(c){
 if(!document.getElementById('tb-art')){
  document.body.insertAdjacentHTML('beforeend',builderArt);
  // Silhouettes de référence pour les vignettes : chaque muscle prend sa couleur via une variable CSS.
  const tpl=document.createElement('template'),art=document.getElementById('tb-art'),defs=art.querySelector('defs');tpl.innerHTML=muscleFigures;
  tpl.content.querySelectorAll('svg').forEach((svg,i)=>{
   const sym=document.createElementNS('http://www.w3.org/2000/svg','symbol');sym.id='tb-body-'+(i?'back':'front');sym.setAttribute('viewBox',svg.getAttribute('viewBox'));
   svg.querySelectorAll('[id]').forEach(n=>n.id='tbsym-'+n.id);
   svg.querySelectorAll('[clip-path]').forEach(n=>n.setAttribute('clip-path',n.getAttribute('clip-path').replace('#','#tbsym-')));
   svg.querySelectorAll('.anatomy-outline').forEach(n=>{n.removeAttribute('class');n.setAttribute('style','fill:url(#tb-skin);stroke:#6d7684;stroke-width:5')});
   svg.querySelectorAll('.anatomy-neutral').forEach(n=>{n.removeAttribute('class');n.setAttribute('style','fill:#3b414b;stroke:#14181e;stroke-width:2')});
   svg.querySelectorAll('[data-region]').forEach(n=>{const r=n.dataset.region;bodySide[r]=bodySide[r]===undefined||bodySide[r]===i?i:2;n.removeAttribute('data-region');n.setAttribute('style','fill:var(--r-'+r+',url(#tb-rest));stroke:var(--s-'+r+',#14181e);stroke-width:2.4;stroke-linejoin:round')});
   sym.append(...svg.childNodes);defs.append(sym);
  });
 }
 const {safe}=c,groups=['Pectoraux','Dos','Épaules','Biceps','Triceps','Jambes','Abdos','CrossFit'];
 const zones={Pectoraux:['upper','pec'],Dos:['trap','lat','mid','lumbar'],Épaules:['ant','side','rear'],Biceps:['bi'],Triceps:['tri'],Jambes:['quad','ham','add','glute','calf'],Abdos:['abs','obl'],CrossFit:['quad','glute','abs','ant','pec','calf']};
 const title=g=>g==='Abdos'?'Abdominaux':g;
 const button=(act,txt,attr='')=>`<button type="button" class="btn outline sm" data-act="${act}" ${attr}>${txt}</button>`;
 const searchText=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const image=(id,large=false,muscles=null)=>movementData[id]?.art!=='-'&&Object.hasOwn(movementData,id)?`<span class="${large?'motion-full':'motion-mini'}"><img loading="lazy" decoding="async" src="movements/${encodeURIComponent(id)}.svg?v=2" alt="${large?'Démonstration du mouvement':''}">${muscles?body(muscles):''}</span>`:muscles&&Object.keys(muscles).length?`<span class="motion-mini motion-only">${body(muscles)}</span>`:'';
 // Mini-silhouette : muscles principaux en rouge vif, secondaires en rouge clair, face ou dos selon la zone travaillée.
 function body(profile){
  const weight=[0,0];for(const [m,w] of Object.entries(profile)){const side=bodySide[m];if(side===0||side===1)weight[side]+=w}
  const back=weight[1]>weight[0],vars=Object.entries(profile).map(([m,w])=>{const level=Math.max(1,Math.min(5,Math.ceil(w*5)));return '--r-'+m+':url(#tb-red'+level+');--s-'+m+':#4a0b10'}).join(';');
  return `<svg class="motion-body" viewBox="0 0 680 1325" aria-hidden="true" focusable="false"><use href="#tb-body-${back?'back':'front'}" style="${vars}"/></svg>`;
 }
 function diagram(host,score,kind,side){
  host.innerHTML=muscleFigures;
  if(side){const figures=host.querySelectorAll('figure');figures[side==='front'?1:0]?.remove()}
  const prefix='m'+c.uuid()+'-';
  host.querySelectorAll('[id]').forEach(p=>p.id=prefix+p.id);
  host.querySelectorAll('[clip-path]').forEach(p=>p.setAttribute('clip-path',p.getAttribute('clip-path').replace('#','#'+prefix)));
  for(const p of host.querySelectorAll('[data-region]')){
   const v=score[p.dataset.region]||0,level=kind==='sets'?muscleLevel(v):Math.ceil(v*5);
   p.dataset.level=Math.max(0,Math.min(5,level||0));
   p.style.cursor='inherit';
  }
 }
 function open(id,workoutExercise=null,backLabel=''){
  const old=c.templateById(id),items=(old?.exercises||[]).map(x=>({...x})),names=c.labels(),pending=[];
  const custom=k=>pending.find(e=>e.id===k)||c.db.customExercises.find(e=>e.id===k);
  const group=k=>custom(k)?.group||c.groups[k]||'Autres';
  const profile=k=>officialMuscles[k]||customMuscles(custom(k))||{};
  const selectedGroups=new Set(items.map(x=>group(x.id)));
  let all=!id,filter='Tous',equipment='Tous',query='',name=old?.title||'',step=1,detail=workoutExercise,scroll=0;
  let changed=false,drag=null;
  const dialog=document.createElement('dialog');dialog.className='tb-screen';dialog.setAttribute('aria-label',detail?'Fiche exercice':'Création de séance');
  document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  const gear=k=>movementData[k]?.gear||custom(k)?.gear||'Non renseigné';
  const label=k=>names[k]||k;
  const selected=k=>items.find(x=>x.id===k);
  const scope=()=>all?[...new Set([...groups,...Object.keys(names).map(group)])]:[...selectedGroups];
  function toggle(k){const at=items.findIndex(x=>x.id===k);if(at>=0)items.splice(at,1);else items.push({id:k,sets:3,...(c.itemDefaults?.(k)||{})});changed=true}
  function preview(){
   const host=dialog.querySelector('[data-preview]');if(!host)return;
   const sums={};let total=0;
   for(const e of items){const n=Number(e.sets);if(!(n>0))continue;total+=n;for(const [m,w] of Object.entries(profile(e.id)))sums[m]=(sums[m]||0)+n*w}
   diagram(host,sums,'sets');
   dialog.querySelector('[data-summary]').textContent=items.length+' exercices · '+total+' séries · '+[...new Set(items.map(e=>title(group(e.id))))].join(', ');
   dialog.querySelector('[data-score]').textContent=Object.entries(sums).sort((a,b)=>b[1]-a[1]).map(([m,w])=>muscleNames[m]+' '+w.toLocaleString('fr-FR')).join(' · ');
  }
  function list(){
   const scopeGroups=scope(),fold=searchText(query);
   const entries=Object.entries(names).filter(([k,n])=>scopeGroups.includes(group(k))&&(filter==='Tous'||filter===group(k))&&(equipment==='Tous'||gear(k)===equipment)&&searchText(n).includes(fold)).sort((a,b)=>a[1].localeCompare(b[1],'fr',{sensitivity:'base'}));
   dialog.querySelector('[data-list]').innerHTML=entries.map(([k,n])=>{
    const checked=!!selected(k),primary=Object.keys(profile(k)).filter(m=>profile(k)[m]===1).map(m=>muscleNames[m]).join(', ');
    return `<div class="tb-row"><button type="button" class="tb-info" data-detail="${safe(k)}">${image(k,false,profile(k))}<span><strong>${safe(n)}</strong><small>${safe(gear(k))} · ${safe(primary||group(k))}</small></span></button>${button('pick',checked?'✓':'+',`data-key="${safe(k)}" aria-label="${checked?'Retirer':'Ajouter'} ${safe(n)}" aria-pressed="${checked}"`)}</div>`;
   }).join('')||'<p class="hint">Aucun exercice pour cette recherche.</p>';
   const b=dialog.querySelector('[data-act=next]');b.textContent='Configurer · '+items.length+' exercice'+(items.length>1?'s':'');b.disabled=!items.length;
  }
  const VOL_LABELS={normal:'Charge × répétitions',two:'2 haltères (charge par haltère)',side:'Un côté à la fois (reps par côté)',both:'2 haltères + reps par côté'};
  function config(x){
   const mode=['load','bw','time'].includes(x.mode)?x.mode:'load',vol=x.vol||c.volDefault(x.id);
   const modes=[['load','Charge'],['bw','Poids du corps'],['time','Durée']].map(([k,l])=>`<button type="button" class="chip${mode===k?' active':''}" data-act="mode" data-mode="${k}" aria-pressed="${mode===k}">${l}</button>`).join('');
   const first=mode==='time'?`<label class="field">Durée (secondes)<input data-field="secs" type="number" inputmode="numeric" min="1" max="3600" step="1" placeholder="45" value="${safe(x.secs??'')}"></label>`:`<label class="field">Répétitions<input maxlength="40" data-field="reps" placeholder="10 ou 8-12" value="${safe(x.reps||'')}"></label>`;
   const second=`<label class="field">${mode==='load'?'Charge (kg)':'Lest (kg)'}<input data-field="weight" type="number" inputmode="decimal" min="0" max="1000" step="0.5" placeholder="${mode==='load'?'facultatif':'aucun'}" value="${safe(x.weight??'')}"></label>`;
   return `<div class="tb-mode chip-group" role="group" aria-label="Type d’exercice">${modes}</div><div class="form-row">${first}${second}</div>`+(mode==='load'?`<label class="field">Tonnage<select data-field="vol">${Object.entries(VOL_LABELS).map(([k,l])=>`<option value="${k}"${k===vol?' selected':''}>${l}</option>`).join('')}</select></label>`:'');
  }
  function draw(){
   let html='',foot='',heading=detail?label(detail):['Groupes musculaires','Bibliothèque','Ma séance'][step-1];
   if(detail){
    const p=profile(detail),meta=movementData[detail],muscles=Object.entries(p);
    html=(image(detail,true)||'<p class="hint">Démonstration du mouvement indisponible.</p>')+'<p class="pill">'+safe(gear(detail))+'</p>'+
      '<h3>Muscles principaux</h3><p>'+muscles.filter(x=>x[1]===1).map(([m])=>muscleNames[m]).join(', ')+'</p>'+
      '<h3>Muscles secondaires</h3><p>'+(muscles.filter(x=>x[1]<1).map(([m,v])=>muscleNames[m]+' · '+({0.25:'faible',0.5:'modéré',0.75:'fort'})[v]).join(', ')||'Aucun renseigné')+'</p>'+
      '<div class="map-figures tb-map" data-individual></div>'+(meta?'<h3>Exécution</h3><p>'+safe(meta.cue)+'</p><h3>À éviter</h3><p>'+safe(meta.mistake)+'</p>':'')+(image(detail)?'<small><a href="movements/CREDITS.txt" target="_blank" rel="noopener">Illustrations et licences</a></small>':'');
    foot=workoutExercise?button('back',backLabel||'Reprendre la séance'):button('pick',selected(detail)?'Retirer de ma séance':'Ajouter à ma séance','data-key="'+safe(detail)+'"');
   }else if(step===1){
    html='<div class="tb-groups">'+groups.map(g=>button('group','<span data-portrait="'+g+'"></span><strong>'+title(g)+'</strong>',`data-group="${g}" aria-pressed="${!all&&selectedGroups.has(g)}"`)).join('')+'</div>'+button('all','Tous les exercices','aria-pressed="'+all+'"');
    foot=button('next','Continuer',!all&&!selectedGroups.size?'disabled':'');
   }else if(step===2){
    html='<label class="field">Rechercher<input data-query type="search" value="'+safe(query)+'" placeholder="Nom de l’exercice"></label><div class="form-row">'+
     [['group-filter','Groupe',filter,['Tous',...scope()]],['gear','Matériel',equipment,['Tous',...new Set(Object.keys(names).map(gear))]]].map(([key,l,current,opts])=>'<label class="field">'+l+'<select data-'+key+'>'+opts.map(x=>'<option value="'+safe(x)+'" '+(x===current?'selected':'')+'>'+safe(title(x))+'</option>').join('')+'</select></label>').join('')+'</div>'+
     button('custom','Créer mon exercice')+'<div data-list></div>';foot=button('next','Configurer');
   }else{
    html='<label class="field">Nom de la séance<input data-name required maxlength="80" placeholder="Push, Pull, Jambes…" value="'+safe(name)+'"></label>'+button('library','Ajouter des exercices')+'<details><summary>Séries pour tous</summary><label class="field">Nombre de séries<input data-allsets type="number" value="3" min="1" max="20"></label>'+button('apply','Appliquer')+'</details>'+
    items.map((x,i)=>`<article data-item="${safe(x.id)}" class="card${x.link&&i<items.length-1?' tb-linked':''}${i&&items[i-1].link?' tb-linked-after':''}"><button type="button" class="tb-info" data-detail="${safe(x.id)}">${image(x.id,false,profile(x.id))}<strong>${safe(label(x.id))}</strong></button><div class="tb-sets">${button('less','−','aria-label="Une série de moins"')}<label>Séries<input data-field="sets" type="number" min="1" max="20" required value="${safe(x.sets)}"></label>${button('more','+','aria-label="Une série de plus"')}</div>${config(x)}<label class="field">Note<input maxlength="250" data-field="note" value="${safe(x.note||'')}"></label><div class="actions">${button('drag','↕','aria-label="Glisser pour déplacer"')}${button('up','↑','aria-label="Monter" '+(i?'':'disabled'))}${button('down','↓','aria-label="Descendre" '+(i===items.length-1?'disabled':''))}${button('remove','Retirer')}${i<items.length-1?button('link',x.link?'🔗 Superset ✓':'🔗 Superset',`aria-pressed="${!!x.link}" aria-label="${x.link?'Ne plus enchaîner':'Enchaîner'} avec l’exercice suivant"`):''}</div></article>${x.link&&i<items.length-1?'<div class="tb-link-bar">🔗 Superset · enchaîné sans repos avec l’exercice suivant</div>':''}`).join('')+
    '<section class="card"><h3>Sollicitation prévue</h3><div class="map-figures tb-map" data-preview></div><p class="hint">Séries pondérées prévues</p><p class="small" data-score></p></section>';
    foot='<small data-summary></small>'+button('save','Enregistrer ma séance',items.length?'':'disabled');
   }
   dialog.innerHTML='<div class="tb-wrap"><div class="tb-head">'+button('back','←','aria-label="Retour"')+'<span>'+(detail?'Fiche exercice':'Étape '+step+' sur 3')+'</span></div><div class="tb-content"><h1>'+safe(heading)+'</h1>'+html+'</div><div class="tb-foot">'+foot+'</div></div>';
   if(detail)diagram(dialog.querySelector('[data-individual]'),profile(detail));
   else if(step===1)dialog.querySelectorAll('[data-portrait]').forEach(el=>{const g=el.dataset.portrait;diagram(el,Object.fromEntries(zones[g].map(z=>[z,1])),null,['Dos','Triceps'].includes(g)?'back':'front')});
   else if(step===2)list();else preview();
  }
  function back(){
   if(detail){if(workoutExercise){dialog.close();return}detail=null;draw();dialog.scrollTop=scroll;return}
   if(step===1){if(!changed||confirm('Quitter la création sans enregistrer ?'))dialog.close();return}
   step--;draw();dialog.scrollTop=0;
  }
  function move(id,to){const from=items.findIndex(x=>x.id===id);if(from<0||to<0||to>=items.length||from===to)return;items.splice(to,0,items.splice(from,1)[0]);changed=true;draw()}
  dialog.oncancel=e=>{e.preventDefault();back()};
  dialog.onpointerdown=e=>{const handle=e.target.closest('[data-act=drag]');if(!handle)return;e.preventDefault();handle.setPointerCapture(e.pointerId);drag=handle.closest('[data-item]').dataset.item};
  dialog.onpointermove=e=>{if(!drag)return;if(e.clientY<110)dialog.scrollTop-=14;else if(e.clientY>innerHeight-115)dialog.scrollTop+=14};
  dialog.onpointercancel=()=>{drag=null};
  dialog.onpointerup=e=>{if(!drag)return;const id=drag;drag=null;const over=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-item]');if(over)move(id,items.findIndex(x=>x.id===over.dataset.item))};
  dialog.oninput=e=>{
   const t=e.target;
   if(t.matches('[data-query]')){query=t.value;list()}
   if(t.matches('[data-name]')){name=t.value;changed=true}
   if(t.dataset.field){const x=selected(t.closest('[data-item]').dataset.item);if(t.dataset.field==='weight'||t.dataset.field==='secs'){if(t.value===''||!Number.isFinite(Number(t.value)))delete x[t.dataset.field];else x[t.dataset.field]=Number(t.value)}else x[t.dataset.field]=t.dataset.field==='sets'?Number(t.value):t.value;changed=true;if(t.dataset.field==='sets')preview()}
  };
  dialog.onchange=e=>{if(e.target.matches('[data-group-filter]'))filter=e.target.value;else if(e.target.matches('[data-gear]'))equipment=e.target.value;else return;list()};
  dialog.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.detail){scroll=dialog.scrollTop;detail=b.dataset.detail;draw();dialog.scrollTop=0;return}
   const action=b.dataset.act,k=b.closest('[data-item]')?.dataset.item,i=items.findIndex(x=>x.id===k);
   switch(action){
    case 'back':back();return;
    case 'all':all=true;selectedGroups.clear();filter='Tous';break;
    case 'group':all=false;if(selectedGroups.has(b.dataset.group))selectedGroups.delete(b.dataset.group);else selectedGroups.add(b.dataset.group);filter='Tous';break;
    case 'next':step++;break;
    case 'library':step=2;break;
    case 'pick':toggle(b.dataset.key);if(!detail){list();return}break;
    case 'more':case 'less':items[i].sets=Math.max(1,Math.min(20,items[i].sets+(action==='more'?1:-1)));changed=true;break;
    case 'apply':{const input=dialog.querySelector('[data-allsets]');if(!input.value||!input.reportValidity())return;items.forEach(x=>x.sets=Number(input.value));changed=true;break}
    case 'remove':items.splice(i,1);changed=true;break;
    case 'link':items[i].link=!items[i].link;if(!items[i].link)delete items[i].link;changed=true;{const y=dialog.scrollTop;draw();dialog.scrollTop=y}return;
    case 'mode':if(b.dataset.mode==='load')delete items[i].mode;else items[i].mode=b.dataset.mode;changed=true;{const y=dialog.scrollTop;draw();dialog.scrollTop=y}return;
    case 'up':case 'down':move(k,i+(action==='up'?-1:1));return;
    case 'custom':c.openDialog('<h2>Mon exercice</h2><label class="field">Nom<input name="name" required maxlength="80"></label><label class="field">Groupe<select name="group">'+groups.map(g=>'<option>'+safe(g)+'</option>').join('')+'</select></label>'+associationFields(),f=>{
     const muscles=readAssociation(document.querySelector('#stingDialog')),n=f.get('name').trim();if(!n||!muscles){c.notify('Choisis un nom et un muscle principal.');return false}
     const id=c.uuid(),g=f.get('group');pending.push({id,name:n,group:g,muscles});names[id]=n;items.push({id,sets:3});selectedGroups.add(g);filter='Tous';equipment='Tous';query='';changed=true;draw();return true});return;
    case 'save':{
     if(!name.trim()){dialog.querySelector('[data-name]').focus();return}
     if(!items.length||items.some(x=>!Number.isInteger(x.sets)||x.sets<1||x.sets>20)){c.notify('Choisis de 1 à 20 séries par exercice.');return}
     if(items.some(x=>x.weight!==undefined&&(!Number.isFinite(x.weight)||x.weight<0||x.weight>1000))){c.notify('La charge doit être entre 0 et 1000 kg.');return}
     if(items.some(x=>x.secs!==undefined&&(!Number.isInteger(x.secs)||x.secs<1||x.secs>3600))){c.notify('La durée doit être entre 1 et 3600 secondes.');return}
     items.forEach((x,j)=>{if(x.vol===c.volDefault(x.id))delete x.vol;if(!x.link||j===items.length-1)delete x.link});
     const record={...old,id:old?.id||c.uuid(),title:name.trim(),icon:old?.icon||'🏋️',groups:[...new Set(items.map(x=>group(x.id)))].join(', '),exercises:items};
     if(c.update(()=>{c.db.customExercises.push(...pending.filter(x=>selected(x.id)));if(old){const i=c.db.templates.findIndex(x=>x.id===old.id);if(i<0)throw Error('Séance introuvable');c.db.templates[i]=record}else c.db.templates.push(record)},'Séance enregistrée'))dialog.close();return}
    default:return;
   }
   draw();if(['next','library'].includes(action))dialog.scrollTop=0;
  };
  draw();dialog.showModal();
 }
 return {open,thumb:image};
}
