import { ArrowUpRight } from 'lucide-react';
import { TRAINING_ZONES } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface FacilitiesBentoProps {
  onOpenRegistration: (planName?: string, note?: string) => void;
}

export function FacilitiesBento({ onOpenRegistration }: FacilitiesBentoProps) {
  return (
    <section id="facilities" className="py-20 sm:py-24 border-b border-white/8 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-2">
              Club Architecture <span aria-hidden="true">·</span> Basement Safari Mall
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] text-balance">
              Four Specialized Training Zones Under One Roof.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenRegistration(undefined, 'I would like to book a guided club tour at Safari Gym.')
            }
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4A853] hover:text-[#E2BA6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Book a Guided Tour on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetric 3-Column Bento Grid (2-1 / 1-2 alternating cadence) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRAINING_ZONES.map((zone, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={zone.id}
                className={`group rounded-2xl bg-[#111216] border border-white/8 overflow-hidden flex flex-col ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#16181E]">
                  <ResilientImage
                    src={zone.image}
                    alt={zone.title}
                    fallbackTitle={zone.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111216] via-[#111216]/25 to-transparent"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-zinc-400 mb-2">{zone.subtitle}</p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F0] tracking-tight">
                      <span className="text-[#D4A853] mr-2 tabular-nums">{zone.index}</span>
                      {zone.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                      {zone.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                      {zone.specs.map((spec, sIdx) => (
                        <span key={spec} className="inline-flex items-center gap-3">
                          <span>{spec}</span>
                          {sIdx < zone.specs.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenRegistration(
                          undefined,
                          `Interested in ${zone.title} access and membership options.`
                        )
                      }
                      className="text-xs font-semibold text-[#F4F4F0] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inquire on WhatsApp
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
