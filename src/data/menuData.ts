export type MenuCategory =
  | 'Pizza'
  | 'Sandwiches'
  | 'Hot Coffee'
  | 'Cold Coffee'
  | 'Cold Brew'
  | 'Tea'
  | 'Juice'
  | 'Thick Shakes'
  | 'Bowls'
  | 'Waffles & Crepes'
  | 'Breads';

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  'Pizza',
  'Sandwiches',
  'Hot Coffee',
  'Cold Coffee',
  'Cold Brew',
  'Tea',
  'Juice',
  'Thick Shakes',
  'Bowls',
  'Waffles & Crepes',
  'Breads',
] as const;

export type PriceStatus = 'verified' | 'pending_verification';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  /**
   * Price in Indian Rupees (₹).
   * Set to null when the price was missing or unclear in the source menu photo
   * so it stays flagged for owner verification instead of being guessed.
   */
  price: number | null;
  priceStatus: PriceStatus;
  description: string;
  image: string;
  popular?: boolean;
  popularDisplayName?: string;
}

const menuImage = (id: string) => `/src/assets/images/menu/${id}.webp`;

export const MENU_ITEMS: MenuItem[] = [
  // PIZZA
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 400,
    priceStatus: 'verified',
    description: 'Classic tomato passata, melted mozzarella, and fresh aromatic basil on a crisp baked crust.',
    image: menuImage('pizza-margherita'),
    popular: true,
  },
  {
    id: 'pizza-vegetable',
    name: 'Vegetable Pizza',
    category: 'Pizza',
    price: 400,
    priceStatus: 'verified',
    description: 'Garden-fresh bell peppers, sweet corn, olives, onions, and mozzarella over house tomato sauce.',
    image: menuImage('pizza-vegetable'),
  },
  {
    id: 'pizza-mexican',
    name: 'Mexican Pizza',
    category: 'Pizza',
    price: 400,
    priceStatus: 'verified',
    description: 'Zesty spiced salsa base layered with jalapeños, charred corn, peppers, and melted cheese.',
    image: menuImage('pizza-mexican'),
  },
  {
    id: 'pizza-house-basil-pesto',
    name: 'House Basil Pesto Pizza',
    category: 'Pizza',
    price: 450,
    priceStatus: 'verified',
    description: 'Fragrant house-blended basil pesto base topped with roasted cherry tomatoes and fresh mozzarella.',
    image: menuImage('pizza-house-basil-pesto'),
  },
  {
    id: 'pizza-peri-peri-cottage-cheese-lava',
    name: 'Peri Peri Cottage Cheese Lava Pizza',
    category: 'Pizza',
    price: 500,
    priceStatus: 'verified',
    description: 'Spiced peri peri paneer cubes paired with a rich molten cheese center and smoky seasoning.',
    image: menuImage('pizza-peri-peri-cottage-cheese-lava'),
  },

  // SANDWICHES
  {
    id: 'sandwich-bagel-coleslaw',
    name: 'Bagel Coleslaw Sandwich',
    category: 'Sandwiches',
    price: 350,
    priceStatus: 'verified',
    description: 'Freshly toasted sesame bagel filled with crisp creamy coleslaw and seasoned greens.',
    image: menuImage('sandwich-bagel-coleslaw'),
  },
  {
    id: 'sandwich-croissant-salad',
    name: 'Croissant Salad Sandwich',
    category: 'Sandwiches',
    price: 350,
    priceStatus: 'verified',
    description: 'Flaky golden butter croissant layered with crunchy café greens and creamy house dressing.',
    image: menuImage('sandwich-croissant-salad'),
  },
  {
    id: 'sandwich-caprese-focaccia',
    name: 'Caprese Focaccia Sandwich',
    category: 'Sandwiches',
    price: 300,
    priceStatus: 'verified',
    description: 'Herb-infused focaccia stacked with fresh mozzarella, vine tomatoes, and basil pesto.',
    image: menuImage('sandwich-caprese-focaccia'),
  },

  // HOT COFFEE (Prices omitted from source menu photo — marked for owner verification)
  {
    id: 'hot-americano',
    name: 'Americano',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Rich double-pulled espresso lengthened with hot water for a clean, aromatic black coffee.',
    image: menuImage('hot-americano'),
  },
  {
    id: 'hot-espresso-single',
    name: 'Espresso Single Shot',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Concentrated single extraction with golden crema and bold roasted cocoa notes.',
    image: menuImage('hot-espresso-single'),
  },
  {
    id: 'hot-espresso-double',
    name: 'Espresso Double Shot',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Full-bodied double shot crafted for pure espresso enthusiasts.',
    image: menuImage('hot-espresso-double'),
  },
  {
    id: 'hot-cortado',
    name: 'Cortado',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Equal parts rich espresso and silky warm milk for a balanced, velvety finish.',
    image: menuImage('hot-cortado'),
  },
  {
    id: 'hot-macchiato',
    name: 'Macchiato',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Bold espresso lightly marked with steamed milk foam.',
    image: menuImage('hot-macchiato'),
  },
  {
    id: 'hot-cafe-mocha',
    name: 'Café Mocha',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Espresso blended with rich dark chocolate and steamed milk dusted with cocoa.',
    image: menuImage('hot-cafe-mocha'),
  },
  {
    id: 'hot-cappuccino',
    name: 'Cappuccino',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Classic harmony of espresso, steamed milk, and airy microfoam latte art.',
    image: menuImage('hot-cappuccino'),
    popular: true,
  },
  {
    id: 'hot-cafe-latte',
    name: 'Café Latte',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Smooth espresso folded into generous velvety steamed milk in clear glass.',
    image: menuImage('hot-cafe-latte'),
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    category: 'Hot Coffee',
    price: null,
    priceStatus: 'pending_verification',
    description: 'Comforting cup of melted cocoa whisked into warm milk topped with chocolate shavings.',
    image: menuImage('hot-chocolate'),
  },

  // COLD COFFEE
  {
    id: 'cold-affogato',
    name: 'Affogato',
    category: 'Cold Coffee',
    price: 200,
    priceStatus: 'verified',
    description: 'Chilled vanilla ice cream drowned in a freshly pulled hot espresso shot.',
    image: menuImage('cold-affogato'),
  },
  {
    id: 'cold-iced-americano',
    name: 'Iced Americano',
    category: 'Cold Coffee',
    price: 200,
    priceStatus: 'verified',
    description: 'Crisp espresso poured over crystal ice and chilled filtered water.',
    image: menuImage('cold-iced-americano'),
  },
  {
    id: 'cold-tonic-iced-americano',
    name: 'Tonic Iced Americano',
    category: 'Cold Coffee',
    price: 300,
    priceStatus: 'verified',
    description: 'Sparkling botanical tonic topped with bold chilled espresso and fresh rosemary.',
    image: menuImage('cold-tonic-iced-americano'),
  },
  {
    id: 'cold-iced-latte',
    name: 'Iced Latte',
    category: 'Cold Coffee',
    price: 300,
    priceStatus: 'verified',
    description: 'Smooth espresso layered over chilled milk and crystal ice.',
    image: menuImage('cold-iced-latte'),
  },
  {
    id: 'cold-cranberry-americano',
    name: 'Cranberry Americano',
    category: 'Cold Coffee',
    price: 300,
    priceStatus: 'verified',
    description: 'Refreshing tart cranberry juice paired with bright espresso over ice.',
    image: menuImage('cold-cranberry-americano'),
  },
  {
    id: 'cold-iced-mocha',
    name: 'Iced Mocha',
    category: 'Cold Coffee',
    price: 350,
    priceStatus: 'verified',
    description: 'Chilled chocolate milk swirled with double espresso and dark cocoa drizzle.',
    image: menuImage('cold-iced-mocha'),
  },
  {
    id: 'cold-vanilla-frappe',
    name: 'Vanilla Frappe',
    category: 'Cold Coffee',
    price: 400,
    priceStatus: 'verified',
    description: 'Creamy blended iced coffee infused with Madagascar vanilla and whipped cream.',
    image: menuImage('cold-vanilla-frappe'),
  },
  {
    id: 'cold-chocolate-frappe',
    name: 'Chocolate Frappe',
    category: 'Cold Coffee',
    price: 400,
    priceStatus: 'verified',
    description: 'Rich blended espresso and dark cocoa topped with whipped cream and cocoa dust.',
    image: menuImage('cold-chocolate-frappe'),
    popular: true,
  },
  {
    id: 'cold-choco-hazelnut-frappe',
    name: 'Choco Hazelnut Frappe',
    category: 'Cold Coffee',
    price: 400,
    priceStatus: 'verified',
    description: 'Silky chocolate coffee frappe topped with crushed roasted hazelnuts.',
    image: menuImage('cold-choco-hazelnut-frappe'),
  },
  {
    id: 'cold-premium-spanish-latte',
    name: 'Premium Spanish Latte',
    category: 'Cold Coffee',
    price: 400,
    priceStatus: 'verified',
    description: 'Velvety espresso layered over sweetened condensed milk and chilled dairy.',
    image: menuImage('cold-premium-spanish-latte'),
  },

  // COLD BREW
  {
    id: 'brew-classic',
    name: 'Classic Cold Brew',
    category: 'Cold Brew',
    price: 280,
    priceStatus: 'verified',
    description: 'Slow-steeped specialty coffee served over large crystal ice for smooth sweetness.',
    image: menuImage('brew-classic'),
  },
  {
    id: 'brew-tonic-water',
    name: 'Tonic Water Cold Brew',
    category: 'Cold Brew',
    price: 300,
    priceStatus: 'verified',
    description: 'Effervescent tonic water layered beneath slow-steeped cold brew with citrus.',
    image: menuImage('brew-tonic-water'),
  },
  {
    id: 'brew-orange-zest-tonic',
    name: 'Orange Zest Tonic Cold Brew',
    category: 'Cold Brew',
    price: 350,
    priceStatus: 'verified',
    description: 'Bright orange peel aromatics and sparkling tonic paired with crisp cold brew.',
    image: menuImage('brew-orange-zest-tonic'),
  },
  {
    id: 'brew-honey-lemonade',
    name: 'Honey Lemonade Cold Brew',
    category: 'Cold Brew',
    price: 350,
    priceStatus: 'verified',
    description: 'Refreshing honey-sweetened house lemonade balanced with smooth cold brew.',
    image: menuImage('brew-honey-lemonade'),
  },

  // TEA
  {
    id: 'tea-green',
    name: 'Green Tea',
    category: 'Tea',
    price: 150,
    priceStatus: 'verified',
    description: 'Delicate steeped whole-leaf green tea served warm in handcrafted stoneware.',
    image: menuImage('tea-green'),
  },
  {
    id: 'tea-lemon-ice',
    name: 'Lemon Ice Tea',
    category: 'Tea',
    price: 300,
    priceStatus: 'verified',
    description: 'Chilled black tea shaken with fresh lemon slices and mint over ice.',
    image: menuImage('tea-lemon-ice'),
  },
  {
    id: 'tea-peach-ice',
    name: 'Peach Ice Tea',
    category: 'Tea',
    price: 300,
    priceStatus: 'verified',
    description: 'Fragrant orchard peach iced tea served crisp with fresh peach slices.',
    image: menuImage('tea-peach-ice'),
  },

  // JUICE
  {
    id: 'juice-liquid-sunshine',
    name: 'Liquid Sunshine',
    category: 'Juice',
    price: 250,
    priceStatus: 'verified',
    description: 'Vibrant cold-pressed golden citrus blend bursting with natural brightness.',
    image: menuImage('juice-liquid-sunshine'),
  },
  {
    id: 'juice-energizing-green',
    name: 'Energizing Green Juice',
    category: 'Juice',
    price: 250,
    priceStatus: 'verified',
    description: 'Crisp garden cucumber, greens, lime, and mint pressed fresh.',
    image: menuImage('juice-energizing-green'),
  },
  {
    id: 'juice-hydration-tonic',
    name: 'Hydration Tonic',
    category: 'Juice',
    price: 200,
    priceStatus: 'verified',
    description: 'Light, cooling botanical cucumber-lime refresher crafted to replenish and revive.',
    image: menuImage('juice-hydration-tonic'),
  },
  {
    id: 'juice-carrot-orange-glow',
    name: 'Carrot Orange Glow Juice',
    category: 'Juice',
    price: 250,
    priceStatus: 'verified',
    description: 'Sweet farm carrots pressed fresh with sun-ripened orange.',
    image: menuImage('juice-carrot-orange-glow'),
  },
  {
    id: 'juice-abc',
    name: 'ABC Juice',
    category: 'Juice',
    price: 250,
    priceStatus: 'verified',
    description: 'Classic ruby nutrient-packed blend of fresh apple, beetroot, and carrot.',
    image: menuImage('juice-abc'),
  },

  // THICK SHAKES
  {
    id: 'shake-cookies-cream',
    name: 'Cookies & Cream',
    category: 'Thick Shakes',
    price: 350,
    priceStatus: 'verified',
    description: 'Rich vanilla ice cream spun thick with crushed dark chocolate sandwich cookies.',
    image: menuImage('shake-cookies-cream'),
  },
  {
    id: 'shake-choco-hazelnut',
    name: 'Choco Hazelnut',
    category: 'Thick Shakes',
    price: 350,
    priceStatus: 'verified',
    description: 'Indulgent chocolate shake blended with roasted hazelnut praline and wafer.',
    image: menuImage('shake-choco-hazelnut'),
  },
  {
    id: 'shake-protein',
    name: 'Protein Thick Shake',
    category: 'Thick Shakes',
    price: 450,
    priceStatus: 'verified',
    description: 'Creamy almond and oat protein café shake crafted for clean post-workout energy.',
    image: menuImage('shake-protein'),
  },
  {
    id: 'shake-biscoff',
    name: 'Biscoff Thick Shake',
    category: 'Thick Shakes',
    price: 400,
    priceStatus: 'verified',
    description: 'Caramelized Lotus Biscoff spread blended into a velvety thick shake with biscuit crumble.',
    image: menuImage('shake-biscoff'),
    popular: true,
  },

  // BOWLS
  {
    id: 'bowl-granola',
    name: 'Granola Bowl',
    category: 'Bowls',
    price: 375,
    priceStatus: 'verified',
    description: 'Crunchy house-toasted granola served with creamy base, fresh berries, almonds, and honey.',
    image: menuImage('bowl-granola'),
    popular: true,
  },
  {
    id: 'bowl-red-curry',
    name: 'Red Curry Bowl',
    category: 'Bowls',
    price: 550,
    priceStatus: 'verified',
    description: 'Aromatic spiced coconut red curry simmered with seasonal vegetables and steamed rice.',
    image: menuImage('bowl-red-curry'),
  },
  {
    id: 'bowl-asian-noodle-rice',
    name: 'Asian Noodle Rice',
    category: 'Bowls',
    price: 500,
    priceStatus: 'verified',
    description: 'Savory wok-tossed noodles and toasted peanuts finished with Asian herbs and house glaze.',
    image: menuImage('bowl-asian-noodle-rice'),
  },

  // WAFFLES & CREPES
  {
    id: 'waffle-plain',
    name: 'Plain Waffle',
    category: 'Waffles & Crepes',
    price: 250,
    priceStatus: 'verified',
    description: 'Warm, crisp-edged golden Belgian waffle dusted lightly with sugar and syrup.',
    image: menuImage('waffle-plain'),
  },
  {
    id: 'crepe-butter',
    name: 'Butter Crepes',
    category: 'Waffles & Crepes',
    price: 350,
    priceStatus: 'verified',
    description: 'Delicate French-style folded crepes brushed with rich melted butter.',
    image: menuImage('crepe-butter'),
  },
  {
    id: 'crepe-strawberry-butter',
    name: 'Strawberry Butter Crepes',
    category: 'Waffles & Crepes',
    price: 350,
    priceStatus: 'verified',
    description: 'Warm butter crepes layered with fresh sliced strawberries and fruit compote.',
    image: menuImage('crepe-strawberry-butter'),
  },
  {
    id: 'waffle-blueberry-vanilla-ice-cream',
    name: 'Blueberry Vanilla Ice Cream Waffle',
    category: 'Waffles & Crepes',
    price: 350,
    priceStatus: 'verified',
    description: 'Crisp Belgian waffle crowned with blueberry compote and a scoop of vanilla ice cream.',
    image: menuImage('waffle-blueberry-vanilla-ice-cream'),
  },
  {
    id: 'waffle-nutella-chocolate',
    name: 'Nutella Chocolate Waffle',
    category: 'Waffles & Crepes',
    price: 350,
    priceStatus: 'verified',
    description: 'Golden Belgian waffle generously drizzled with warm Nutella chocolate and hazelnuts.',
    image: menuImage('waffle-nutella-chocolate'),
    popular: true,
    popularDisplayName: 'Nutella Waffle',
  },

  // BREADS
  {
    id: 'bread-baguette',
    name: 'Baguette',
    category: 'Breads',
    price: 350,
    priceStatus: 'verified',
    description: 'Traditional crusty French-style baguette with a tender, airy crumb.',
    image: menuImage('bread-baguette'),
  },
  {
    id: 'bread-sourdough',
    name: 'Sourdough',
    category: 'Breads',
    price: 500,
    priceStatus: 'verified',
    description: 'Slow-fermented artisanal sourdough loaf with deeply caramelized crust.',
    image: menuImage('bread-sourdough'),
  },
  {
    id: 'bread-croissant',
    name: 'Croissant',
    category: 'Breads',
    price: 125,
    priceStatus: 'verified',
    description: 'Laminated all-butter croissant baked to flaky golden perfection.',
    image: menuImage('bread-croissant'),
  },
  {
    id: 'bread-focaccia',
    name: 'Focaccia',
    category: 'Breads',
    price: 300,
    priceStatus: 'verified',
    description: 'Olive-oil rich Italian flatbread baked soft inside with rosemary and sea salt.',
    image: menuImage('bread-focaccia'),
  },
  {
    id: 'bread-bagels',
    name: 'Bagels',
    category: 'Breads',
    price: 75,
    priceStatus: 'verified',
    description: 'Chewy kettle-boiled sesame and classic café bagels baked fresh.',
    image: menuImage('bread-bagels'),
  },
];

export const POPULAR_ITEMS: MenuItem[] = [
  MENU_ITEMS.find((i) => i.id === 'hot-cappuccino')!,
  MENU_ITEMS.find((i) => i.id === 'pizza-margherita')!,
  MENU_ITEMS.find((i) => i.id === 'cold-chocolate-frappe')!,
  MENU_ITEMS.find((i) => i.id === 'waffle-nutella-chocolate')!,
  MENU_ITEMS.find((i) => i.id === 'shake-biscoff')!,
  MENU_ITEMS.find((i) => i.id === 'bowl-granola')!,
];
