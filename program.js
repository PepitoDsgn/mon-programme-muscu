/*
  Programme de musculation.
  Ce fichier est le seul à modifier pour changer les exercices, les séries,
  les répétitions ou le planning de la semaine.

  - reps: [min, max]  -> fourchette cible (quand tu atteins "max" partout,
                          l'appli te propose d'augmenter la charge)
  - unit: 's'         -> exercice chronométré (gainage) : on note des secondes
  - inc               -> pas d'augmentation de charge conseillé (kg)
  - rest              -> repos conseillé entre les séries (secondes)
  - img               -> dossier de photos dans /img (départ / arrivée)
*/
window.PROGRAM = {
  exercises: {
    chest_press: {
      name: "Chest press (développé convergent)",
      img: "Leverage_Chest_Press",
      muscles: "Pectoraux · épaules · triceps",
      inc: 5, rest: 120,
      tips: [
        "Règle le siège pour que les poignées soient à hauteur du milieu des pectoraux.",
        "Dos et tête calés, omoplates serrées vers l'arrière.",
        "Pousse sans verrouiller les coudes, reviens en 2 secondes."
      ]
    },
    lat_pulldown: {
      name: "Tirage vertical (poulie haute)",
      img: "Wide-Grip_Lat_Pulldown",
      muscles: "Dorsaux · biceps",
      inc: 5, rest: 120,
      tips: [
        "Prise un peu plus large que les épaules, cuisses bloquées sous les coussins.",
        "Tire la barre vers le haut de la poitrine en menant avec les coudes.",
        "Ne te balance pas en arrière, contrôle la remontée."
      ]
    },
    shoulder_press: {
      name: "Développé épaules (machine)",
      img: "Leverage_Shoulder_Press",
      muscles: "Épaules · triceps",
      inc: 2.5, rest: 120,
      tips: [
        "Règle le siège pour que les poignées partent à hauteur des épaules.",
        "Dos contre le dossier, ne cambre pas.",
        "Pousse vers le haut sans verrouiller les coudes."
      ]
    },
    seated_row: {
      name: "Rowing assis (poulie ou machine)",
      img: "Seated_Cable_Rows",
      muscles: "Milieu du dos · biceps",
      inc: 5, rest: 90,
      tips: [
        "Dos droit, poitrine sortie, sans t'arrondir.",
        "Tire vers le nombril en serrant les omoplates.",
        "Reviens lentement, bras presque tendus."
      ]
    },
    lateral_raise: {
      name: "Élévations latérales",
      img: "Side_Lateral_Raise",
      muscles: "Épaules (côté)",
      inc: 1, rest: 60,
      tips: [
        "Charge légère, coudes très légèrement fléchis.",
        "Monte jusqu'à hauteur d'épaules, pas plus haut.",
        "Pas d'élan : monte en 1 s, redescends en 2 s."
      ]
    },
    triceps_pushdown: {
      name: "Triceps à la poulie",
      img: "Triceps_Pushdown",
      muscles: "Triceps",
      inc: 2.5, rest: 60,
      tips: [
        "Coudes collés au corps, ils ne bougent pas.",
        "Étends complètement les bras en bas, puis remonte en contrôle.",
        "Reste droit, ne te penche pas sur la barre."
      ]
    },

    leg_press: {
      name: "Presse à cuisses",
      img: "Leg_Press",
      muscles: "Quadriceps · fessiers",
      inc: 10, rest: 120,
      tips: [
        "Pieds à largeur d'épaules, au milieu de la plateforme.",
        "Descends jusqu'à environ 90° au genou, sans décoller le bas du dos.",
        "Pousse par les talons et ne verrouille pas les genoux en haut."
      ]
    },
    seated_leg_curl: {
      name: "Leg curl assis",
      img: "Seated_Leg_Curl",
      muscles: "Ischio-jambiers",
      inc: 5, rest: 75,
      tips: [
        "Aligne l'axe de la machine avec tes genoux.",
        "Plie les jambes sans décoller les cuisses du siège.",
        "Reviens lentement, ne laisse pas la charge retomber."
      ]
    },
    leg_extension: {
      name: "Leg extension",
      img: "Leg_Extensions",
      muscles: "Quadriceps",
      inc: 5, rest: 75,
      tips: [
        "Dos calé, coussin posé au-dessus des chevilles.",
        "Tends les jambes complètement et marque une courte pause.",
        "Redescends en 2-3 secondes sans lâcher la charge."
      ]
    },
    abductor: {
      name: "Abducteurs",
      img: "Thigh_Abductor",
      muscles: "Fessiers (côté) · hanches",
      inc: 5, rest: 60,
      tips: [
        "Assis, dos calé, ouvre les jambes sans à-coup.",
        "Marque une pause en position ouverte.",
        "Contrôle le retour, ne laisse pas les plaques claquer."
      ]
    },
    adductor: {
      name: "Adducteurs",
      img: "Thigh_Adductor",
      muscles: "Intérieur des cuisses",
      inc: 5, rest: 60,
      tips: [
        "Règle l'amplitude de départ pour rester confortable.",
        "Ferme les jambes sans à-coup et marque une pause.",
        "Contrôle le retour."
      ]
    },
    calf_press: {
      name: "Mollets (à la presse)",
      img: "Calf_Press",
      muscles: "Mollets",
      inc: 5, rest: 60,
      tips: [
        "Seul l'avant des pieds est sur la plateforme, jambes presque tendues.",
        "Descends les talons pour étirer, monte sur la pointe avec 1 s de pause.",
        "Amplitude complète, sans rebond."
      ]
    },
    plank: {
      name: "Gainage (planche)",
      img: "Plank",
      muscles: "Abdominaux · tronc",
      unit: "s", rest: 60,
      tips: [
        "Appui sur les avant-bras, coudes sous les épaules.",
        "Corps aligné de la tête aux talons, ne creuse pas le dos.",
        "Trop dur ? Fais-la sur les genoux."
      ]
    },

    close_pulldown: {
      name: "Tirage vertical prise serrée",
      img: "Close-Grip_Front_Lat_Pulldown",
      muscles: "Dorsaux · biceps",
      inc: 5, rest: 120,
      tips: [
        "Prise serrée, paumes face à toi ou prise neutre selon la poignée.",
        "Tire vers le haut de la poitrine, coudes le long du corps.",
        "Poitrine sortie, pas d'élan avec le buste."
      ]
    },
    incline_chest_press: {
      name: "Chest press incliné",
      img: "Leverage_Incline_Chest_Press",
      muscles: "Haut des pectoraux · épaules",
      inc: 5, rest: 90,
      tips: [
        "Siège réglé pour que les poignées soient au niveau du haut de la poitrine.",
        "Omoplates serrées, dos plaqué contre le dossier.",
        "Pousse en expirant, reviens en 2 secondes."
      ]
    },
    iso_row: {
      name: "Rowing machine",
      img: "Leverage_Iso_Row",
      muscles: "Dos (épaisseur) · biceps",
      inc: 5, rest: 90,
      tips: [
        "Poitrine contre le coussin, dos neutre.",
        "Tire les coudes vers l'arrière en serrant les omoplates.",
        "Reviens lentement jusqu'à l'étirement complet."
      ]
    },
    face_pull: {
      name: "Face pull",
      img: "Face_Pull",
      muscles: "Arrière d'épaules · haut du dos",
      inc: 2.5, rest: 60,
      tips: [
        "Poulie à hauteur du visage, corde en prise neutre.",
        "Tire vers le front en écartant les mains, coudes hauts.",
        "Charge légère et mouvement propre."
      ]
    },
    biceps_curl: {
      name: "Curl biceps (machine)",
      img: "Machine_Bicep_Curl",
      muscles: "Biceps",
      inc: 2.5, rest: 60,
      tips: [
        "Règle le siège pour que les coudes soient alignés avec l'axe.",
        "Plie sans décoller les bras du support.",
        "Redescends en 2 secondes, bras presque tendus."
      ]
    },
    cable_crunch: {
      name: "Crunch à la poulie",
      img: "Cable_Crunch",
      muscles: "Abdominaux",
      inc: 2.5, rest: 60,
      tips: [
        "À genoux, corde tenue de chaque côté de la tête.",
        "Enroule le buste vers le bas en contractant les abdos, sans tirer avec les bras.",
        "Les hanches restent en place."
      ]
    },

    hack_squat: {
      name: "Hack squat",
      img: "Hack_Squat",
      muscles: "Quadriceps · fessiers",
      inc: 10, rest: 120,
      tips: [
        "Dos et épaules plaqués contre les coussins.",
        "Pieds à largeur d'épaules, pointes légèrement ouvertes.",
        "Descends jusqu'à environ 90°, remonte en poussant par les talons."
      ]
    },
    hip_thrust: {
      name: "Hip thrust",
      img: "Barbell_Hip_Thrust",
      muscles: "Fessiers · ischio-jambiers",
      inc: 5, rest: 90,
      tips: [
        "Haut du dos appuyé sur un banc, pieds à plat, genoux à 90° en haut.",
        "Pousse par les talons jusqu'à aligner épaules, hanches et genoux.",
        "Serre les fessiers 1 s en haut, menton rentré. Une machine d'extension de hanches fait la même chose."
      ]
    },
    step_up: {
      name: "Montées sur banc (par jambe)",
      img: "Dumbbell_Step_Ups",
      muscles: "Quadriceps · fessiers",
      inc: 2, rest: 75,
      tips: [
        "Pose tout le pied sur le banc et pousse avec la jambe d'appui.",
        "Choisis un banc à hauteur de genou, ou plus bas pour commencer.",
        "Redescends en contrôle. Le poids saisi est celui des haltères."
      ]
    },
    lying_leg_curl: {
      name: "Leg curl couché",
      img: "Lying_Leg_Curls",
      muscles: "Ischio-jambiers",
      inc: 5, rest: 75,
      tips: [
        "Coussin juste au-dessus des talons, hanches plaquées sur le banc.",
        "Plie les jambes sans décoller le bassin.",
        "Redescends lentement."
      ]
    },
    reverse_crunch: {
      name: "Crunch inversé (relevé de bassin)",
      img: "Reverse_Crunch",
      muscles: "Abdominaux (bas)",
      rest: 60,
      tips: [
        "Allongé, jambes pliées, mains à plat le long du corps.",
        "Remonte les genoux vers la poitrine en décollant le bassin.",
        "Redescends sans lâcher, bas du dos au sol."
      ]
    },

    // Avant-bras / bras de fer (kettlebell). Le poids saisi est celui de la kettlebell.
    kb_wrist_curl: {
      name: "Flexion de poignet kettlebell (paume vers le haut)",
      img: "Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl",
      muscles: "Fléchisseurs de l'avant-bras · grip",
      inc: 2, rest: 60,
      tips: [
        "Assis, avant-bras posé sur la cuisse, poignet dans le vide, paume vers le haut.",
        "Laisse la kettlebell rouler jusqu'au bout des doigts, puis enroule le poignet à fond vers toi.",
        "C'est le geste qui « referme » la main au bras de fer : va chercher l'amplitude, pas la charge. Par bras."
      ]
    },
    kb_reverse_wrist_curl: {
      name: "Extension de poignet kettlebell (paume vers le bas)",
      img: "Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl",
      muscles: "Extenseurs de l'avant-bras",
      inc: 2, rest: 60,
      tips: [
        "Même position, mais paume vers le bas.",
        "Relève le dos de la main le plus haut possible, redescends en 2 secondes.",
        "Commence léger : ce muscle protège le coude et équilibre les fléchisseurs. Par bras."
      ]
    },
    kb_pronation: {
      name: "Pronation kettlebell (rotation vers l'intérieur)",
      img: "Dumbbell_Lying_Pronation",
      muscles: "Pronateurs · avant-bras",
      inc: 2, rest: 60,
      tips: [
        "Avant-bras calé sur un banc ou la cuisse, kettlebell tenue par la poignée, boule vers le haut.",
        "Tourne lentement la main pour coucher la boule vers l'intérieur, puis reviens à la verticale.",
        "Pour corser sans changer de kettlebell, tiens la poignée plus loin de la boule. Par bras."
      ]
    },
    kb_supination: {
      name: "Supination kettlebell (rotation vers l'extérieur)",
      img: "Dumbbell_Lying_Supination",
      muscles: "Supinateurs · biceps",
      inc: 2, rest: 60,
      tips: [
        "Même position que la pronation, boule vers le haut.",
        "Tourne la main pour coucher la boule vers l'extérieur, puis reviens à la verticale.",
        "Mouvement lent et contrôlé, sans bouger le coude. Par bras."
      ]
    },
    kb_hammer_curl: {
      name: "Curl marteau kettlebell",
      img: "Hammer_Curls",
      muscles: "Brachio-radial · biceps · avant-bras",
      inc: 2, rest: 75,
      tips: [
        "Debout, kettlebell tenue par la poignée, pouce vers le haut, coude collé au corps.",
        "Monte jusqu'à l'épaule sans balancer le buste.",
        "Redescends en 2 secondes. Par bras."
      ]
    },
    kb_farmer_walk: {
      name: "Marche du fermier (kettlebells)",
      img: "Farmers_Walk",
      muscles: "Grip · avant-bras · trapèzes · gainage",
      unit: "s", rest: 75,
      tips: [
        "Une kettlebell lourde dans chaque main, bras tendus, épaules basses.",
        "Marche à petits pas, buste droit, en serrant fort les poignées.",
        "Note la durée. Quand tu tiens le haut de la fourchette, prends des kettlebells plus lourdes."
      ]
    }
  },

  sessions: {
    haut_a: {
      type: "strength", name: "Haut A", sub: "Poussée dominante + avant-bras", minutes: 65,
      items: [
        { ex: "chest_press", sets: 3, reps: [8, 10] },
        { ex: "lat_pulldown", sets: 3, reps: [8, 10] },
        { ex: "shoulder_press", sets: 3, reps: [8, 10] },
        { ex: "seated_row", sets: 3, reps: [10, 12] },
        { ex: "lateral_raise", sets: 3, reps: [12, 15] },
        { ex: "triceps_pushdown", sets: 3, reps: [10, 12] },
        { ex: "kb_wrist_curl", sets: 3, reps: [12, 15] },
        { ex: "kb_pronation", sets: 3, reps: [10, 12] },
        { ex: "kb_farmer_walk", sets: 3, reps: [30, 45] }
      ]
    },
    bas_a: {
      type: "strength", name: "Bas A", sub: "Cuisses et mollets", minutes: 55,
      items: [
        { ex: "leg_press", sets: 4, reps: [8, 10] },
        { ex: "seated_leg_curl", sets: 3, reps: [10, 12] },
        { ex: "leg_extension", sets: 3, reps: [10, 12] },
        { ex: "abductor", sets: 2, reps: [12, 15] },
        { ex: "adductor", sets: 2, reps: [12, 15] },
        { ex: "calf_press", sets: 3, reps: [12, 15] },
        { ex: "plank", sets: 3, reps: [30, 45] }
      ]
    },
    haut_b: {
      type: "strength", name: "Haut B", sub: "Tirage dominant + avant-bras", minutes: 65,
      items: [
        { ex: "close_pulldown", sets: 4, reps: [6, 10] },
        { ex: "incline_chest_press", sets: 3, reps: [10, 12] },
        { ex: "iso_row", sets: 3, reps: [8, 10] },
        { ex: "face_pull", sets: 3, reps: [12, 15] },
        { ex: "biceps_curl", sets: 3, reps: [10, 12] },
        { ex: "cable_crunch", sets: 3, reps: [12, 15] },
        { ex: "kb_reverse_wrist_curl", sets: 3, reps: [12, 15] },
        { ex: "kb_supination", sets: 3, reps: [10, 12] },
        { ex: "kb_hammer_curl", sets: 3, reps: [10, 12] }
      ]
    },
    bas_b: {
      type: "strength", name: "Bas B", sub: "Fessiers et cuisses", minutes: 55,
      items: [
        { ex: "hack_squat", sets: 4, reps: [10, 12] },
        { ex: "hip_thrust", sets: 3, reps: [10, 12] },
        { ex: "step_up", sets: 3, reps: [10, 12] },
        { ex: "lying_leg_curl", sets: 3, reps: [12, 15] },
        { ex: "reverse_crunch", sets: 3, reps: [12, 15] }
      ]
    },
    cardio_velo: {
      type: "cardio", name: "Cardio vélo", sub: "30 à 40 min, rythme tranquille", icon: "🚴", activity: "Vélo",
      tip: "Allure où tu peux encore parler. Si tu es essoufflé, ralentis."
    },
    cardio_marche: {
      type: "cardio", name: "Marche inclinée", sub: "30 à 40 min sur tapis incliné", icon: "🚶", activity: "Marche inclinée",
      tip: "Inclinaison modérée, sans te tenir aux barres si possible."
    }
  },

  // Planning : 0 = dimanche, 1 = lundi ... 6 = samedi (null = repos)
  week: {
    1: "haut_a",
    2: "cardio_velo",
    3: "bas_a",
    4: null,
    5: "haut_b",
    6: "cardio_marche",
    0: "bas_b"
  },

  cardioActivities: ["Vélo", "Marche inclinée", "Elliptique", "Tapis de course", "Rameur"]
};
