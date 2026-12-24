import { FaqSection } from '@/components/FaqSection';
import { FinalStageSection } from '@/components/FinalStageSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { IconSprite } from '@/components/IconSprite';
import { IndustriesSection } from '@/components/IndustriesSection';
import { LeadStorySection } from '@/components/LeadStorySection';
import { MetaAdsShowcase } from '@/components/MetaAdsShowcase';
import { RoadmapSection } from '@/components/RoadmapSection';
import { WhatsAppShowcase } from '@/components/WhatsAppShowcase';
import { WorkspacesSection } from '@/components/WorkspacesSection';

export default function Page() {
  return (
    <>
      <IconSprite />
      <Header />
      <main>
        <HeroSection />
        <MetaAdsShowcase />
        <WhatsAppShowcase />
        <LeadStorySection />
        <WorkspacesSection />
        <IndustriesSection />
        <RoadmapSection />
        <FaqSection />
        <FinalStageSection />
      </main>
      <Footer />
    </>
  );
}
