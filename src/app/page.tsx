'use client';

import { useState } from 'react';
import { RevealController } from '@/components/RevealController';
import { HeroSection } from '@/components/sections/HeroSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { Navbar } from '@/components/sections/Navbar';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { SolutionSection } from '@/components/sections/SolutionSection';
import { WaitlistSection } from '@/components/sections/WaitlistSection';
import { WorkspacesSection } from '@/components/sections/WorkspacesSection';
import { WaitlistModal } from '@/components/WaitlistModal';

export default function Page() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  const openWaitlist = () => setWaitlistOpen(true);

  return (
    <>
      <RevealController />
      <Navbar onOpenWaitlist={openWaitlist} />
      <main>
        <HeroSection onOpenWaitlist={openWaitlist} />
        <ProblemSection />
        <SolutionSection />
        <WorkspacesSection />
        <IndustriesSection />
        <WaitlistSection onOpenWaitlist={openWaitlist} />
      </main>
      <WaitlistModal open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </>
  );
}
