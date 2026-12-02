import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { buildWhatsAppUrl, CLUB_INFO, formatPkr, MEMBERSHIP_PLANS } from '../data/gymData';

interface WhatsAppRegistrationFormProps {
  initialPlan?: string;
  initialNote?: string;
  compact?: boolean;
}

const PLAN_OPTIONS = [
  ...MEMBERSHIP_PLANS.map((p) => `${p.name} (${formatPkr(p.pricePkr)})`),
  'Guided Club Tour & Free Assessment',
];

const SHIFT_OPTIONS = [
  'Morning (6:00 AM – 11:00 AM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening Peak (5:00 PM – 10:30 PM)',
];

export function WhatsAppRegistrationForm({
  initialPlan,
  initialNote,
  compact = false,
}: WhatsAppRegistrationFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState(initialPlan || PLAN_OPTIONS[1]);
  const [shift, setShift] = useState(SHIFT_OPTIONS[2]);
  const [goalNote, setGoalNote] = useState(initialNote || '');
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialPlan) {
      setPlan(initialPlan);
      setSubmittedMessage(null);
    }
  }, [initialPlan]);

  useEffect(() => {
    if (initialNote !== undefined) {
      setGoalNote(initialNote);
    }
  }, [initialNote]);

  const validate = () => {
    const nextErrors: { fullName?: string; phone?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10–13 digit mobile or WhatsApp number (e.g. 0300 1234567).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      'Assalam-o-Alaikum Safari Gym (Safari Villas, Rawalpindi),',
      'I would like to register for membership:',
      `• Name: ${fullName.trim()}`,
      `• Mobile / WhatsApp: ${phone.trim()}`,
      `• Selected Plan: ${plan}`,
      `• Preferred Shift: ${shift}`,
    ];
    if (goalNote.trim()) {
      lines.push(`• Goal / Notes: ${goalNote.trim()}`);
    }
    lines.push('Please confirm my registration and reception check-in details.');

    setSubmittedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submittedMessage) {
    const waHref = buildWhatsAppUrl(submittedMessage);
    return (
      <div className="space-y-5">
        <div className="rounded-xl bg-[#16A34A]/12 border border-[#16A34A]/40 p-4 flex items-start gap-3">
          <Check className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-sm font-semibold text-[#F4F4F0]">
              Registration Pass Ready for WhatsApp
            </h4>
            <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
              Tap below to send your pre-filled registration directly to Safari Gym desk (
              {CLUB_INFO.phoneDisplay}) and activate your membership.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#09090B] border border-white/10 p-4">
          <p className="text-xs font-medium text-zinc-400 mb-2">Formatted WhatsApp Message</p>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-zinc-200 leading-relaxed">
            {submittedMessage}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send on WhatsApp Now</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-semibold text-[#F4F4F0] bg-white/8 hover:bg-white/14 border border-white/10 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#22C55E]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Message'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedMessage(null)}
          className="text-xs text-zinc-400 hover:text-[#D4A853] underline underline-offset-4 cursor-pointer"
        >
          Edit registration details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="reg-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="e.g. Hamza Malik"
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#09090B] text-[#F4F4F0] placeholder:text-zinc-500 border focus:outline-none focus:ring-2 focus:ring-[#D4A853] ${
              errors.fullName ? 'border-red-500' : 'border-white/12'
            }`}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reg-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Mobile / WhatsApp Number
          </label>
          <input
            id="reg-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="0300 5551234"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#09090B] text-[#F4F4F0] placeholder:text-zinc-500 border tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D4A853] ${
              errors.phone ? 'border-red-500' : 'border-white/12'
            }`}
          />
          {errors.phone && (
            <p role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="reg-plan" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Membership Plan
          </label>
          <select
            id="reg-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#09090B] text-[#F4F4F0] border border-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4A853]"
          >
            {PLAN_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="reg-shift" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Preferred Shift
          </label>
          <select
            id="reg-shift"
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#09090B] text-[#F4F4F0] border border-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4A853]"
          >
            {SHIFT_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="reg-note" className="block text-xs font-medium text-zinc-300 mb-1.5">
          Fitness Goal or Trainer Preference (Optional)
        </label>
        <input
          id="reg-note"
          type="text"
          value={goalNote}
          onChange={(e) => setGoalNote(e.target.value)}
          placeholder="e.g. Muscle gain, beginner orientation, or evening trainer session"
          className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#09090B] text-[#F4F4F0] placeholder:text-zinc-500 border border-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4A853]"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#09090B] bg-[#D4A853] hover:bg-[#E2BA6B] rounded-lg transition-colors duration-150 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Generate WhatsApp Registration</span>
      </button>

      <p className="text-xs text-zinc-400 text-center">
        Direct line to Safari Gym desk ({CLUB_INFO.phoneDisplay}) · Instant confirmation during
        hours
      </p>
    </form>
  );
}
