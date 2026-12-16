/*
  Recettes pour manger à sa faim en déficit calorique.
  Ce fichier est le seul à modifier pour ajouter ou changer une recette.

  - kcal, prot   -> par portion (valeurs approximatives, calculées avec des produits courants)
  - cat          -> "Repas", "À préparer d'avance" ou "Petite faim / dessert"
  - light        -> ce qui rend la recette légère par rapport à la version classique
*/
window.FOOD = {
  tips: [
    "Remplis la moitié de l'assiette de légumes : beaucoup de volume pour très peu de calories.",
    "Mets une source de protéines à chaque repas (poulet, œufs, bœuf haché 5 %, fromage blanc…) : c'est ce qui cale le plus longtemps et protège tes muscles.",
    "Remplace mayo et crème par du yaourt grec ou du fromage blanc 0 % dans les sauces.",
    "Mesure l'huile à la cuillère : 1 cuillère à soupe, c'est déjà 90 kcal."
  ],

  recipes: [
    {
      id: "cesar",
      name: "Salade César légère",
      icon: "🥗", cat: "Repas",
      kcal: 380, prot: 45, minutes: 20, portions: 1,
      light: "Une César de restaurant tourne autour de 700 à 900 kcal, surtout à cause de la sauce. Ici, la sauce au yaourt grec garde le goût pour une fraction des calories.",
      ingredients: [
        "150 g de blanc de poulet",
        "1 grosse laitue romaine",
        "1 tranche de pain complet coupée en dés",
        "10 g de parmesan en copeaux",
        "Sauce : 60 g de yaourt grec 0 %, 1 c. à café de moutarde, le jus d'½ citron, ½ gousse d'ail râpée, 1 c. à café de parmesan râpé, poivre"
      ],
      steps: [
        "Fais dorer les dés de pain à la poêle sans matière grasse ou au four 5 min à 200 °C.",
        "Assaisonne le poulet (sel, poivre, paprika) et cuis-le à la poêle avec un spray d'huile, 5 à 6 min par face. Coupe-le en lamelles.",
        "Mélange tous les ingrédients de la sauce.",
        "Coupe la romaine, mélange-la avec la sauce, puis ajoute le poulet, les croûtons et le parmesan."
      ]
    },
    {
      id: "mini_quiches",
      name: "Mini-quiches sans pâte (12 pièces)",
      icon: "🥧", cat: "À préparer d'avance",
      kcal: 215, prot: 23, minutes: 35, portions: 3,
      light: "Sans pâte et avec du fromage blanc à la place de la crème : environ 55 kcal la mini-quiche, contre 150 à 200 pour une quiche du commerce.",
      ingredients: [
        "4 œufs",
        "200 g de fromage blanc 0 %",
        "100 g de dés de jambon ou de blanc de dinde",
        "200 g de légumes : courgette, poivron, épinards, champignons…",
        "30 g d'emmental râpé",
        "Sel, poivre, muscade, herbes"
      ],
      steps: [
        "Préchauffe le four à 180 °C.",
        "Coupe les légumes en petits dés et fais-les revenir 5 min à la poêle pour retirer l'eau.",
        "Bats les œufs avec le fromage blanc, sale, poivre et ajoute la muscade.",
        "Ajoute les légumes, le jambon et l'emmental, puis répartis dans 12 moules à muffins en silicone.",
        "Fais cuire 20 à 25 min jusqu'à ce qu'elles soient dorées. Elles se gardent 4 jours au frigo : une portion, c'est 4 mini-quiches, à manger chaudes ou froides."
      ]
    },
    {
      id: "chili",
      name: "Chili con carne léger",
      icon: "🌶️", cat: "À préparer d'avance",
      kcal: 270, prot: 31, minutes: 40, portions: 4,
      light: "Du bœuf à 5 % de matières grasses et deux fois plus de légumes que d'habitude : grosse assiette, peu de calories. Avec 50 g de riz cru par portion, compte 175 kcal de plus.",
      ingredients: [
        "500 g de bœuf haché 5 %",
        "1 boîte de haricots rouges (250 g égouttés)",
        "1 boîte de tomates concassées (400 g)",
        "2 poivrons, 1 oignon, 1 courgette",
        "Cumin, paprika fumé, piment, 1 cube de bouillon"
      ],
      steps: [
        "Fais revenir l'oignon émincé et la viande dans une grande poêle, sans huile.",
        "Ajoute les poivrons et la courgette en dés, puis les épices.",
        "Verse les tomates, le cube de bouillon émietté et un verre d'eau. Laisse mijoter 20 min.",
        "Ajoute les haricots rincés et chauffe 5 min. Se garde 4 jours au frigo et se congèle très bien."
      ]
    },
    {
      id: "riz_chou_fleur",
      name: "Poêlée poulet et riz de chou-fleur",
      icon: "🍳", cat: "Repas",
      kcal: 335, prot: 37, minutes: 20, portions: 1,
      light: "Le riz de chou-fleur remplace le riz : la même assiette bien pleine pour environ 4 fois moins de calories.",
      ingredients: [
        "150 g de blanc de poulet en dés",
        "300 g de riz de chou-fleur (surgelé ou chou-fleur râpé)",
        "200 g de légumes : poivron, petits pois, carotte, oignon",
        "1 œuf",
        "1 c. à café d'huile, 2 c. à soupe de sauce soja, gingembre, ail"
      ],
      steps: [
        "Fais dorer le poulet dans l'huile, puis réserve-le.",
        "Dans la même poêle, fais sauter les légumes 5 min, puis le riz de chou-fleur 5 min à feu vif.",
        "Pousse le tout sur le côté, casse l'œuf et brouille-le.",
        "Remets le poulet, ajoute la sauce soja, l'ail et le gingembre, et mélange."
      ]
    },
    {
      id: "wrap_poulet",
      name: "Wrap poulet et crudités, sauce yaourt-curry",
      icon: "🌯", cat: "Repas",
      kcal: 385, prot: 40, minutes: 10, portions: 1,
      light: "Du poulet et une sauce au yaourt à la place de la mayo : un vrai sandwich à emporter pour moins de 400 kcal.",
      ingredients: [
        "1 grande tortilla complète",
        "100 g de blanc de poulet cuit (un reste, ou des émincés de poulet nature)",
        "50 g de yaourt grec 0 %, ½ c. à café de curry, jus de citron",
        "Salade, tomate, concombre, oignon rouge, maïs (1 c. à soupe)"
      ],
      steps: [
        "Coupe le poulet en lamelles et mélange-le avec le yaourt, le curry, le citron, du sel et du poivre.",
        "Étale-le sur la tortilla et ajoute un maximum de crudités.",
        "Roule bien serré et coupe en deux. Se garde une demi-journée emballé dans du papier aluminium."
      ]
    },
    {
      id: "pizza_tortilla",
      name: "Pizza sur tortilla",
      icon: "🍕", cat: "Repas",
      kcal: 360, prot: 28, minutes: 15, portions: 1,
      light: "Une pizza entière pour le prix d'une part de pizza classique, grâce à la tortilla fine et à la mozzarella allégée.",
      ingredients: [
        "1 grande tortilla complète",
        "3 c. à soupe de sauce tomate (coulis)",
        "60 g de mozzarella allégée",
        "2 tranches de jambon blanc",
        "Champignons, poivron, oignon, origan"
      ],
      steps: [
        "Préchauffe le four à 220 °C (ou utilise un air fryer à 200 °C).",
        "Étale la sauce sur la tortilla et ajoute le jambon, les légumes et la mozzarella.",
        "Fais cuire 6 à 8 min jusqu'à ce que le bord soit croustillant."
      ]
    },
    {
      id: "shakshuka",
      name: "Shakshuka (œufs à la tomate)",
      icon: "🍅", cat: "Repas",
      kcal: 400, prot: 27, minutes: 25, portions: 1,
      light: "Une grosse poêlée de légumes et d'œufs, très rassasiante, cuite presque sans matière grasse.",
      ingredients: [
        "3 œufs",
        "1 boîte de tomates concassées (400 g)",
        "1 poivron, 1 oignon, 1 gousse d'ail",
        "20 g de feta",
        "Cumin, paprika, piment, coriandre ou persil"
      ],
      steps: [
        "Fais revenir l'oignon, le poivron et l'ail dans une poêle avec un spray d'huile.",
        "Ajoute les tomates et les épices, puis laisse réduire 10 min.",
        "Creuse 3 puits, casse un œuf dans chacun, couvre et laisse cuire 6 à 8 min.",
        "Émiette la feta et parsème d'herbes."
      ]
    },
    {
      id: "soupe",
      name: "Grande soupe de légumes et lentilles corail",
      icon: "🥣", cat: "À préparer d'avance",
      kcal: 100, prot: 5, minutes: 35, portions: 6,
      light: "Un bol avant le repas coupe la faim pour environ 100 kcal. Idéal le soir, ou quand tu as faim entre deux repas.",
      ingredients: [
        "1 kg de légumes : courgette, carottes, poireau, chou, céleri…",
        "100 g de lentilles corail",
        "1 oignon, 1 cube de bouillon",
        "1,5 L d'eau, épices au choix (curry, cumin)"
      ],
      steps: [
        "Coupe les légumes en morceaux.",
        "Mets tout dans une grande casserole avec l'eau et le cube de bouillon.",
        "Fais cuire 25 min à petit feu, puis mixe.",
        "Se garde 4 jours au frigo et se congèle en portions."
      ]
    },
    {
      id: "fromage_blanc",
      name: "Bol fromage blanc et fruits rouges",
      icon: "🍓", cat: "Petite faim / dessert",
      kcal: 195, prot: 19, minutes: 3, portions: 1,
      light: "Un dessert ou un goûter sucré, riche en protéines, qui remplace avantageusement les biscuits.",
      ingredients: [
        "250 g de fromage blanc 0 % (ou skyr)",
        "150 g de fruits rouges (les surgelés vont très bien)",
        "1 c. à café de miel, cannelle"
      ],
      steps: [
        "Mets le fromage blanc dans un bol, ajoute les fruits, le miel et la cannelle.",
        "Avec des fruits surgelés, prépare-le 10 min avant : ils dégèlent et font un coulis."
      ]
    }
  ]
};
