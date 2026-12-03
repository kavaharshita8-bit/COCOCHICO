import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CAFE_INFO } from '../data/cafeInfo';
import { RealPhotoKey } from '../data/realMedia';
import RealPhotoFrame from './RealPhotoFrame';

interface AboutSectionProps {
  interiorOverride?: string;
  onUploadRealPhoto: (key: RealPhotoKey, url: string) => void;
}

export default function AboutSection({
  interiorOverride,
  onUploadRealPhoto,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 lg:py-28 bg-[#FFF8EC] text-[#30231C] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Real COCOCHICO Interior Counter Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative min-h-[360px] lg:min-h-[500px] flex items-center"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: photoY }}
              className="w-full h-[360px] lg:h-[500px] rounded-2xl overflow-hidden bg-[#F5EFE3] shadow-[0_20px_45px_-20px_rgba(9,39,79,0.22)] border border-[#09274F]/10"
            >
              <RealPhotoFrame
                photoKey="interior"
                overrideSrc={interiorOverride}
                onUploadOverride={onUploadRealPhoto}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right Editorial Story Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-[#795548] mb-3">
              About COCOCHICO · {CAFE_INFO.city}
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#09274F] leading-tight [text-wrap:balance]">
              More Than Just a Café
            </h2>

            <div className="mt-6 space-y-4 text-[#30231C]/85 text-base leading-relaxed max-w-xl">
              <p>
                Located along Himalaya Mall Road near Sarovar Portico in Vidhyanagar,{' '}
                <strong className="font-semibold text-[#09274F]">COCOCHICO CAFÉ</strong> is a warm
                gathering place in Bhavnagar where handcrafted coffee meets freshly prepared food.
              </p>
              <p>
                From morning espresso pours behind our counter and cold coffees on the move with
                COCOCHICO ON WHEELS, to stone-baked pizzas, crisp Nutella waffles, and thick shakes
                shared late into the evening, every detail is built around genuine comfort.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#30231C]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-xl font-semibold text-[#123B75]">Specialty Bar</p>
                <p className="mt-1 text-xs sm:text-sm text-[#795548]">
                  Hot espresso, cold brew tonics, frappes &amp; thick shakes
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#123B75]">Fresh Kitchen</p>
                <p className="mt-1 text-xs sm:text-sm text-[#795548]">
                  Pizzas, croissant sandwiches, bowls &amp; artisan breads
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#123B75]">Warm Setting</p>
                <p className="mt-1 text-xs sm:text-sm text-[#795548]">
                  Cozy counter hospitality in ISCON Mega City, Bhavnagar
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#signature-drinks"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Signature Drinks
              </a>
              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#123B75]/30 text-[#123B75] text-sm font-medium hover:bg-[#F5EFE3] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
