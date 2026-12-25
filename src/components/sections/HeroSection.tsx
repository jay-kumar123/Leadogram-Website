import leftFloatingFacesImg from '@/assets/left-floating-faces.png';
import rightFloatingFacesImg from '@/assets/right-floating-faces.png';
import { Button } from '../ui/Button';
import { CurvedArrow } from '../ui/Doodles';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionHeading } from '../ui/SectionHeading';

interface HeroSectionProps {
  onOpenWaitlist: () => void;
}

export function HeroSection({ onOpenWaitlist }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-[112px] pb-[20px] max-[640px]:pt-[64px]"
      aria-labelledby="hero-heading"
    >
      {/* Subtle scattered pastel squares snapped to the 76px graph grid */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-[84px] inset-x-0 bottom-0 overflow-hidden max-[640px]:hidden">
        <span className="absolute left-[152px] top-0 h-[76px] w-[76px] bg-[#F5F1FD]/85" />
        <span className="absolute left-[456px] top-[76px] h-[76px] w-[76px] bg-[#F5F1FD]/90" />
        <span className="absolute left-[152px] top-[152px] h-[76px] w-[76px] bg-[#F5F1FD]/70" />
        <span className="absolute left-[456px] top-[304px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
        <span className="absolute left-[532px] top-[304px] h-[76px] w-[76px] bg-[#F8F5FE]/70" />
        <span className="absolute left-[228px] top-[532px] h-[76px] w-[76px] bg-[#F5F1FD]/80" />
        <span className="absolute left-[380px] top-[608px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
        <span className="absolute left-[760px] top-[532px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
        <span className="absolute left-[1140px] top-[456px] h-[76px] w-[76px] bg-[#F5F1FD]/80" />
        <span className="absolute left-[1292px] top-[532px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
      </div>

      {/* Flanking Figma floating faces */}
      <img
        src={leftFloatingFacesImg.src}
        alt=""
        aria-hidden="true"
        width={530}
        height={1105}
        className="pointer-events-none absolute left-[clamp(16px,2.92vw,42px)] top-[clamp(12px,3.2vw,48px)] h-auto w-[clamp(160px,18.4vw,265px)] select-none max-[1150px]:hidden"
      />
      <img
        src={rightFloatingFacesImg.src}
        alt=""
        aria-hidden="true"
        width={768}
        height={1104}
        className="pointer-events-none absolute right-[clamp(16px,3.26vw,47px)] top-[clamp(8px,2.2vw,32px)] h-auto w-[clamp(220px,26.67vw,384px)] select-none max-[1150px]:hidden"
      />

      <div className="relative z-10 mx-auto flex w-[min(1280px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <div data-reveal="eyebrow">
          <Eyebrow className="mb-[20px]">LEADOGRAM · COMING SOON</Eyebrow>
        </div>

        <div className="w-full max-w-[1160px]">
          <SectionHeading
            as="h1"
            sparkLeft
            before={
              <>
                Manage ads, leads and
                <br />
                WhatsApp Marketing in{' '}
              </>
            }
            highlighted="one place."
          />
        </div>

        <p
          data-reveal="body"
          className="mt-[34px] mb-[32px] max-w-[760px] text-[clamp(15px,1.25vw,18px)] leading-[1.6] text-muted"
        >
          Leadogram is a <strong className="font-semibold text-ink">unified ad management platform</strong>{' '}
          for business owners and agencies. Bring Meta ads, leads and WhatsApp marketing into one
          workspace. Start simply, with more control when you need it.
        </p>

        <div data-reveal="cta">
          <Button variant="gradient" showArrow onClick={onOpenWaitlist}>
            Join the waitlist
          </Button>
        </div>

        <CurvedArrow className="mt-[54px]" />
      </div>
    </section>
  );
}
