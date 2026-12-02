import { Check, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { formatPkr, MEMBERSHIP_PLANS, PlanCategory } from '../data/gymData';

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void;
}

const PLAN_TABS: { id: PlanCategory; label: string }[] = [
  { id: 'monthly', label: 'Monthly Plans' },
  { id: 'annual', label: '12-Month & 6-Month Value' },
  { id: 'special', label: 'Beginners & Day Pass' },
];

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  const [activeTab, setActiveTab] = useState<PlanCategory>('monthly');

  const visiblePlans = MEMBERSHIP_PLANS.filter((plan) => plan.category === activeTab);

  return (
    <section id="memberships" className="py-20 sm:py-24 border-b border-white/8 bg-[#0C0D10]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-2">
              Transparent Rates <span aria-hidden="true">·</span> Same Price Online &amp; Reception
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] text-balance">
              Straightforward Memberships Without Hidden Contracts.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Choose a monthly cardio-tier pass, lock in our 12-Month Annual Pass with 10%
              supplement savings, or start with guided beginner coaching.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Membership plan categories"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#15171C] border border-white/8 rounded-xl self-start lg:self-auto"
          >
            {PLAN_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4A853] text-[#09090B] font-semibold'
                      : 'text-zinc-300 hover:text-[#F4F4F0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visiblePlans.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {visiblePlans.map((plan) => {
            const isHighlighted = Boolean(plan.highlight);
            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  isHighlighted
                    ? 'bg-[#15161B] border border-[#D4A853]/60'
                    : 'bg-[#111216] border border-white/8'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F0] tracking-tight">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="text-xs font-semibold text-[#D4A853] whitespace-nowrap shrink-0">
                        {plan.highlight}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{plan.tagline}</p>

                  <div className="mt-6 pt-6 border-t border-white/8">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#F4F4F0] tabular-nums tracking-tight">
                        {formatPkr(plan.pricePkr)}
                      </span>
                      <span className="text-xs text-zinc-400">{plan.billingCycle}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#D4A853] font-medium">
                      {plan.equivalentMonthly
                        ? `${plan.equivalentMonthly} · ${plan.cardioAllocation}`
                        : plan.cardioAllocation}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                        <Check
                          className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(`${plan.name} (${formatPkr(plan.pricePkr)})`)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#D4A853] text-[#09090B] hover:bg-[#E2BA6B]'
                        : 'bg-white/8 text-[#F4F4F0] hover:bg-white/14 border border-white/10'
                    }`}
                  >
                    <span>Register on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Policy note */}
        <p className="mt-8 text-xs text-zinc-400 text-center">
          No hidden registration surcharges <span aria-hidden="true">·</span> Freeze travel days on
          6-month and 12-month passes <span aria-hidden="true">·</span> Pay via cash, bank transfer,
          or card at Safari Mall reception after WhatsApp confirmation
        </p>
      </div>
    </section>
  );
}
