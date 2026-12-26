'use strict';
const muscleNames = {
  "upper": "Pectoraux supérieurs",
  "pec": "Pectoraux moyens et inférieurs",
  "ant": "Deltoïdes antérieurs",
  "side": "Deltoïdes latéraux",
  "rear": "Deltoïdes postérieurs",
  "bi": "Biceps",
  "tri": "Triceps",
  "fore": "Avant-bras",
  "abs": "Abdominaux",
  "obl": "Obliques",
  "trap": "Trapèzes",
  "lat": "Grands dorsaux",
  "mid": "Milieu du dos",
  "lumbar": "Lombaires",
  "glute": "Fessiers",
  "quad": "Quadriceps",
  "ham": "Ischio-jambiers",
  "add": "Adducteurs",
  "calf": "Mollets"
};
// Estimated contribution per completed set. Omitted muscles contribute zero.
const officialMuscles = {
  lat_neutral: {"lat":1,"bi":0.5,"mid":0.25},
  row_chest: {"mid":1,"lat":0.75,"rear":0.5,"bi":0.5},
  row_cable: {"mid":1,"lat":0.75,"bi":0.5,"rear":0.25},
  pullover: {"lat":1,"tri":0.25,"abs":0.25},
  lat_single: {"lat":1,"bi":0.5,"mid":0.25},
  tractions_en_pronation: {"lat":1,"bi":0.5,"mid":0.5,"fore":0.25},
  tractions_en_prise_neutre: {"lat":1,"bi":0.75,"mid":0.25,"fore":0.5},
  tractions_assistees_a_la_machine: {"lat":1,"bi":0.5,"mid":0.25},
  tirage_vertical_prise_large_en_pronation: {"lat":1,"bi":0.5,"mid":0.25},
  tirage_vertical_en_supination: {"lat":1,"bi":0.75,"mid":0.25},
  rowing_a_un_bras_avec_haltere: {"lat":1,"mid":0.75,"bi":0.5,"rear":0.25},
  rowing_buste_penche_a_la_barre: {"mid":1,"lat":0.75,"bi":0.5,"rear":0.5,"lumbar":0.5},
  rowing_a_la_t_bar: {"mid":1,"lat":0.75,"bi":0.5,"rear":0.5,"lumbar":0.25},
  rowing_inverse_au_poids_du_corps: {"mid":1,"lat":0.5,"bi":0.5,"rear":0.5,"abs":0.25},
  preacher: {"bi":1,"fore":0.25},
  hammer: {"bi":1,"fore":0.75},
  curl_low: {"bi":1,"fore":0.25},
  curl_a_la_barre_droite: {"bi":1,"fore":0.5},
  curl_a_la_barre_ez_debout: {"bi":1,"fore":0.5},
  curl_alterne_aux_halteres: {"bi":1,"fore":0.5},
  curl_incline_aux_halteres: {"bi":1,"fore":0.25},
  curl_marteau_aux_halteres: {"bi":1,"fore":0.75},
  curl_concentre_assis: {"bi":1,"fore":0.25},
  curl_a_un_bras_au_pupitre_avec_haltere: {"bi":1,"fore":0.25},
  curl_bayesien_a_la_poulie_derriere_le_corps: {"bi":1,"fore":0.25},
  smith: {"upper":1,"ant":0.75,"tri":0.5},
  chest: {"pec":1,"tri":0.5,"ant":0.5},
  lowhigh: {"upper":1,"ant":0.5,"pec":0.25},
  pecdeck: {"pec":1,"upper":0.25,"ant":0.25},
  developpe_couche_a_la_barre: {"pec":1,"tri":0.5,"ant":0.5},
  developpe_couche_aux_halteres: {"pec":1,"tri":0.5,"ant":0.5},
  developpe_incline_a_la_barre: {"upper":1,"ant":0.75,"tri":0.5},
  developpe_incline_aux_halteres: {"upper":1,"ant":0.75,"tri":0.5},
  developpe_decline_a_la_barre: {"pec":1,"tri":0.5,"ant":0.25},
  developpe_couche_a_la_smith_machine: {"pec":1,"tri":0.5,"ant":0.5},
  developpe_incline_a_la_machine_convergente: {"upper":1,"ant":0.5,"tri":0.5},
  ecartes_couches_aux_halteres: {"pec":1,"upper":0.25,"ant":0.25},
  ecartes_a_la_poulie_vis_a_vis_de_haut_en_bas: {"pec":1,"ant":0.25},
  pompes_classiques: {"pec":1,"tri":0.5,"ant":0.5,"abs":0.25},
  pompes_pieds_sureleves: {"upper":1,"ant":0.75,"tri":0.5,"abs":0.25},
  dips_aux_barres_paralleles_buste_penche: {"pec":1,"tri":0.75,"ant":0.5},
  developpe_couche_a_la_machine_convergente: {"pec":1,"tri":0.5,"ant":0.5},
  pushdown: {"tri":1},
  overhead: {"tri":1},
  skull: {"tri":1},
  extension_a_la_corde_poulie_haute: {"tri":1},
  extension_a_un_bras_poulie_haute: {"tri":1},
  extension_au_dessus_de_la_tete_avec_un_haltere_a_deux_mains: {"tri":1},
  extension_couchee_aux_halteres: {"tri":1},
  kickback_a_un_bras_avec_haltere: {"tri":1,"rear":0.25},
  developpe_couche_prise_serree_a_la_barre: {"tri":1,"pec":0.75,"ant":0.5},
  dips_a_la_machine_assise: {"tri":1,"pec":0.5,"ant":0.25},
  pompes_diamant: {"tri":1,"pec":0.5,"ant":0.5,"abs":0.25},
  lateral_cable: {"side":1,"trap":0.25},
  lateral_machine: {"side":1,"trap":0.25},
  reverse: {"rear":1,"mid":0.5},
  facepull: {"rear":1,"mid":0.75,"trap":0.5,"bi":0.25},
  developpe_militaire_debout_a_la_barre: {"ant":1,"side":0.75,"tri":0.75,"trap":0.25,"abs":0.25},
  developpe_epaules_assis_aux_halteres: {"ant":1,"side":0.75,"tri":0.5},
  developpe_epaules_a_la_machine: {"ant":1,"side":0.5,"tri":0.5},
  developpe_arnold: {"ant":1,"side":0.75,"tri":0.5},
  elevations_laterales_aux_halteres: {"side":1,"trap":0.5},
  elevations_frontales_aux_halteres: {"ant":1,"upper":0.25},
  oiseau_aux_halteres_sur_banc_incline: {"rear":1,"mid":0.5},
  oiseau_a_la_poulie_vis_a_vis: {"rear":1,"mid":0.5},
  shrugs_aux_halteres: {"trap":1,"fore":0.5},
  crunch: {"abs":1,"obl":0.25},
  pallof: {"obl":1,"abs":0.75},
  crunch_au_sol: {"abs":1,"obl":0.25},
  crunch_a_la_machine: {"abs":1},
  crunch_inverse: {"abs":1,"obl":0.25},
  releves_de_genoux_a_la_chaise_romaine: {"abs":1,"obl":0.25},
  releves_de_jambes_suspendu_a_la_barre: {"abs":1,"obl":0.5,"fore":0.5},
  roue_abdominale: {"abs":1,"obl":0.5,"lat":0.5},
  crunch_velo: {"obl":1,"abs":0.75},
  rotations_du_buste_a_la_poulie_woodchopper: {"obl":1,"abs":0.5},
  squat: {"quad":1,"glute":0.75,"add":0.5,"lumbar":0.25},
  leg_press: {"quad":1,"glute":0.5,"add":0.25},
  leg_curl: {"ham":1,"calf":0.25},
  leg_extension: {"quad":1},
  squat_avant_a_la_barre: {"quad":1,"glute":0.5,"add":0.5,"abs":0.5,"lumbar":0.25},
  goblet_squat_avec_haltere: {"quad":1,"glute":0.5,"add":0.5,"abs":0.25},
  hack_squat_a_la_machine: {"quad":1,"glute":0.5,"add":0.25},
  squat_a_la_smith_machine: {"quad":1,"glute":0.75,"add":0.5},
  fentes_bulgares_aux_halteres: {"quad":1,"glute":0.75,"add":0.5},
  fentes_marchees_aux_halteres: {"quad":1,"glute":0.75,"add":0.5,"calf":0.25},
  fentes_arriere_aux_halteres: {"glute":1,"quad":0.75,"add":0.5},
  presse_a_cuisses_a_une_jambe: {"quad":1,"glute":0.5,"add":0.25},
  souleve_de_terre_roumain_a_la_barre: {"ham":1,"glute":0.75,"lumbar":0.5,"fore":0.25},
  hip_thrust_a_la_barre: {"glute":1,"ham":0.25,"quad":0.25},
  hip_thrust_a_la_machine: {"glute":1,"ham":0.25},
  abduction_de_hanches_a_la_machine: {"glute":1},
  adduction_de_hanches_a_la_machine: {"add":1},
  mollets_debout_a_la_machine: {"calf":1},
  mollets_assis_a_la_machine: {"calf":1},
  planche: {"abs":1,"obl":0.5,"ant":0.25,"lumbar":0.25},
  planche_laterale: {"obl":1,"abs":0.5,"glute":0.25},
  hollow_body: {"abs":1,"obl":0.25},
  dead_bug: {"abs":1,"obl":0.5},
  bird_dog: {"lumbar":1,"abs":0.5,"glute":0.5},
  mountain_climbers: {"abs":1,"obl":0.25,"quad":0.25,"ant":0.25},
  superman: {"lumbar":1,"glute":0.5,"mid":0.25},
  chaise_murale: {"quad":1,"glute":0.5},
  rameur: {"quad":1,"lat":0.75,"mid":0.75,"glute":0.5,"bi":0.25},
  skierg: {"lat":1,"tri":0.5,"abs":0.5,"mid":0.25},
  tapis_de_course: {"quad":1,"ham":0.5,"calf":0.5,"glute":0.5},
  velo_elliptique: {"quad":1,"glute":0.5,"ham":0.25},
  assault_bike: {"quad":1,"glute":0.5,"ant":0.25,"tri":0.25},
  velo_appartement: {"quad":1,"glute":0.5,"calf":0.25},
  corde_a_sauter: {"calf":1,"quad":0.25,"fore":0.25},
  battle_rope: {"ant":1,"side":0.5,"abs":0.5,"fore":0.5},
  burpees: {"quad":1,"pec":0.5,"abs":0.5,"tri":0.25},
  kettlebell_swing: {"glute":1,"ham":1,"lumbar":0.5,"abs":0.25},
  thruster: {"quad":1,"ant":1,"glute":0.5,"tri":0.5},
  wall_ball: {"quad":1,"ant":0.5,"glute":0.5},
  box_jump: {"quad":1,"glute":0.5,"calf":0.5},
  wall_walk: {"ant":1,"tri":0.5,"abs":0.5},
  montee_de_corde: {"lat":1,"bi":1,"fore":1,"abs":0.25},
  farmers_carry: {"fore":1,"trap":1,"abs":0.5},
  sled_push: {"quad":1,"glute":1,"calf":0.5},
  sled_pull: {"lat":1,"mid":0.75,"bi":0.5,"ham":0.5},
  squat_au_poids_du_corps: {"quad":1,"glute":0.75,"add":0.25,"abs":0.25},
  fentes_avant_au_poids_du_corps: {"quad":1,"glute":0.75,"add":0.25},
  fentes_arriere_au_poids_du_corps: {"glute":1,"quad":0.75,"add":0.25},
  montees_sur_banc: {"quad":1,"glute":0.75},
  pont_fessier: {"glute":1,"ham":0.5},
  pont_fessier_une_jambe: {"glute":1,"ham":0.5},
  souleve_de_terre_roumain_aux_halteres: {"ham":1,"glute":0.75,"lumbar":0.5,"fore":0.25},
  souleve_de_terre_une_jambe: {"ham":1,"glute":0.75,"lumbar":0.25},
  nordic_genoux_cales: {"ham":1,"glute":0.25},
  hip_thrust_avec_haltere: {"glute":1,"ham":0.25,"quad":0.25},
  squat_sumo_avec_haltere: {"quad":0.75,"glute":1,"add":0.75},
  mollets_debout_sur_une_marche: {"calf":1},
  pompes_mains_surelevees: {"pec":1,"tri":0.5,"ant":0.5,"abs":0.25},
  pompes_sur_les_genoux: {"pec":1,"tri":0.5,"ant":0.5},
  pompes_piquees: {"ant":1,"side":0.5,"tri":0.5,"upper":0.25},
  dips_sur_chaise: {"tri":1,"ant":0.5,"pec":0.25},
  rowing_aux_halteres_buste_penche: {"mid":1,"lat":0.75,"rear":0.5,"bi":0.5},
  rowing_serviette: {"mid":1,"lat":0.5,"rear":0.5,"bi":0.5},
  elevations_en_y_allonge: {"rear":1,"trap":0.75,"mid":0.5}
};
function validMuscles(profile) {
  return profile && typeof profile === 'object' && Object.values(profile).includes(1) &&
    Object.entries(profile).every(([id,w])=>Object.hasOwn(muscleNames,id) && [0.25,0.5,0.75,1].includes(w));
}
function validateCatalogue(catalogue) {
  const missing = Object.keys(catalogue).filter(id=>!validMuscles(officialMuscles[id]));
  if (missing.length) throw Error('Associations musculaires manquantes : '+missing.join(', '));
}
function customMuscles(exercise) {
  if (validMuscles(exercise?.muscles)) return exercise.muscles;
  const inferred = {Biceps:'bi',Triceps:'tri',Abdos:'abs'}[exercise?.group];
  return inferred ? {[inferred]:1} : null;
}
function muscleTotals(sessions, customs, end, days) {
  const first = new Date(end+'T12:00:00Z');
  first.setUTCDate(first.getUTCDate()-days+1);
  const start = first.toISOString().slice(0,10);
  const result = Object.fromEntries(Object.keys(muscleNames).map(id=>[id,{primary:0,secondary:0,total:0,last:'',exercises:new Map()}]));
  const custom = new Map(customs.map(e=>[e.id,e]));
  for (const session of sessions) {
    if (session.kind!=='program' || !session.date || session.date<start || session.date>end) continue;
    for (const e of session.exercises||[]) {
      const sets=Array.isArray(e.sets)?e.sets.filter(s=>Number(s?.reps)>0).length:0;
      if (!sets) continue;
      const profile=custom.has(e.id)?customMuscles(custom.get(e.id)):officialMuscles[e.id];
      for (const [id,w] of Object.entries(profile||{})) {
        const row=result[id];
        row[w===1?'primary':'secondary']+=sets;
        row.total+=sets*w;
        if(session.date>row.last) row.last=session.date;
        row.exercises.set(e.id,(row.exercises.get(e.id)||0)+sets*w);
      }
    }
  }
  return result;
}
function muscleLevel(total) {
  return total===0?0:total<2?1:total<4?2:total<8?3:total<12?4:5;
}
