import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Users } from 'lucide-react';
import { buildWhatsAppReservationUrl, CAFE_INFO } from '../data/cafeInfo';

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '03:00 PM',
  '05:00 PM',
  '07:00 PM',
  '08:30 PM',
  '09:30 PM',
];

interface ReservationState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequest: string;
}

export default function ReservationSection() {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<ReservationState>({
    name: '',
    phone: '',
    date: todayIso,
    time: '07:00 PM',
    guests: '2 Guests',
    specialRequest: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ReservationState | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = form.name.trim();
    const cleanedPhone = form.phone.replace(/\s+/g, '');

    if (!cleanedName) {
      setError('Please enter your name so we can hold the table.');
      return;
    }
    if (!/^[+\d][\d-]{7,14}$/.test(cleanedPhone)) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!form.date) {
      setError('Please select a reservation date.');
      return;
    }

    setError(null);
    setSubmitted({ ...form, name: cleanedName });
  };

  return (
    <section id="reservation" className="py-20 lg:py-28 bg-[#F5EFE3] text-[#09274F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#123B75] text-white rounded-2xl p-8 sm:p-10">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FFF8EC]/80 mb-3">
                Table Reservations · {CAFE_INFO.city}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight [text-wrap:balance]">
                Save Your Favorite Table
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#FFF8EC]/85 leading-relaxed">
                Planning a relaxed coffee catch-up, weekend brunch, or evening pizza gathering in
                Vidhyanagar? Request a table ahead of time or reach us directly by phone.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/15 space-y-4 text-sm">
              <div>
                <p className="text-xs text-[#FFF8EC]/70">Location</p>
                <p className="mt-1 text-[#FFF8EC] leading-relaxed">{CAFE_INFO.address}</p>
              </div>
              <div>
                <p className="text-xs text-[#FFF8EC]/70">Direct Desk &amp; WhatsApp</p>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 text-white font-medium hover:underline underline-offset-4 tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{CAFE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-[#09274F]/10 shadow-[0_10px_30px_-15px_rgba(9,39,79,0.12)]">
            {submitted ? (
              <div className="h-full flex flex-col justify-center py-4">
                <div className="flex items-center gap-3 text-[#123B75]">
                  <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#09274F]">
                    Reservation Request Received
                  </h3>
                </div>

                <p className="mt-3 text-sm sm:text-base text-[#09274F]/80 leading-relaxed">
                  Thank you, <strong className="text-[#09274F]">{submitted.name}</strong>. This
                  demo booking preview captured your details. You can also send your reservation
                  straight to COCOCHICO CAFÉ on WhatsApp for instant confirmation.
                </p>

                <div className="mt-6 p-5 rounded-xl bg-[#F5EFE3] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-[#795548]">Date &amp; Time</span>
                    <span className="font-medium text-[#09274F] tabular-nums">
                      {submitted.date} · {submitted.time}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#795548]">Party Size</span>
                    <span className="font-medium text-[#09274F]">{submitted.guests}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#795548]">Phone</span>
                    <span className="font-medium text-[#09274F] tabular-nums">
                      {submitted.phone}
                    </span>
                  </div>
                  {submitted.specialRequest && (
                    <div>
                      <span className="block text-xs text-[#795548]">Special Request</span>
                      <span className="font-medium text-[#09274F]">
                        {submitted.specialRequest}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppReservationUrl({
                      name: submitted.name,
                      phone: submitted.phone,
                      date: submitted.date,
                      time: submitted.time,
                      guests: submitted.guests,
                      specialRequest: submitted.specialRequest,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-6 py-3 rounded-lg border border-[#09274F]/20 text-sm font-medium text-[#09274F] hover:bg-[#F5EFE3] transition-colors cursor-pointer"
                  >
                    Make Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#09274F]">
                    Book a Table
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#795548]">
                    Frontend reservation demo · Connect directly via WhatsApp anytime
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#FFF8EC] border border-[#795548]/40 text-xs sm:text-sm text-[#09274F]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-medium text-[#09274F] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-medium text-[#09274F] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#09274F] mb-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#795548]" aria-hidden="true" />
                      <span>Date *</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayIso}
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#09274F] mb-1.5"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#795548]" aria-hidden="true" />
                      <span>Time *</span>
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#09274F] mb-1.5"
                    >
                      <Users className="w-3.5 h-3.5 text-[#795548]" aria-hidden="true" />
                      <span>Guests *</span>
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75]"
                    >
                      {[
                        '1 Guest',
                        '2 Guests',
                        '3 Guests',
                        '4 Guests',
                        '5 Guests',
                        '6 Guests',
                        '7+ Guests',
                      ].map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-request"
                    className="block text-xs font-medium text-[#09274F] mb-1.5"
                  >
                    Special Request (optional)
                  </label>
                  <textarea
                    id="res-request"
                    rows={3}
                    value={form.specialRequest}
                    onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                    placeholder="Window seating, birthday dessert note, quiet workspace corner..."
                    className="w-full px-4 py-2.5 rounded-lg border border-[#09274F]/15 bg-[#FFF8EC]/40 text-sm text-[#09274F] focus:outline-none focus:ring-2 focus:ring-[#123B75] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#123B75] text-white text-sm font-medium hover:bg-[#09274F] transition-colors duration-150 cursor-pointer"
                >
                  Request Table Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
