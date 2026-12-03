import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello COCOCHICO CAFÉ!',
  )}`;

  return (
    <footer className="bg-[#09274F] text-[#FFF8EC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a href="#home" className="font-display text-2xl font-semibold text-white">
              {CAFE_INFO.name}
            </a>
            <p className="text-sm text-[#FFF8EC]/80 max-w-sm leading-relaxed">
              Good Coffee. Great Food. Beautiful Moments. Specialty brews, wood-fired pizzas,
              waffles, thick shakes, and artisan breads in Bhavnagar.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFF8EC]/60 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Popular Items', href: '#popular' },
                { label: 'Full Menu', href: '#menu' },
                { label: 'Food Gallery', href: '#gallery' },
                { label: 'Reserve a Table', href: '#reservation' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF8EC]/85 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFF8EC]/60">
              Visit &amp; Connect
            </h3>

            <div className="space-y-3 text-sm text-[#FFF8EC]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFF8EC]/70 shrink-0 mt-1" aria-hidden="true" />
                <span>{CAFE_INFO.address}</span>
              </p>

              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFF8EC]/70 shrink-0" aria-hidden="true" />
                <a
                  href={CAFE_INFO.phoneHref}
                  className="hover:text-white underline underline-offset-4 decoration-white/30 tabular-nums"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="COCOCHICO CAFÉ WhatsApp"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={CAFE_INFO.instagramUrlPlaceholder}
                aria-label="COCOCHICO CAFÉ Instagram placeholder"
                title={CAFE_INFO.instagramHandlePlaceholder}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8EC]/65">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}, Bhavnagar. All rights reserved.</p>
          <p>Commercial Website Proposal · Menu prices &amp; hours configurable by owner</p>
        </div>
      </div>
    </footer>
  );
}
