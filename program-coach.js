'use strict';
// Coach STING : construit un programme de musculation complet à partir des réponses de l'utilisateur.
// Principes : volume hebdomadaire par muscle (séries effectives, d'après muscle-data.js), muscles prioritaires
// travaillés plus souvent, plus tôt et plus longtemps, choix d'exercices variés (graine aléatoire), respect du
// matériel, du niveau, des zones sensibles et du temps disponible.
(function(root){
  // ---------- Exercices utilisables : [famille, polyarticulaire, niveau 1-3, zones sollicitées, besoin particulier]
  // Familles : deux exercices de la même famille ne vont pas dans la même séance.
  const META={
    lat_neutral:['pullV',1,1,''],row_chest:['pullH',1,1,''],row_cable:['pullH',1,1,''],pullover:['pullover',0,1,'sh'],lat_single:['pullVu',0,2,''],
    tractions_en_pronation:['pullV',1,3,'sh','bar'],tractions_en_prise_neutre:['pullV',1,3,'','bar'],tractions_assistees_a_la_machine:['pullV',1,1,''],
    tirage_vertical_prise_large_en_pronation:['pullV',1,1,'sh'],tirage_vertical_en_supination:['pullV',1,1,'wr'],rowing_a_un_bras_avec_haltere:['pullHu',1,1,''],
    rowing_buste_penche_a_la_barre:['pullH',1,3,'lb'],rowing_a_la_t_bar:['pullH',1,2,'lb'],rowing_inverse_au_poids_du_corps:['pullH',1,2,'','low'],
    rowing_aux_halteres_buste_penche:['pullH',1,2,'lb'],rowing_serviette:['pullH',1,1,''],superman:['lumbar',0,1,'lb'],
    preacher:['curlP',0,1,''],hammer:['curlH',0,1,''],curl_low:['curl',0,1,''],curl_a_la_barre_droite:['curl',0,2,'wr'],curl_a_la_barre_ez_debout:['curl',0,1,''],
    curl_alterne_aux_halteres:['curl',0,1,''],curl_incline_aux_halteres:['curlS',0,2,''],curl_marteau_aux_halteres:['curlH',0,1,''],curl_concentre_assis:['curlP',0,1,''],
    curl_a_un_bras_au_pupitre_avec_haltere:['curlP',0,2,''],curl_bayesien_a_la_poulie_derriere_le_corps:['curlS',0,2,''],
    smith:['pushInc',1,1,'sh'],chest:['pushH',1,1,''],lowhigh:['flyU',0,1,''],pecdeck:['fly',0,1,''],developpe_couche_a_la_barre:['pushH',1,2,'sh wr'],
    developpe_couche_aux_halteres:['pushH',1,1,'sh'],developpe_incline_a_la_barre:['pushInc',1,2,'sh wr'],developpe_incline_aux_halteres:['pushInc',1,1,'sh'],
    developpe_decline_a_la_barre:['pushDec',1,2,'wr'],developpe_couche_a_la_smith_machine:['pushH',1,1,'sh'],developpe_incline_a_la_machine_convergente:['pushInc',1,1,''],
    ecartes_couches_aux_halteres:['fly',0,1,'sh'],ecartes_a_la_poulie_vis_a_vis_de_haut_en_bas:['fly',0,1,''],pompes_classiques:['pushH',1,2,'wr'],
    pompes_pieds_sureleves:['pushInc',1,3,'wr sh'],dips_aux_barres_paralleles_buste_penche:['dips',1,3,'sh','dip'],developpe_couche_a_la_machine_convergente:['pushH',1,1,''],
    pompes_mains_surelevees:['pushH',1,1,'wr'],pompes_sur_les_genoux:['pushH',1,1,'wr'],
    pushdown:['triP',0,1,''],overhead:['triO',0,1,'sh'],skull:['triL',0,2,'wr'],extension_a_la_corde_poulie_haute:['triP',0,1,''],extension_a_un_bras_poulie_haute:['triP',0,1,''],
    extension_au_dessus_de_la_tete_avec_un_haltere_a_deux_mains:['triO',0,1,'sh'],extension_couchee_aux_halteres:['triL',0,1,''],kickback_a_un_bras_avec_haltere:['triK',0,1,''],
    developpe_couche_prise_serree_a_la_barre:['pushClose',1,2,'wr'],dips_a_la_machine_assise:['dipsM',0,1,'sh'],pompes_diamant:['pushClose',1,2,'wr'],dips_sur_chaise:['dipsB',0,1,'sh'],
    lateral_cable:['lateral',0,1,''],lateral_machine:['lateral',0,1,''],elevations_laterales_aux_halteres:['lateral',0,1,''],reverse:['rear',0,1,''],facepull:['rear',0,1,''],
    oiseau_aux_halteres_sur_banc_incline:['rear',0,1,''],oiseau_a_la_poulie_vis_a_vis:['rear',0,1,''],elevations_en_y_allonge:['rear',0,1,''],
    developpe_militaire_debout_a_la_barre:['pushV',1,3,'sh lb'],developpe_epaules_assis_aux_halteres:['pushV',1,1,'sh'],developpe_epaules_a_la_machine:['pushV',1,1,'sh'],
    developpe_arnold:['pushV',1,2,'sh'],pompes_piquees:['pushV',1,2,'sh wr'],shrugs_aux_halteres:['shrug',0,1,''],
    crunch:['coreF',0,1,''],pallof:['coreR',0,1,''],crunch_au_sol:['coreF',0,1,''],crunch_a_la_machine:['coreF',0,1,''],crunch_inverse:['coreL',0,1,'lb'],
    releves_de_genoux_a_la_chaise_romaine:['coreL',0,2,'','roman'],releves_de_jambes_suspendu_a_la_barre:['coreL',0,3,'sh','bar'],roue_abdominale:['coreA',0,3,'lb sh'],
    crunch_velo:['coreO',0,1,''],rotations_du_buste_a_la_poulie_woodchopper:['coreR',0,1,''],planche:['coreA',0,1,''],planche_laterale:['coreO',0,1,'sh'],
    hollow_body:['coreA',0,2,'lb'],dead_bug:['coreA',0,1,''],bird_dog:['coreA',0,1,''],
    squat:['squat',1,3,'kn lb'],leg_press:['squat',1,1,'kn'],leg_curl:['hamCurl',0,1,''],leg_extension:['quadIso',0,1,'kn'],squat_avant_a_la_barre:['squat',1,3,'kn wr'],
    goblet_squat_avec_haltere:['squat',1,1,'kn'],hack_squat_a_la_machine:['squat',1,2,'kn'],squat_a_la_smith_machine:['squat',1,2,'kn'],fentes_bulgares_aux_halteres:['lunge',1,2,'kn'],
    fentes_marchees_aux_halteres:['lunge',1,2,'kn'],fentes_arriere_aux_halteres:['lunge',1,1,'kn'],presse_a_cuisses_a_une_jambe:['lungeM',1,1,'kn'],
    souleve_de_terre_roumain_a_la_barre:['hinge',1,2,'lb'],hip_thrust_a_la_barre:['glute',1,2,''],hip_thrust_a_la_machine:['glute',1,1,''],abduction_de_hanches_a_la_machine:['abd',0,1,''],
    adduction_de_hanches_a_la_machine:['add',0,1,''],mollets_debout_a_la_machine:['calf',0,1,''],mollets_assis_a_la_machine:['calfS',0,1,''],chaise_murale:['quadIso',0,1,'kn'],
    squat_au_poids_du_corps:['squat',1,1,'kn'],fentes_avant_au_poids_du_corps:['lunge',1,1,'kn'],fentes_arriere_au_poids_du_corps:['lunge',1,1,'kn'],montees_sur_banc:['lungeS',1,1,'kn'],
    pont_fessier:['glute',0,1,''],pont_fessier_une_jambe:['gluteU',0,2,''],souleve_de_terre_roumain_aux_halteres:['hinge',1,1,'lb'],souleve_de_terre_une_jambe:['hingeU',1,2,''],
    nordic_genoux_cales:['hamCurl',0,3,'kn'],hip_thrust_avec_haltere:['glute',1,1,''],squat_sumo_avec_haltere:['squatS',1,1,'kn'],mollets_debout_sur_une_marche:['calf',0,1,'']
  };
  const TIMED={planche:35,planche_laterale:30,hollow_body:30,chaise_murale:40};
  const CARDIO=[['rameur','Machine','lb'],['velo_appartement','Machine',''],['velo_elliptique','Machine',''],['assault_bike','Machine',''],['skierg','Machine','lb'],['tapis_de_course','Machine','kn'],
    ['corde_a_sauter','Accessoire','kn'],['burpees','Poids du corps','wr kn'],['mountain_climbers','Poids du corps','wr']];

  // ---------- Groupes musculaires suivis (une contribution = la plus forte parmi ses muscles fins)
  const GROUPS={pecs:['pec','upper'],dos:['lat','mid'],lat:['side'],rear:['rear'],bi:['bi'],tri:['tri'],quad:['quad'],ham:['ham'],glute:['glute'],calf:['calf'],core:['abs','obl']};
  const GNAME={pecs:'pecs',dos:'dos',lat:'épaules',rear:'épaules',bi:'biceps',tri:'triceps',quad:'quadriceps',ham:'ischios',glute:'fessiers',calf:'mollets',core:'abdos'};
  const GFACTOR={pecs:1,dos:1.1,lat:0.8,rear:0.6,bi:0.7,tri:0.7,quad:1,ham:0.8,glute:0.9,calf:0.6,core:0.6};
  const PRIORITY_GROUPS={pecs:['pecs'],dos:['dos'],epaules:['lat','rear'],bras:['bi','tri'],jambes:['quad','ham'],fessiers:['glute'],abdos:['core'],mollets:['calf']};
  const PRIORITY_LABEL={pecs:'Pectoraux',dos:'Dos',epaules:'Épaules',bras:'Bras',jambes:'Cuisses',fessiers:'Fessiers',abdos:'Abdos',mollets:'Mollets'};
  const BASE={beginner:9,intermediate:13,advanced:16};
  const GOALF={gain:1,recomp:0.9,strength:0.85,loss:0.8,fit:0.65};
  const PLACES={gym:{gear:['Barre','Haltères','Machine','Poulie','Smith machine','Poids du corps','Roue abdominale','Accessoire'],needs:['bar','dip','low','roman']},
    homedb:{gear:['Haltères','Poids du corps'],needs:['low']},home:{gear:['Poids du corps'],needs:['low']},street:{gear:['Poids du corps'],needs:['bar','dip','low']}};

  // ---------- Types de séance
  const TYPES={
    FB:{r:['squat|lunge|squatS|lungeM|lungeS','pushH|pushInc|pushV','pullV|pullH|pullHu','hinge|glute|hingeU|gluteU'],t:'Corps complet',i:'🔥',g:['quad','pecs','dos','glute','ham','lat','rear','bi','tri','core','calf']},
    UP:{r:['pushH|pushInc','pullV|pullVu','pullH|pullHu','pushV|lateral'],t:'Haut du corps',i:'💪',g:['pecs','dos','lat','rear','bi','tri']},
    LO:{r:['squat|squatS|lungeM','hinge|hingeU','glute|gluteU|lunge|lungeS'],t:'Bas du corps',i:'🦵',g:['quad','glute','ham','calf','core']},
    PU:{r:['pushH|pushInc|pushDec|dips','pushV','lateral'],t:'Poussée',i:'🏋️',g:['pecs','lat','tri']},
    PL:{r:['pullV|pullVu','pullH|pullHu','rear'],t:'Tirage',i:'🦾',g:['dos','rear','bi','core']},
    LG:{r:['squat|squatS','hinge|hingeU','lunge|lungeS|lungeM'],t:'Jambes',i:'🦵',g:['quad','ham','glute','calf']},
    QD:{r:['squat|squatS','lunge|lungeS|lungeM','quadIso'],t:'Cuisses',i:'🦵',g:['quad','glute','ham','calf']},
    GL:{r:['glute|gluteU','hinge|hingeU','lunge|lungeS|abd'],t:'Fessiers & ischios',i:'🍑',g:['glute','ham','quad','core']},
    AS:{r:['lateral','curl|curlH|curlS|curlP','triP|triO|triL|triK','rear'],t:'Bras & épaules',i:'💥',g:['lat','bi','tri','rear','core']},
    TO:{r:['pushH|pushInc','pullV|pullVu','pullH|pullHu'],t:'Torse & dos',i:'🛡️',g:['pecs','dos','rear','lat']}
  };
  const SPLITS={
    1:[['FB']],
    2:[['FB','FB'],['UP','LO']],
    3:[['FB','FB','FB'],['FB','UP','LO'],['PU','PL','LG'],['UP','LO','FB'],['QD','UP','GL'],['UP','LO','UP']],
    4:[['UP','LO','UP','LO'],['PU','PL','LG','FB'],['QD','UP','GL','UP'],['UP','LO','TO','AS'],['PU','PL','LO','UP']],
    5:[['UP','LO','FB','UP','LO'],['UP','LO','PU','PL','LG'],['QD','UP','GL','UP','LO'],['PU','PL','LG','UP','AS'],['TO','LO','AS','UP','LG']],
    6:[['UP','LO','UP','LO','FB','FB'],['PU','PL','LG','PU','PL','LG'],['PU','PL','QD','UP','GL','LO'],['PU','PL','LG','UP','AS','LO'],['UP','LO','PU','PL','GL','AS']]
  };

  function rng(seed){let a=(seed>>>0)||1;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

  function generate(q,ctx){
    const R=rng(q.seed||Date.now()),goal=GOALF[q.goal]?q.goal:'gain',level=BASE[q.level]?q.level:'beginner';
    const place=PLACES[q.place]||PLACES.gym,zones=q.zones||[],days=(q.days||[]).slice().sort((a,b)=>(a||7)-(b||7));
    const n=Math.max(1,Math.min(6,days.length||3)),minutes=q.minutes||60,prio=(q.priorities||[]).filter(k=>PRIORITY_GROUPS[k]).slice(0,3);
    const prioG=new Set(prio.flatMap(k=>PRIORITY_GROUPS[k]));
    const ANT={pecs:'dos',dos:'pecs',quad:'ham',glute:'ham',lat:'rear'},protG=new Set([...prioG].map(g=>ANT[g]).filter(g=>g&&!prioG.has(g)));
    const lvlMax=level==='beginner'?1:level==='intermediate'?2:3;

    // Contribution d'un exercice à chaque groupe
    const contrib=id=>{const m=ctx.muscles[id]||{},o={};for(const [g,ms] of Object.entries(GROUPS)){const v=Math.max(0,...ms.map(x=>m[x]||0));if(v)o[g]=v}return o};
    const mainGroup=id=>{const c=contrib(id);let best=null;for(const g in c)if(!best||c[g]>c[best])best=g;return best};
    const img=id=>!ctx.hasImage||ctx.hasImage(id);
    const ok=id=>{const m=META[id];if(!m||!ctx.groupOf[id]||!img(id))return false;const gear=ctx.gearOf(id);if(!place.gear.includes(gear))return false;
      if(m[4]&&!place.needs.includes(m[4]))return false;if(m[3]&&m[3].split(' ').some(z=>zones.includes(z)))return false;
      if(m[2]>lvlMax+1)return false;return true};
    const pool=Object.keys(META).filter(ok);

    // Volume visé par groupe (séries effectives par semaine)
    const target={};for(const g in GROUPS){let v=BASE[level]*GFACTOR[g]*GOALF[goal];if(prioG.has(g))v=level==='beginner'?Math.max(v*1.3,v+3):Math.max(v*1.45,v+4);target[g]=v}
    // Groupes sans aucun exercice disponible : ignorés
    for(const g in target)if(!pool.some(id=>mainGroup(id)===g))target[g]=0;

    // Temps : séries possibles par séance
    const spm={strength:3.3,gain:2.7,recomp:2.4,loss:2.2,fit:2.5}[goal]+(level==='beginner'?0.2:0);
    const perSession=Math.max(minutes<=30?7:9,Math.min(30,Math.round((minutes-8)/spm)));
    const maxEx=(minutes<=35?4:minutes<=45?6:minutes<=60?7:minutes<=75?8:9)+(['loss','recomp','fit'].includes(goal)&&minutes>35?1:0);

    // Choix de la répartition : celle qui fait revenir le plus souvent les muscles prioritaires
    const has=k=>prio.includes(k);
    const homeLike=q.place==='home'||q.place==='street';
    const allowed=s=>!(homeLike&&s.some(t=>['PU','PL','AS','TO'].includes(t)))&&!(s.some(t=>t==='QD'||t==='GL')&&!(has('jambes')||has('fessiers')))&&!(s.includes('AS')&&!(has('bras')||has('epaules')))&&!(s.includes('TO')&&!(has('pecs')||has('dos')));
    const cands=(level==='beginner'&&n<=3?SPLITS[n].filter(s=>s.every(t=>t==='FB')):SPLITS[n]).filter(allowed);
    const score=s=>{let sc=R()*0.8;const freq=g=>s.filter(t=>TYPES[t].g.includes(g)).length;
      for(const g of prioG)sc+=Math.min(freq(g),3)*2.2+(s.some(t=>TYPES[t].g[0]===g||TYPES[t].g[1]===g)?1:0);
      for(const g of ['pecs','dos','quad','glute','ham'])if(target[g]>0&&!freq(g))sc-=8;
      for(const g of ['pecs','dos','quad','glute','ham'])if(freq(g)>=2)sc+=0.6;
      if(level==='beginner'&&s.every(t=>t==='FB'))sc+=1.5;
      if(goal==='strength'&&s.some(t=>t==='AS'))sc-=1.5;
      return sc};
    const split=(cands.length?cands:SPLITS[n]).map(s=>({s,v:score(s)})).sort((a,b)=>b.v-a.v)[0].s;

    const freq={};for(const g in GROUPS)freq[g]=split.filter(t=>TYPES[t].g.includes(g)).length;
    // Si le temps ne suffit pas, on réduit d'abord les muscles non prioritaires
    const weekBudget=perSession*n,need=Object.values(target).reduce((a,b)=>a+b,0)*0.8;
    if(need>weekBudget){const k=Math.max(0.5,weekBudget/need);for(const g in target)if(!prioG.has(g))target[g]*=k}
    // Équilibre des antagonistes : pas de pecs sans dos, pas de quadriceps sans ischios
    const bal=(a,b,r)=>{if(target[a]>0&&target[b]>0)target[a]=Math.max(target[a],target[b]*r)};
    bal('dos','pecs',0.8);bal('pecs','dos',0.6);bal('ham','quad',0.6);bal('rear','lat',0.6);bal('quad','glute',0.5);

    const usedWeek=new Map(),famWeek=new Map(),sessions=[];
    const counts={};split.forEach(t=>counts[t]=(counts[t]||0)+1);const seen={};
    const weekDone={};const sessPrio=g=>(weekDone[g]||0)>=target[g]*1.3;
    const BIG=new Set(['pecs','dos','quad','glute','ham']),SMALLCAP={calf:5,core:5,rear:5,lat:6,bi:6,tri:6};
    for(const type of split){
      const T=TYPES[type];seen[type]=(seen[type]||0)+1;
      const groups=T.g.filter(g=>target[g]>0);
      const deficit={};for(const g of groups)deficit[g]=Math.min(target[g]/Math.max(1,freq[g]),(SMALLCAP[g]||99)*(prioG.has(g)?1.7:1));
      // Budget de la séance : on réduit d'abord les muscles non prioritaires
      {const tot=Object.values(deficit).reduce((a,b)=>a+b,0);if(tot>perSession*1.05){const pr=groups.filter(g=>prioG.has(g)||protG.has(g)).reduce((a,g)=>a+deficit[g],0),room=Math.max(perSession*0.45,perSession-pr),rest=tot-pr;
        for(const g of groups)if(!prioG.has(g))deficit[g]*=protG.has(g)?Math.max(0.85,Math.min(1,room/Math.max(1,rest))):Math.max(BIG.has(g)?0.65:0.45,Math.min(1,room/Math.max(1,rest)))}}
      const items=[],famSession=new Set();let sets=0;
      const score=(id,g,firstOfGroup)=>{const m=META[id];let v=R()*2.2;
        if(firstOfGroup&&m[1])v+=2;if(!firstOfGroup&&!m[1])v+=0.6;
        if(usedWeek.has(id))v-=2.5;if((famWeek.get(g)||new Set()).has(m[0]))v-=1.1;
        if(m[2]>lvlMax)v-=1.5;if(level==='beginner'&&m[2]===1)v+=0.8;if(level==='advanced'&&m[2]>=2)v+=0.6;
        if(goal==='strength'&&m[1])v+=0.8;
        const gear=ctx.gearOf(id);if(level==='beginner'&&(gear==='Machine'||gear==='Poulie'))v+=0.5;
        if(gear==='Poids du corps'&&q.place==='gym'&&!/^(pullV|dips|core)/.test(m[0]))v-=3.5;if(q.place==='gym'&&m[0]==='squatS')v-=0.8;if(gear==='Poids du corps'&&level!=='beginner'&&m[2]===1&&!/^core/.test(m[0]))v-=1.5;if(gear==='Poids du corps'&&q.place==='homedb'&&!/^(pullV|dips|core|pushV|rear)/.test(m[0])&&m[1])v-=1.2;
        const c=contrib(id);for(const h in c)if(h!==g&&deficit[h]>0)v+=0.25*c[h];
        return v};
      const add=(id,base)=>{const m=META[id],c=contrib(id),g=mainGroup(id),comp=!!m[1],firstOfGroup=!items.some(it=>it.g===g),pr=prioG.has(g);
        let k=comp?(goal==='strength'&&!items.some(it=>it.comp)&&minutes>35?4:3):3;
        if(pr&&(deficit[g]||0)>k*1.2&&minutes>45)k++;if(minutes<=30)k=Math.min(k,comp?3:2);
        if(!comp&&!pr)k=Math.min(k,3);
        const need=Math.ceil(Math.max(0,deficit[g]||0)/(c[g]||1));k=Math.max(2,Math.min(k,Math.max(2,need),4));
        if(base&&minutes>30)k=Math.max(k,3);
        if(goal==='fit')k=Math.min(k,3);
        k=Math.min(k,Math.max(2,perSession-sets));
        items.push({id,g,comp,sets:k,prio:pr});famSession.add(m[0]);
        for(const h in c){if(deficit[h]!==undefined)deficit[h]-=c[h]*k;weekDone[h]=(weekDone[h]||0)+c[h]*k}
        sets+=k;usedWeek.set(id,(usedWeek.get(id)||0)+1);if(!famWeek.has(g))famWeek.set(g,new Set());famWeek.get(g).add(m[0])};
      // 1. Les mouvements de base du type de séance (ex. un hip thrust dans une séance fessiers)
      for(const req of T.r||[]){if(sets>=perSession||items.length>=maxEx)break;const fams=req.split('|');
        const cs=pool.filter(id=>fams.includes(META[id][0])&&!famSession.has(META[id][0])&&!items.some(it=>it.id===id)&&groups.includes(mainGroup(id)));
        if(!cs.length)continue;const g0=mainGroup(cs[0]);
        // Mouvement de base d'un groupe déjà bien servi : on passe (sauf séance ciblée)
        const best=cs.map(id=>({id,v:score(id,mainGroup(id),!items.some(it=>it.g===mainGroup(id)))+(prioG.has(mainGroup(id))?1:0)})).sort((a,b)=>b.v-a.v)[0].id;
        if((deficit[mainGroup(best)]||0)<1.2&&!['QD','GL','AS'].includes(type))continue;
        add(best,true)}
      // 2. On complète muscle par muscle, les prioritaires d'abord
      let guard=0,refill=0;
      while(sets<perSession&&items.length<maxEx&&guard++<40){
        const w=g=>deficit[g]*(prioG.has(g)?1.6:protG.has(g)?1.35:BIG.has(g)?1.2:1);
        const open=groups.filter(g=>deficit[g]>=1.5).sort((a,b)=>w(b)-w(a));
        if(!open.length){if(sets<perSession*0.85&&refill++<3){for(const g of groups)if(pool.some(id=>mainGroup(id)===g&&!famSession.has(META[id][0])&&!items.some(it=>it.id===id)))deficit[g]=Math.max(deficit[g],0)+(prioG.has(g)?(sessPrio(g)?1.5:3):BIG.has(g)?2.5:1.5);continue}break}let picked=null;
        for(const g of open){
          const first=!items.some(it=>it.g===g);
          const nG=items.filter(it=>it.g===g),isoG=nG.filter(it=>!it.comp).length,lim=prioG.has(g)?3:2;
          const cs=nG.length>=lim?[]:pool.filter(id=>mainGroup(id)===g&&!famSession.has(META[id][0])&&!items.some(it=>it.id===id)&&(META[id][1]?nG.filter(it=>it.comp).length<2:isoG<(prioG.has(g)?2:1)));
          if(!cs.length){deficit[g]=0;continue}
          picked=cs.map(id=>({id,v:score(id,g,first)})).sort((a,b)=>b.v-a.v)[0].id;break}
        if(!picked){for(const g of open)deficit[g]=0;continue}add(picked)}
      // Ordre : polyarticulaires prioritaires, autres polyarticulaires, isolation prioritaire, autres isolations, gainage
      const rank=it=>it.g==='core'?(it.prio?30:40):it.prio?(it.comp?0:BIG.has(it.g)?5:15):(it.comp?10:20);
      items.sort((a,b)=>rank(a)-rank(b));
      // Prescription
      let firstComp=true;
      const out=items.map(it=>{
        const id=it.id,m=META[id],gear=ctx.gearOf(id),bw=gear==='Poids du corps',e={id,sets:it.sets};
        if(TIMED[id]){e.mode='time';e.secs=TIMED[id]+(level==='advanced'?15:level==='intermediate'?5:0);return e}
        if(bw)e.mode='bw';
        let reps;const notes0=[];
        if(goal==='strength')reps=it.comp?(firstComp?'4-6':'6-8'):'8-12';
        else if(goal==='gain')reps=it.comp?(firstComp&&it.prio?'6-8':'6-10'):'10-15';
        else if(goal==='recomp')reps=it.comp?'8-10':'12-15';
        else if(goal==='loss')reps=it.comp?'10-12':'12-15';
        else reps='10-12';
        if(bw&&it.comp){if(/^(pullV|dips|pushClose)/.test(m[0])){reps=level==='beginner'?'4-8':level==='intermediate'?'6-10':goal==='strength'?'4-6':'8-12';if(level==='advanced'&&m[0]!=='pushClose')notes0.push('Lesté si c’est trop facile')}
          else reps=level==='beginner'?'8-12':level==='intermediate'?'12-15':'15-20'}
        if(id==='nordic_genoux_cales')reps='4-6';
        if(m[0].startsWith('core'))reps=level==='beginner'?'10-12':'12-15';
        e.reps=reps;
        const notes=notes0;
        if(it.comp&&firstComp){if(goal==='strength')notes.push('Repos 2 à 3 min');firstComp=false}
        else if(it.comp)firstComp=false;
        if(it.prio&&!it.comp&&goal!=='strength')notes.push(pickNote(R,['Dernière série jusqu’à l’échec','Descente lente (3 s)','Pause 1 s en contraction']));
        if(it.prio&&it.comp&&goal!=='fit')notes.push('Garde 1 à 2 reps en réserve');
        if(['hingeU','gluteU','lunge','lungeS','lungeM','pullHu','pullVu'].includes(m[0]))notes.push('Par côté');
        if(id==='rowing_inverse_au_poids_du_corps'&&q.place!=='gym'&&q.place!=='street')notes.push('Sous une table solide');
        if(notes.length)e.note=notes.join(' · ');
        return e});
      // Supersets (perte de gras, forme ou séances courtes) : isolations antagonistes enchaînées
      if(goal==='loss'||goal==='recomp'||goal==='fit'||minutes<=45){
        const pairs=[['bi','tri'],['lat','rear'],['quad','ham'],['glute','calf'],['pecs','dos']];
        for(const [a,b] of pairs){
          const ia=out.findIndex((e,i)=>items[i].g===a&&!items[i].comp&&!e.link),ib=out.findIndex((e,i)=>items[i].g===b&&!items[i].comp&&!e.link&&!(i>0&&out[i-1].link));
          if(ia<0||ib<0)continue;
          const [x]=out.splice(ib,1),[xi]=items.splice(ib,1),pos=ia<ib?ia+1:ia;out.splice(pos,0,x);items.splice(pos,0,xi);
          const first=out[pos-1];if(first&&!first.link){first.link=true;first.sets=x.sets=Math.max(first.sets,x.sets)}
        }
      }
      // Fin de séance cardio pour la perte de gras
      if((goal==='loss'||goal==='recomp')&&minutes>=45){const c=CARDIO.filter(([id,g,z])=>ctx.groupOf[id]&&img(id)&&place.gear.includes(g)&&!(z&&z.split(' ').some(x=>zones.includes(x))));
        if(c.length){const [id]=c[Math.floor(R()*c.length)];const mach=ctx.gearOf(id)==='Machine',sec=mach?(goal==='loss'?720:480):({beginner:300,intermediate:420,advanced:540}[level]);out.push({id,sets:1,mode:'time',secs:sec,note:'Intervalles : 30 s rapide, 60 s calme'})}}
      // Titre
      const focus=items.find(it=>it.prio&&it.g!=='core');
      let title=T.t+(counts[type]>1?' '+'ABC'[seen[type]-1]:'');
      if(focus&&!['QD','GL','AS'].includes(type)&&T.g.length>2)title+=' · focus '+GNAME[focus.g];
      sessions.push({title,icon:T.i,type,exercises:out,sets:out.reduce((a,e)=>a+(e.mode==='time'&&e.secs>=300?0:e.sets),0)});
    }

    // Bilan hebdomadaire réel, pour expliquer le programme
    const done={};for(const g in GROUPS)done[g]=0;const hit={};
    for(const s of sessions){const touched=new Set();for(const e of s.exercises){if(e.secs>=300)continue;const c=contrib(e.id);for(const g in c){done[g]+=c[g]*e.sets;if(c[g]>=0.75)touched.add(g)}}for(const g of touched)hit[g]=(hit[g]||0)+1}
    const why=[];
    for(const k of prio){const gs=PRIORITY_GROUPS[k],v=Math.round(gs.reduce((a,g)=>a+done[g],0)),f=Math.max(...gs.map(g=>hit[g]||0));
      const firsts=sessions.filter(s=>{const e=s.exercises.find(x=>!(x.secs>=300));return e&&gs.includes(mainGroup(e.id))}).length;
      why.push(`${PRIORITY_LABEL[k]} en priorité : ${v} séries par semaine, travaillés ${f} fois${firsts>=Math.ceil(f/2)&&firsts?', en premier dans '+(firsts===sessions.length?'chaque séance':firsts+' séance'+(firsts>1?'s':'')):''}.`)}
    const others=Object.keys(GROUPS).filter(g=>!prioG.has(g)&&['pecs','dos','quad','glute','ham'].includes(g)&&target[g]>0).map(g=>Math.round(done[g]));
    if(others.length)why.push(`Autres grands muscles : ${Math.min(...others)} à ${Math.max(...others)} séries par semaine, pour rester équilibré.`);
    why.push(`${sessions.length} séance${sessions.length>1?'s':''} de ${minutes} min environ, ${new Set(sessions.flatMap(s=>s.exercises.map(e=>e.id))).size} exercices différents.`);
    if(zones.length)why.push('Exercices qui chargent tes zones sensibles écartés.');
    if(q.place==='home'&&!pool.some(id=>mainGroup(id)==='bi'))why.push('Sans matériel, les biceps travaillent pendant les tirages.');
    return {sessions,days,split,why,volume:done,perSession};
  }
  function pickNote(R,list){return list[Math.floor(R()*list.length)]}
  const api={generate,META,PRIORITY_LABEL,PRIORITY_GROUPS};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.StingCoach=api;
})(typeof window!=='undefined'?window:globalThis);
