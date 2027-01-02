export const PRODUCTS_DATA = [
  {
    id: 'samosa-kerala',
    name: 'Artisanal kerala Samosa',
    category: 'traditional',
    subCategory: 'Traditional Classics',
    badge: 'Bestseller',
    badgeColor: 'bg-amber-500',
    isVeg: true,
    rating: 4.9,
    reviewsCount: 1420,
    price: 189,
    originalPrice: 220,
    packSize: '12 Pieces (480g)',
    prepTime: '5-6 mins',
    shortDesc: 'Crisp, hand-folded flaky pastry loaded with aromatic spiced potatoes, sweet green peas, and whole roasted coriander.',
    longDesc: 'Our flagship Kerala Samosas bring the iconic street-side crunch directly to your table. Hand-folded using our traditional ajwain pastry formula and packed with chunks of tender potatoes tempered with cumin, whole coriander seeds, ginger, and green chilies. Flash-frozen raw at -38°C to ensure the pastry puffs up extraordinarily flaky, light, and crisp when dropped into hot oil or your air fryer.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    cookingMethods: {
      airFry: {
        temp: '180°C (355°F)',
        time: '12-14 mins',
        instructions: 'Preheat air fryer to 180°C. Lightly brush or spray samosas with oil. Air fry for 12-14 mins, turning halfway until golden brown and flaky.'
      },
      deepFry: {
        temp: '170°C - 175°C',
        time: '5-6 mins',
        instructions: 'Do not thaw. Heat refined vegetable oil. Gently immerse samosas and fry on medium heat for 5-6 mins until crisp golden-brown. Drain on paper towels.'
      },
      ovenBake: {
        temp: '200°C (390°F)',
        time: '18-20 mins',
        instructions: 'Preheat oven. Arrange on a greased baking sheet. Brush tops with olive or mustard oil. Bake for 18-20 mins until crisp.'
      }
    },
    nutrition: {
      calories: '185 kcal per piece',
      protein: '3.8g',
      carbs: '22g',
      fat: '9.2g',
      sodium: '190mg'
    },
    ingredients: ['Refined Wheat Flour (Maida)', 'Potatoes (45%)', 'Green Peas (12%)', 'Pure Cold-Pressed Oil', 'Fresh Ginger', 'Green Chillies', 'Carom Seeds (Ajwain)', 'Rock Salt', 'Handcrafted Garam Masala'],
    pairings: ['Classic Mint-Coriander Chutney', 'Sweet Tamarind-Saunth Chutney', 'Masala Chai'],
    airFryerFriendly: true
  },
  {
    id: 'Cutlet',
    name: 'Crispy Cutlet',
    category: 'crispy',
    subCategory: 'Crispy Bites',
    badge: 'Popular',
    badgeColor: 'bg-emerald-600',
    isVeg: true,
    rating: 4.8,
    reviewsCount: 980,
    price: 199,
    originalPrice: 240,
    packSize: '10 Rolls (350g)',
    prepTime: '4-5 mins',
    shortDesc: 'Very popular across India—especially as a tea-time snack in Kerala',
    longDesc: 'Very popular across India—especially as a tea-time snack in Kerala—these are thick, oval or round patties made from mashed potatoes mixed with minced meat (beef, chicken, or mutton), fish, or mixed vegetables. The mixture is seasoned with aromatic spices like garam masala, ginger, garlic, green chilies, and curry leaves, dipped in egg or batter, coated in breadcrumbs, and deep-fried until golden brown.',
    image: '/Cutlet.jpeg',
    cookingMethods: {
      airFry: {
        temp: '190°C (375°F)',
        time: '9-11 mins',
        instructions: 'Spray rolls with light cooking oil. Cook at 190°C for 9-11 mins, flipping once at 5 minutes until uniformly blistered and golden.'
      },
      deepFry: {
        temp: '180°C',
        time: '3-4 mins',
        instructions: 'Drop unthawed spring rolls directly into hot oil. Fry on medium flame for 3-4 mins until shimmering golden-crisp.'
      },
      ovenBake: {
        temp: '210°C (410°F)',
        time: '14-16 mins',
        instructions: 'Bake on middle rack at 210°C for 14-16 mins, brushing with vegetable oil for extra shatter-crunch.'
      }
    },
    nutrition: {
      calories: '115 kcal per roll',
      protein: '2.5g',
      carbs: '15g',
      fat: '5.1g',
      sodium: '210mg'
    },
    ingredients: ['Bread flacks', 'Cabbage', 'Carrots', 'Bell Peppers', 'Sesame Oil', 'Naturally Brewed Soy Sauce', 'White Pepper', 'Garlic'],
    pairings: ['Sweet Chili Garlic Dip', 'Spicy Schezwan Dip', 'Plum Sauce'],
    airFryerFriendly: true
  },
  {
    id: 'Unnakazha',
    name: 'Unnakazha oru kayiada',
    category: 'traditional',
    subCategory: 'Traditional Classics',
    badge: 'Authentic Heritage',
    badgeColor: 'bg-orange-600',
    isVeg: true,
    rating: 4.95,
    reviewsCount: 2150,
    price: 145,
    originalPrice: 175,
    packSize: '5 Jumbo Unnakazha (400g)',
    prepTime: '3 mins on Tawa',
    shortDesc: 'Filling preference (traditional sweet coconut-cashew, or egg-based mutta mala style filling)',
    longDesc: 'Unnakaya (unnakazha) is a traditional sweet, spindle-shaped snack from Kerala’s Malabar region. It features a golden-fried outer shell of mashed ripe Nendran plantains stuffed with a rich, ghee-roasted filling of grated coconut, sugar, cashews, raisins, and cardamom. It is a popular evening tea-time treat and a staple during Ramadan Iftar.',
    image: '/Unnakazha.jpeg',
    cookingMethods: {
      airFry: {
        temp: '180°C',
        time: '4 mins',
        instructions: 'Lightly warm in air fryer for 3-4 mins until crisp and puffed.'
      },
      deepFry: {
        temp: 'Tawa Pan Roast',
        time: '3 mins',
        instructions: 'Heat a heavy iron tawa. Place frozen porotta directly onto the hot tawa. Cook each side for 1.5 mins pressing gently with butter or ghee. Clap warm porotta to separate layers!'
      },
      ovenBake: {
        temp: '190°C',
        time: '6 mins',
        instructions: 'Wrap loosely in parchment and heat for 6 mins until soft and layered.'
      }
    },
    nutrition: {
      calories: '240 kcal per piece',
      protein: '5.2g',
      carbs: '38g',
      fat: '7.8g',
      sodium: '260mg'
    },
    ingredients: ['Premium Refined Rice', 'Purified Water', 'Cold-Pressed Vegetable Oil', 'Bannana', 'Cane Sugar', 'Coconut'],
    pairings: ['Tea', 'Coffee', 'Banana fry', ''],
    airFryerFriendly: false
  },
  // {
  //   id: 'cheese-corn-poppers',
  //   name: 'Gooey Mozzarella & Jalapeño Poppers',
  //   category: 'crispy',
  //   subCategory: 'Crispy Bites',
  //   badge: 'Air-Fryer Hero',
  //   badgeColor: 'bg-yellow-500',
  //   isVeg: true,
  //   rating: 4.88,
  //   reviewsCount: 870,
  //   price: 229,
  //   originalPrice: 260,
  //   packSize: '15 Bites (360g)',
  //   prepTime: '4 mins',
  //   shortDesc: 'Melty stringy mozzarella, sharp cheddar, sweet corn kernels, and tangy jalapeños inside a crunchy panko crust.',
  //   longDesc: 'The ultimate party favorite! An indulgent blend of 100% real mozzarella and mature cheddar cheeses stuffed with sweet American corn and pickling jalapeños, double-coated in artisanal panko breadcrumbs for that mouth-watering cheese pull.',
  //   image: 'https://images.unsplash.com/photo-1548340749-47575226ec0d?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '185°C (365°F)',
  //       time: '7-8 mins',
  //       instructions: 'Do not thaw. Place in single layer in air fryer basket. Cook at 185°C for 7-8 mins until crisp. Let rest 1 min before serving to allow molten cheese to settle.'
  //     },
  //     deepFry: {
  //       temp: '175°C',
  //       time: '3-4 mins',
  //       instructions: 'Deep fry in medium hot oil for 3-4 mins until golden. Do not pierce to prevent cheese leakage.'
  //     },
  //     ovenBake: {
  //       temp: '200°C (390°F)',
  //       time: '10-12 mins',
  //       instructions: 'Bake on middle rack for 10-12 mins until panko breadcrumbs are golden-brown.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '160 kcal per 3 pieces',
  //     protein: '6.4g',
  //     carbs: '14g',
  //     fat: '8.9g',
  //     sodium: '280mg'
  //   },
  //   ingredients: ['Real Mozzarella Cheese (35%)', 'Cheddar Cheese (15%)', 'Sweet Corn (18%)', 'Pickled Jalapeños', 'Panko Breadcrumbs', 'Seasoning Herbs', 'Black Pepper'],
  //   pairings: ['Garlic Herb Aioli', 'Chipotle Ranch Dip', 'Spicy Marinara Sauce'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'veg-cutlet-crispy',
  //   name: 'Spiced Beetroot & Veggie Croquettes',
  //   category: 'veg',
  //   subCategory: 'Veg Delights',
  //   badge: 'Chef Special',
  //   badgeColor: 'bg-rose-600',
  //   isVeg: true,
  //   rating: 4.79,
  //   reviewsCount: 640,
  //   price: 175,
  //   originalPrice: 210,
  //   packSize: '8 Cutlets (400g)',
  //   prepTime: '5 mins',
  //   shortDesc: 'A classic teatime delicacy made with sweet beetroot, potatoes, carrots, roasted peanuts, and fragrant fennel seeds.',
  //   longDesc: 'Recreating old-world railway and tea-stall nostalgia! Made with grated fresh beetroot, mash potatoes, green peas, and carrots tossed with toasted fennel, cinnamon, and crunchy peanuts, rolled in rustic breadcrumbs for a heart-warming crunch.',
  //   image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '180°C',
  //       time: '10-12 mins',
  //       instructions: 'Air fry with minimal oil spray for 10-12 mins, turning midway for an even deep ruby-golden crunch.'
  //     },
  //     deepFry: {
  //       temp: '170°C',
  //       time: '4 mins',
  //       instructions: 'Gently shallow or deep fry in hot oil for 4 mins until outer crust turns crunchy.'
  //     },
  //     ovenBake: {
  //       temp: '190°C',
  //       time: '15 mins',
  //       instructions: 'Bake at 190°C for 15 mins on parchment paper lined tray.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '145 kcal per cutlet',
  //     protein: '3.1g',
  //     carbs: '20g',
  //     fat: '6.2g',
  //     sodium: '180mg'
  //   },
  //   ingredients: ['Beetroot (30%)', 'Potatoes', 'Carrots', 'Green Peas', 'Crushed Peanuts', 'Fennel Seeds', 'Cumin', 'Breadcrumbs', 'Ginger-Garlic Paste'],
  //   pairings: ['Tangy Kasundi Mustard', 'Tomato Relish', 'Pickled Red Onions'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'chicken-crispy-tenders',
  //   name: 'Buttermilk Crispy Chicken Tenders',
  //   category: 'nonveg',
  //   subCategory: 'Non-Veg Specials',
  //   badge: 'High Protein',
  //   badgeColor: 'bg-red-600',
  //   isVeg: false,
  //   rating: 4.92,
  //   reviewsCount: 1680,
  //   price: 279,
  //   originalPrice: 320,
  //   packSize: '10 Strips (450g)',
  //   prepTime: '6 mins',
  //   shortDesc: 'Tender chicken breast fillets marinated in spiced buttermilk, coated in a super-crunchy seasoned cornflake crust.',
  //   longDesc: '100% prime boneless chicken breast tenderloins, steeped for 12 hours in real spiced buttermilk with smoked paprika, garlic, and cracked peppercorns. Coated with our signature jagged crunch batter and flash-frozen raw so that the chicken stays extraordinarily juicy and steaming on the inside while frying to an ultra-crunchy crust.',
  //   image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '200°C (390°F)',
  //       time: '10-12 mins',
  //       instructions: 'Cook in single layer at 200°C for 10-12 mins until crust is golden and chicken reaches 74°C internal temperature.'
  //     },
  //     deepFry: {
  //       temp: '175°C',
  //       time: '5-6 mins',
  //       instructions: 'Deep fry directly from frozen in medium-hot oil for 5-6 mins until floating and golden brown.'
  //     },
  //     ovenBake: {
  //       temp: '210°C (410°F)',
  //       time: '16-18 mins',
  //       instructions: 'Bake on a wire rack over a baking sheet for 16-18 mins for supreme 360-degree crunch.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '190 kcal per 2 tenders',
  //     protein: '19.5g',
  //     carbs: '11g',
  //     fat: '7.8g',
  //     sodium: '320mg'
  //   },
  //   ingredients: ['Boneless Chicken Breast (70%)', 'Cultured Buttermilk', 'Refined Wheat Flour', 'Cornflake Flakes', 'Smoked Paprika', 'Garlic Powder', 'Onion Powder', 'Sea Salt', 'Black Pepper'],
  //   pairings: ['Smoky Honey Mustard', 'Peri-Peri Mayo', 'Ranch Sauce'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'chicken-momos-darjeeling',
  //   name: 'Darjeeling Steamed/Fried Chicken Momos',
  //   category: 'nonveg',
  //   subCategory: 'Non-Veg Specials',
  //   badge: 'Street Legend',
  //   badgeColor: 'bg-red-700',
  //   isVeg: false,
  //   rating: 4.89,
  //   reviewsCount: 1350,
  //   price: 249,
  //   originalPrice: 285,
  //   packSize: '12 Dumplings (360g)',
  //   prepTime: '5 mins',
  //   shortDesc: 'Juicy minced chicken infused with ginger, coriander, scallions, and Himalayan herbs wrapped in thin silky dough.',
  //   longDesc: 'Crafted following legendary Darjeeling and Nepali recipes. Juicy chicken mince blended with mountain herbs and scallions, sealed in translucent hand-pinched wrappers. Flash-frozen to retain internal broth. Steam for melt-in-mouth softness or deep/air-fry for crispy momos with a hot soup burst!',
  //   image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '180°C',
  //       time: '8 mins',
  //       instructions: 'Lightly coat with sesame oil. Air fry at 180°C for 8 mins for kurkure crispy momos.'
  //     },
  //     deepFry: {
  //       temp: '175°C',
  //       time: '4 mins',
  //       instructions: 'Drop directly into hot oil and fry for 4 mins until wrapper blisters into golden crunch.'
  //     },
  //     ovenBake: {
  //       temp: 'Steam on Stove',
  //       time: '6 mins',
  //       instructions: 'Place in steamer basket over boiling water for 6 mins until skins are translucent and glossy.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '155 kcal per 3 momos',
  //     protein: '11.8g',
  //     carbs: '16g',
  //     fat: '4.5g',
  //     sodium: '240mg'
  //   },
  //   ingredients: ['Minced Chicken Breast & Thigh (60%)', 'Fine Flour Dough', 'Scallions', 'Fresh Ginger', 'Coriander Root', 'Cold Pressed Sesame Oil', 'White Pepper'],
  //   pairings: ['Fire-Roasted Tomato Chili Chutney', 'Garlic Soya Dip', 'Clear Bone Broth'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'paneer-tikka-bites',
  //   name: 'Tandoori Spiced Paneer Tikka Pops',
  //   category: 'veg',
  //   subCategory: 'Veg Delights',
  //   badge: 'Rich & Creamy',
  //   badgeColor: 'bg-emerald-700',
  //   isVeg: true,
  //   rating: 4.84,
  //   reviewsCount: 790,
  //   price: 239,
  //   originalPrice: 275,
  //   packSize: '12 Cubes (360g)',
  //   prepTime: '5 mins',
  //   shortDesc: 'Tender cubes of farm-fresh malai paneer marinated in hung curd, Kashmiri deggi mirch, and kasuri methi in a crunch coat.',
  //   longDesc: 'Made exclusively from fresh malai paneer sourced from local dairy cooperatives. Marinated in spiced Greek curd with cold-pressed mustard oil, fenugreek leaves, and tandoori spices. Flash frozen immediately to preserve that soft, spongy texture inside an ultra-crispy outer layer.',
  //   image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '190°C',
  //       time: '8-9 mins',
  //       instructions: 'Air fry at 190°C for 8-9 mins until edges are charred tandoori style and crunchy.'
  //     },
  //     deepFry: {
  //       temp: '175°C',
  //       time: '3 mins',
  //       instructions: 'Flash fry in hot oil for 3 mins. Paneer remains pillowy inside while crust stays crisp.'
  //     },
  //     ovenBake: {
  //       temp: '200°C',
  //       time: '12 mins',
  //       instructions: 'Bake at 200°C for 12 mins with a spray of mustard oil.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '180 kcal per 3 pieces',
  //     protein: '8.9g',
  //     carbs: '12g',
  //     fat: '11.2g',
  //     sodium: '220mg'
  //   },
  //   ingredients: ['Fresh Malai Paneer (55%)', 'Hung Curd', 'Mustard Oil', 'Kashmiri Deggi Mirch', 'Roasted Gram Flour (Besan)', 'Kasuri Methi', 'Chaat Masala'],
  //   pairings: ['Mint & Spiced Yogurt Dip', 'Lachha Pyaaz (Onion Rings)', 'Lemon Wedges'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'peri-peri-fries',
  //   name: 'Super-Crisp Belgian Style Fries + Peri-Peri Mix',
  //   category: 'crispy',
  //   subCategory: 'Crispy Bites',
  //   badge: '100% Crisp Guaranteed',
  //   badgeColor: 'bg-amber-600',
  //   isVeg: true,
  //   rating: 4.91,
  //   reviewsCount: 1890,
  //   price: 159,
  //   originalPrice: 190,
  //   packSize: 'Jumbo Pack (500g)',
  //   prepTime: '4 mins',
  //   shortDesc: 'Grade-A Idaho potatoes cut to 9mm thickness, par-cooked and flash frozen. Includes a free sachet of artisan peri-peri seasoning.',
  //   longDesc: 'We selected high-solid Idaho potatoes, blanched them to remove starch, and flash-fried them in sunflower oil before deep-freezing at -38°C. This dual-cook process guarantees a glass-like crunch on the outside and a pillowy, fluffy baked-potato interior. Comes with our signature fiery African Bird\'s Eye chili seasoning sachet.',
  //   image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '200°C (390°F)',
  //       time: '12 mins',
  //       instructions: 'Shake basket midway at 6 mins. Cook for 12 mins until golden and crispy. Toss immediately in a bowl with seasoning.'
  //     },
  //     deepFry: {
  //       temp: '180°C',
  //       time: '3-4 mins',
  //       instructions: 'Fry in hot oil for 3-4 mins until golden blonde. Toss with the peri-peri seasoning sachet while steaming hot!'
  //     },
  //     ovenBake: {
  //       temp: '220°C (425°F)',
  //       time: '18 mins',
  //       instructions: 'Spread evenly on a baking sheet without overlapping. Bake for 18 mins until crunch sounds.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '150 kcal per 100g',
  //     protein: '2.8g',
  //     carbs: '24g',
  //     fat: '4.8g',
  //     sodium: '110mg (unseasoned)'
  //   },
  //   ingredients: ['Grade-A Potatoes (94%)', 'Non-GMO Sunflower Oil', 'Dextrose', 'Peri-Peri Spice Blend (Paprika, Chili, Garlic, Oregano, Lemon Peel)'],
  //   pairings: ['Creamy Truffle Mayo', 'Cheesy Jalapeño Dip', 'Classic Ketchup'],
  //   airFryerFriendly: true
  // },
  // {
  //   id: 'chicken-seekh-kebab',
  //   name: 'Lucknowi Dum Murgh Seekh Kebabs',
  //   category: 'nonveg',
  //   subCategory: 'Non-Veg Specials',
  //   badge: 'Royal Heritage',
  //   badgeColor: 'bg-red-800',
  //   isVeg: false,
  //   rating: 4.87,
  //   reviewsCount: 920,
  //   price: 299,
  //   originalPrice: 350,
  //   packSize: '6 Skewers (400g)',
  //   prepTime: '5 mins on Pan',
  //   shortDesc: 'Finely minced chicken laced with brown onions, crushed green cardamom, mace, and charcoal-smoked butter.',
  //   longDesc: 'Melt-in-your-mouth seekh kebabs infused with the royal culinary secrets of Awadh. Ground multiple times with caramelised onions, fresh mint leaves, cilantro, and royal shahi garam masala. Charcoal-smoked (dhungar method) before IQF freezing to seal in that rich tandoori aroma.',
  //   image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
  //   cookingMethods: {
  //     airFry: {
  //       temp: '190°C',
  //       time: '6-7 mins',
  //       instructions: 'Baste lightly with butter. Air fry at 190°C for 6-7 mins until sizzling.'
  //     },
  //     deepFry: {
  //       temp: 'Tawa Pan Sear',
  //       time: '4 mins',
  //       instructions: 'Sear in 1 tbsp butter or oil on a medium-hot grill pan for 4-5 mins, rolling occasionally.'
  //     },
  //     ovenBake: {
  //       temp: '200°C Grill',
  //       time: '10 mins',
  //       instructions: 'Grill under oven broiler for 10 mins, brushing with melted butter at halfway.'
  //     }
  //   },
  //   nutrition: {
  //     calories: '175 kcal per skewer',
  //     protein: '16.5g',
  //     carbs: '4.2g',
  //     fat: '10.1g',
  //     sodium: '310mg'
  //   },
  //   ingredients: ['Prime Chicken Mince (75%)', 'Brown Onions (Birista)', 'Fresh Mint & Cilantro', 'Ginger-Garlic', 'Ghee', 'Mace & Nutmeg', 'Royal Garam Masala', 'Charcoal Smoke'],
  //   pairings: ['Roomali Roti', 'Spicy Mint Chutney', 'Pickled Shallots'],
  //   airFryerFriendly: true
  // }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Snacks', icon: 'Sparkles' },
  { id: 'crispy', label: 'Crispy Bites', icon: 'Flame' },
  { id: 'traditional', label: 'Traditional Classics', icon: 'Crown' },
  { id: 'veg', label: 'Veg Delights', icon: 'Leaf' },
  { id: 'nonveg', label: 'Non-Veg Specials', icon: 'Drumstick' },
];

export const QUICK_STATS = [
  { value: '50K+', label: 'Happy Families Served', detail: 'Across 28 cities' },
  { value: '15+', label: 'Artisanal Snack Varieties', detail: 'Curated by master chefs' },
  { value: '-38°C', label: 'Flash-Freezing Standard', detail: 'IQF cryo-lock technology' },
  { value: '4.9★', label: 'Taste & Crunch Rating', detail: 'From 12,000+ verified foodies' },
];
