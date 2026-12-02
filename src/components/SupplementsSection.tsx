import { ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  formatPkr,
  IMAGES,
  SupplementCategory,
  SUPPLEMENTS,
} from '../data/gymData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: SupplementCategory[] = ['All', 'Protein', 'Pre-Workout', 'Creatine & Gear'];

export function SupplementsSection() {
  const [category, setCategory] = useState<SupplementCategory>('All');
  const [bag, setBag] = useState<Record<string, number>>({});

  const filtered =
    category === 'All' ? SUPPLEMENTS : SUPPLEMENTS.filter((item) => item.category === category);

  const addItem = (id: string) => {
    setBag((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const decrementItem = (id: string) => {
    setBag((prev) => {
      const nextCount = (prev[id] ?? 0) - 1;
      if (nextCount <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: nextCount };
    });
  };

  const bagItems = SUPPLEMENTS.filter((item) => (bag[item.id] ?? 0) > 0);
  const bagCount = bagItems.reduce((sum, item) => sum + (bag[item.id] ?? 0), 0);
  const bagTotal = bagItems.reduce((sum, item) => sum + item.pricePkr * (bag[item.id] ?? 0), 0);
  const bagMemberTotal = bagItems.reduce(
    (sum, item) => sum + item.memberPricePkr * (bag[item.id] ?? 0),
    0
  );

  const reserveMessage =
    bagItems.length > 0
      ? `Assalam-o-Alaikum Safari Gym! I would like to reserve these items for pickup at Basement Safari Mall reception:\n${bagItems
          .map((item) => `- ${item.name} (${item.size}) x${bag[item.id]} = ${formatPkr(item.pricePkr * (bag[item.id] ?? 1))}`)
          .join('\n')}\nStandard Total: ${formatPkr(bagTotal)} (Annual Member Price: ${formatPkr(bagMemberTotal)})`
      : '';

  return (
    <section id="supplements" className="py-20 sm:py-24 border-b border-white/8 bg-[#0C0D10]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-2">
                Safari Mall Nutrition Counter <span aria-hidden="true">·</span> 10% Off Annual Members
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] text-balance">
                Genuine Sealed Supplements &amp; Lifting Gear.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                Zero counterfeit risk. Reserve proteins, creatine, or training straps online and
                collect directly at our Basement Safari Mall reception desk.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Supplement categories"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#15171C] border border-white/8 rounded-xl self-start"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#D4A853] text-[#09090B] font-semibold'
                        : 'text-zinc-300 hover:text-[#F4F4F0]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/8 bg-[#111216] min-h-[240px]">
            <ResilientImage
              src={IMAGES.supplements}
              alt="Safari Gym nutrition counter with matte black supplement canisters and steel shakers"
              fallbackTitle="Safari Nutrition Bar"
              className="w-full h-full object-cover lg:h-full"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const count = bag[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-[#111216] border border-white/8 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-zinc-400">
                    {item.category} <span aria-hidden="true">·</span> {item.size}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] tracking-tight">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/8 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-lg font-semibold text-[#F4F4F0] tabular-nums">
                      {formatPkr(item.pricePkr)}
                    </div>
                    <div className="text-xs text-[#D4A853] tabular-nums">
                      Annual Member: {formatPkr(item.memberPricePkr)}
                    </div>
                  </div>

                  {count === 0 ? (
                    <button
                      type="button"
                      onClick={() => addItem(item.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F4F4F0] bg-white/8 hover:bg-white/14 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Reserve</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-[#181A20] border border-[#D4A853]/50 rounded-lg px-2 py-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => decrementItem(item.id)}
                        className="w-7 h-7 inline-flex items-center justify-center text-zinc-200 hover:text-[#D4A853] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-xs font-semibold text-[#F4F4F0] w-4 text-center tabular-nums">
                        {count}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => addItem(item.id)}
                        className="w-7 h-7 inline-flex items-center justify-center text-zinc-200 hover:text-[#D4A853] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Reservation Summary Strip when items are selected */}
        {bagCount > 0 && (
          <div className="mt-8 rounded-2xl bg-[#15161B] border border-[#D4A853]/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#D4A853]/15 flex items-center justify-center text-[#D4A853] shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F4F4F0]">
                  Pickup Reservation Ready ({bagCount} {bagCount === 1 ? 'item' : 'items'})
                </h3>
                <p className="text-sm text-zinc-300 tabular-nums mt-0.5">
                  Standard: {formatPkr(bagTotal)} <span aria-hidden="true">·</span> 12-Month Member
                  Rate: {formatPkr(bagMemberTotal)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setBag({})}
                className="px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-[#F4F4F0] border border-white/10 rounded-lg cursor-pointer"
              >
                Clear List
              </button>
              <a
                href={buildWhatsAppUrl(reserveMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#09090B] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Reserve Pickup on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
