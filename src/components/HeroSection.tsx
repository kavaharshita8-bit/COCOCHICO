import { useEffect, useRef, useState } from 'react';
import { MapPin, Upload, UtensilsCrossed } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CAFE_INFO } from '../data/cafeInfo';
import { REAL_PHOTO_SLOTS, RealPhotoKey } from '../data/realMedia';
import HeroCoffee3D from './HeroCoffee3D';

interface HeroSectionProps {
  exteriorOverride?: string;
  onUploadRealPhoto: (key: RealPhotoKey, url: string) => void;
}

const SUNLIT_PARTICLES = [
  { left: '12%', top: '26%', size: 4, duration: 7, delay: 0 },
  { left: '26%', top: '66%', size: 3, duration: 9, delay: 1.2 },
  { left: '42%', top: '34%', size: 5, duration: 8, delay: 0.6 },
  { left: '54%', top: '74%', size: 3, duration: 10, delay: 2.0 },
  { left: '70%', top: '22%', size: 4, duration: 7.5, delay: 0.9 },
  { left: '84%', top: '56%', size: 3, duration: 8.5, delay: 1.5 },
];

export default function HeroSection({
  exteriorOverride,
  onUploadRealPhoto,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeExteriorSrc = exteriorOverride ?? REAL_PHOTO_SLOTS.exterior.src;
  const [exteriorMissing, setExteriorMissing] = useState(false);

  useEffect(() => {
    setExteriorMissing(false);
  }, [activeExteriorSrc]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.22]);

  const handleUploadExterior = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadRealPhoto('exterior', URL.createObjectURL(file));
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[94vh] lg:min-h-screen flex items-center overflow-hidden bg-[#09274F]"
    >
      {/* Real COCOCHICO Exterior Background (or architectural navy/gold backdrop until real photo is provided) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {!exteriorMissing ? (
          <motion.img
            src={activeExteriorSrc}
            alt="COCOCHICO CAFÉ illuminated signboard, glass entrance, stone facade, and entrance plants in Bhavnagar"
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setExteriorMissing(true)}
            initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.75 }}
            animate={{ scale: 1.0, opacity: 1 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full bg-gradient-to-br from-[#071D3B] via-[#09274F] to-[#1E1612] relative"
          >
            {/* Subtle architectural stone & warm entrance illumination */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_32%,rgba(212,175,104,0.22),transparent_58%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_75%,rgba(121,85,72,0.25),transparent_50%)]" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#061830] to-transparent" />
          </div>
        )}

        {/* Warm Navy & Espresso Contrast Scrims (lighter right side to showcase COCOCHICO signboard) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09274F]/88 via-[#09274F]/56 to-[#09274F]/22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09274F]/85 via-transparent to-[#09274F]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,104,0.18),transparent_55%)] pointer-events-none"
        />
      </motion.div>

      {/* Subtle Floating Warm Lighting Dust Particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {SUNLIT_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.18, 0.55, 0.18],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFF8EC]"
            />
          ))}
        </div>
      )}

      {/* Foreground Entrance Copy + Selective 3D Coffee Cup */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm tracking-[0.14em] uppercase text-[#D4AF68] mb-5"
            >
              <span>{CAFE_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>Vidhyanagar, {CAFE_INFO.city}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-white font-semibold uppercase leading-[1.06] tracking-wide text-[clamp(2.45rem,5vw,4.4rem)] [text-wrap:balance]"
            >
              WELCOME TO COCOCHICO
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-lg sm:text-2xl text-[#FFF8EC]/95 max-w-xl leading-relaxed font-normal"
            >
              A Little Coffee, A Lot of Happiness.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#FFF8EC] text-[#09274F] font-semibold tracking-wider text-xs sm:text-sm uppercase hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09274F]"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#123B75]" aria-hidden="true" />
                <span>EXPLORE MENU</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#FFF8EC]/55 text-[#FFF8EC] font-semibold tracking-wider text-xs sm:text-sm uppercase hover:bg-[#FFF8EC]/12 hover:border-[#FFF8EC] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EC]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>VISIT US</span>
              </a>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-12 pt-6 border-t border-[#FFF8EC]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFF8EC]/80"
            >
              <span>Himalaya Mall Road, ISCON Mega City, Vidhyanagar</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href={CAFE_INFO.phoneHref}
                className="hover:text-white underline underline-offset-4 decoration-[#FFF8EC]/40 transition-colors tabular-nums"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
            </motion.div>
          </div>

          {/* Right Selective 3D Porcelain Coffee Cup & Floating Beans (Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-5 items-center justify-center"
          >
            <HeroCoffee3D />
          </motion.div>
        </div>
      </motion.div>

      {/* Discreet real-exterior upload control when public/media/cocochico-exterior.jpg is not yet added */}
      {exteriorMissing && (
        <div className="absolute bottom-5 right-5 z-20">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUploadExterior}
            className="hidden"
            aria-label="Preview COCOCHICO exterior photograph"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#09274F]/85 border border-[#D4AF68]/45 text-[#FFF8EC] text-xs font-medium hover:bg-[#123B75] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#D4AF68]" aria-hidden="true" />
            <span>Load Real Exterior Photo</span>
          </button>
        </div>
      )}
    </section>
  );
}
