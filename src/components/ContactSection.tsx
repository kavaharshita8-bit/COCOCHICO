import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello COCOCHICO CAFÉ! I have a question regarding your menu / table availability.',
  )}`;

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please enter a phone number or email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message.');
      return;
    }
    setError(null);
    setSent(true);
  };

  const inquiryWhatsAppUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello COCOCHICO CAFÉ!\n\nName: ${name.trim()}\nContact: ${contact.trim()}\nMessage: ${message.trim()}`,
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FFF8EC] text-[#30231C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#795548] mb-2">
              Visit Us in Vidhyanagar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#09274F] [text-wrap:balance]">
              Find COCOCHICO CAFÉ
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#30231C]/75 max-w-md">
            Drop by for a fresh pour in ISCON Mega City, call us directly, or send an inquiry via
            our contact form or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details + Quick Inquiry Form */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-7 sm:p-9 border border-[#09274F]/10 flex flex-col justify-between space-y-7">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#09274F]">
                  {CAFE_INFO.name}
                </h3>
                <p className="text-xs text-[#795548] mt-0.5">{CAFE_INFO.city}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#123B75] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#09274F]">Address</p>
                    <p className="mt-0.5 text-[#30231C]/80 leading-relaxed">
                      {CAFE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#123B75] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#09274F]">Phone</p>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="mt-0.5 inline-block text-[#123B75] font-medium hover:underline underline-offset-4 tabular-nums"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#123B75] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#09274F]">WhatsApp Ordering</p>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-[#123B75] font-medium hover:underline underline-offset-4 tabular-nums"
                    >
                      Chat on WhatsApp ({CAFE_INFO.phoneDisplay})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#795548] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#09274F]">Opening Hours</p>
                    <p className="mt-0.5 text-[#795548]">
                      {CAFE_INFO.openingHoursPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="w-5 h-5 text-[#795548] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#09274F]">Instagram</p>
                    <p className="mt-0.5 text-[#795548]">
                      {CAFE_INFO.instagramHandlePlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#09274F]/10 flex flex-wrap gap-3">
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Café</span>
              </a>
              <a
                href={CAFE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#123B75]/25 text-[#123B75] text-sm font-medium hover:bg-[#F5EFE3] transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Map + Contact Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#F5EFE3] rounded-2xl overflow-hidden border border-[#09274F]/10 min-h-[300px] flex flex-col">
              <iframe
                title="COCOCHICO CAFÉ Location in Vidhyanagar, Bhavnagar"
                src={CAFE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[290px] sm:h-[320px] border-0"
              />
              <div className="px-5 py-3 bg-white border-t border-[#09274F]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#795548]">
                <span>Himalaya Mall Road, near Sarovar Portico, Vidhyanagar, Bhavnagar</span>
                <a
                  href={CAFE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#123B75] font-medium hover:underline underline-offset-4"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#09274F]/10">
              {sent ? (
                <div className="py-3">
                  <div className="flex items-center gap-2.5 text-[#123B75]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-[#09274F]">
                      Message Prepared
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#30231C]/80">
                    Thank you, {name}. Your inquiry has been captured in this preview—you can also
                    send it straight to COCOCHICO CAFÉ on WhatsApp.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={inquiryWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#123B75] text-white text-xs sm:text-sm font-medium hover:bg-[#09274F] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 rounded-lg border border-[#09274F]/20 text-xs sm:text-sm font-medium text-[#09274F] hover:bg-[#F5EFE3] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#09274F]">
                      Send an Inquiry
                    </h3>
                    <p className="text-xs text-[#795548] mt-0.5">
                      Questions about group gatherings, bakery pre-orders, or catering
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[#FFF8EC] border border-[#795548]/35 text-xs text-[#09274F]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-info" className="sr-only">
                        Phone or Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Phone or Email *"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you? *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
