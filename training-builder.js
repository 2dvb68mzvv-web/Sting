'use strict';
function trainingBuilder(c){
 const {safe}=c,groups=['Pectoraux','Dos','Épaules','Biceps','Triceps','Jambes','Abdos'];
 const zones={Pectoraux:['upper','pec'],Dos:['trap','lat','mid','lumbar'],Épaules:['ant','side','rear'],Biceps:['bi'],Triceps:['tri'],Jambes:['quad','ham','add','glute','calf'],Abdos:['abs','obl']};
 const title=g=>g==='Abdos'?'Abdominaux':g;
 const button=(act,txt,attr='')=>`<button type="button" class="btn outline sm" data-act="${act}" ${attr}>${txt}</button>`;
 const searchText=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const image=(id,large=false)=>movementData[id]?.art!=='-'&&Object.hasOwn(movementData,id)?`<span class="${large?'motion-full':'motion-mini'}"><img loading="lazy" decoding="async" src="movements/${encodeURIComponent(id)}.svg" alt="${large?'Démonstration du mouvement':''}"></span>`:'';
 function diagram(host,score,kind,side){
  host.innerHTML=muscleFigures;
  if(side){const figures=host.querySelectorAll('figure');figures[side==='front'?1:0]?.remove()}
  const prefix='m'+c.uuid()+'-';
  host.querySelectorAll('[id]').forEach(p=>p.id=prefix+p.id);
  host.querySelectorAll('[clip-path]').forEach(p=>p.setAttribute('clip-path',p.getAttribute('clip-path').replace('#','#'+prefix)));
  for(const p of host.querySelectorAll('[data-region]')){
   const v=score[p.dataset.region]||0,level=kind==='sets'?muscleLevel(v):Math.ceil(v*5);
   p.style.fill=level?'hsl(var(--hue) '+(42+level*10)+'% '+(89-level*8)+'%)':'#505050';
   p.style.cursor='inherit';
  }
 }
 function open(id,workoutExercise=null){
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
  function toggle(k){const at=items.findIndex(x=>x.id===k);if(at>=0)items.splice(at,1);else items.push({id:k,sets:3});changed=true}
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
    return `<div class="tb-row"><button type="button" class="tb-info" data-detail="${safe(k)}">${image(k)}<span><strong>${safe(n)}</strong><small>${safe(gear(k))} · ${safe(primary||group(k))}</small></span></button>${button('pick',checked?'✓':'+',`data-key="${safe(k)}" aria-label="${checked?'Retirer':'Ajouter'} ${safe(n)}" aria-pressed="${checked}"`)}</div>`;
   }).join('')||'<p class="hint">Aucun exercice pour cette recherche.</p>';
   const b=dialog.querySelector('[data-act=next]');b.textContent='Configurer · '+items.length+' exercice'+(items.length>1?'s':'');b.disabled=!items.length;
  }
  function draw(){
   let html='',foot='',heading=detail?label(detail):['Groupes musculaires','Bibliothèque','Ma séance'][step-1];
   if(detail){
    const p=profile(detail),meta=movementData[detail],muscles=Object.entries(p);
    html=(image(detail,true)||'<p class="hint">Démonstration du mouvement indisponible.</p>')+'<p class="pill">'+safe(gear(detail))+'</p>'+
      '<h3>Muscles principaux</h3><p>'+muscles.filter(x=>x[1]===1).map(([m])=>muscleNames[m]).join(', ')+'</p>'+
      '<h3>Muscles secondaires</h3><p>'+(muscles.filter(x=>x[1]<1).map(([m,v])=>muscleNames[m]+' · '+({0.25:'faible',0.5:'modéré',0.75:'fort'})[v]).join(', ')||'Aucun renseigné')+'</p>'+
      '<div class="map-figures tb-map" data-individual></div>'+(meta?'<h3>Exécution</h3><p>'+safe(meta.cue)+'</p><h3>À éviter</h3><p>'+safe(meta.mistake)+'</p>':'')+(image(detail)?'<small><a href="movements/CREDITS.txt" target="_blank" rel="noopener">Illustrations et licences</a></small>':'');
    foot=workoutExercise?button('back','Reprendre la séance'):button('pick',selected(detail)?'Retirer de ma séance':'Ajouter à ma séance','data-key="'+safe(detail)+'"');
   }else if(step===1){
    html='<div class="tb-groups">'+groups.map(g=>button('group','<span data-portrait="'+g+'"></span><strong>'+title(g)+'</strong>',`data-group="${g}" aria-pressed="${!all&&selectedGroups.has(g)}"`)).join('')+'</div>'+button('all','Tous les exercices','aria-pressed="'+all+'"');
    foot=button('next','Continuer',!all&&!selectedGroups.size?'disabled':'');
   }else if(step===2){
    html='<label class="field">Rechercher<input data-query type="search" value="'+safe(query)+'" placeholder="Nom de l’exercice"></label><div class="form-row">'+
     [['group-filter','Groupe',filter,['Tous',...scope()]],['gear','Matériel',equipment,['Tous',...new Set(Object.keys(names).map(gear))]]].map(([key,l,current,opts])=>'<label class="field">'+l+'<select data-'+key+'>'+opts.map(x=>'<option value="'+safe(x)+'" '+(x===current?'selected':'')+'>'+safe(title(x))+'</option>').join('')+'</select></label>').join('')+'</div>'+
     button('custom','Créer mon exercice')+'<div data-list></div>';foot=button('next','Configurer');
   }else{
    html='<label class="field">Nom de la séance<input data-name required maxlength="80" placeholder="Push, Pull, Jambes…" value="'+safe(name)+'"></label>'+button('library','Ajouter des exercices')+'<details><summary>Séries pour tous</summary><label class="field">Nombre de séries<input data-allsets type="number" value="3" min="1" max="20"></label>'+button('apply','Appliquer')+'</details>'+
    items.map((x,i)=>`<article data-item="${safe(x.id)}" class="card"><button type="button" class="tb-info" data-detail="${safe(x.id)}">${image(x.id)}<strong>${safe(label(x.id))}</strong></button><div class="tb-sets">${button('less','−','aria-label="Une série de moins"')}<label>Séries<input data-field="sets" type="number" min="1" max="20" required value="${safe(x.sets)}"></label>${button('more','+','aria-label="Une série de plus"')}</div><div class="form-row"><label class="field">Répétitions<input maxlength="40" data-field="reps" value="${safe(x.reps||'')}"></label><label class="field">Note<input maxlength="250" data-field="note" value="${safe(x.note||'')}"></label></div><div class="actions">${button('drag','↕','aria-label="Glisser pour déplacer"')}${button('up','↑','aria-label="Monter" '+(i?'':'disabled'))}${button('down','↓','aria-label="Descendre" '+(i===items.length-1?'disabled':''))}${button('remove','Retirer')}</div></article>`).join('')+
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
   if(t.dataset.field){const x=selected(t.closest('[data-item]').dataset.item);x[t.dataset.field]=t.dataset.field==='sets'?Number(t.value):t.value;changed=true;if(t.dataset.field==='sets')preview()}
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
    case 'up':case 'down':move(k,i+(action==='up'?-1:1));return;
    case 'custom':c.openDialog('<h2>Mon exercice</h2><label class="field">Nom<input name="name" required maxlength="80"></label><label class="field">Groupe<select name="group">'+groups.map(g=>'<option>'+safe(g)+'</option>').join('')+'</select></label>'+associationFields(),f=>{
     const muscles=readAssociation(document.querySelector('#stingDialog')),n=f.get('name').trim();if(!n||!muscles){c.notify('Choisis un nom et un muscle principal.');return false}
     const id=c.uuid(),g=f.get('group');pending.push({id,name:n,group:g,muscles});names[id]=n;items.push({id,sets:3});selectedGroups.add(g);filter='Tous';equipment='Tous';query='';changed=true;draw();return true});return;
    case 'save':{
     if(!name.trim()){dialog.querySelector('[data-name]').focus();return}
     if(!items.length||items.some(x=>!Number.isInteger(x.sets)||x.sets<1||x.sets>20)){c.notify('Choisis de 1 à 20 séries par exercice.');return}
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
