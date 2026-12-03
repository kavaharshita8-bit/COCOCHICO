import { Eye, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MenuItem, POPULAR_ITEMS } from '../data/menuData';
import CafeImage from './CafeImage';
import TiltCard3D from './TiltCard3D';

interface PopularItemsSectionProps {
  quantities: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSelectItem: (item: MenuItem) => void;
}

export default function PopularItemsSection({
  quantities,
  onAddItem,
  onUpdateQuantity,
  onSelectItem,
}: PopularItemsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="popular" className="py-20 lg:py-24 bg-[#F5EFE3] text-[#30231C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#795548] mb-2">
              Signature Selections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#09274F] [text-wrap:balance]">
              Popular at COCOCHICO
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#30231C]/75 max-w-md">
            Guest favorites across our espresso bar, wood-fired oven, dessert counter, and thick
            shake bar. Click any dish to view details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {POPULAR_ITEMS.map((item, idx) => {
            const qty = quantities[item.id] ?? 0;
            const displayName = item.popularDisplayName ?? item.name;

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard3D className="group bg-white rounded-2xl overflow-hidden border border-[#09274F]/8 shadow-[0_14px_34px_-16px_rgba(9,39,79,0.2)] hover:shadow-[0_24px_48px_-16px_rgba(9,39,79,0.28)] flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EFE3] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123B75]"
                  >
                    <CafeImage
                      src={item.image}
                      alt={`${displayName} at COCOCHICO CAFÉ`}
                      className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#09274F]/80 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </span>
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#795548] font-medium mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Guest Favorite</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="font-display text-xl font-semibold text-[#09274F] hover:text-[#123B75] text-left transition-colors cursor-pointer"
                      >
                        {displayName}
                      </button>
                      {item.price !== null ? (
                        <span className="text-base font-semibold text-[#123B75] tabular-nums shrink-0">
                          ₹{item.price}
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-[#795548] shrink-0">
                          Verify price
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm text-[#30231C]/75 leading-relaxed flex-1">
                      {item.description}
                    </p>

                    {item.price === null && (
                      <p className="mt-2 text-xs text-[#795548]">
                        Price pending owner verification
                      </p>
                    )}

                    <div className="mt-5 pt-4 border-t border-[#09274F]/10 flex items-center justify-between">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                          <span>Add to Order</span>
                        </button>
                      ) : (
                        <div className="w-full flex items-center justify-between gap-3">
                          <span className="text-xs font-medium text-[#123B75]">
                            Added to order
                          </span>
                          <div className="inline-flex items-center gap-1 bg-[#F5EFE3] rounded-lg p-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${displayName}`}
                              className="w-8 h-8 inline-flex items-center justify-center rounded-md bg-white text-[#09274F] hover:bg-[#123B75] hover:text-white transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#09274F]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${displayName}`}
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
