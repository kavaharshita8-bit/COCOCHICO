import { Eye, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MENU_ITEMS, MenuItem } from '../data/menuData';
import { RealPhotoKey } from '../data/realMedia';
import CafeImage from './CafeImage';
import RealPhotoFrame from './RealPhotoFrame';
import TiltCard3D from './TiltCard3D';

interface SignatureDrinksSectionProps {
  coldCoffeeOverride?: string;
  onUploadRealPhoto: (key: RealPhotoKey, url: string) => void;
  onAddItem: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

const SIGNATURE_DRINK_IDS = [
  'hot-cappuccino',
  'cold-premium-spanish-latte',
  'cold-chocolate-frappe',
  'brew-orange-zest-tonic',
];

export default function SignatureDrinksSection({
  coldCoffeeOverride,
  onUploadRealPhoto,
  onAddItem,
  onSelectItem,
}: SignatureDrinksSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const drinks = SIGNATURE_DRINK_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id)!).filter(
    Boolean,
  );

  return (
    <section
      id="signature-drinks"
      className="py-20 lg:py-28 bg-[#09274F] text-[#FFF8EC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Real COCOCHICO Branded Cold Coffee Feature (PHOTO 3) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#123B75] border border-white/15 shadow-2xl">
              <RealPhotoFrame
                photoKey="coldCoffee"
                overrideSrc={coldCoffeeOverride}
                onUploadOverride={onUploadRealPhoto}
                darkSurface
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09274F]/90 via-[#09274F]/40 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF68]">
                  COCOCHICO Signature Pour
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-white">
                  COCOCHICO Cold Coffee
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Curated Signature Drinks Showcase */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#D4AF68] mb-2">
              Signature Drinks · COCOCHICO Bar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight [text-wrap:balance]">
              Crafted Pours, Hot &amp; Iced
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#FFF8EC]/80 max-w-xl leading-relaxed">
              From our signature branded COCOCHICO cold coffee to slow-steeped citrus cold brews
              and velvety espresso pours.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {drinks.map((drink, idx) => (
                <motion.div
                  key={drink.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard3D className="group bg-[#123B75]/55 border border-white/12 rounded-2xl overflow-hidden flex flex-col">
                    <button
                      type="button"
                      onClick={() => onSelectItem(drink)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#09274F] cursor-pointer"
                    >
                      <CafeImage
                        src={drink.image}
                        alt={drink.name}
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#09274F]/85 text-white text-[11px] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="w-3 h-3" aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    </button>

                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {drink.name}
                        </h3>
                        <span className="text-sm font-semibold text-[#D4AF68] tabular-nums shrink-0">
                          {drink.price !== null ? `₹${drink.price}` : 'Price TBD'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#FFF8EC]/75 line-clamp-2 flex-1">
                        {drink.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => onAddItem(drink)}
                        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFF8EC] text-[#09274F] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to Order</span>
                      </button>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
