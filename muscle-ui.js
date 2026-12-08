'use strict';
function associationFields(profile = {}) {
  const muscles=Object.entries(muscleNames);
  const primary=muscles.find(([id])=>profile[id]===1)?.[0];
  return '<div data-association><label class="field">Muscle principal<select data-primary><option value="">Choisir un muscle…</option>'+
    muscles.map(([id,label])=>`<option value="${id}" ${primary===id?'selected':''}>${label}</option>`).join('')+
    '</select></label><details><summary>Muscles secondaires</summary>'+
    muscles.map(([id,label])=>`<label>${label}<select data-secondary="${id}">${[[0,'Aucun'],[0.25,'Faible'],[0.5,'Modéré'],[0.75,'Fort']].map(([w,title])=>`<option value="${w}" ${profile[id]===w?'selected':''}>${title}</option>`).join('')}</select></label>`).join('')+'</details></div>';
}
document.addEventListener('change',({target})=>{
  if(!target.matches('[data-primary]'))return;
  for(const s of target.closest('[data-association]').querySelectorAll('[data-secondary]')) {
    s.disabled=s.dataset.secondary===target.value;
    if(s.disabled)s.value='0';
  }
});
function readAssociation(root) {
  const main=root.querySelector('[data-primary]').value;
  if(!main)return null;
  const profile={[main]:1};
  for(const s of root.querySelectorAll('[data-secondary]'))if(s.dataset.secondary!==main&&Number(s.value))profile[s.dataset.secondary]=Number(s.value);
  return profile;
}
function setupMuscleMap({sessions,customs,labels,today,save}) {
  const root=document.querySelector('#muscleMap');
  const repair=document.querySelector('#muscleRepair');
  const select=root.querySelector('select');
  const fmt=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2});
  const figures=root.querySelector('.map-figures');
  figures.innerHTML=muscleFigures;
  select.append(...Object.entries(muscleNames).map(([id,name])=>new Option(name,id)));
  let days=7,selected='',rows;
  function show() {
    select.value=selected;
    for(const path of figures.querySelectorAll('[data-region]')){
      const id=path.dataset.region;
      path.classList.toggle('chosen',selected===id);
      path.style.setProperty('--tone','var(--level'+muscleLevel(rows[id].total)+')');
    }
    const detail=root.querySelector('[data-detail]');
    detail.replaceChildren();
    if(!selected)return;
    const r=rows[selected];
    const title=document.createElement('h3');
    title.textContent=muscleNames[selected];
    detail.append(title);
    const counts=document.createElement('div');counts.className='map-counts';
    for(const [key,name] of [['primary','Principales'],['secondary','Secondaires'],['total','Pondérées']]){
      const cell=document.createElement('div'),num=document.createElement('strong'),label=document.createElement('small');
      num.textContent=fmt.format(r[key]);label.textContent=name;cell.append(num,label);counts.append(cell);
    }
    const last=document.createElement('p');last.className='muted small';
    last.textContent=r.last?'Dernière sollicitation le '+new Date(r.last+'T12:00:00').toLocaleDateString('fr-FR'):'Aucune série enregistrée sur cette période.';
    detail.append(counts,last);
    if(r.exercises.size){
      const list=document.createElement('ul'),names=labels();
      for(const [id,value] of [...r.exercises].sort((a,b)=>b[1]-a[1])){
        const item=document.createElement('li');item.textContent=names[id]+' · '+fmt.format(value)+' séries pondérées';list.append(item);
      }
      detail.append(list);
    }
  }
  function refresh(){
    rows=muscleTotals(sessions(),customs(),today(),days);
    for(const b of root.querySelectorAll('[data-days]'))b.setAttribute('aria-pressed',String(Number(b.dataset.days)===days));
    show();
    const previous=repair.querySelector('select')?.value;
    const list=customs();
    repair.hidden=!list.length;
    const picker=repair.querySelector('select');
    picker.replaceChildren(new Option('Choisir un exercice…',''),...list.map(e=>new Option(e.name+(customMuscles(e)?'':' · à compléter'),e.id)));
    picker.value=list.some(e=>e.id===previous)?previous:'';
    if(!picker.value)repair.querySelector('[data-edit-fields]').replaceChildren();
  }
  const picker=repair.querySelector('select');
  picker.onchange=()=>{
    const e=customs().find(e=>e.id===picker.value);
    repair.querySelector('[data-edit-fields]').innerHTML=e?associationFields(customMuscles(e)||{})+'<button type="button" class="btn sm" data-save-muscles>Enregistrer les muscles</button>':'';
    repair.querySelector('[data-primary]')?.dispatchEvent(new Event('change',{bubbles:true}));
  };
  repair.onclick=event=>{
    if(!event.target.closest('[data-save-muscles]'))return;
    const profile=readAssociation(repair);
    if(profile)save(picker.value,profile);
    else repair.querySelector('[data-primary]').focus();
  };
  root.onclick=event=>{
    const button=event.target.closest('[data-days]'),path=event.target.closest('[data-region]');
    if(button){days=Number(button.dataset.days);refresh()}
    if(path){selected=path.dataset.region;show()}
  };
  select.onchange=()=>{selected=select.value;show()};
  return refresh;
}
