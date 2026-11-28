/* Curated expansion: 6 additional items in each existing menu category (60 total).
   Recipe concepts researched across BBC Good Food, Allrecipes, Food Network, Serious Eats, RecipeTin Eats and specialist cuisine sources.
   All recipe copy and game quantities below are original game adaptations, not copied instructions. */
(function(){
const extraMenu = [
  {
    "id": "bruschetta-burrata",
    "name": "Heirloom tomato & burrata bruschetta",
    "category": "snack",
    "section": "Starters",
    "price": 16,
    "cost": 4.8,
    "allergens": [
      "Gluten",
      "Dairy"
    ],
    "desc": "Grilled sourdough, marinated tomatoes, burrata and basil oil.",
    "ingredients": [
      [
        "Sourdough",
        "kg",
        0.09,
        4.0,
        "pantry"
      ],
      [
        "Tomatoes",
        "kg",
        0.12,
        4.0,
        "produce"
      ],
      [
        "Burrata",
        "kg",
        0.07,
        18.0,
        "dairy"
      ],
      [
        "Basil",
        "kg",
        0.003,
        22.0,
        "produce"
      ],
      [
        "Olive oil",
        "L",
        0.01,
        8.0,
        "pantry"
      ]
    ],
    "method": "Toast the sourdough, marinate tomatoes with basil oil, then finish with torn burrata.",
    "prepTime": "8 min",
    "cookTime": "4 min",
    "station": "Kitchen",
    "photo": 70
  },
  {
    "id": "arancini-truffle",
    "name": "Wild mushroom & parmesan arancini",
    "category": "snack",
    "section": "Starters",
    "price": 18,
    "cost": 5.9,
    "allergens": [
      "Gluten",
      "Dairy",
      "Egg"
    ],
    "desc": "Crisp risotto croquettes with mushroom centre and parmesan.",
    "ingredients": [
      [
        "Risotto rice",
        "kg",
        0.08,
        4.5,
        "pantry"
      ],
      [
        "Mushrooms",
        "kg",
        0.07,
        6.4,
        "produce"
      ],
      [
        "Parmesan",
        "kg",
        0.025,
        23.0,
        "dairy"
      ],
      [
        "Eggs",
        "kg",
        0.02,
        5.0,
        "protein"
      ],
      [
        "Breadcrumbs",
        "kg",
        0.03,
        3.0,
        "pantry"
      ]
    ],
    "method": "Chill mushroom risotto, shape around the filling, crumb and fry until crisp and hot through.",
    "prepTime": "25 min",
    "cookTime": "6 min",
    "station": "Kitchen",
    "photo": 66
  },
  {
    "id": "calamari-lemon",
    "name": "Crispy calamari & lemon aioli",
    "category": "snack",
    "section": "Starters",
    "price": 19,
    "cost": 6.2,
    "allergens": [
      "Molluscs",
      "Gluten",
      "Egg"
    ],
    "desc": "Lightly floured calamari with lemon-garlic aioli and herbs.",
    "ingredients": [
      [
        "Calamari",
        "kg",
        0.14,
        18.0,
        "seafood"
      ],
      [
        "Flour",
        "kg",
        0.035,
        2.0,
        "pantry"
      ],
      [
        "Egg yolk",
        "kg",
        0.015,
        5.0,
        "protein"
      ],
      [
        "Lemon",
        "kg",
        0.025,
        4.0,
        "produce"
      ],
      [
        "Garlic",
        "kg",
        0.003,
        6.0,
        "produce"
      ]
    ],
    "method": "Dry and season calamari, coat lightly, fry briefly in clean oil and serve with chilled aioli.",
    "prepTime": "12 min",
    "cookTime": "3 min",
    "station": "Kitchen",
    "photo": 68
  },
  {
    "id": "beet-carpaccio",
    "name": "Beetroot carpaccio & whipped feta",
    "category": "snack",
    "section": "Starters",
    "price": 15,
    "cost": 4.3,
    "allergens": [
      "Dairy",
      "Tree nuts"
    ],
    "desc": "Thin roasted beetroot, whipped feta, orange and toasted walnuts.",
    "ingredients": [
      [
        "Beetroot",
        "kg",
        0.15,
        3.0,
        "produce"
      ],
      [
        "Feta",
        "kg",
        0.045,
        11.0,
        "dairy"
      ],
      [
        "Greek yoghurt",
        "kg",
        0.025,
        4.0,
        "dairy"
      ],
      [
        "Walnuts",
        "kg",
        0.012,
        12.0,
        "pantry"
      ],
      [
        "Orange",
        "kg",
        0.04,
        3.5,
        "produce"
      ]
    ],
    "method": "Roast and chill beetroot, whip feta with yoghurt, slice thinly and dress just before service.",
    "prepTime": "10 min",
    "cookTime": "45 min",
    "station": "Kitchen",
    "photo": 73
  },
  {
    "id": "chicken-kofta-bites",
    "name": "Chicken kofta bites & mint yoghurt",
    "category": "snack",
    "section": "Starters",
    "price": 17,
    "cost": 5.1,
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "desc": "Spiced chicken skewers with mint yoghurt and warm flatbread.",
    "ingredients": [
      [
        "Chicken mince",
        "kg",
        0.13,
        9.0,
        "protein"
      ],
      [
        "Onions",
        "kg",
        0.02,
        2.5,
        "produce"
      ],
      [
        "Cumin",
        "kg",
        0.002,
        20.0,
        "pantry"
      ],
      [
        "Greek yoghurt",
        "kg",
        0.04,
        4.0,
        "dairy"
      ],
      [
        "Mint",
        "kg",
        0.003,
        15.0,
        "produce"
      ],
      [
        "Flatbread",
        "kg",
        0.04,
        4.0,
        "pantry"
      ]
    ],
    "method": "Season and shape the mince around skewers, grill until safely cooked and serve with mint yoghurt.",
    "prepTime": "15 min",
    "cookTime": "10 min",
    "station": "Kitchen",
    "photo": 72
  },
  {
    "id": "baked-camembert",
    "name": "Baked camembert with rosemary honey",
    "category": "snack",
    "section": "Starters",
    "price": 20,
    "cost": 6.5,
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "desc": "Warm camembert, rosemary honey, apple and toasted bread.",
    "ingredients": [
      [
        "Camembert",
        "kg",
        0.125,
        17.0,
        "dairy"
      ],
      [
        "Honey",
        "kg",
        0.025,
        9.0,
        "pantry"
      ],
      [
        "Rosemary",
        "kg",
        0.002,
        15.0,
        "produce"
      ],
      [
        "Apples",
        "kg",
        0.06,
        3.2,
        "produce"
      ],
      [
        "Baguette",
        "kg",
        0.07,
        3.5,
        "pantry"
      ]
    ],
    "method": "Score the cheese, bake until molten, warm rosemary honey and serve with apple and toast.",
    "prepTime": "8 min",
    "cookTime": "12 min",
    "station": "Kitchen",
    "photo": 62
  },
  {
    "id": "caesar-chicken",
    "name": "Classic chicken Caesar salad",
    "category": "salad",
    "section": "Salads",
    "price": 22,
    "cost": 6.8,
    "allergens": [
      "Gluten",
      "Dairy",
      "Egg",
      "Fish"
    ],
    "desc": "Grilled chicken, crisp romaine, parmesan and anchovy dressing.",
    "ingredients": [
      [
        "Chicken breast",
        "kg",
        0.13,
        9.0,
        "protein"
      ],
      [
        "Romaine",
        "kg",
        0.09,
        6.0,
        "produce"
      ],
      [
        "Parmesan",
        "kg",
        0.025,
        23.0,
        "dairy"
      ],
      [
        "Croutons",
        "kg",
        0.025,
        4.0,
        "pantry"
      ],
      [
        "Anchovy",
        "kg",
        0.006,
        24.0,
        "seafood"
      ],
      [
        "Egg yolk",
        "kg",
        0.012,
        5.0,
        "protein"
      ]
    ],
    "method": "Grill rested chicken, emulsify the dressing, toss romaine lightly and finish with parmesan and croutons.",
    "prepTime": "12 min",
    "cookTime": "9 min",
    "station": "Kitchen",
    "photo": 66
  },
  {
    "id": "greek-salad",
    "name": "Greek village salad & oregano",
    "category": "salad",
    "section": "Salads",
    "price": 18,
    "cost": 5.2,
    "allergens": [
      "Dairy"
    ],
    "desc": "Tomato, cucumber, olives, red onion and feta with oregano.",
    "ingredients": [
      [
        "Tomatoes",
        "kg",
        0.12,
        4.0,
        "produce"
      ],
      [
        "Cucumber",
        "kg",
        0.08,
        2.5,
        "produce"
      ],
      [
        "Feta",
        "kg",
        0.05,
        11.0,
        "dairy"
      ],
      [
        "Kalamata olives",
        "kg",
        0.025,
        12.0,
        "pantry"
      ],
      [
        "Red onion",
        "kg",
        0.02,
        2.5,
        "produce"
      ],
      [
        "Olive oil",
        "L",
        0.012,
        8.0,
        "pantry"
      ]
    ],
    "method": "Cut vegetables evenly, keep feta in a clean block and dress shortly before service.",
    "prepTime": "10 min",
    "cookTime": "0 min",
    "station": "Kitchen",
    "photo": 67
  },
  {
    "id": "burrata-peach",
    "name": "Burrata, peach & basil salad",
    "category": "salad",
    "section": "Salads",
    "price": 23,
    "cost": 7.4,
    "allergens": [
      "Dairy",
      "Tree nuts"
    ],
    "desc": "Ripe peach, burrata, rocket, pistachio and balsamic.",
    "ingredients": [
      [
        "Burrata",
        "kg",
        0.1,
        18.0,
        "dairy"
      ],
      [
        "Peaches",
        "kg",
        0.12,
        7.0,
        "produce"
      ],
      [
        "Rocket",
        "kg",
        0.035,
        12.0,
        "produce"
      ],
      [
        "Pistachios",
        "kg",
        0.012,
        24.0,
        "pantry"
      ],
      [
        "Balsamic glaze",
        "L",
        0.01,
        12.0,
        "pantry"
      ]
    ],
    "method": "Slice ripe peach, dry rocket, place burrata whole and finish with pistachio and balsamic.",
    "prepTime": "8 min",
    "cookTime": "0 min",
    "station": "Kitchen",
    "photo": 68
  },
  {
    "id": "quinoa-avocado",
    "name": "Quinoa, avocado & pomegranate bowl",
    "category": "salad",
    "section": "Salads",
    "price": 20,
    "cost": 5.9,
    "allergens": [
      "Sesame"
    ],
    "desc": "Warm quinoa, avocado, cucumber, pomegranate and lemon tahini.",
    "ingredients": [
      [
        "Quinoa",
        "kg",
        0.07,
        8.0,
        "pantry"
      ],
      [
        "Avocado",
        "kg",
        0.07,
        8.0,
        "produce"
      ],
      [
        "Cucumber",
        "kg",
        0.05,
        2.5,
        "produce"
      ],
      [
        "Pomegranate",
        "kg",
        0.035,
        10.0,
        "produce"
      ],
      [
        "Tahini",
        "kg",
        0.015,
        9.0,
        "pantry"
      ],
      [
        "Lemon",
        "kg",
        0.02,
        4.0,
        "produce"
      ]
    ],
    "method": "Cook and cool quinoa safely, whisk lemon tahini and assemble with fresh vegetables.",
    "prepTime": "15 min",
    "cookTime": "15 min",
    "station": "Kitchen",
    "photo": 70
  },
  {
    "id": "nicoise-tuna",
    "name": "Niçoise salad with seared tuna",
    "category": "salad",
    "section": "Salads",
    "price": 26,
    "cost": 8.9,
    "allergens": [
      "Fish",
      "Egg",
      "Mustard"
    ],
    "desc": "Seared tuna, green beans, potatoes, egg and olives.",
    "ingredients": [
      [
        "Tuna loin",
        "kg",
        0.1,
        28.0,
        "seafood"
      ],
      [
        "Green beans",
        "kg",
        0.06,
        5.0,
        "produce"
      ],
      [
        "Potatoes",
        "kg",
        0.09,
        2.4,
        "produce"
      ],
      [
        "Eggs",
        "kg",
        0.05,
        5.0,
        "protein"
      ],
      [
        "Olives",
        "kg",
        0.02,
        12.0,
        "pantry"
      ],
      [
        "Mustard",
        "kg",
        0.004,
        8.0,
        "pantry"
      ]
    ],
    "method": "Cook potatoes and beans separately, sear tuna to the requested doneness and arrange with egg and dressing.",
    "prepTime": "18 min",
    "cookTime": "10 min",
    "station": "Kitchen",
    "photo": 72
  },
  {
    "id": "beet-goat-salad",
    "name": "Roasted beetroot, pear & goat cheese",
    "category": "salad",
    "section": "Salads",
    "price": 21,
    "cost": 6.1,
    "allergens": [
      "Dairy",
      "Tree nuts"
    ],
    "desc": "Earthy beetroot, ripe pear, goat cheese, walnuts and balsamic.",
    "ingredients": [
      [
        "Beetroot",
        "kg",
        0.12,
        3.0,
        "produce"
      ],
      [
        "Pear",
        "kg",
        0.07,
        4.0,
        "produce"
      ],
      [
        "Goat cheese",
        "kg",
        0.045,
        15.0,
        "dairy"
      ],
      [
        "Walnuts",
        "kg",
        0.012,
        12.0,
        "pantry"
      ],
      [
        "Rocket",
        "kg",
        0.025,
        12.0,
        "produce"
      ]
    ],
    "method": "Roast and chill beetroot, slice pear to order and balance the cheese with a sharp dressing.",
    "prepTime": "10 min",
    "cookTime": "40 min",
    "station": "Kitchen",
    "photo": 74
  },
  {
    "id": "steak-frites",
    "name": "Ribeye steak frites & peppercorn jus",
    "category": "meat",
    "section": "Main · meat",
    "price": 39,
    "cost": 13.8,
    "allergens": [
      "Dairy"
    ],
    "desc": "Grilled ribeye, crisp fries, peppercorn sauce and watercress.",
    "ingredients": [
      [
        "Ribeye steak",
        "kg",
        0.22,
        35.0,
        "protein"
      ],
      [
        "Potatoes",
        "kg",
        0.22,
        2.4,
        "produce"
      ],
      [
        "Cream",
        "L",
        0.04,
        5.0,
        "dairy"
      ],
      [
        "Green peppercorns",
        "kg",
        0.004,
        35.0,
        "pantry"
      ],
      [
        "Beef stock",
        "L",
        0.05,
        4.0,
        "protein"
      ]
    ],
    "method": "Temper and season steak, fry potatoes twice, rest meat and finish the pan sauce.",
    "prepTime": "15 min",
    "cookTime": "14 min",
    "station": "Kitchen",
    "photo": 68
  },
  {
    "id": "braised-short-rib",
    "name": "Slow-braised beef short rib & mash",
    "category": "meat",
    "section": "Main · meat",
    "price": 36,
    "cost": 12.2,
    "allergens": [
      "Dairy",
      "Celery"
    ],
    "desc": "Tender short rib, red-wine jus, buttery mash and glazed carrots.",
    "ingredients": [
      [
        "Beef short rib",
        "kg",
        0.24,
        26.0,
        "protein"
      ],
      [
        "Potatoes",
        "kg",
        0.18,
        2.4,
        "produce"
      ],
      [
        "Butter",
        "kg",
        0.025,
        9.0,
        "dairy"
      ],
      [
        "Carrots",
        "kg",
        0.06,
        2.8,
        "produce"
      ],
      [
        "Beef stock",
        "L",
        0.08,
        4.0,
        "protein"
      ],
      [
        "Red wine",
        "L",
        0.04,
        10.0,
        "wine"
      ]
    ],
    "method": "Sear ribs, braise slowly in stock and aromatics, strain jus and serve with smooth mash.",
    "prepTime": "20 min",
    "cookTime": "180 min",
    "station": "Kitchen",
    "photo": 67
  },
  {
    "id": "pork-tenderloin",
    "name": "Pork tenderloin, apple & sage",
    "category": "meat",
    "section": "Main · meat",
    "price": 29,
    "cost": 9.1,
    "allergens": [
      "Dairy"
    ],
    "desc": "Pan-roasted pork, apple compote, sage jus and green beans.",
    "ingredients": [
      [
        "Pork tenderloin",
        "kg",
        0.19,
        14.0,
        "protein"
      ],
      [
        "Apples",
        "kg",
        0.07,
        3.2,
        "produce"
      ],
      [
        "Green beans",
        "kg",
        0.07,
        5.0,
        "produce"
      ],
      [
        "Butter",
        "kg",
        0.02,
        9.0,
        "dairy"
      ],
      [
        "Sage",
        "kg",
        0.002,
        18.0,
        "produce"
      ]
    ],
    "method": "Sear pork evenly, finish to safe core temperature, rest and glaze with apple-sage pan juices.",
    "prepTime": "12 min",
    "cookTime": "16 min",
    "station": "Kitchen",
    "photo": 66
  },
  {
    "id": "lamb-shank",
    "name": "Red-wine braised lamb shank",
    "category": "meat",
    "section": "Main · meat",
    "price": 41,
    "cost": 14.9,
    "allergens": [
      "Celery",
      "Sulphites"
    ],
    "desc": "Slow-cooked lamb with rosemary, root vegetables and soft polenta.",
    "ingredients": [
      [
        "Lamb shank",
        "kg",
        0.32,
        28.0,
        "protein"
      ],
      [
        "Red wine",
        "L",
        0.08,
        10.0,
        "wine"
      ],
      [
        "Carrots",
        "kg",
        0.05,
        2.8,
        "produce"
      ],
      [
        "Celery",
        "kg",
        0.02,
        3.0,
        "produce"
      ],
      [
        "Polenta",
        "kg",
        0.06,
        3.0,
        "pantry"
      ],
      [
        "Rosemary",
        "kg",
        0.002,
        15.0,
        "produce"
      ]
    ],
    "method": "Brown lamb, braise covered until tender, reduce the cooking liquor and serve over polenta.",
    "prepTime": "20 min",
    "cookTime": "210 min",
    "station": "Kitchen",
    "photo": 73
  },
  {
    "id": "chicken-piccata",
    "name": "Chicken piccata, lemon & capers",
    "category": "meat",
    "section": "Main · meat",
    "price": 27,
    "cost": 8.1,
    "allergens": [
      "Gluten",
      "Dairy"
    ],
    "desc": "Golden chicken breast with lemon-caper butter sauce and greens.",
    "ingredients": [
      [
        "Chicken breast",
        "kg",
        0.19,
        9.0,
        "protein"
      ],
      [
        "Flour",
        "kg",
        0.025,
        2.0,
        "pantry"
      ],
      [
        "Lemon",
        "kg",
        0.035,
        4.0,
        "produce"
      ],
      [
        "Capers",
        "kg",
        0.012,
        13.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.025,
        9.0,
        "dairy"
      ],
      [
        "Chicken stock",
        "L",
        0.05,
        3.0,
        "protein"
      ]
    ],
    "method": "Flatten chicken evenly, dust lightly, pan-fry and build a bright lemon-caper pan sauce.",
    "prepTime": "12 min",
    "cookTime": "10 min",
    "station": "Kitchen",
    "photo": 70
  },
  {
    "id": "duck-breast",
    "name": "Crispy duck breast, cherry & parsnip",
    "category": "meat",
    "section": "Main · meat",
    "price": 38,
    "cost": 13.1,
    "allergens": [
      "Dairy"
    ],
    "desc": "Rendered duck skin, cherry jus, parsnip purée and seasonal greens.",
    "ingredients": [
      [
        "Duck breast",
        "kg",
        0.2,
        30.0,
        "protein"
      ],
      [
        "Cherries",
        "kg",
        0.045,
        14.0,
        "produce"
      ],
      [
        "Parsnip",
        "kg",
        0.12,
        4.0,
        "produce"
      ],
      [
        "Cream",
        "L",
        0.025,
        5.0,
        "dairy"
      ],
      [
        "Duck stock",
        "L",
        0.04,
        7.0,
        "protein"
      ]
    ],
    "method": "Score skin, render slowly, finish the breast to specification, rest and serve with cherry jus.",
    "prepTime": "15 min",
    "cookTime": "18 min",
    "station": "Kitchen",
    "photo": 71
  },
  {
    "id": "cod-herb-crust",
    "name": "Herb-crusted cod & crushed potatoes",
    "category": "fish",
    "section": "Main · fish",
    "price": 31,
    "cost": 10.2,
    "allergens": [
      "Fish",
      "Gluten",
      "Dairy"
    ],
    "desc": "Oven-roasted cod with parsley crumb, crushed potatoes and lemon butter.",
    "ingredients": [
      [
        "Cod loin",
        "kg",
        0.18,
        25.0,
        "seafood"
      ],
      [
        "Breadcrumbs",
        "kg",
        0.025,
        3.0,
        "pantry"
      ],
      [
        "Parsley",
        "kg",
        0.004,
        12.0,
        "produce"
      ],
      [
        "Potatoes",
        "kg",
        0.16,
        2.4,
        "produce"
      ],
      [
        "Butter",
        "kg",
        0.02,
        9.0,
        "dairy"
      ]
    ],
    "method": "Top cod with herb crumb, roast until just opaque and serve with crushed potatoes and lemon butter.",
    "prepTime": "12 min",
    "cookTime": "12 min",
    "station": "Kitchen",
    "photo": 66
  },
  {
    "id": "seabass-fennel",
    "name": "Pan-seared sea bass & fennel",
    "category": "fish",
    "section": "Main · fish",
    "price": 34,
    "cost": 11.4,
    "allergens": [
      "Fish"
    ],
    "desc": "Crisp-skinned sea bass with braised fennel, citrus and caper dressing.",
    "ingredients": [
      [
        "Sea bass fillet",
        "kg",
        0.18,
        29.0,
        "seafood"
      ],
      [
        "Fennel",
        "kg",
        0.09,
        5.0,
        "produce"
      ],
      [
        "Orange",
        "kg",
        0.04,
        3.5,
        "produce"
      ],
      [
        "Capers",
        "kg",
        0.008,
        13.0,
        "pantry"
      ],
      [
        "Olive oil",
        "L",
        0.012,
        8.0,
        "pantry"
      ]
    ],
    "method": "Dry and score the skin, sear skin-side down, finish gently and plate with tender fennel.",
    "prepTime": "12 min",
    "cookTime": "8 min",
    "station": "Kitchen",
    "photo": 67
  },
  {
    "id": "fish-chips",
    "name": "Beer-battered fish & hand-cut chips",
    "category": "fish",
    "section": "Main · fish",
    "price": 28,
    "cost": 8.6,
    "allergens": [
      "Fish",
      "Gluten",
      "Sulphites"
    ],
    "desc": "Crisp white fish, double-cooked chips, tartare sauce and lemon.",
    "ingredients": [
      [
        "Haddock",
        "kg",
        0.18,
        20.0,
        "seafood"
      ],
      [
        "Flour",
        "kg",
        0.06,
        2.0,
        "pantry"
      ],
      [
        "Beer",
        "L",
        0.05,
        4.0,
        "alcohol"
      ],
      [
        "Potatoes",
        "kg",
        0.23,
        2.4,
        "produce"
      ],
      [
        "Mayonnaise",
        "kg",
        0.025,
        5.0,
        "pantry"
      ],
      [
        "Pickles",
        "kg",
        0.012,
        6.0,
        "pantry"
      ]
    ],
    "method": "Par-cook chips, keep batter cold, fry fish to a crisp golden shell and drain well.",
    "prepTime": "15 min",
    "cookTime": "12 min",
    "station": "Kitchen",
    "photo": 68
  },
  {
    "id": "tuna-sesame",
    "name": "Sesame-crusted tuna steak",
    "category": "fish",
    "section": "Main · fish",
    "price": 35,
    "cost": 11.9,
    "allergens": [
      "Fish",
      "Sesame",
      "Soy"
    ],
    "desc": "Sesame-seared tuna with ginger rice, cucumber and soy-lime dressing.",
    "ingredients": [
      [
        "Tuna steak",
        "kg",
        0.17,
        28.0,
        "seafood"
      ],
      [
        "Sesame seeds",
        "kg",
        0.015,
        12.0,
        "pantry"
      ],
      [
        "Rice",
        "kg",
        0.08,
        3.0,
        "pantry"
      ],
      [
        "Cucumber",
        "kg",
        0.05,
        2.5,
        "produce"
      ],
      [
        "Soy sauce",
        "L",
        0.015,
        4.0,
        "pantry"
      ],
      [
        "Lime",
        "kg",
        0.02,
        6.0,
        "produce"
      ]
    ],
    "method": "Coat tuna in sesame, sear briefly to the requested doneness and slice across the grain.",
    "prepTime": "12 min",
    "cookTime": "4 min",
    "station": "Kitchen",
    "photo": 73
  },
  {
    "id": "prawn-linguine",
    "name": "Prawn linguine, chilli & garlic",
    "category": "fish",
    "section": "Main · fish",
    "price": 30,
    "cost": 9.4,
    "allergens": [
      "Crustaceans",
      "Gluten"
    ],
    "desc": "Linguine with prawns, garlic, chilli, parsley and lemon.",
    "ingredients": [
      [
        "Prawns",
        "kg",
        0.13,
        16.0,
        "seafood"
      ],
      [
        "Linguine",
        "kg",
        0.12,
        4.0,
        "pantry"
      ],
      [
        "Garlic",
        "kg",
        0.006,
        6.0,
        "produce"
      ],
      [
        "Chilli",
        "kg",
        0.003,
        12.0,
        "produce"
      ],
      [
        "Parsley",
        "kg",
        0.004,
        12.0,
        "produce"
      ],
      [
        "Lemon",
        "kg",
        0.02,
        4.0,
        "produce"
      ]
    ],
    "method": "Cook pasta al dente, sauté prawns separately, emulsify with pasta water and finish with herbs.",
    "prepTime": "10 min",
    "cookTime": "8 min",
    "station": "Kitchen",
    "photo": 74
  },
  {
    "id": "trout-almondine",
    "name": "Rainbow trout amandine",
    "category": "fish",
    "section": "Main · fish",
    "price": 32,
    "cost": 10.1,
    "allergens": [
      "Fish",
      "Tree nuts",
      "Dairy"
    ],
    "desc": "Pan-fried trout with brown butter, toasted almonds and green beans.",
    "ingredients": [
      [
        "Rainbow trout",
        "kg",
        0.18,
        22.0,
        "seafood"
      ],
      [
        "Almonds",
        "kg",
        0.015,
        14.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.025,
        9.0,
        "dairy"
      ],
      [
        "Green beans",
        "kg",
        0.08,
        5.0,
        "produce"
      ],
      [
        "Lemon",
        "kg",
        0.02,
        4.0,
        "produce"
      ]
    ],
    "method": "Pan-fry trout gently, brown butter without burning, toast almonds and finish with lemon.",
    "prepTime": "12 min",
    "cookTime": "8 min",
    "station": "Kitchen",
    "photo": 70
  },
  {
    "id": "eggplant-parmigiana",
    "name": "Aubergine parmigiana",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 24,
    "cost": 7.2,
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "desc": "Layered aubergine, tomato, basil and mozzarella baked until bubbling.",
    "ingredients": [
      [
        "Aubergine",
        "kg",
        0.2,
        4.0,
        "produce"
      ],
      [
        "Tomatoes",
        "kg",
        0.12,
        4.0,
        "produce"
      ],
      [
        "Mozzarella",
        "kg",
        0.06,
        12.0,
        "dairy"
      ],
      [
        "Parmesan",
        "kg",
        0.02,
        23.0,
        "dairy"
      ],
      [
        "Breadcrumbs",
        "kg",
        0.02,
        3.0,
        "pantry"
      ],
      [
        "Basil",
        "kg",
        0.003,
        22.0,
        "produce"
      ]
    ],
    "method": "Salt and roast aubergine, layer with tomato sauce and cheese, then bake until golden.",
    "prepTime": "20 min",
    "cookTime": "25 min",
    "station": "Kitchen",
    "photo": 70
  },
  {
    "id": "pumpkin-gnocchi",
    "name": "Pumpkin gnocchi, sage & hazelnut",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 26,
    "cost": 7.8,
    "allergens": [
      "Gluten",
      "Dairy",
      "Tree nuts",
      "Egg"
    ],
    "desc": "Soft pumpkin gnocchi with sage butter, parmesan and hazelnut crumb.",
    "ingredients": [
      [
        "Pumpkin",
        "kg",
        0.16,
        4.0,
        "produce"
      ],
      [
        "Potatoes",
        "kg",
        0.12,
        2.4,
        "produce"
      ],
      [
        "Flour",
        "kg",
        0.05,
        2.0,
        "pantry"
      ],
      [
        "Eggs",
        "kg",
        0.02,
        5.0,
        "protein"
      ],
      [
        "Butter",
        "kg",
        0.02,
        9.0,
        "dairy"
      ],
      [
        "Hazelnuts",
        "kg",
        0.01,
        18.0,
        "pantry"
      ]
    ],
    "method": "Roast pumpkin dry, combine with potato and flour, shape gnocchi and poach until they float.",
    "prepTime": "25 min",
    "cookTime": "12 min",
    "station": "Kitchen",
    "photo": 72
  },
  {
    "id": "shakshuka",
    "name": "North African shakshuka",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 21,
    "cost": 6.1,
    "allergens": [
      "Egg"
    ],
    "desc": "Eggs baked in spiced tomato and pepper sauce with herbs and flatbread.",
    "ingredients": [
      [
        "Eggs",
        "kg",
        0.12,
        5.0,
        "protein"
      ],
      [
        "Tomatoes",
        "kg",
        0.16,
        4.0,
        "produce"
      ],
      [
        "Red pepper",
        "kg",
        0.07,
        4.0,
        "produce"
      ],
      [
        "Onions",
        "kg",
        0.03,
        2.5,
        "produce"
      ],
      [
        "Cumin",
        "kg",
        0.002,
        20.0,
        "pantry"
      ],
      [
        "Flatbread",
        "kg",
        0.04,
        4.0,
        "pantry"
      ]
    ],
    "method": "Soften onion and pepper, simmer spiced tomato sauce and gently set eggs in the sauce.",
    "prepTime": "12 min",
    "cookTime": "15 min",
    "station": "Kitchen",
    "photo": 74
  },
  {
    "id": "cauliflower-steak",
    "name": "Charred cauliflower steak & tahini",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 23,
    "cost": 6.4,
    "allergens": [
      "Sesame"
    ],
    "desc": "Roasted cauliflower, lemon tahini, chickpeas and pomegranate.",
    "ingredients": [
      [
        "Cauliflower",
        "kg",
        0.22,
        3.5,
        "produce"
      ],
      [
        "Chickpeas",
        "kg",
        0.08,
        3.0,
        "pantry"
      ],
      [
        "Tahini",
        "kg",
        0.025,
        9.0,
        "pantry"
      ],
      [
        "Lemon",
        "kg",
        0.025,
        4.0,
        "produce"
      ],
      [
        "Pomegranate",
        "kg",
        0.025,
        10.0,
        "produce"
      ],
      [
        "Parsley",
        "kg",
        0.003,
        12.0,
        "produce"
      ]
    ],
    "method": "Cut thick steaks, roast until tender with charred edges and serve with chickpeas and tahini.",
    "prepTime": "12 min",
    "cookTime": "22 min",
    "station": "Kitchen",
    "photo": 68
  },
  {
    "id": "lentil-shepherd-pie",
    "name": "Lentil & root vegetable shepherd’s pie",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 22,
    "cost": 6.7,
    "allergens": [
      "Dairy",
      "Celery"
    ],
    "desc": "Rich lentil and root vegetable filling under golden potato mash.",
    "ingredients": [
      [
        "Green lentils",
        "kg",
        0.08,
        4.0,
        "pantry"
      ],
      [
        "Carrots",
        "kg",
        0.05,
        2.8,
        "produce"
      ],
      [
        "Celery",
        "kg",
        0.02,
        3.0,
        "produce"
      ],
      [
        "Potatoes",
        "kg",
        0.18,
        2.4,
        "produce"
      ],
      [
        "Butter",
        "kg",
        0.02,
        9.0,
        "dairy"
      ],
      [
        "Vegetable stock",
        "L",
        0.08,
        2.0,
        "pantry"
      ]
    ],
    "method": "Simmer lentils with vegetables, top with seasoned mash and bake until the surface is golden.",
    "prepTime": "20 min",
    "cookTime": "25 min",
    "station": "Kitchen",
    "photo": 65
  },
  {
    "id": "tofu-stir-fry",
    "name": "Crispy tofu & sesame vegetable stir-fry",
    "category": "vegetarian",
    "section": "Vegetarian",
    "price": 23,
    "cost": 6.9,
    "allergens": [
      "Soy",
      "Sesame"
    ],
    "desc": "Crisp tofu, seasonal vegetables, ginger and steamed rice.",
    "ingredients": [
      [
        "Firm tofu",
        "kg",
        0.14,
        8.0,
        "pantry"
      ],
      [
        "Broccoli",
        "kg",
        0.07,
        4.0,
        "produce"
      ],
      [
        "Carrots",
        "kg",
        0.04,
        2.8,
        "produce"
      ],
      [
        "Rice",
        "kg",
        0.08,
        3.0,
        "pantry"
      ],
      [
        "Soy sauce",
        "L",
        0.015,
        4.0,
        "pantry"
      ],
      [
        "Sesame oil",
        "L",
        0.008,
        12.0,
        "pantry"
      ]
    ],
    "method": "Press and crisp tofu, stir-fry vegetables over high heat and glaze briefly with ginger-soy sauce.",
    "prepTime": "15 min",
    "cookTime": "10 min",
    "station": "Kitchen",
    "photo": 63
  },
  {
    "id": "creme-brulee",
    "name": "Vanilla crème brûlée",
    "category": "dessert",
    "section": "Desserts",
    "price": 17,
    "cost": 4.8,
    "allergens": [
      "Egg",
      "Dairy"
    ],
    "desc": "Silky vanilla custard with a thin caramelised sugar crust.",
    "ingredients": [
      [
        "Cream",
        "L",
        0.12,
        5.0,
        "dairy"
      ],
      [
        "Egg yolks",
        "kg",
        0.035,
        5.0,
        "protein"
      ],
      [
        "Sugar",
        "kg",
        0.035,
        1.7,
        "pantry"
      ],
      [
        "Vanilla",
        "kg",
        0.001,
        180.0,
        "pantry"
      ]
    ],
    "method": "Infuse cream with vanilla, temper yolks, bake custards in a water bath and chill before torching sugar.",
    "prepTime": "15 min",
    "cookTime": "35 min",
    "station": "Kitchen",
    "photo": 62
  },
  {
    "id": "chocolate-fondant",
    "name": "Warm chocolate fondant",
    "category": "dessert",
    "section": "Desserts",
    "price": 19,
    "cost": 5.6,
    "allergens": [
      "Gluten",
      "Egg",
      "Dairy"
    ],
    "desc": "Dark chocolate sponge with a flowing centre and vanilla cream.",
    "ingredients": [
      [
        "Dark chocolate",
        "kg",
        0.05,
        18.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.04,
        9.0,
        "dairy"
      ],
      [
        "Eggs",
        "kg",
        0.05,
        5.0,
        "protein"
      ],
      [
        "Sugar",
        "kg",
        0.035,
        1.7,
        "pantry"
      ],
      [
        "Flour",
        "kg",
        0.02,
        2.0,
        "pantry"
      ],
      [
        "Cream",
        "L",
        0.03,
        5.0,
        "dairy"
      ]
    ],
    "method": "Melt chocolate and butter, fold into whipped egg mixture, portion into moulds and bake to order.",
    "prepTime": "12 min",
    "cookTime": "9 min",
    "station": "Kitchen",
    "photo": 63
  },
  {
    "id": "baked-cheesecake",
    "name": "New York baked cheesecake",
    "category": "dessert",
    "section": "Desserts",
    "price": 18,
    "cost": 5.2,
    "allergens": [
      "Gluten",
      "Dairy",
      "Egg"
    ],
    "desc": "Cream cheese filling on a buttery biscuit base with berry compote.",
    "ingredients": [
      [
        "Cream cheese",
        "kg",
        0.09,
        9.0,
        "dairy"
      ],
      [
        "Digestive biscuits",
        "kg",
        0.035,
        4.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.025,
        9.0,
        "dairy"
      ],
      [
        "Eggs",
        "kg",
        0.03,
        5.0,
        "protein"
      ],
      [
        "Sugar",
        "kg",
        0.025,
        1.7,
        "pantry"
      ],
      [
        "Berries",
        "kg",
        0.04,
        16.0,
        "produce"
      ]
    ],
    "method": "Press biscuit base, mix smooth filling without excess air, bake gently and chill fully.",
    "prepTime": "20 min",
    "cookTime": "50 min",
    "station": "Kitchen",
    "photo": 64
  },
  {
    "id": "panna-cotta",
    "name": "Vanilla panna cotta & berry coulis",
    "category": "dessert",
    "section": "Desserts",
    "price": 16,
    "cost": 4.3,
    "allergens": [
      "Dairy",
      "Gelatin"
    ],
    "desc": "Set vanilla cream with bright seasonal berry coulis.",
    "ingredients": [
      [
        "Cream",
        "L",
        0.12,
        5.0,
        "dairy"
      ],
      [
        "Milk",
        "L",
        0.04,
        2.4,
        "dairy"
      ],
      [
        "Sugar",
        "kg",
        0.025,
        1.7,
        "pantry"
      ],
      [
        "Gelatin",
        "kg",
        0.003,
        28.0,
        "pantry"
      ],
      [
        "Berries",
        "kg",
        0.05,
        16.0,
        "produce"
      ]
    ],
    "method": "Bloom gelatin, warm dairy with sugar, dissolve without boiling and chill in moulds until set.",
    "prepTime": "12 min",
    "cookTime": "240 min",
    "station": "Kitchen",
    "photo": 65
  },
  {
    "id": "lemon-tart",
    "name": "Lemon tart & toasted meringue",
    "category": "dessert",
    "section": "Desserts",
    "price": 20,
    "cost": 6.2,
    "allergens": [
      "Gluten",
      "Egg",
      "Dairy"
    ],
    "desc": "Buttery tart shell, sharp lemon curd and toasted meringue.",
    "ingredients": [
      [
        "Flour",
        "kg",
        0.045,
        2.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.035,
        9.0,
        "dairy"
      ],
      [
        "Eggs",
        "kg",
        0.045,
        5.0,
        "protein"
      ],
      [
        "Lemon",
        "kg",
        0.06,
        4.0,
        "produce"
      ],
      [
        "Sugar",
        "kg",
        0.05,
        1.7,
        "pantry"
      ]
    ],
    "method": "Blind-bake the tart shell, cook lemon curd gently and finish with piped toasted meringue.",
    "prepTime": "25 min",
    "cookTime": "30 min",
    "station": "Kitchen",
    "photo": 69
  },
  {
    "id": "sticky-toffee-pudding",
    "name": "Sticky toffee pudding & butterscotch",
    "category": "dessert",
    "section": "Desserts",
    "price": 18,
    "cost": 5.4,
    "allergens": [
      "Gluten",
      "Egg",
      "Dairy"
    ],
    "desc": "Warm date sponge with butterscotch sauce and vanilla ice cream.",
    "ingredients": [
      [
        "Dates",
        "kg",
        0.06,
        8.0,
        "pantry"
      ],
      [
        "Flour",
        "kg",
        0.045,
        2.0,
        "pantry"
      ],
      [
        "Eggs",
        "kg",
        0.025,
        5.0,
        "protein"
      ],
      [
        "Butter",
        "kg",
        0.03,
        9.0,
        "dairy"
      ],
      [
        "Brown sugar",
        "kg",
        0.035,
        2.0,
        "pantry"
      ],
      [
        "Cream",
        "L",
        0.05,
        5.0,
        "dairy"
      ]
    ],
    "method": "Soften dates, fold into sponge batter, bake in moulds and coat with warm butterscotch sauce.",
    "prepTime": "15 min",
    "cookTime": "22 min",
    "station": "Kitchen",
    "photo": 71
  },
  {
    "id": "classic-mojito",
    "name": "Classic mojito",
    "category": "drink",
    "section": "Beverages",
    "price": 14,
    "cost": 3.8,
    "allergens": [
      "Sulphites"
    ],
    "desc": "White rum, lime, mint, sugar and soda; muddled gently over ice.",
    "ingredients": [
      [
        "White rum",
        "L",
        0.05,
        18.0,
        "alcohol"
      ],
      [
        "Lime",
        "kg",
        0.04,
        6.0,
        "produce"
      ],
      [
        "Mint",
        "kg",
        0.004,
        15.0,
        "produce"
      ],
      [
        "Sugar syrup",
        "L",
        0.02,
        4.0,
        "bar"
      ],
      [
        "Soda water",
        "L",
        0.12,
        1.2,
        "bar"
      ]
    ],
    "method": "Press mint gently with lime and syrup, add rum and ice, top with soda and lift once.",
    "prepTime": "5 min",
    "cookTime": "0 min",
    "station": "Bar",
    "photo": 59
  },
  {
    "id": "espresso-martini",
    "name": "Espresso martini",
    "category": "drink",
    "section": "Beverages",
    "price": 16,
    "cost": 4.6,
    "allergens": [
      "Alcohol"
    ],
    "desc": "Vodka, coffee liqueur and fresh espresso shaken to a fine crema.",
    "ingredients": [
      [
        "Vodka",
        "L",
        0.04,
        20.0,
        "alcohol"
      ],
      [
        "Coffee liqueur",
        "L",
        0.02,
        18.0,
        "alcohol"
      ],
      [
        "Espresso",
        "L",
        0.03,
        28.0,
        "coffee"
      ],
      [
        "Sugar syrup",
        "L",
        0.01,
        4.0,
        "bar"
      ],
      [
        "Coffee beans",
        "kg",
        0.002,
        28.0,
        "coffee"
      ]
    ],
    "method": "Chill the coupe, shake measured ingredients hard with ice and double-strain for crema.",
    "prepTime": "5 min",
    "cookTime": "0 min",
    "station": "Bar",
    "photo": 60
  },
  {
    "id": "margarita",
    "name": "Classic lime margarita",
    "category": "drink",
    "section": "Beverages",
    "price": 15,
    "cost": 4.2,
    "allergens": [
      "Alcohol",
      "Sulphites"
    ],
    "desc": "Tequila, orange liqueur and fresh lime with a restrained salt rim.",
    "ingredients": [
      [
        "Tequila",
        "L",
        0.045,
        22.0,
        "alcohol"
      ],
      [
        "Orange liqueur",
        "L",
        0.02,
        20.0,
        "alcohol"
      ],
      [
        "Lime",
        "kg",
        0.04,
        6.0,
        "produce"
      ],
      [
        "Salt",
        "kg",
        0.002,
        1.0,
        "pantry"
      ]
    ],
    "method": "Prepare a half-salt rim, shake measured liquids with ice and strain into a chilled glass.",
    "prepTime": "5 min",
    "cookTime": "0 min",
    "station": "Bar",
    "photo": 61
  },
  {
    "id": "virgin-mojito",
    "name": "Virgin mojito · cucumber & mint",
    "category": "drink",
    "section": "Beverages",
    "price": 10,
    "cost": 2.4,
    "allergens": [],
    "desc": "Alcohol-free lime, mint, cucumber and soda with fresh aroma.",
    "ingredients": [
      [
        "Lime",
        "kg",
        0.04,
        6.0,
        "produce"
      ],
      [
        "Mint",
        "kg",
        0.004,
        15.0,
        "produce"
      ],
      [
        "Cucumber",
        "kg",
        0.035,
        2.5,
        "produce"
      ],
      [
        "Sugar syrup",
        "L",
        0.02,
        4.0,
        "bar"
      ],
      [
        "Soda water",
        "L",
        0.15,
        1.2,
        "bar"
      ]
    ],
    "method": "Muddle cucumber and mint gently, add lime and syrup, fill with ice and top with soda.",
    "prepTime": "5 min",
    "cookTime": "0 min",
    "station": "Bar",
    "photo": 62
  },
  {
    "id": "berry-iced-tea",
    "name": "Blackberry & hibiscus iced tea",
    "category": "drink",
    "section": "Beverages",
    "price": 9,
    "cost": 2.1,
    "allergens": [],
    "desc": "Cold-brew hibiscus and black tea with blackberry, citrus and mint.",
    "ingredients": [
      [
        "Black tea",
        "kg",
        0.004,
        24.0,
        "pantry"
      ],
      [
        "Hibiscus",
        "kg",
        0.003,
        28.0,
        "pantry"
      ],
      [
        "Blackberries",
        "kg",
        0.04,
        16.0,
        "produce"
      ],
      [
        "Lemon",
        "kg",
        0.02,
        4.0,
        "produce"
      ],
      [
        "Sugar syrup",
        "L",
        0.015,
        4.0,
        "bar"
      ]
    ],
    "method": "Brew and chill tea, shake with berry syrup and citrus, then pour over fresh ice.",
    "prepTime": "8 min",
    "cookTime": "5 min",
    "station": "Bar",
    "photo": 63
  },
  {
    "id": "passionfruit-cooler",
    "name": "Passion fruit & ginger cooler",
    "category": "drink",
    "section": "Beverages",
    "price": 11,
    "cost": 2.8,
    "allergens": [],
    "desc": "Tropical passion fruit, ginger, lime and sparkling water.",
    "ingredients": [
      [
        "Passion fruit purée",
        "L",
        0.05,
        12.0,
        "bar"
      ],
      [
        "Ginger",
        "kg",
        0.006,
        8.0,
        "produce"
      ],
      [
        "Lime",
        "kg",
        0.025,
        6.0,
        "produce"
      ],
      [
        "Honey",
        "kg",
        0.015,
        9.0,
        "pantry"
      ],
      [
        "Sparkling water",
        "L",
        0.15,
        1.2,
        "bar"
      ]
    ],
    "method": "Shake passion fruit, ginger syrup, honey and lime; strain over ice and top with sparkling water.",
    "prepTime": "6 min",
    "cookTime": "0 min",
    "station": "Bar",
    "photo": 64
  },
  {
    "id": "wine-pinot-noir",
    "name": "Pinot Noir · cool-climate red",
    "category": "wine",
    "section": "Wine list",
    "price": 16,
    "cost": 5.8,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Light-bodied red with cherry, forest floor and fine acidity.",
    "ingredients": [
      [
        "Pinot Noir",
        "L",
        0.15,
        11.0,
        "wine"
      ]
    ],
    "method": "Confirm vintage and bottle condition, select a suitable red-wine glass, present and pour the agreed measure.",
    "prepTime": "3 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 47
  },
  {
    "id": "wine-cabernet",
    "name": "Cabernet Sauvignon · structured red",
    "category": "wine",
    "section": "Wine list",
    "price": 17,
    "cost": 6.2,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Structured red with blackcurrant, cedar and firm tannins.",
    "ingredients": [
      [
        "Cabernet Sauvignon",
        "L",
        0.15,
        12.0,
        "wine"
      ]
    ],
    "method": "Check the vintage and serving temperature, present the label, open cleanly and offer a measured taste.",
    "prepTime": "4 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 59
  },
  {
    "id": "wine-sauvignon",
    "name": "Sauvignon Blanc · crisp white",
    "category": "wine",
    "section": "Wine list",
    "price": 15,
    "cost": 5.4,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Fresh white with citrus, green apple and herbal notes.",
    "ingredients": [
      [
        "Sauvignon Blanc",
        "L",
        0.15,
        10.5,
        "wine"
      ]
    ],
    "method": "Chill to the house standard, use a white-wine glass and pour without overfilling.",
    "prepTime": "3 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 60
  },
  {
    "id": "wine-chardonnay",
    "name": "Chardonnay · lightly oaked white",
    "category": "wine",
    "section": "Wine list",
    "price": 17,
    "cost": 6.3,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Rounded white with orchard fruit, subtle oak and creamy texture.",
    "ingredients": [
      [
        "Chardonnay",
        "L",
        0.15,
        12.5,
        "wine"
      ]
    ],
    "method": "Check bottle and vintage, choose a suitable glass and describe oak and texture accurately.",
    "prepTime": "3 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 61
  },
  {
    "id": "wine-rose",
    "name": "Provence rosé · dry & delicate",
    "category": "wine",
    "section": "Wine list",
    "price": 15,
    "cost": 5.2,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Pale dry rosé with red berry, citrus and a clean finish.",
    "ingredients": [
      [
        "Provence rosé",
        "L",
        0.15,
        10.0,
        "wine"
      ]
    ],
    "method": "Keep chilled, present the bottle and pour a small tasting measure before service.",
    "prepTime": "3 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 66
  },
  {
    "id": "wine-riesling",
    "name": "Riesling · aromatic off-dry white",
    "category": "wine",
    "section": "Wine list",
    "price": 16,
    "cost": 5.7,
    "allergens": [
      "Sulphites"
    ],
    "desc": "Aromatic white with lime, stone fruit and balanced acidity.",
    "ingredients": [
      [
        "Riesling",
        "L",
        0.15,
        11.0,
        "wine"
      ]
    ],
    "method": "Confirm sweetness level with the guest, present the bottle and explain the pairing profile.",
    "prepTime": "3 min",
    "cookTime": "0 min",
    "station": "Wine service",
    "photo": 67
  },
  {
    "id": "coffee-cappuccino",
    "name": "Cappuccino",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 7,
    "cost": 1.7,
    "allergens": [
      "Dairy"
    ],
    "desc": "Espresso with balanced steamed milk and a fine microfoam cap.",
    "ingredients": [
      [
        "Coffee beans",
        "kg",
        0.018,
        28.0,
        "coffee"
      ],
      [
        "Milk",
        "L",
        0.12,
        2.4,
        "dairy"
      ]
    ],
    "method": "Purge the group head, dose and tamp evenly, extract espresso and texture milk to glossy microfoam.",
    "prepTime": "4 min",
    "cookTime": "1 min",
    "station": "Coffee bar",
    "photo": 59
  },
  {
    "id": "coffee-flat-white",
    "name": "Flat white",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 7,
    "cost": 1.7,
    "allergens": [
      "Dairy"
    ],
    "desc": "Double espresso with a thin layer of velvety microfoam.",
    "ingredients": [
      [
        "Coffee beans",
        "kg",
        0.018,
        28.0,
        "coffee"
      ],
      [
        "Milk",
        "L",
        0.1,
        2.4,
        "dairy"
      ]
    ],
    "method": "Dial in a double espresso, steam milk with fine texture and pour a thin integrated microfoam layer.",
    "prepTime": "4 min",
    "cookTime": "1 min",
    "station": "Coffee bar",
    "photo": 60
  },
  {
    "id": "coffee-americano",
    "name": "Americano",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 6,
    "cost": 1.4,
    "allergens": [],
    "desc": "Double espresso lengthened with hot water to preserve crema and aroma.",
    "ingredients": [
      [
        "Coffee beans",
        "kg",
        0.018,
        28.0,
        "coffee"
      ],
      [
        "Filtered water",
        "L",
        0.18,
        0.2,
        "bar"
      ]
    ],
    "method": "Prepare hot water in the cup, extract a double espresso and combine to the house ratio.",
    "prepTime": "3 min",
    "cookTime": "1 min",
    "station": "Coffee bar",
    "photo": 61
  },
  {
    "id": "coffee-mocha",
    "name": "Dark chocolate mocha",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 8,
    "cost": 2.1,
    "allergens": [
      "Dairy",
      "Soy"
    ],
    "desc": "Espresso, dark chocolate and steamed milk finished with cocoa.",
    "ingredients": [
      [
        "Coffee beans",
        "kg",
        0.018,
        28.0,
        "coffee"
      ],
      [
        "Milk",
        "L",
        0.16,
        2.4,
        "dairy"
      ],
      [
        "Dark chocolate",
        "kg",
        0.02,
        18.0,
        "pantry"
      ],
      [
        "Cocoa",
        "kg",
        0.003,
        16.0,
        "pantry"
      ]
    ],
    "method": "Dissolve chocolate into espresso, steam milk to a glossy texture and combine without scorching.",
    "prepTime": "5 min",
    "cookTime": "1 min",
    "station": "Coffee bar",
    "photo": 62
  },
  {
    "id": "coffee-iced-latte",
    "name": "Iced vanilla latte",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 8,
    "cost": 2.0,
    "allergens": [
      "Dairy"
    ],
    "desc": "Double espresso, cold milk, vanilla and ice in a tall glass.",
    "ingredients": [
      [
        "Coffee beans",
        "kg",
        0.018,
        28.0,
        "coffee"
      ],
      [
        "Milk",
        "L",
        0.18,
        2.4,
        "dairy"
      ],
      [
        "Vanilla syrup",
        "L",
        0.02,
        8.0,
        "bar"
      ],
      [
        "Ice",
        "kg",
        0.12,
        0.2,
        "bar"
      ]
    ],
    "method": "Fill a chilled glass with ice, add vanilla and cold milk, then pour fresh espresso over the top.",
    "prepTime": "4 min",
    "cookTime": "0 min",
    "station": "Coffee bar",
    "photo": 63
  },
  {
    "id": "coffee-matcha-latte",
    "name": "Iced matcha oat latte",
    "category": "coffee",
    "section": "Coffee bar",
    "price": 9,
    "cost": 2.5,
    "allergens": [
      "Oats"
    ],
    "desc": "Ceremonial-style matcha whisked smooth with chilled oat drink.",
    "ingredients": [
      [
        "Matcha powder",
        "kg",
        0.004,
        65.0,
        "coffee"
      ],
      [
        "Oat drink",
        "L",
        0.18,
        3.0,
        "dairy"
      ],
      [
        "Vanilla syrup",
        "L",
        0.01,
        8.0,
        "bar"
      ],
      [
        "Ice",
        "kg",
        0.12,
        0.2,
        "bar"
      ]
    ],
    "method": "Sift matcha, whisk with a little cool water until smooth, add ice and oat drink and stir to order.",
    "prepTime": "5 min",
    "cookTime": "0 min",
    "station": "Coffee bar",
    "photo": 64
  },
  {
    "id": "combo-brunch",
    "name": "Weekend brunch board",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 28,
    "cost": 8.2,
    "allergens": [
      "Gluten",
      "Egg",
      "Dairy"
    ],
    "desc": "Eggs, sourdough, avocado, grilled tomato and filter coffee.",
    "ingredients": [
      [
        "Eggs",
        "kg",
        0.1,
        5.0,
        "protein"
      ],
      [
        "Sourdough",
        "kg",
        0.08,
        4.0,
        "pantry"
      ],
      [
        "Avocado",
        "kg",
        0.05,
        8.0,
        "produce"
      ],
      [
        "Tomatoes",
        "kg",
        0.08,
        4.0,
        "produce"
      ],
      [
        "Coffee beans",
        "kg",
        0.01,
        28.0,
        "coffee"
      ]
    ],
    "method": "Coordinate toast, eggs and grilled tomato so all elements reach the pass together; brew coffee on ticket.",
    "prepTime": "12 min",
    "cookTime": "8 min",
    "station": "Service pass",
    "photo": 62
  },
  {
    "id": "combo-steak-dinner",
    "name": "Steak dinner for two",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 72,
    "cost": 25.0,
    "allergens": [
      "Dairy"
    ],
    "desc": "Two ribeye portions, shared fries, salad and two soft drinks.",
    "ingredients": [
      [
        "Ribeye steak",
        "kg",
        0.42,
        35.0,
        "protein"
      ],
      [
        "Potatoes",
        "kg",
        0.3,
        2.4,
        "produce"
      ],
      [
        "Romaine",
        "kg",
        0.08,
        6.0,
        "produce"
      ],
      [
        "Tomatoes",
        "kg",
        0.08,
        4.0,
        "produce"
      ],
      [
        "Sparkling water",
        "L",
        0.5,
        1.2,
        "bar"
      ]
    ],
    "method": "Fire both steaks to the agreed doneness, batch fries, dress the salad last and coordinate the table handoff.",
    "prepTime": "18 min",
    "cookTime": "15 min",
    "station": "Service pass",
    "photo": 63
  },
  {
    "id": "combo-vegan-lunch",
    "name": "Plant-powered lunch set",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 25,
    "cost": 7.1,
    "allergens": [
      "Sesame"
    ],
    "desc": "Seasonal soup, quinoa bowl and hibiscus iced tea; fully plant-based.",
    "ingredients": [
      [
        "Quinoa",
        "kg",
        0.07,
        8.0,
        "pantry"
      ],
      [
        "Chickpeas",
        "kg",
        0.06,
        3.0,
        "pantry"
      ],
      [
        "Vegetable stock",
        "L",
        0.15,
        2.0,
        "pantry"
      ],
      [
        "Seasonal vegetables",
        "kg",
        0.15,
        4.0,
        "produce"
      ],
      [
        "Hibiscus tea",
        "kg",
        0.003,
        28.0,
        "pantry"
      ]
    ],
    "method": "Check every component is plant-based, portion the bowl and soup consistently and prepare the tea in advance.",
    "prepTime": "15 min",
    "cookTime": "15 min",
    "station": "Service pass",
    "photo": 64
  },
  {
    "id": "combo-kids",
    "name": "Little guests’ meal",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 16,
    "cost": 4.8,
    "allergens": [
      "Gluten",
      "Dairy"
    ],
    "desc": "Mini chicken fillet, potato wedges, cucumber sticks and fruit.",
    "ingredients": [
      [
        "Chicken breast",
        "kg",
        0.1,
        9.0,
        "protein"
      ],
      [
        "Potatoes",
        "kg",
        0.12,
        2.4,
        "produce"
      ],
      [
        "Cucumber",
        "kg",
        0.04,
        2.5,
        "produce"
      ],
      [
        "Apple",
        "kg",
        0.05,
        3.2,
        "produce"
      ],
      [
        "Yoghurt dip",
        "kg",
        0.025,
        4.0,
        "dairy"
      ]
    ],
    "method": "Confirm the child’s allergy notes, cook chicken thoroughly, cut food safely and serve fruit separately.",
    "prepTime": "10 min",
    "cookTime": "12 min",
    "station": "Service pass",
    "photo": 65
  },
  {
    "id": "combo-afternoon-tea",
    "name": "Afternoon tea for two",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 38,
    "cost": 11.5,
    "allergens": [
      "Gluten",
      "Egg",
      "Dairy",
      "Tree nuts"
    ],
    "desc": "Tea selection, finger sandwiches, scones, jam and mini pastries.",
    "ingredients": [
      [
        "Bread",
        "kg",
        0.1,
        3.0,
        "pantry"
      ],
      [
        "Cream cheese",
        "kg",
        0.04,
        9.0,
        "dairy"
      ],
      [
        "Flour",
        "kg",
        0.08,
        2.0,
        "pantry"
      ],
      [
        "Butter",
        "kg",
        0.035,
        9.0,
        "dairy"
      ],
      [
        "Jam",
        "kg",
        0.04,
        5.0,
        "pantry"
      ],
      [
        "Tea",
        "kg",
        0.006,
        24.0,
        "pantry"
      ]
    ],
    "method": "Prepare savoury and sweet tiers separately, check dietary notes and brew tea to the selected strength.",
    "prepTime": "25 min",
    "cookTime": "18 min",
    "station": "Service pass",
    "photo": 66
  },
  {
    "id": "combo-tasting",
    "name": "Chef’s seasonal tasting menu",
    "category": "combo",
    "section": "Promotions & combos",
    "price": 64,
    "cost": 20.0,
    "allergens": [
      "Check each course"
    ],
    "desc": "Five small courses showcasing seasonal produce, fish, vegetarian cooking and dessert.",
    "ingredients": [
      [
        "Seasonal vegetables",
        "kg",
        0.12,
        4.0,
        "produce"
      ],
      [
        "White fish",
        "kg",
        0.08,
        22.0,
        "seafood"
      ],
      [
        "Mushrooms",
        "kg",
        0.07,
        6.4,
        "produce"
      ],
      [
        "Risotto rice",
        "kg",
        0.06,
        4.5,
        "pantry"
      ],
      [
        "Berries",
        "kg",
        0.04,
        16.0,
        "produce"
      ],
      [
        "Cream",
        "L",
        0.04,
        5.0,
        "dairy"
      ]
    ],
    "method": "Read the full tasting sequence, confirm allergens for every course and pace the kitchen pass with the floor lead.",
    "prepTime": "35 min",
    "cookTime": "25 min",
    "station": "Service pass",
    "photo": 67
  }
];
const recipePhotoPool=[62,63,64,65,66,67,68,69,70,71,72,73,74,75];
const recipePhotoCount={};
const inspirationByCategory={snack:['BBC Good Food · dinner party starters','https://www.bbcgoodfood.com/recipes/collection/dinner-party-starter-recipes'],salad:['BBC Good Food · vegetarian salads','https://www.bbcgoodfood.com/recipes/collection/vegetarian-salad-recipes'],meat:['BBC Good Food · dinner party mains','https://www.bbcgoodfood.com/recipes/collection/dinner-party-main-recipes'],fish:['BBC Good Food · dinner party mains','https://www.bbcgoodfood.com/recipes/collection/dinner-party-main-recipes'],vegetarian:['BBC Good Food · vegetarian starters','https://www.bbcgoodfood.com/recipes/collection/vegetarian-starter-recipes'],dessert:['BBC Good Food · easy but impressive recipes','https://www.bbcgoodfood.com/recipes/collection/easy-impressive-recipes'],drink:['Food Network · drinks and cocktail recipe collection','https://www.foodnetwork.com/recipes'],wine:['Food Network · beverage service references','https://www.foodnetwork.com/recipes'],coffee:['Serious Eats · coffee and technique references','https://www.seriouseats.com'],combo:['BBC Good Food · entertaining and party food','https://www.bbcgoodfood.com/recipes/collection/easy-entertaining-recipes']};
for(const d of extraMenu){const photoIndex=recipePhotoCount[d.category]||0;recipePhotoCount[d.category]=photoIndex+1;d.photo=recipePhotoPool[(photoIndex*3+(['snack','salad','meat','fish','vegetarian','dessert','drink','wine','coffee','combo'].indexOf(d.category)*2))%recipePhotoPool.length];d.chef='Golden Service Quest kitchen';d.signature=false;d.source='';d.referenceLabel=inspirationByCategory[d.category]?.[0]||'Recipe research references';d.referenceUrl=inspirationByCategory[d.category]?.[1]||'https://www.bbcgoodfood.com/';d.recipeSteps=[
{prompt:`Mise en place: ${d.name}. Review the ingredient list, portion specification and declared allergens.`,options:[['Weigh the listed quantities, prepare a clean station and verify labels and cross-contact controls.',1,'Correct: accurate mise en place and allergen checks come before production.'],['Start production before checking the guest notes or ingredient labels.',0,'The ticket and allergen controls must be checked first.']]},
{prompt:`Core technique: ${d.method}`,options:[['Use the specified technique, control time and temperature, and check the product at the critical stage.',1,'Correct: technique and process control protect the intended result.'],['Skip the process controls and rely on appearance alone.',0,'Visual appearance alone is not a reliable process or safety check.']]},
{prompt:`Timing and station coordination: prepare this item in ${d.prepTime} preparation and ${d.cookTime} production/service time.`,options:[['Coordinate mise en place, station capacity and the pickup time; communicate any delay to the pass.',1,'Correct: timing and clear handoffs protect the whole order.'],['Begin only when the ticket is already overdue and do not inform the team.',0,'The team needs a realistic pickup plan and early communication.']]},
{prompt:`Final quality check: finish and present ${d.name}.`,options:[['Verify portion, temperature or serve specification, presentation and allergen handoff before release.',1,'Correct: the final check connects product quality and guest safety.'],['Send the item without checking the specification or communicating modifiers.',0,'Every item must match its ticket and guest requirements.']]}
];
MENU.push(d);RECIPES.push({id:d.id,title:d.name,yield:d.category==='wine'?'150 ml service pour':d.category==='combo'?'1 set': '1 service portion',allergens:d.allergens.join(', ')||'No declared allergens; verify supplier labels',source:d.source,steps:d.recipeSteps,method:d.method,prepTime:d.prepTime,cookTime:d.cookTime,station:d.station});}
})();
