import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { COACHING_TRACKS, IMAGES } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface CoachingSectionProps {
  onOpenRegistration: (planName?: string, note?: string) => void;
}

type GoalKey = 'fat-loss' | 'muscle' | 'beginner';
type ShiftKey = 'Morning (6 AM – 11 AM)' | 'Afternoon (12 PM – 4 PM)' | 'Evening Peak (5 PM – 10:30 PM)';

const GOAL_RECOMMENDATIONS: Record<
  GoalKey,
  { label: string; recommendedPlan: string; summary: string }
> = {
  'fat-loss': {
    label: 'Fat Loss & Conditioning',
    recommendedPlan: 'Safari Full Access (PKR 6,500)',
    summary:
      'Pairs 45-minute dedicated treadmill/stair-climber slots with metabolic strength circuits and monthly body scans.',
  },
  muscle: {
    label: 'Strength & Hypertrophy',
    recommendedPlan: 'Safari 12-Month Pass (PKR 36,000)',
    summary:
      'Delivers year-round Olympic rack access, 2 complimentary coaching audits, and 10% off genuine whey & creatine.',
  },
  beginner: {
    label: 'Beginner Guided Start',
    recommendedPlan: 'Beginner Foundation Track (PKR 9,500)',
    summary:
      'Includes 8 guided 1-on-1 trainer sessions to master form safely during your first month at Safari Gym.',
  },
};

const SHIFTS: ShiftKey[] = [
  'Morning (6 AM – 11 AM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening Peak (5 PM – 10:30 PM)',
];

export function CoachingSection({ onOpenRegistration }: CoachingSectionProps) {
  const [selectedGoal, setSelectedGoal] = useState<GoalKey>('muscle');
  const [selectedShift, setSelectedShift] = useState<ShiftKey>('Evening Peak (5 PM – 10:30 PM)');

  const recommendation = GOAL_RECOMMENDATIONS[selectedGoal];

  return (
    <section id="coaching" className="py-20 sm:py-24 border-b border-white/8 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-2">
            Personal Coaching &amp; Verified Outcomes
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] text-balance">
            Certified Coaching Backed by Real Member Results.
          </h2>
        </div>

        {/* 2-Column Balanced Split: Tall 3:4 Portrait + Coaching Tracks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/8 bg-[#111216] min-h-[380px]">
            <ResilientImage
              src={IMAGES.coaching}
              alt="Safari Gym personal strength coach spotting an athlete during incline dumbbell presses"
              fallbackTitle="Personal Coaching Studio"
              className="w-full h-full object-cover object-center lg:h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {COACHING_TRACKS.map((track) => (
              <article
                key={track.id}
                className="rounded-2xl bg-[#111216] border border-white/8 p-6 flex flex-col justify-between"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#F4F4F0]">
                    {track.title}
                  </h3>
                  <span className="text-xs text-zinc-400">
                    {track.coachName} <span aria-hidden="true">·</span> {track.credentials}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">{track.focus}</p>

                {/* Proof-adjacent outcome & attributable member quote */}
                <div className="mt-4 pt-4 border-t border-white/8 flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-medium text-[#D4A853] tabular-nums">
                      {track.outcomeMetric}
                    </span>
                    <span className="text-xs text-zinc-400">{track.outcomeContext}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 italic leading-relaxed">
                    “{track.memberQuote}”
                  </p>
                  <p className="text-xs text-zinc-300 font-medium">
                    — {track.memberName}, <span className="text-zinc-500">{track.memberRole}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Goal & Shift Recommender */}
        <div className="mt-10 rounded-2xl bg-[#111216] border border-white/8 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F4F4F0]">
                  Find Your Ideal Safari Gym Track
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Select your primary goal and preferred Rawalpindi training shift to pre-fill your
                  WhatsApp registration.
                </p>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-medium text-zinc-400">Primary Goal</span>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(GOAL_RECOMMENDATIONS) as GoalKey[]).map((key) => {
                    const active = selectedGoal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedGoal(key)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#D4A853] text-[#09090B] border-[#D4A853] font-semibold'
                            : 'bg-[#171920] text-zinc-300 border-white/10 hover:border-white/25'
                        }`}
                      >
                        {GOAL_RECOMMENDATIONS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-medium text-zinc-400">Preferred Shift</span>
                <div className="flex flex-wrap gap-2">
                  {SHIFTS.map((shift) => {
                    const active = selectedShift === shift;
                    return (
                      <button
                        key={shift}
                        type="button"
                        onClick={() => setSelectedShift(shift)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#09090B] border-white font-semibold'
                            : 'bg-[#171920] text-zinc-300 border-white/10 hover:border-white/25'
                        }`}
                      >
                        {shift}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#17181E] border border-white/8 p-6 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-[#D4A853]">Recommended Membership</p>
                <h4 className="mt-1 font-display text-2xl font-bold text-[#F4F4F0]">
                  {recommendation.recommendedPlan}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {recommendation.summary}
                </p>
                <p className="mt-3 text-xs text-zinc-400 tabular-nums">
                  Shift: {selectedShift}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenRegistration(
                    recommendation.recommendedPlan,
                    `Goal: ${recommendation.label} · Shift: ${selectedShift}`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#09090B] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Lock This Plan on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
