import { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { REAL_PHOTO_SLOTS, RealPhotoKey, RealPhotoSlot } from '../data/realMedia';
import RealPhotoFrame from './RealPhotoFrame';
import TiltCard3D from './TiltCard3D';

interface GallerySectionProps {
  photoOverrides: Partial<Record<RealPhotoKey, string>>;
  onUploadRealPhoto: (key: RealPhotoKey, url: string) => void;
}

const GALLERY_LAYOUT: Array<{ key: RealPhotoKey; spanClass: string }> = [
  { key: 'exterior', spanClass: 'md:col-span-7 aspect-[16/10]' },
  { key: 'mobileCafe', spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto' },
  { key: 'coldCoffee', spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto' },
  { key: 'interior', spanClass: 'md:col-span-7 aspect-[16/10]' },
];

export default function GallerySection({
  photoOverrides,
  onUploadRealPhoto,
}: GallerySectionProps) {
  const [selectedSlot, setSelectedSlot] = useState<RealPhotoSlot | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F5EFE3] text-[#30231C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#795548] mb-2">
              Real COCOCHICO Photography
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#09274F] [text-wrap:balance]">
              Inside &amp; Around COCOCHICO CAFÉ
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#30231C]/75 max-w-md">
            Moments from our Vidhyanagar storefront, COCOCHICO ON WHEELS mobile coffee van,
            branded cold coffee pours, and warm espresso bar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:auto-rows-[320px] lg:auto-rows-[360px]">
          {GALLERY_LAYOUT.map(({ key, spanClass }, idx) => {
            const slot = REAL_PHOTO_SLOTS[key];
            const overrideSrc = photoOverrides[key];

            return (
              <motion.div
                key={key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={spanClass}
              >
                <TiltCard3D className="group relative rounded-2xl overflow-hidden bg-[#FFF8EC] shadow-[0_14px_34px_-16px_rgba(9,39,79,0.22)] border border-[#09274F]/10 h-full">
                  <RealPhotoFrame
                    photoKey={key}
                    overrideSrc={overrideSrc}
                    onUploadOverride={onUploadRealPhoto}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />

                  {/* Expand Lightbox Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    aria-label={`Expand ${slot.title}`}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#09274F]/85 text-white hover:bg-[#123B75] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {/* Caption Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09274F]/90 via-[#09274F]/45 to-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF68]">
                      {slot.badgeText}
                    </p>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white uppercase tracking-wide">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#FFF8EC]/85 line-clamp-2 max-w-lg">
                      {slot.caption}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedSlot && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedSlot.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSlot(null)}
              className="fixed inset-0 bg-[#09274F]/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl bg-[#FFF8EC] rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#09274F]/85 text-white hover:bg-[#09274F] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[16/10] w-full bg-[#F5EFE3]">
                <RealPhotoFrame
                  photoKey={selectedSlot.key}
                  overrideSrc={photoOverrides[selectedSlot.key]}
                  onUploadOverride={onUploadRealPhoto}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 bg-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#795548]">
                  {selectedSlot.badgeText}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#09274F] uppercase">
                  {selectedSlot.title}
                </h3>
                <p className="mt-2 text-sm text-[#30231C]/80 leading-relaxed">
                  {selectedSlot.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
