export type Size = "L" | "XL" | "XXL" | "XXXL";
export type Price = number | Partial<Record<Size, number>>;

export interface MenuItem {
  name: string;
  description?: string;
  price: Price;
  category: CategoryId;
}

export type CategoryId =
  | "pizza"
  | "boisee"
  | "tacos"
  | "souffle"
  | "seafood"
  | "pasta"
  | "salads"
  | "mains"
  | "desserts"
  | "drinks";

export const categories: { id: CategoryId; label: string; icon: string }[] = [
  { id: "pizza", label: "Pizza", icon: "🍕" },
  { id: "boisee", label: "Boisée", icon: "🥖" },
  { id: "tacos", label: "Tacos", icon: "🌮" },
  { id: "souffle", label: "Soufflé", icon: "🥟" },
  { id: "mains", label: "Grill & Mains", icon: "🥩" },
  { id: "pasta", label: "Pasta", icon: "🍝" },
  { id: "seafood", label: "Seafood", icon: "🐟" },
  { id: "salads", label: "Salads", icon: "🥗" },
  { id: "desserts", label: "Desserts", icon: "🧇" },
  { id: "drinks", label: "Drinks", icon: "🥤" },
];

export const menu: MenuItem[] = [
  // ===== PIZZA =====
  { category: "pizza", name: "Margarita", description: "Sauce pizza, fromage, olives", price: { L: 1350, XL: 1100 } },
  { category: "pizza", name: "Campione (Viande Hachée)", description: "Sauce pizza, fromage, viande hachée, olives", price: { L: 650, XL: 1400, XXL: 1900 } },
  { category: "pizza", name: "Poulet", description: "Sauce pizza, fromage, poulet, olives", price: { L: 950, XL: 1400, XXL: 1900 } },
  { category: "pizza", name: "Orientale (Saucisses)", description: "Sauce pizza, fromage, merguez, poivrons, olives", price: { L: 1500, XL: 1400, XXL: 1850 } },
  { category: "pizza", name: "Végétarienne", description: "Sauce pizza, fromage, poivrons, champignons, tomates, oignons, olives", price: { L: 950, XL: 1400, XXL: 1900 } },
  { category: "pizza", name: "Thon", description: "Sauce pizza, fromage, thon, olives", price: { L: 950, XL: 1400, XXL: 1900 } },
  { category: "pizza", name: "Poulet Maison", description: "Sauce pizza, fromage, poulet, oignon, piment fort, olives", price: { L: 550, XL: 1500, XXL: 2000 } },
  { category: "pizza", name: "Crevettes", description: "Sauce pizza, fromage, crevettes, olives", price: { L: 700, XL: 1700, XXL: 2200 } },
  { category: "pizza", name: "Dinde Fumée", description: "Sauce pizza, fromage, dinde fumée, olives", price: { L: 1150, XL: 1700, XXL: 2300 } },
  { category: "pizza", name: "Fruits de Mer", description: "Sauce pizza, fromage, fruits de mer, olives", price: { L: 700, XL: 1700, XXL: 2300 } },
  { category: "pizza", name: "Saumon", description: "Sauce pizza, fromage, saumon fumé, olives", price: { L: 800, XL: 1800, XXL: 2600 } },
  { category: "pizza", name: "Trois Fromages", description: "Sauce pizza, fromage, camembert, fromage bleu", price: { L: 1050, XL: 1600, XXL: 2100 } },
  { category: "pizza", name: "Aux Anchois", description: "Sauce pizza, fromage, anchois, olives", price: { L: 700, XL: 1700, XXL: 2200 } },

  // ===== BOISÉE =====
  { category: "boisee", name: "La Boisée Poulet", description: "Crème fraîche, fromage, poulet, poivrons, sauce gruyère", price: { L: 1550, XL: 2100 } },
  { category: "boisee", name: "La Boisée Dinde Fumée", description: "Crème fraîche, fromage, dinde fumée, poivrons", price: { L: 700, XL: 1550, XXL: 2100 } },
  { category: "boisee", name: "La Boisée Merguez", description: "Crème fraîche, fromage, merguez, poivrons", price: { L: 1150, XL: 1550, XXL: 2200 } },
  { category: "boisee", name: "La Boisée Viande Hachée", description: "Crème fraîche, fromage, viande hachée, poivrons", price: { L: 1550, XL: 1450 } },
  { category: "boisee", name: "La Boisée 4 Fromages", description: "Crème fraîche, fromage, camembert, fromage bleu, poivrons, sauce gruyère", price: { L: 1600 } },
  { category: "boisee", name: "La Boisée Maison", description: "Crème fraîche, fromage, poulet, piment fort, sauce gruyère", price: { L: 800, XL: 1550, XXL: 2100 } },
  { category: "boisee", name: "La Boisée Crevette", description: "Crème fraîche, fromage, crevettes, poivrons, sauce gruyère", price: { L: 750, XL: 2100, XXL: 2400 } },
  { category: "boisee", name: "La Boisée Saumon Fumé", description: "Crème fraîche, fromage, saumon fumé, poivrons", price: { L: 1850, XL: 2400 } },
  { category: "boisee", name: "La Boisée Fruits de Mer", description: "Crème fraîche, fromage, fruits de mer, poivrons", price: { L: 800, XL: 1800, XXL: 2400 } },

  // Formats spéciaux
  { category: "pizza", name: "Pizza Royale (1/4)", description: "Crevette, boisée fumée, saumon, 3 fromages", price: { XL: 1350, XXL: 2000 } },
  { category: "pizza", name: "Pizza 4 Saisons (1/4)", description: "Thon, végétarienne, boisée poulet, viande hachée", price: { XL: 1050, XXL: 1500 } },
  { category: "pizza", name: "Pizza 8 Saveurs (1/8)", description: "Boisée fruits de mer, saumon, crevette, viande hachée, anchois", price: { XL: 2400 } },

  // Extra toppings (single price)
  { category: "pizza", name: "Supp. Saumon", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Roquefort", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Fruits de Mer", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Fromage", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Crevette", price: { L: 300, XL: 400 } },
  { category: "pizza", name: "Supp. Thon", price: { L: 150, XL: 250 } },
  { category: "pizza", name: "Supp. Dinde Fumée", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Poulet", price: { L: 150, XL: 250 } },
  { category: "pizza", name: "Supp. Viande Hachée", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Merguez", price: { L: 200, XL: 300 } },
  { category: "pizza", name: "Supp. Oignon", price: 50 },
  { category: "pizza", name: "Supp. Câpre", price: 90 },
  { category: "pizza", name: "Supp. Camembert", price: { L: 350, XL: 450 } },

  // ===== TACOS =====
  { category: "tacos", name: "Tacos Poulet", description: "Poulet haché, frites, fromage râpé, sauce gruyère", price: 400 },
  { category: "tacos", name: "Tacos Viande Hachée", description: "Viande hachée, frites, fromage râpé, sauce gruyère", price: 400 },
  { category: "tacos", name: "Tacos Panaché", description: "Poulet, viande hachée, frites, fromage, sauce gruyère", price: 400 },
  { category: "tacos", name: "Tacos Foie", description: "Foie, frites, fromage, sauce gruyère", price: 450 },
  { category: "tacos", name: "Tacos Viande Hachée 3 Fromages", description: "Viande hachée, frites, camembert, sauce gruyère", price: 500 },
  { category: "tacos", name: "Tacos Poulet 3 Fromages", description: "Poulet, frites, camembert, sauce gruyère", price: 500 },
  { category: "tacos", name: "Tacos 3 Fromages Panaché", description: "Poulet, viande hachée, frites, camembert, sauce gruyère", price: 500 },
  { category: "tacos", name: "Tacos Spécial Poulet", description: "Poulet, frites, fromage, poivrons, légumes", price: 450 },
  { category: "tacos", name: "Tacos Spécial Viande", description: "Viande, frites, fromage, poivrons, légumes", price: 500 },
  { category: "tacos", name: "Tacos Spécial Panaché", description: "Poulet, viande, frites, fromage, sauce gruyère, légumes", price: 500 },
  { category: "tacos", name: "Tacos Spécial Merguez", description: "Merguez, frites, fromage, sauce gruyère", price: 500 },
  { category: "tacos", name: "Tacos Dinde Fumée", description: "Dinde fumée, frites, fromage, sauce gruyère", price: 550 },
  { category: "tacos", name: "Tacos Royal", description: "Crevette mix, foie, double fromage, sauce gruyère", price: 700 },
  { category: "tacos", name: "Tacos Maxi", description: "Viande hachée, merguez, foie, frites, double fromage, sauce gruyère", price: 800 },

  // ===== SOUFFLÉ =====
  { category: "souffle", name: "Soufflé Merguez", description: "Sauce pizza, fromage, merguez", price: 550 },
  { category: "souffle", name: "Soufflé Viande Hachée", description: "Sauce pizza, fromage, viande hachée", price: 500 },
  { category: "souffle", name: "Soufflé Au Thon", description: "Sauce pizza, fromage, thon", price: 500 },
  { category: "souffle", name: "Soufflé Spécial Poulet", description: "Crème fraîche, fromage, poulet, sauce gruyère", price: 550 },
  { category: "souffle", name: "Soufflé Spécial Viande Hachée", description: "Crème fraîche, fromage, viande hachée", price: 550 },
  { category: "souffle", name: "Soufflé Spécial Foie", description: "Crème fraîche, fromage, foie", price: 600 },
  { category: "souffle", name: "Soufflé 3 Fromages Panaché", description: "Crème fraîche, fromage, camembert, viande hachée, sauce gruyère", price: 600 },

  // ===== SEAFOOD =====
  { category: "seafood", name: "Dorade", description: "Grillée, servie avec accompagnement", price: 1500 },
  { category: "seafood", name: "Merlan", description: "Frit, servi avec accompagnement", price: 1500 },
  { category: "seafood", name: "Loup", description: "Grillé, servi avec accompagnement", price: 1500 },
  { category: "seafood", name: "Espadon", description: "Grillé, servi avec accompagnement", price: 1800 },
  { category: "seafood", name: "Crevettes / 300 g", description: "Grillées ou frites", price: 2100 },

  // ===== PASTA =====
  { category: "pasta", name: "Spaghetti Fruits de Mer", description: "Fruits de mer, sauce tomate ou blanche", price: 1600 },
  { category: "pasta", name: "Spaghetti Simple", description: "Beurre et parmesan", price: 500 },
  { category: "pasta", name: "Spaghetti Sauce Bolognaise", description: "Sauce tomate à la viande hachée", price: 800 },
  { category: "pasta", name: "Alfredo Poulet", description: "Crème, parmesan, poulet grillé", price: 800 },
  { category: "pasta", name: "Alfredo Quatre Fromages", description: "Crème et mélange de fromages", price: 1000 },
  { category: "pasta", name: "Alfredo Crevette", description: "Crème, parmesan, crevettes", price: 1600 },

  // ===== SALADS =====
  { category: "salads", name: "Salade au Thon", description: "Salade fraîche, thon, tomates, œuf", price: 400 },
  { category: "salads", name: "Salade César", description: "Poulet grillé, croûtons, parmesan", price: 450 },
  { category: "salads", name: "Salade Fruits de Mer", description: "Mélange de fruits de mer sur lit de salade", price: 850 },
  { category: "salads", name: "Salade du Chef", description: "Composition maison généreuse", price: 850 },
  { category: "salads", name: "Plat Frites", description: "Frites maison croustillantes", price: 200 },
  { category: "salads", name: "Plat Frites Sauce Fromage", description: "Frites, sauce fromage fondu", price: 300 },
  { category: "salads", name: "Soupe de Poisson", description: "Soupe maison servie chaude", price: 450 },

  // ===== MAINS =====
  { category: "mains", name: "Escalope Grillée", price: 750 },
  { category: "mains", name: "Escalope Panée Fromage", price: 850 },
  { category: "mains", name: "Escalope Milanaise", price: 900 },
  { category: "mains", name: "Escalope à la Crème", price: 900 },
  { category: "mains", name: "Kebab Djaj", price: 850 },
  { category: "mains", name: "Kebab Halabi", price: 950 },
  { category: "mains", name: "Kebab Libanais", price: 1000 },
  { category: "mains", name: "Chich Taouk", price: 900 },
  { category: "mains", name: "Oriental Grillé", price: 850 },
  { category: "mains", name: "Chicken Crispy", price: 800 },
  { category: "mains", name: "Poulet Américain", price: 900 },
  { category: "mains", name: "Cordon Bleu", price: 1000 },
  { category: "mains", name: "Poulet Farci", price: 1000 },
  { category: "mains", name: "Poulet Mexicain", price: 900 },
  { category: "mains", name: "Fajita Viande", price: 1100 },
  { category: "mains", name: "Medrouba", price: 1000 },
  { category: "mains", name: "Kebbé Maklié", price: 650 },
  { category: "mains", name: "Filet Grillé", price: 1400 },
  { category: "mains", name: "Filet Sauce Champignon", price: 1600 },
  { category: "mains", name: "Mechoui Mechkel (1 pers.)", price: 1200 },
  { category: "mains", name: "Mechoui Mechkel (2 pers.)", price: 2200 },
  { category: "mains", name: "Escalope Panée 3 Fromages", price: 1000 },
  { category: "mains", name: "Steak Haché Camembert", price: 1000 },

  // ===== DESSERTS =====
  // Crêpes
  { category: "desserts", name: "Crêpe Sucre", price: 300 },
  { category: "desserts", name: "Crêpe Miel", price: 300 },
  { category: "desserts", name: "Crêpe Confiture", price: 300 },
  { category: "desserts", name: "Crêpe Nutella", price: 350 },
  { category: "desserts", name: "Crêpe Banane", price: 400 },
  { category: "desserts", name: "Crêpe Ananas", price: 400 },
  { category: "desserts", name: "Crêpe 2 Fruits", price: 450 },
  { category: "desserts", name: "Crêpe 3 Fruits", price: 500 },
  { category: "desserts", name: "Crêpe 4 Fruits", price: 550 },
  { category: "desserts", name: "Crêpe Chocolat au Choix", price: 500 },
  { category: "desserts", name: "Crêpe Constantinoise", price: 550 },
  { category: "desserts", name: "Crêpe Mega", price: 800 },
  // Gaufres
  { category: "desserts", name: "Gaufre Sucre", price: 250 },
  { category: "desserts", name: "Gaufre Miel", price: 300 },
  { category: "desserts", name: "Gaufre Confiture", price: 300 },
  { category: "desserts", name: "Gaufre Nutella", price: 350 },
  { category: "desserts", name: "Gaufre Banane", price: 400 },
  { category: "desserts", name: "Gaufre Ananas", price: 400 },
  { category: "desserts", name: "Gaufre 2 Fruits", price: 450 },
  { category: "desserts", name: "Gaufre 3 Fruits", price: 500 },
  { category: "desserts", name: "Gaufre 4 Fruits", price: 550 },
  { category: "desserts", name: "Gaufre Chocolat au Choix", price: 600 },
  { category: "desserts", name: "Gaufre Constantinoise", price: 600 },
  { category: "desserts", name: "Gaufre Mega", price: 800 },
  // Bubble Waffle
  { category: "desserts", name: "Bubble Banane", price: 450 },
  { category: "desserts", name: "Bubble Fruits", price: 550 },
  { category: "desserts", name: "Bubble Maison", price: 750 },
  // Mousses
  { category: "desserts", name: "Mousse Nutella", price: 400 },
  { category: "desserts", name: "Mousse Citron", price: 350 },
  { category: "desserts", name: "Mousse OREO", price: 350 },
  { category: "desserts", name: "Mousse Chocolat", price: 350 },
  { category: "desserts", name: "Mousse Caramel", price: 300 },
  { category: "desserts", name: "Mousse Fraise", price: 300 },
  { category: "desserts", name: "Mousse Banane", price: 350 },
  { category: "desserts", name: "Mousse Pistache", price: 350 },
  { category: "desserts", name: "Mousse Lotus", price: 350 },
  { category: "desserts", name: "Mousse Djawiza", price: 350 },
  { category: "desserts", name: "Mousse Maison", price: 550 },
  // Pancakes
  { category: "desserts", name: "Pancake Sucre", price: 300 },
  { category: "desserts", name: "Pancake Miel", price: 300 },
  { category: "desserts", name: "Pancake Confiture", price: 300 },
  { category: "desserts", name: "Pancake Nutella", price: 350 },
  { category: "desserts", name: "Pancake Banane", price: 400 },
  { category: "desserts", name: "Pancake Ananas", price: 400 },
  { category: "desserts", name: "Pancake 2 Fruits", price: 450 },
  { category: "desserts", name: "Pancake 3 Fruits", price: 500 },
  { category: "desserts", name: "Pancake 4 Fruits", price: 550 },
  { category: "desserts", name: "Pancake Chocolat au Choix", price: 550 },
  { category: "desserts", name: "Pancake Constantinoise", price: 550 },
  { category: "desserts", name: "Pancake Mega", price: 800 },
  // Cheesecakes
  { category: "desserts", name: "Cheesecake Nutella", price: 350 },
  { category: "desserts", name: "Cheesecake Citron", price: 350 },
  { category: "desserts", name: "Cheesecake OREO", price: 350 },
  { category: "desserts", name: "Cheesecake Bueno", price: 350 },
  { category: "desserts", name: "Cheesecake Chocolat", price: 300 },
  { category: "desserts", name: "Cheesecake Fraise", price: 350 },
  { category: "desserts", name: "Cheesecake Lotus", price: 400 },
  { category: "desserts", name: "Cheesecake Djawiza", price: 350 },
  { category: "desserts", name: "Cheesecake Maison", price: 500 },
  // Fruitella
  { category: "desserts", name: "Salade de Fruits", price: 350 },
  { category: "desserts", name: "Brochette de Chocolat", price: 350 },
  { category: "desserts", name: "Fruits au Chocolat", price: 400 },
  { category: "desserts", name: "Salade de Fruits Maison", price: 550 },
  // Milkshakes
  { category: "desserts", name: "Milkshake Nutella", price: 350 },
  { category: "desserts", name: "Milkshake Nutella Banane", price: 400 },
  { category: "desserts", name: "Milkshake Fruits de Saison", price: 400 },
  { category: "desserts", name: "Milkshake OREO", price: 450 },
  { category: "desserts", name: "Milkshake Lotus", price: 450 },
  { category: "desserts", name: "Milkshake Mega", price: 600 },
  // Tiramisu
  { category: "desserts", name: "Tiramisu Classique", price: 300 },
  { category: "desserts", name: "Tiramisu Nutella", price: 350 },
  { category: "desserts", name: "Tiramisu Banane", price: 400 },
  { category: "desserts", name: "Tiramisu Lotus", price: 400 },
  { category: "desserts", name: "Tiramisu OREO", price: 400 },
  { category: "desserts", name: "Tiramisu Maison", price: 500 },

  // ===== DRINKS =====
  { category: "drinks", name: "Cocktail Fruits", price: 350 },
  { category: "drinks", name: "Monta Polo", price: 350 },
  { category: "drinks", name: "Santiago", price: 350 },
  { category: "drinks", name: "Jus d'Orange", price: 300 },
  { category: "drinks", name: "Jus Citron", price: 300 },
  { category: "drinks", name: "Jus Banane", price: 300 },
  { category: "drinks", name: "Jus de Fraise", price: 350 },
  { category: "drinks", name: "Jus au Choix", price: 350 },
  { category: "drinks", name: "Mojito Citron", price: 350 },
  { category: "drinks", name: "Mojito Pomme", price: 350 },
  { category: "drinks", name: "Mojito Vergin", price: 350 },
  { category: "drinks", name: "Mojito Blean", price: 350 },
  // Boissons Chaudes
  { category: "drinks", name: "Thé Maison", price: 100 },
  { category: "drinks", name: "Thé Lipton", price: 100 },
  { category: "drinks", name: "Thé Infusion", price: 150 },
  { category: "drinks", name: "Café au Lait", price: 150 },
  { category: "drinks", name: "Café Espresso", price: 150 },
  { category: "drinks", name: "Café Nespresso", price: 150 },
  { category: "drinks", name: "Cappuccino", price: 250 },
  { category: "drinks", name: "Café Crème", price: 250 },
  { category: "drinks", name: "Chocolat Chaud", price: 250 },
  { category: "drinks", name: "Chocolat Chaud Nutella", price: 350 },
  // Boissons Froides
  { category: "drinks", name: "Boisson Gazeuse 1L", price: 150 },
  { category: "drinks", name: "Boisson Gazeuse 33 cl", price: 80 },
  { category: "drinks", name: "Boisson Gazeuse Canette", price: 100 },
  { category: "drinks", name: "Jus 1L", price: 150 },
  { category: "drinks", name: "Jus Canette", price: 100 },
  { category: "drinks", name: "Jus 33 cl", price: 80 },
  { category: "drinks", name: "Eau Minérale 1.5L", price: 50 },
  { category: "drinks", name: "Eau Minérale 0.5L", price: 30 },
  { category: "drinks", name: "Jus Carton 20cl", price: 30 },
];

export const RESTAURANT = {
  name: "La Mega Pizza Khroub",
  phone: "0799 08 07 41",
  phoneTel: "+213799080741",
  address: "7H8M+GPH, El Khroub, Constantine, Algeria",
  addressLocality: "El Khroub",
  addressRegion: "Constantine",
  addressCountry: "DZ",
  hours: "Open every day · Closes 10:00 PM",
  priceRange: "100 – 1000 DZD",
  rating: 3.6,
  reviewCount: 655,
  facebook: "https://www.facebook.com/megapizzakhroub/",
  instagram: "https://www.instagram.com/mega_resto25/",
  maps: "https://www.google.com/maps/search/?api=1&query=La+Mega+Pizza+Khroub+El+Khroub+Constantine",
  mapsEmbed:
    "https://www.google.com/maps?q=La+Mega+Pizza+Khroub+El+Khroub+Constantine&output=embed",
  geo: { lat: 36.2626, lng: 6.6931 }, // approx El Khroub
};
