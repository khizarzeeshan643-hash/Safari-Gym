import { Accessibility, Clock, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';
import { WhatsAppRegistrationForm } from './WhatsAppRegistrationForm';

export function LocationAndRegistrationSection() {
  return (
    <section id="location" className="py-20 sm:py-24 bg-[#09090B] border-b border-white/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-2">
            Safari Villas, Rawalpindi <span aria-hidden="true">·</span> Direct WhatsApp Desk
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] text-balance">
            Register in Seconds. Train at Safari Mall Tonight.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Verified Location & Club Directory Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#111216] border border-white/8 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#F4F4F0]">
                    {CLUB_INFO.name}
                  </h3>
                  <span className="text-xs text-zinc-400">·</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#F4F4F0] tabular-nums">
                    {CLUB_INFO.rating}
                    <Star className="w-3.5 h-3.5 fill-[#D4A853] text-[#D4A853]" aria-hidden="true" />
                    <span className="text-xs font-normal text-zinc-400">
                      ({CLUB_INFO.reviewCount})
                    </span>
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Plus Code: <span className="font-mono text-zinc-300">{CLUB_INFO.plusCode}</span>
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/8 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F4F4F0]">Address</p>
                    <p className="text-zinc-400 mt-0.5 leading-relaxed">{CLUB_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" aria-hidden="true" />
                  <div className="w-full">
                    <p className="font-medium text-[#F4F4F0]">Club Hours</p>
                    <div className="mt-1 space-y-1">
                      {CLUB_INFO.hoursDetail.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-center justify-between text-xs text-zinc-400 tabular-nums"
                        >
                          <span>{row.days}</span>
                          <span className="text-zinc-200">{row.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F4F4F0]">Reception &amp; WhatsApp Desk</p>
                    <a
                      href={CLUB_INFO.phoneHref}
                      className="text-zinc-300 hover:text-[#D4A853] font-mono text-sm tabular-nums mt-0.5 inline-block transition-colors"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Accessibility
                    className="w-4 h-4 text-[#D4A853] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F4F4F0]">Access</p>
                    <p className="text-zinc-400 mt-0.5">{CLUB_INFO.accessibility}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 flex flex-wrap gap-3">
              <a
                href={CLUB_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#F4F4F0] bg-white/8 hover:bg-white/14 border border-white/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D4A853]" />
                <span>Directions in Google Maps</span>
              </a>
              <a
                href={CLUB_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#F4F4F0] bg-white/8 hover:bg-white/14 border border-white/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4A853]" />
                <span>Call Desk</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded WhatsApp Registration Form */}
          <div
            id="register"
            className="lg:col-span-7 rounded-2xl bg-[#111216] border border-white/8 p-6 sm:p-8"
          >
            <div className="mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F0]">
                Instant WhatsApp Membership Registration
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Complete your details once to receive a ready-to-send WhatsApp pass for our Safari
                Mall reception desk.
              </p>
            </div>

            <WhatsAppRegistrationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
