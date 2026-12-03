import { motion } from 'motion/react';
import { WHY_COCOCHICO_FEATURES } from '../data/cafeInfo';

export default function WhyCOCOCHICOSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#09274F] text-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#FFF8EC]/15">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FFF8EC]/70 mb-2">
              The COCOCHICO Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white [text-wrap:balance]">
              Why Choose COCOCHICO
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#FFF8EC]/80 max-w-md leading-relaxed">
            Every detail—from espresso extraction and dough fermentation to table comfort—is shaped
            around unhurried hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#FFF8EC]/12 mt-10">
          {WHY_COCOCHICO_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-6 sm:py-4 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="font-display text-2xl font-semibold text-[#FFF8EC]/45 tabular-nums">
                {feature.number}.
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#FFF8EC]/80 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
