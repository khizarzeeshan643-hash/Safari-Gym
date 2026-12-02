import { ArrowRight, Star } from 'lucide-react';
import { CLUB_INFO, IMAGES } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenRegistration: (planName?: string) => void;
}

export function HeroSection({ onOpenRegistration }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/8">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-end">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Safari Gym main strength and conditioning floor in Safari Villas, Rawalpindi"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Safari Gym Floor"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-[#09090B]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/55 to-transparent"
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853] mb-4">
              {CLUB_INFO.shortAddress} <span aria-hidden="true">·</span> {CLUB_INFO.hoursSummary}
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-tight text-[#F4F4F0] text-balance">
              Built for Serious Strength in Safari Villas.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              Olympic power racks, dedicated cardio wings, certified coaches, and batch-verified
              supplements at Basement Safari Mall. Transparent PKR memberships—register in under
              60 seconds on WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenRegistration()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#09090B] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
              >
                <span>Register on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#memberships"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#F4F4F0] bg-white/6 hover:bg-white/12 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
              >
                View Membership Rates
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof & Club Strip */}
      <div className="bg-[#0D0E12] border-t border-white/8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/8">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <div className="flex items-center gap-1.5 text-xl sm:text-2xl font-display font-bold text-[#F4F4F0] tabular-nums">
              <span>{CLUB_INFO.rating}</span>
              <Star className="w-4 h-4 fill-[#D4A853] text-[#D4A853]" aria-hidden="true" />
              <span className="text-sm font-sans font-normal text-zinc-400">
                ({CLUB_INFO.reviewCount} reviews)
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">Verified Google rating in Rawalpindi</p>
          </div>

          <div className="py-5 pl-4 lg:px-6">
            <div className="text-xl sm:text-2xl font-display font-bold text-[#F4F4F0] tabular-nums">
              Closes 10:30 PM
            </div>
            <p className="mt-1 text-xs text-zinc-400">Open daily · Morning &amp; late-evening shifts</p>
          </div>

          <div className="py-5 pr-4 lg:px-6">
            <div className="text-xl sm:text-2xl font-display font-bold text-[#F4F4F0] tabular-nums">
              PKR 0 Hidden Fees
            </div>
            <p className="mt-1 text-xs text-zinc-400">Identical rates online &amp; at Safari Mall desk</p>
          </div>

          <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
            <div className="text-xl sm:text-2xl font-display font-bold text-[#F4F4F0]">
              Accessible Entry
            </div>
            <p className="mt-1 text-xs text-zinc-400">{CLUB_INFO.accessibility} · H4F5+JH</p>
          </div>
        </div>
      </div>
    </section>
  );
}
