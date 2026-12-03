import { useMemo, useState } from 'react';
import { AlertCircle, Eye, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory, MenuItem } from '../data/menuData';
import CafeImage from './CafeImage';
import TiltCard3D from './TiltCard3D';

interface MenuSectionProps {
  quantities: Record<string, number>;
  cartCount: number;
  verifiedSubtotal: number;
  hasUnpricedInCart: boolean;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenCart: () => void;
}

type CategoryFilter = 'All' | MenuCategory;

interface CategoryVisualTheme {
  index: string;
  tagline: string;
  bannerBg: string;
  bannerText: string;
  cardBg: string;
  priceColor: string;
}

const CATEGORY_THEMES: Record<MenuCategory, CategoryVisualTheme> = {
  Pizza: {
    index: '01',
    tagline: 'Blistered hand-stretched crusts baked golden with fresh mozzarella & house sauces.',
    bannerBg: 'bg-[#795548]/10 border-[#795548]/25',
    bannerText: 'text-[#30231C]',
    cardBg: 'bg-white border-[#795548]/15',
    priceColor: 'text-[#795548]',
  },
  Sandwiches: {
    index: '02',
    tagline: 'Freshly baked bagels, butter croissants & herb focaccia layered to order.',
    bannerBg: 'bg-[#F5EFE3] border-[#09274F]/15',
    bannerText: 'text-[#09274F]',
    cardBg: 'bg-white border-[#09274F]/10',
    priceColor: 'text-[#123B75]',
  },
  'Hot Coffee': {
    index: '03',
    tagline: 'Warm espresso classics & velvet microfoam pours from the COCOCHICO bar.',
    bannerBg: 'bg-[#09274F] border-[#09274F]',
    bannerText: 'text-[#FFF8EC]',
    cardBg: 'bg-[#FFFCF6] border-[#795548]/20',
    priceColor: 'text-[#795548]',
  },
  'Cold Coffee': {
    index: '04',
    tagline: 'Chilled espresso tonics, layered iced lattes & decadent blended frappes.',
    bannerBg: 'bg-[#123B75] border-[#123B75]',
    bannerText: 'text-white',
    cardBg: 'bg-white border-[#123B75]/15',
    priceColor: 'text-[#123B75]',
  },
  'Cold Brew': {
    index: '05',
    tagline: 'Slow-steeped specialty coffee paired with botanical tonic, citrus zest & honey.',
    bannerBg: 'bg-[#09274F]/8 border-[#123B75]/25',
    bannerText: 'text-[#09274F]',
    cardBg: 'bg-white border-[#123B75]/15',
    priceColor: 'text-[#123B75]',
  },
  Tea: {
    index: '06',
    tagline: 'Soothing whole-leaf green tea & crisp fruit-infused iced teas.',
    bannerBg: 'bg-[#F5EFE3] border-[#795548]/20',
    bannerText: 'text-[#30231C]',
    cardBg: 'bg-white border-[#795548]/12',
    priceColor: 'text-[#123B75]',
  },
  Juice: {
    index: '07',
    tagline: 'Vibrant cold-pressed fruit & botanical blends served chilled in crystal glass.',
    bannerBg: 'bg-[#FFF3DC] border-[#D4AF68]/45',
    bannerText: 'text-[#30231C]',
    cardBg: 'bg-white border-[#D4AF68]/30',
    priceColor: 'text-[#795548]',
  },
  'Thick Shakes': {
    index: '08',
    tagline: 'Velvety café thick shakes spun with Oreo, hazelnut praline, protein & Biscoff.',
    bannerBg: 'bg-[#30231C] border-[#30231C]',
    bannerText: 'text-[#FFF8EC]',
    cardBg: 'bg-white border-[#795548]/18',
    priceColor: 'text-[#795548]',
  },
  Bowls: {
    index: '09',
    tagline: 'Wholesome morning granola bowls and savory aromatic curry & noodle rice bowls.',
    bannerBg: 'bg-[#F5EFE3] border-[#09274F]/15',
    bannerText: 'text-[#09274F]',
    cardBg: 'bg-white border-[#09274F]/10',
    priceColor: 'text-[#123B75]',
  },
  'Waffles & Crepes': {
    index: '10',
    tagline: 'Crisp Belgian waffles & folded butter crepes topped with Nutella, berries & gelato.',
    bannerBg: 'bg-[#FFF3DC] border-[#795548]/25',
    bannerText: 'text-[#30231C]',
    cardBg: 'bg-[#FFFCF7] border-[#795548]/15',
    priceColor: 'text-[#795548]',
  },
  Breads: {
    index: '11',
    tagline: 'Small-batch crusty baguettes, slow-fermented sourdough, croissants, focaccia & bagels.',
    bannerBg: 'bg-[#795548] border-[#795548]',
    bannerText: 'text-[#FFF8EC]',
    cardBg: 'bg-white border-[#795548]/15',
    priceColor: 'text-[#795548]',
  },
};

export default function MenuSection({
  quantities,
  cartCount,
  verifiedSubtotal,
  hasUnpricedInCart,
  onAddItem,
  onUpdateQuantity,
  onSelectItem,
  onOpenCart,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const showHotCoffeeNotice =
    selectedCategory === 'Hot Coffee' ||
    (selectedCategory === 'All' &&
      filteredItems.some((item) => item.priceStatus === 'pending_verification'));

  const activeCategoryTheme =
    selectedCategory !== 'All' ? CATEGORY_THEMES[selectedCategory] : null;

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#FFF8EC] text-[#30231C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#09274F]/12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#795548] mb-2">
              COCOCHICO Digital Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#09274F] [text-wrap:balance]">
              Our Menu
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#30231C]/75 max-w-2xl">
              56 unique dishes and beverages across 11 curated categories. Click any card to view a
              larger photograph and full details.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#795548] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, pizza, waffles..."
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white border border-[#09274F]/15 text-sm text-[#09274F] placeholder:text-[#795548]/65 focus:outline-none focus:ring-2 focus:ring-[#123B75] focus:border-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#795548] hover:text-[#09274F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Floating Category Navigation Bar (Sticky on Desktop) */}
        <div className="mt-6 lg:sticky lg:top-16 lg:z-20 lg:py-3 lg:bg-[#FFF8EC]/95 lg:backdrop-blur-md lg:-mx-2 lg:px-2 lg:border-b lg:border-[#09274F]/8">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#123B75] text-white shadow-sm'
                  : 'bg-[#F5EFE3] text-[#09274F] hover:bg-[#EBE2D1]'
              }`}
            >
              All ({MENU_ITEMS.length})
            </button>

            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#123B75] text-white shadow-sm'
                      : 'bg-[#F5EFE3] text-[#09274F] hover:bg-[#EBE2D1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category-Specific Editorial Header Banner when filtered */}
        {activeCategoryTheme && selectedCategory !== 'All' && (
          <div
            className={`mt-6 p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${activeCategoryTheme.bannerBg} ${activeCategoryTheme.bannerText}`}
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] uppercase opacity-75">
                {activeCategoryTheme.index}. COCOCHICO {selectedCategory}
              </span>
              <p className="mt-1 font-display text-xl sm:text-2xl font-semibold">
                {selectedCategory} Selection
              </p>
              <p className="mt-1 text-xs sm:text-sm opacity-85 max-w-2xl">
                {activeCategoryTheme.tagline}
              </p>
            </div>
            <span className="text-xs font-medium opacity-80 tabular-nums shrink-0">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        )}

        {/* Owner verification note for Hot Coffee prices */}
        {showHotCoffeeNotice && (
          <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-[#F5EFE3] border border-[#795548]/20 text-xs sm:text-sm text-[#30231C]/85">
            <AlertCircle
              className="w-4 h-4 text-[#795548] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>
              <strong className="font-medium text-[#09274F]">Owner Verification Note:</strong>{' '}
              Hot Coffee prices were omitted or unclear in the source menu and remain marked as{' '}
              <em>Price TBD</em> for owner confirmation rather than invented.
            </p>
          </div>
        )}

        {/* Active Cart Inline Summary Bar */}
        {cartCount > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 rounded-xl bg-[#09274F] text-white shadow-lg">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-medium tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} in your COCOCHICO order
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="tabular-nums font-semibold text-[#FFF8EC]">
                Verified Subtotal: ₹{verifiedSubtotal}
              </span>
              {hasUnpricedInCart && (
                <>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="text-xs text-[#FFF8EC]/80">
                    Includes item(s) pending price confirmation
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFF8EC] text-[#09274F] text-sm font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#123B75]" aria-hidden="true" />
              <span>Review &amp; Order on WhatsApp</span>
            </button>
          </div>
        )}

        {/* Menu Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center rounded-2xl bg-[#F5EFE3] border border-[#09274F]/10">
            <p className="font-display text-2xl font-semibold text-[#09274F]">
              No matching menu items found
            </p>
            <p className="mt-2 text-sm text-[#30231C]/75">
              Try clearing your search or switching to another menu category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${searchQuery}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filteredItems.map((item) => {
                const qty = quantities[item.id] ?? 0;
                const theme = CATEGORY_THEMES[item.category];

                return (
                  <TiltCard3D
                    key={item.id}
                    className={`group rounded-2xl overflow-hidden border shadow-[0_12px_28px_-14px_rgba(9,39,79,0.16)] hover:shadow-[0_22px_44px_-14px_rgba(9,39,79,0.25)] flex flex-col ${theme.cardBg}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EFE3] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123B75]"
                    >
                      <CafeImage
                        src={item.image}
                        alt={`${item.name} — ${item.category}`}
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#09274F]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Dish</span>
                      </span>
                    </button>

                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#795548] mb-1">
                        <span className="font-medium">
                          {theme.index} · {item.category}
                        </span>
                        {item.priceStatus === 'pending_verification' && (
                          <span>Pending price check</span>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="font-display text-lg font-semibold text-[#09274F] hover:text-[#123B75] leading-snug text-left transition-colors cursor-pointer"
                        >
                          {item.name}
                        </button>
                        {item.price !== null ? (
                          <span
                            className={`text-base font-semibold tabular-nums shrink-0 ${theme.priceColor}`}
                          >
                            ₹{item.price}
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-[#795548] shrink-0">
                            Price TBD
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-[#30231C]/75 leading-relaxed flex-1">
                        {item.description}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-[#09274F]/8">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onAddItem(item)}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5EFE3] text-[#09274F] text-sm font-medium hover:bg-[#123B75] hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </button>
                        ) : (
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-medium text-[#123B75] tabular-nums">
                              {item.price !== null
                                ? `Item total: ₹${item.price * qty}`
                                : `${qty} added (price TBD)`}
                            </span>
                            <div className="inline-flex items-center gap-1 bg-[#F5EFE3] rounded-lg p-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Remove one ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-md bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#09274F]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Add one more ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-md bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
