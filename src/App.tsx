/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CoachingSection } from './components/CoachingSection';
import { FacilitiesBento } from './components/FacilitiesBento';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationAndRegistrationSection } from './components/LocationAndRegistrationSection';
import { MembershipSection } from './components/MembershipSection';
import { Navbar } from './components/Navbar';
import { RegistrationModal } from './components/RegistrationModal';
import { SupplementsSection } from './components/SupplementsSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [initialNote, setInitialNote] = useState<string | undefined>(undefined);

  const openRegistration = (planName?: string, note?: string) => {
    setSelectedPlan(planName);
    setInitialNote(note);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F0] flex flex-col">
      <Navbar onOpenRegistration={openRegistration} />

      <main className="flex-1">
        <HeroSection onOpenRegistration={openRegistration} />
        <FacilitiesBento onOpenRegistration={openRegistration} />
        <MembershipSection onSelectPlan={(plan) => openRegistration(plan)} />
        <CoachingSection onOpenRegistration={openRegistration} />
        <SupplementsSection />
        <LocationAndRegistrationSection />
      </main>

      <Footer />

      <RegistrationModal
        isOpen={modalOpen}
        selectedPlan={selectedPlan}
        initialNote={initialNote}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
