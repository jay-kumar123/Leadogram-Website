import architectureDiagramImg from '@/assets/architecture-diagram.jpg';
import leftFloatingFacesImg from '@/assets/left-floating-faces.png';
import rightFloatingFacesImg from '@/assets/right-floating-faces.png';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionHeading } from '../ui/SectionHeading';
import { FlagFaceDoodle, HandshakeDoodle } from '../ui/SketchDoodles';

export function SolutionSection() {
  return (
    <section id="solution" className="relative scroll-mt-[84px] pt-[84px] pb-[84px] overflow-x-clip">
      {/* Flanking Figma floating faces */}
      <img
        src={leftFloatingFacesImg.src}
        alt=""
        aria-hidden="true"
        width={530}
        height={1105}
        className="pointer-events-none absolute left-[clamp(16px,2.92vw,42px)] top-[clamp(64px,7.5vw,108px)] z-0 h-auto w-[clamp(160px,18.4vw,265px)] select-none max-[1150px]:hidden"
      />
      <img
        src={rightFloatingFacesImg.src}
        alt=""
        aria-hidden="true"
        width={768}
        height={1104}
        className="pointer-events-none absolute right-[clamp(16px,3.26vw,47px)] top-[clamp(64px,7.5vw,108px)] z-0 h-auto w-[clamp(220px,26.67vw,384px)] select-none max-[1150px]:hidden"
      />

      <div className="relative z-10 mx-auto flex w-[min(1240px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <div data-reveal="eyebrow" className="w-full max-w-[926px]">
          <Eyebrow size="lg" underline="orange" className="mb-[32px]">
            ALL PART OF THE SAME WORK. SPREAD
            <br />
            ACROSS DIFFERENT PLACES.
          </Eyebrow>
        </div>

        <SectionHeading
          before={
            <>
              So, what if it came together?
              <br />
              Meet{' '}
            </>
          }
          highlighted="Leadogram."
        />

        <div className="relative mt-[54px] flex w-full max-w-[1160px] items-center justify-center">
          <HandshakeDoodle className="absolute left-[0%] top-[28%] w-[124px] max-[1024px]:hidden" />
          <FlagFaceDoodle className="absolute right-[2%] top-[26%] w-[92px] max-[1024px]:hidden" />
          <img
            src={architectureDiagramImg.src}
            alt="Leadogram connected architecture diagram branching into Meta Ads and WhatsApp Business workflows"
            width={860}
            height={616}
            className="w-[min(100%,860px)] h-auto mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
