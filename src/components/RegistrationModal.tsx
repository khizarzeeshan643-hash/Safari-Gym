import { X } from 'lucide-react';
import { useEffect } from 'react';
import { WhatsAppRegistrationForm } from './WhatsAppRegistrationForm';

interface RegistrationModalProps {
  isOpen: boolean;
  selectedPlan?: string;
  initialNote?: string;
  onClose: () => void;
}

export function RegistrationModal({
  isOpen,
  selectedPlan,
  initialNote,
  onClose,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-reg-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-xl rounded-2xl bg-[#111216] border border-white/12 p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/8">
          <div>
            <p className="text-xs font-medium text-[#D4A853]">Safari Gym · Rawalpindi</p>
            <h2
              id="modal-reg-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#F4F4F0]"
            >
              WhatsApp Membership Registration
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close registration dialog"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/8 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <WhatsAppRegistrationForm
          initialPlan={selectedPlan}
          initialNote={initialNote}
          compact
        />
      </div>
    </div>
  );
}
