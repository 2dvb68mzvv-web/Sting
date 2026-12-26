const movementData = {
  "lat_neutral": {
    "art": "96",
    "gear": "Poulie",
    "cue": "Ramène la poignée neutre vers le haut du torse.",
    "mistake": "Évite de basculer le buste en arrière."
  },
  "row_chest": {
    "art": "chest-supported-row",
    "gear": "Haltères",
    "cue": "Garde la poitrine en appui et tire les coudes vers l’arrière.",
    "mistake": "Évite de décoller le thorax du dossier."
  },
  "row_cable": {
    "art": "25",
    "gear": "Poulie",
    "cue": "Assis face à la poulie, tire la poignée vers le ventre.",
    "mistake": "Évite de balancer le buste pour lancer le tirage."
  },
  "pullover": {
    "art": "92",
    "gear": "Poulie",
    "cue": "Bras presque tendus, abaisse la barre vers les cuisses.",
    "mistake": "Évite de transformer le mouvement en extension des coudes."
  },
  "lat_single": {
    "art": "sting",
    "gear": "Poulie",
    "cue": "Tire la poignée haute vers le flanc avec un bras.",
    "mistake": "Évite de tourner les épaules vers la poignée."
  },
  "tractions_en_pronation": {
    "art": "87",
    "gear": "Poids du corps",
    "cue": "Mains en pronation, rapproche le haut du torse de la barre.",
    "mistake": "Évite de donner un coup de jambes."
  },
  "tractions_en_prise_neutre": {
    "art": "90",
    "gear": "Poids du corps",
    "cue": "Prends les poignées parallèles et descends les coudes vers le buste.",
    "mistake": "Évite de tendre le cou pour atteindre les poignées."
  },
  "tractions_assistees_a_la_machine": {
    "art": "assisted-pull-up",
    "gear": "Machine",
    "cue": "Installe les genoux sur le support et tire jusqu’en haut.",
    "mistake": "Évite de rebondir sur la plateforme."
  },
  "tirage_vertical_prise_large_en_pronation": {
    "art": "97",
    "gear": "Poulie",
    "cue": "Prends la barre large en pronation et tire devant la poitrine.",
    "mistake": "Évite de tirer derrière la nuque."
  },
  "tirage_vertical_en_supination": {
    "art": "93",
    "gear": "Poulie",
    "cue": "Paumes vers toi, dirige les coudes vers le bas.",
    "mistake": "Évite de casser les poignets sous la barre."
  },
  "rowing_a_un_bras_avec_haltere": {
    "art": "one-arm-dumbbell-row",
    "gear": "Haltères",
    "cue": "En appui sur le banc, ramène l’haltère vers la hanche.",
    "mistake": "Évite d’ouvrir le buste sur le côté."
  },
  "rowing_buste_penche_a_la_barre": {
    "art": "barbell-row",
    "gear": "Barre",
    "cue": "Incline le tronc aux hanches puis tire la barre vers le ventre.",
    "mistake": "Évite de redresser le buste à chaque répétition."
  },
  "rowing_a_la_t_bar": {
    "art": "29",
    "gear": "Barre",
    "cue": "Enjambe la T-bar et tire la poignée vers le bas du torse.",
    "mistake": "Évite de faire rebondir les disques."
  },
  "rowing_inverse_au_poids_du_corps": {
    "art": "86",
    "gear": "Poids du corps",
    "cue": "Sous la barre, garde le corps aligné et monte la poitrine.",
    "mistake": "Évite de laisser tomber le bassin."
  },
  "preacher": {
    "art": "236",
    "gear": "Machine",
    "cue": "Cale le bras sur le pupitre et fléchis le coude.",
    "mistake": "Évite de lever le coude du coussin."
  },
  "hammer": {
    "art": "216",
    "gear": "Poulie",
    "cue": "À la poulie basse, monte la corde en gardant les pouces vers le haut.",
    "mistake": "Évite de lever les épaules."
  },
  "curl_low": {
    "art": "212",
    "gear": "Poulie",
    "cue": "Face à la poulie basse, fléchis les coudes en gardant la poignée devant toi.",
    "mistake": "Évite de reculer le buste pour tirer."
  },
  "curl_a_la_barre_droite": {
    "art": "211",
    "gear": "Barre",
    "cue": "Monte la barre droite en gardant les poignets dans le prolongement des avant-bras.",
    "mistake": "Évite de pousser avec les hanches."
  },
  "curl_a_la_barre_ez_debout": {
    "art": "226",
    "gear": "Barre",
    "cue": "Saisis les parties obliques de la barre EZ et fléchis les coudes.",
    "mistake": "Évite de balancer la barre depuis les cuisses."
  },
  "curl_alterne_aux_halteres": {
    "art": "223",
    "gear": "Haltères",
    "cue": "Fléchis un coude à la fois et tourne progressivement la paume vers toi.",
    "mistake": "Évite de tourner le tronc à chaque alternance."
  },
  "curl_incline_aux_halteres": {
    "art": "214",
    "gear": "Haltères",
    "cue": "Dos sur le banc incliné, fléchis les coudes depuis les bras pendants.",
    "mistake": "Évite de projeter les coudes en avant."
  },
  "curl_marteau_aux_halteres": {
    "art": "227",
    "gear": "Haltères",
    "cue": "Monte les haltères en conservant les paumes face à face.",
    "mistake": "Évite de tourner les poignets en supination."
  },
  "curl_concentre_assis": {
    "art": "220",
    "gear": "Haltères",
    "cue": "Assis, cale le bras contre la cuisse et ramène l’haltère vers toi.",
    "mistake": "Évite de décoller le bras de son appui."
  },
  "curl_a_un_bras_au_pupitre_avec_haltere": {
    "art": "237",
    "gear": "Haltères",
    "cue": "Pose le haut du bras sur le pupitre et monte un haltère à la fois.",
    "mistake": "Évite de hausser l’épaule en fin de flexion."
  },
  "curl_bayesien_a_la_poulie_derriere_le_corps": {
    "art": "sting",
    "gear": "Poulie",
    "cue": "Dos à la poulie basse, garde le coude légèrement derrière le buste.",
    "mistake": "Évite de ramener tout le bras vers l’avant."
  },
  "smith": {
    "art": "81",
    "gear": "Smith machine",
    "cue": "Aligne le banc incliné sous les rails et descends la barre vers le haut du torse.",
    "mistake": "Évite de placer le banc si loin que les poignets se replient."
  },
  "chest": {
    "art": "66",
    "gear": "Machine",
    "cue": "Règle le siège pour placer les poignées à hauteur de poitrine et pousse.",
    "mistake": "Évite de décoller le dos du dossier."
  },
  "lowhigh": {
    "art": "sting",
    "gear": "Poulie",
    "cue": "Depuis les poulies basses, rapproche les mains devant le haut de la poitrine.",
    "mistake": "Évite de transformer l’écarté en développé."
  },
  "pecdeck": {
    "art": "pec-deck",
    "gear": "Machine",
    "cue": "Garde le dos en appui et rapproche les bras en arc de cercle.",
    "mistake": "Évite de hausser les épaules sur la fin."
  },
  "developpe_couche_a_la_barre": {
    "art": "42",
    "gear": "Barre",
    "cue": "Pieds en appui, descends la barre vers la poitrine puis repousse-la.",
    "mistake": "Évite de faire rebondir la barre sur le torse."
  },
  "developpe_couche_aux_halteres": {
    "art": "55",
    "gear": "Haltères",
    "cue": "Sur le banc plat, descends les haltères de part et d’autre de la poitrine.",
    "mistake": "Évite de les entrechoquer en haut."
  },
  "developpe_incline_a_la_barre": {
    "art": "43",
    "gear": "Barre",
    "cue": "Sur le banc incliné, descends la barre devant le haut du torse.",
    "mistake": "Évite de soulever les fessiers du banc."
  },
  "developpe_incline_aux_halteres": {
    "art": "61",
    "gear": "Haltères",
    "cue": "Sur le banc incliné, pousse les haltères au-dessus du haut de la poitrine.",
    "mistake": "Évite de perdre l’alignement poignet-coude."
  },
  "developpe_decline_a_la_barre": {
    "art": "51",
    "gear": "Barre",
    "cue": "Installe les jambes dans les appuis du banc décliné et pousse la barre.",
    "mistake": "Évite de décrocher la barre avant de stabiliser tes appuis."
  },
  "developpe_couche_a_la_smith_machine": {
    "art": "78",
    "gear": "Smith machine",
    "cue": "Centre le banc plat dans les rails puis règle les butées avant la série.",
    "mistake": "Évite de descendre la barre vers la gorge."
  },
  "developpe_incline_a_la_machine_convergente": {
    "art": "sting",
    "gear": "Machine",
    "cue": "Dos au dossier incliné, pousse vers le haut en suivant les bras convergents.",
    "mistake": "Évite de régler les poignées trop loin derrière les épaules."
  },
  "ecartes_couches_aux_halteres": {
    "art": "56",
    "gear": "Haltères",
    "cue": "Sur le banc, ouvre les bras avec une légère flexion des coudes et rapproche-les.",
    "mistake": "Évite de tendre puis plier les coudes à chaque répétition."
  },
  "ecartes_a_la_poulie_vis_a_vis_de_haut_en_bas": {
    "art": "48",
    "gear": "Poulie",
    "cue": "Depuis les poulies hautes, rassemble les mains vers le bas devant le buste.",
    "mistake": "Évite de balancer le torse pour finir."
  },
  "pompes_classiques": {
    "art": "77",
    "gear": "Poids du corps",
    "cue": "Aligne épaules, bassin et chevilles, puis rapproche la poitrine du sol.",
    "mistake": "Évite que les hanches s’affaissent."
  },
  "pompes_pieds_sureleves": {
    "art": "75",
    "gear": "Poids du corps",
    "cue": "Pose les pieds sur un support stable et descends le buste en bloc.",
    "mistake": "Évite de laisser la tête plonger avant la poitrine."
  },
  "dips_aux_barres_paralleles_buste_penche": {
    "art": "54",
    "gear": "Poids du corps",
    "cue": "Entre les barres, incline légèrement le buste en contrôlant la descente.",
    "mistake": "Évite de rebondir au point bas."
  },
  "developpe_couche_a_la_machine_convergente": {
    "art": "wg",
    "gear": "Machine",
    "cue": "Règle le siège à hauteur de poitrine et suis la trajectoire convergente des poignées.",
    "mistake": "Évite de décoller les épaules du dossier."
  },
  "pushdown": {
    "art": "205",
    "gear": "Poulie",
    "cue": "En prise sur la barre, garde les coudes près des flancs et pousse vers le bas.",
    "mistake": "Évite d’appuyer avec tout le poids du buste."
  },
  "overhead": {
    "art": "wg",
    "gear": "Poulie",
    "cue": "Dos à la poulie, tends les coudes depuis la corde derrière la tête.",
    "mistake": "Évite de cambrer le dos pour terminer."
  },
  "skull": {
    "art": "183",
    "gear": "Barre",
    "cue": "Allongé, fléchis les coudes pour rapprocher la barre du front puis remonte.",
    "mistake": "Évite de laisser la barre tomber vers le visage."
  },
  "extension_a_la_corde_poulie_haute": {
    "art": "206",
    "gear": "Poulie",
    "cue": "À la poulie haute, tends les coudes et sépare légèrement les extrémités de la corde.",
    "mistake": "Évite d’écarter les bras dès le départ."
  },
  "extension_a_un_bras_poulie_haute": {
    "art": "166",
    "gear": "Poulie",
    "cue": "Avec une poignée haute, tends un coude à la fois le long du corps.",
    "mistake": "Évite de tourner le buste vers la machine."
  },
  "extension_au_dessus_de_la_tete_avec_un_haltere_a_deux_mains": {
    "art": "192",
    "gear": "Haltères",
    "cue": "Tiens un haltère à deux mains au-dessus de la tête et fléchis les coudes.",
    "mistake": "Évite de compenser en creusant le bas du dos."
  },
  "extension_couchee_aux_halteres": {
    "art": "181",
    "gear": "Haltères",
    "cue": "Allongé, abaisse les haltères de chaque côté de la tête puis tends les coudes.",
    "mistake": "Évite de les ramener au-dessus du visage sans contrôle."
  },
  "kickback_a_un_bras_avec_haltere": {
    "art": "204",
    "gear": "Haltères",
    "cue": "Buste incliné, maintiens le bras près du flanc et tends le coude derrière toi.",
    "mistake": "Évite de lancer l’haltère depuis l’épaule."
  },
  "developpe_couche_prise_serree_a_la_barre": {
    "art": "49",
    "gear": "Barre",
    "cue": "Sur le banc, prends une prise resserrée confortable et repousse la barre.",
    "mistake": "Évite une prise si étroite que les poignets se cassent."
  },
  "dips_a_la_machine_assise": {
    "art": "wg",
    "gear": "Machine",
    "cue": "Assis, pousse les poignées vers le bas en étendant les coudes.",
    "mistake": "Évite de soulever le bassin du siège."
  },
  "pompes_diamant": {
    "art": "diamond-push-up",
    "gear": "Poids du corps",
    "cue": "Rapproche les mains sous la poitrine et descends le corps en bloc.",
    "mistake": "Évite d’écarter brusquement les coudes."
  },
  "lateral_cable": {
    "art": "wg",
    "gear": "Poulie",
    "cue": "Avec la poulie basse, lève le bras sur le côté en gardant le coude souple.",
    "mistake": "Évite de pencher le tronc pour lancer la poignée."
  },
  "lateral_machine": {
    "art": "machine-lateral-raise",
    "gear": "Machine",
    "cue": "Place les bras sous les coussins et écarte-les sur les côtés.",
    "mistake": "Évite de monter les épaules vers les oreilles."
  },
  "reverse": {
    "art": "reverse-pec-deck",
    "gear": "Machine",
    "cue": "Poitrine au dossier, ouvre les bras vers l’arrière à hauteur d’épaules.",
    "mistake": "Évite de reculer le buste pour finir."
  },
  "facepull": {
    "art": "face-pull",
    "gear": "Poulie",
    "cue": "Tire la corde vers le visage en séparant les mains.",
    "mistake": "Évite de tirer les poignets vers le ventre."
  },
  "developpe_militaire_debout_a_la_barre": {
    "art": "overhead-press",
    "gear": "Barre",
    "cue": "Debout, pousse la barre verticalement depuis les épaules.",
    "mistake": "Évite de donner une impulsion avec les genoux."
  },
  "developpe_epaules_assis_aux_halteres": {
    "art": "seated-dumbbell-press",
    "gear": "Haltères",
    "cue": "Assis, pousse les deux haltères depuis les épaules.",
    "mistake": "Évite une cambrure excessive sur la montée."
  },
  "developpe_epaules_a_la_machine": {
    "art": "machine-shoulder-press",
    "gear": "Machine",
    "cue": "Place les poignées au niveau des épaules et pousse vers le haut.",
    "mistake": "Évite de relever le menton pour passer sous les poignées."
  },
  "developpe_arnold": {
    "art": "arnold-press",
    "gear": "Haltères",
    "cue": "Démarre paumes vers toi puis tourne progressivement les bras en montant.",
    "mistake": "Évite de forcer la rotation depuis les seuls poignets."
  },
  "elevations_laterales_aux_halteres": {
    "art": "18",
    "gear": "Haltères",
    "cue": "Élève les haltères sur les côtés avec une légère flexion des coudes.",
    "mistake": "Évite l’élan des jambes."
  },
  "elevations_frontales_aux_halteres": {
    "art": "33",
    "gear": "Haltères",
    "cue": "Monte les haltères devant toi sans changer l’angle du buste.",
    "mistake": "Évite de partir en arrière quand les bras montent."
  },
  "oiseau_aux_halteres_sur_banc_incline": {
    "art": "ek",
    "gear": "Haltères",
    "cue": "Poitrine sur le banc incliné, écarte les haltères sur les côtés.",
    "mistake": "Évite de ramener les coudes vers les hanches comme au rowing."
  },
  "oiseau_a_la_poulie_vis_a_vis": {
    "art": "cable-rear-delt-fly",
    "gear": "Poulie",
    "cue": "Depuis les câbles opposés, ouvre les bras vers l’extérieur.",
    "mistake": "Évite de transformer l’ouverture en tirage coudes pliés."
  },
  "shrugs_aux_halteres": {
    "art": "5",
    "gear": "Haltères",
    "cue": "Haltères aux côtés, élève les épaules puis redescends sous contrôle.",
    "mistake": "Évite de rouler les épaules en cercles."
  },
  "crunch": {
    "art": "288",
    "gear": "Poulie",
    "cue": "Avec la corde près de la tête, rapproche le thorax du bassin.",
    "mistake": "Évite de tirer sur la corde uniquement avec les bras."
  },
  "pallof": {
    "art": "pallof-press",
    "gear": "Poulie",
    "cue": "De profil à la poulie, pousse la poignée devant toi sans tourner le torse.",
    "mistake": "Évite de te laisser entraîner vers la pile de poids."
  },
  "crunch_au_sol": {
    "art": "crunch",
    "gear": "Poids du corps",
    "cue": "Au sol, décolle les omoplates en rapprochant les côtes du bassin.",
    "mistake": "Évite de tirer sur la nuque."
  },
  "crunch_a_la_machine": {
    "art": "ek",
    "gear": "Machine",
    "cue": "Installe le siège et l’appui, puis enroule le thorax vers le bassin.",
    "mistake": "Évite de pousser seulement avec les mains."
  },
  "crunch_inverse": {
    "art": "reverse-crunch",
    "gear": "Poids du corps",
    "cue": "Genoux fléchis, enroule le bassin pour décoller légèrement le sacrum.",
    "mistake": "Évite de balancer les jambes."
  },
  "releves_de_genoux_a_la_chaise_romaine": {
    "art": "captains-chair-knee-raise",
    "gear": "Poids du corps",
    "cue": "Avant-bras sur les appuis, monte les genoux sans balancer le tronc.",
    "mistake": "Évite de laisser les épaules s’effondrer."
  },
  "releves_de_jambes_suspendu_a_la_barre": {
    "art": "hanging-leg-raise",
    "gear": "Poids du corps",
    "cue": "Suspendu, monte les jambes ensemble avec une descente contrôlée.",
    "mistake": "Évite de te servir du balancement."
  },
  "roue_abdominale": {
    "art": "wg",
    "gear": "Roue abdominale",
    "cue": "Depuis les genoux, fais rouler la roue dans une amplitude contrôlée.",
    "mistake": "Évite de laisser le bas du dos se creuser."
  },
  "crunch_velo": {
    "art": "284",
    "gear": "Poids du corps",
    "cue": "Alter­ne le rapprochement de l’épaule et du genou opposé.",
    "mistake": "Évite de tirer le coude avec la main derrière la tête."
  },
  "rotations_du_buste_a_la_poulie_woodchopper": {
    "art": "cable-woodchop",
    "gear": "Poulie",
    "cue": "Saisis la poignée à deux mains et conduis-la en diagonale.",
    "mistake": "Évite une rotation brusque du bas du dos."
  },
  "squat": {
    "art": "122",
    "gear": "Barre",
    "cue": "Barre stabilisée sur le dos, fléchis les hanches et les genoux ensemble.",
    "mistake": "Évite de perdre l’appui des talons."
  },
  "leg_press": {
    "art": "127",
    "gear": "Machine",
    "cue": "Place les pieds sur la plateforme et pousse en gardant le bassin en appui.",
    "mistake": "Évite de laisser le bassin s’enrouler au fond."
  },
  "leg_curl": {
    "art": "117",
    "gear": "Machine",
    "cue": "Aligne les genoux sur l’axe de la machine et fléchis-les contre le rouleau.",
    "mistake": "Évite de soulever les hanches."
  },
  "leg_extension": {
    "art": "142",
    "gear": "Machine",
    "cue": "Place le rouleau devant le bas des tibias et tends les genoux.",
    "mistake": "Évite de décoller le bassin du siège."
  },
  "squat_avant_a_la_barre": {
    "art": "138",
    "gear": "Barre",
    "cue": "Pose la barre devant les épaules et garde les coudes hauts à la descente.",
    "mistake": "Évite de laisser rouler la barre vers l’avant."
  },
  "goblet_squat_avec_haltere": {
    "art": "goblet-squat",
    "gear": "Haltères",
    "cue": "Tiens un haltère près de la poitrine et descends entre tes appuis.",
    "mistake": "Évite de l’éloigner du torse."
  },
  "hack_squat_a_la_machine": {
    "art": "123",
    "gear": "Machine",
    "cue": "Dos au dossier du hack squat, fléchis les jambes en suivant les rails.",
    "mistake": "Évite de laisser les talons se soulever."
  },
  "squat_a_la_smith_machine": {
    "art": "124",
    "gear": "Smith machine",
    "cue": "Choisis tes appuis sous la trajectoire guidée puis règle les butées.",
    "mistake": "Évite de déplacer les pieds sous la charge."
  },
  "fentes_bulgares_aux_halteres": {
    "art": "wg",
    "gear": "Haltères",
    "cue": "Pied arrière sur un banc, garde les haltères sur les côtés et fléchis la jambe avant.",
    "mistake": "Évite de pousser principalement avec le pied arrière."
  },
  "fentes_marchees_aux_halteres": {
    "art": "121",
    "gear": "Haltères",
    "cue": "Avance en fentes successives avec les haltères le long des cuisses.",
    "mistake": "Évite de poser les pieds sur une seule ligne."
  },
  "fentes_arriere_aux_halteres": {
    "art": "129",
    "gear": "Haltères",
    "cue": "Recule un pied puis remonte en poussant depuis la jambe avant.",
    "mistake": "Évite de basculer le torse sur le côté."
  },
  "presse_a_cuisses_a_une_jambe": {
    "art": "sting",
    "gear": "Machine",
    "cue": "Garde un pied sur la plateforme, bassin centré, et repousse avec cette jambe.",
    "mistake": "Évite de tourner le bassin du côté libre."
  },
  "souleve_de_terre_roumain_a_la_barre": {
    "art": "118",
    "gear": "Barre",
    "cue": "Genoux souples, recule les hanches et garde la barre près des jambes.",
    "mistake": "Évite de chercher le sol en arrondissant le dos."
  },
  "hip_thrust_a_la_barre": {
    "art": "hip-thrust",
    "gear": "Barre",
    "cue": "Haut du dos sur le banc, pousse le bassin contre la barre.",
    "mistake": "Évite d’achever la montée en cambrant les lombaires."
  },
  "hip_thrust_a_la_machine": {
    "art": "sting",
    "gear": "Machine",
    "cue": "Installe l’appui sur le bassin et tends les hanches en poussant dans les pieds.",
    "mistake": "Évite de placer le coussin sur l’abdomen."
  },
  "abduction_de_hanches_a_la_machine": {
    "art": "156",
    "gear": "Machine",
    "cue": "Assis, écarte les cuisses contre les coussins puis contrôle le retour.",
    "mistake": "Évite de laisser les poids retomber."
  },
  "adduction_de_hanches_a_la_machine": {
    "art": "157",
    "gear": "Machine",
    "cue": "Rapproche les cuisses contre les coussins en gardant le bassin stable.",
    "mistake": "Évite de refermer les jambes par à-coups."
  },
  "mollets_debout_a_la_machine": {
    "art": "282",
    "gear": "Machine",
    "cue": "Debout dans les appuis, monte sur la pointe des pieds puis redescends.",
    "mistake": "Évite de rebondir au point bas."
  },
  "mollets_assis_a_la_machine": {
    "art": "279",
    "gear": "Machine",
    "cue": "Assis, genoux sous les coussins, élève les talons puis abaisse-les.",
    "mistake": "Évite de donner une impulsion avec les cuisses."
  },
  "planche": {
    "art": "plank",
    "gear": "Poids du corps",
    "cue": "Sur les avant-bras, coudes sous les épaules, corps aligné de la tête aux talons. Serre les fessiers et les abdos.",
    "mistake": "Évite de creuser le bas du dos ou de monter les fesses."
  },
  "planche_laterale": {
    "art": "side-plank",
    "gear": "Poids du corps",
    "cue": "Sur un avant-bras, coude sous l’épaule, hanches hautes et corps aligné. Fais les deux côtés.",
    "mistake": "Évite de laisser tomber la hanche vers le sol."
  },
  "hollow_body": {
    "art": "hollow-body-hold",
    "gear": "Poids du corps",
    "cue": "Sur le dos, bas du dos plaqué au sol, bras et jambes tendus décollés.",
    "mistake": "Évite de décoller le bas du dos : remonte les jambes si besoin."
  },
  "dead_bug": {
    "art": "dead-bug",
    "gear": "Poids du corps",
    "cue": "Sur le dos, bras et genoux en l’air : allonge un bras et la jambe opposée en gardant le dos plaqué.",
    "mistake": "Évite de cambrer le bas du dos pendant l’extension."
  },
  "bird_dog": {
    "art": "bird-dog",
    "gear": "Poids du corps",
    "cue": "À quatre pattes, tends un bras et la jambe opposée sans bouger le bassin, puis alterne.",
    "mistake": "Évite de tourner le bassin ou de creuser le dos."
  },
  "mountain_climbers": {
    "art": "mountain-climber",
    "gear": "Poids du corps",
    "cue": "En position de pompe, ramène les genoux vers la poitrine en alternant, vite et sans lever les fesses.",
    "mistake": "Évite de laisser les épaules reculer derrière les mains."
  },
  "superman": {
    "art": "superman-hold",
    "gear": "Poids du corps",
    "cue": "Allongé sur le ventre, décolle bras et jambes tendus et tiens la position.",
    "mistake": "Évite de forcer sur la nuque : regarde le sol."
  },
  "chaise_murale": {
    "art": "wall-sit",
    "gear": "Poids du corps",
    "cue": "Dos contre le mur, cuisses parallèles au sol, genoux au-dessus des chevilles. Tiens la position.",
    "mistake": "Évite de pousser avec les mains sur les cuisses."
  },
  "rameur": {
    "art": "rowing",
    "gear": "Machine",
    "cue": "Pousse d’abord avec les jambes, puis bascule le buste et tire la poignée vers le bas des côtes.",
    "mistake": "Évite de tirer avec les bras avant que les jambes aient poussé."
  },
  "skierg": {
    "art": "skierg",
    "gear": "Machine",
    "cue": "Bras tendus en haut, tire les poignées vers les hanches en fléchissant hanches et genoux.",
    "mistake": "Évite de tirer seulement avec les bras sans engager le tronc."
  },
  "tapis_de_course": {
    "art": "running",
    "gear": "Machine",
    "cue": "Cours relâché, buste droit, pose le pied sous le bassin.",
    "mistake": "Évite de te tenir aux poignées."
  },
  "velo_elliptique": {
    "art": "elliptical",
    "gear": "Machine",
    "cue": "Garde le buste droit et pousse aussi avec les bras sur les poignées.",
    "mistake": "Évite de t’affaisser sur les poignées."
  },
  "assault_bike": {
    "art": "assault-bike",
    "gear": "Machine",
    "cue": "Pousse et tire les bras en rythme avec les jambes ; plus tu vas vite, plus c’est dur.",
    "mistake": "Évite de partir trop vite : l’air bike punit vite."
  },
  "velo_appartement": {
    "art": "cycling",
    "gear": "Machine",
    "cue": "Règle la selle à hauteur de hanche, genou presque tendu en bas.",
    "mistake": "Évite une selle trop basse qui charge les genoux."
  },
  "corde_a_sauter": {
    "art": "jump-rope",
    "gear": "Accessoire",
    "cue": "Petits sauts sur l’avant des pieds, la corde tourne avec les poignets.",
    "mistake": "Évite de sauter trop haut ou de tourner avec les bras."
  },
  "battle_rope": {
    "art": "battle-ropes",
    "gear": "Accessoire",
    "cue": "Genoux fléchis, gainé : fais onduler les cordes avec les bras, en rythme.",
    "mistake": "Évite de te redresser et de te cambrer."
  },
  "burpees": {
    "art": "burpee",
    "gear": "Poids du corps",
    "cue": "Poitrine au sol, ramène les pieds, saute bras en l’air.",
    "mistake": "Évite de te relever en creusant le dos."
  },
  "kettlebell_swing": {
    "art": "kettlebell-swing",
    "gear": "Kettlebell",
    "cue": "Bascule les hanches vers l’arrière puis projette-les vers l’avant : ce sont les hanches qui lancent la kettlebell.",
    "mistake": "Évite de squatter ou de lever avec les bras."
  },
  "thruster": {
    "art": "front-squat",
    "gear": "Barre",
    "cue": "Front squat complet puis pousse la barre au-dessus de la tête dans le même élan.",
    "mistake": "Évite de laisser tomber les coudes en bas du squat."
  },
  "wall_ball": {
    "art": "-",
    "gear": "Accessoire",
    "cue": "Squat sous la parallèle, ballon à la poitrine, puis lance-le sur la cible en te relevant.",
    "mistake": "Évite de lancer seulement avec les bras."
  },
  "box_jump": {
    "art": "-",
    "gear": "Accessoire",
    "cue": "Saute à deux pieds sur la box, réception souple, relève-toi complètement.",
    "mistake": "Évite de redescendre en sautant en arrière : descends en marchant."
  },
  "wall_walk": {
    "art": "wall-walk",
    "gear": "Poids du corps",
    "cue": "Pieds contre le mur, remonte en marchant avec les mains jusqu’à l’appui renversé, puis redescends.",
    "mistake": "Évite de creuser le dos en haut."
  },
  "montee_de_corde": {
    "art": "-",
    "gear": "Accessoire",
    "cue": "Bloque la corde entre les pieds, pousse avec les jambes et reprends plus haut avec les mains.",
    "mistake": "Évite de grimper à la force des bras seulement."
  },
  "farmers_carry": {
    "art": "farmer-carry",
    "gear": "Haltères",
    "cue": "Marche droit, épaules basses, charges tenues fermement le long du corps.",
    "mistake": "Évite de pencher sur le côté."
  },
  "sled_push": {
    "art": "-",
    "gear": "Machine",
    "cue": "Bras fléchis ou tendus, buste incliné, pousse par petits pas puissants.",
    "mistake": "Évite de te redresser : reste bas."
  },
  "sled_pull": {
    "art": "-",
    "gear": "Machine",
    "cue": "Recule et tire la corde main après main, jambes fléchies.",
    "mistake": "Évite de tirer seulement avec les bras."
  },
  "squat_au_poids_du_corps": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Pieds largeur d’épaules, descends les hanches en arrière et en bas, poitrine fière.",
    "mistake": "Évite de laisser les genoux rentrer vers l’intérieur."
  },
  "fentes_avant_au_poids_du_corps": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Fais un grand pas en avant et descends le genou arrière vers le sol.",
    "mistake": "Évite que le genou avant dépasse largement la pointe du pied."
  },
  "fentes_arriere_au_poids_du_corps": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Recule une jambe et descends jusqu’à frôler le sol du genou.",
    "mistake": "Évite de pencher le buste vers l’avant."
  },
  "montees_sur_banc": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Pose tout le pied sur le banc et monte en poussant avec cette jambe.",
    "mistake": "Évite de t’aider avec la jambe restée au sol."
  },
  "pont_fessier": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Allongé, talons proches des fesses, monte le bassin en serrant les fessiers.",
    "mistake": "Évite de cambrer le bas du dos en haut."
  },
  "pont_fessier_une_jambe": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Une jambe tendue en l’air, pousse dans le talon au sol pour monter le bassin.",
    "mistake": "Évite de laisser le bassin pencher d’un côté."
  },
  "souleve_de_terre_roumain_aux_halteres": {
    "art": "wg",
    "gear": "Haltères",
    "cue": "Genoux légèrement fléchis, recule les hanches et descends les haltères le long des jambes.",
    "mistake": "Évite d’arrondir le dos."
  },
  "souleve_de_terre_une_jambe": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Bascule le buste en avant en tendant la jambe libre vers l’arrière.",
    "mistake": "Évite d’ouvrir la hanche de la jambe libre."
  },
  "nordic_genoux_cales": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "À genoux, chevilles bloquées, descends le buste lentement en freinant avec les ischios.",
    "mistake": "Évite de casser les hanches : garde le corps droit des genoux à la tête."
  },
  "hip_thrust_avec_haltere": {
    "art": "wg",
    "gear": "Haltères",
    "cue": "Haut du dos sur un banc, haltère sur les hanches, monte le bassin jusqu’à l’horizontale.",
    "mistake": "Évite de pousser avec le bas du dos."
  },
  "squat_sumo_avec_haltere": {
    "art": "wg",
    "gear": "Haltères",
    "cue": "Pieds écartés et ouverts, descends droit avec l’haltère entre les jambes.",
    "mistake": "Évite de laisser les genoux rentrer."
  },
  "mollets_debout_sur_une_marche": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Monte sur la pointe des pieds le plus haut possible, puis redescends lentement.",
    "mistake": "Évite de rebondir en bas du mouvement."
  },
  "pompes_mains_surelevees": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Mains sur un banc ou une chaise, corps gainé, descends la poitrine vers le support.",
    "mistake": "Évite de laisser le bassin s’affaisser."
  },
  "pompes_sur_les_genoux": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Genoux au sol, corps droit des genoux à la tête, descends la poitrine entre les mains.",
    "mistake": "Évite de remonter les fesses."
  },
  "pompes_piquees": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Bassin haut en V inversé, descends le haut de la tête entre les mains.",
    "mistake": "Évite d’écarter les coudes à 90°."
  },
  "dips_sur_chaise": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Mains sur le bord du banc, descends en pliant les coudes vers l’arrière.",
    "mistake": "Évite de descendre trop bas si l’épaule tire."
  },
  "rowing_aux_halteres_buste_penche": {
    "art": "wg",
    "gear": "Haltères",
    "cue": "Buste penché, dos droit, tire les deux haltères vers les hanches.",
    "mistake": "Évite de te redresser pour tirer."
  },
  "rowing_serviette": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Serviette autour d’un poteau ou d’une poignée solide, penche-toi en arrière et tire-toi vers l’avant.",
    "mistake": "Évite de casser le bassin : corps bien gainé."
  },
  "elevations_en_y_allonge": {
    "art": "wg",
    "gear": "Poids du corps",
    "cue": "Allongé sur le ventre, bras en Y, décolle les bras en serrant les omoplates.",
    "mistake": "Évite de cambrer le bas du dos."
  }
};
