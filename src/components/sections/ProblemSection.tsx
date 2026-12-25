import { PROBLEM_PILL_ROWS } from '@/data/siteData';
import { CurvedArrow, SparkBurst, SwirlAccent } from '../ui/Doodles';
import { Eyebrow } from '../ui/Eyebrow';
import { PillCloud } from '../ui/PillCloud';
import { SectionHeading } from '../ui/SectionHeading';
import { FlagFaceDoodle } from '../ui/SketchDoodles';

export function ProblemSection() {
  return (
    <section id="problem" className="relative scroll-mt-[84px] pt-[34px] pb-[72px] overflow-x-clip">
      {/* Subtle scattered pastel squares snapped to the 76px graph grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden max-[640px]:hidden">
        <span className="absolute left-[76px] top-[380px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
        <span className="absolute left-[152px] top-[380px] h-[76px] w-[76px] bg-[#F8F5FE]/70" />
        <span className="absolute left-[836px] top-[304px] h-[76px] w-[76px] bg-[#F5F1FD]/80" />
        <span className="absolute left-[912px] top-[304px] h-[76px] w-[76px] bg-[#F8F5FE]/75" />
      </div>

      <div className="relative z-10 mx-auto flex w-[min(1200px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <div className="relative" data-reveal="eyebrow">
          <Eyebrow size="lg" underline="orange">
            BUT WHY WE ARE BUILDING THIS ?
            <br />
            RIGHT NOW....
          </Eyebrow>
          <SwirlAccent className="absolute -right-[86px] -bottom-[26px] max-[1024px]:hidden" />
        </div>

        <CurvedArrow size="sm" className="my-[28px]" />

        <div className="relative w-full max-w-[991px]">
          <FlagFaceDoodle className="absolute -left-[78px] top-[14px] w-[78px] max-[1140px]:hidden" />
          <SectionHeading
            before={
              <>
                Because running ads shouldn&apos;t
                <span className="relative inline-block w-0 align-top">
                  <SparkBurst className="absolute left-[10px] -top-[8px] rotate-[48deg] max-[900px]:hidden" />
                </span>
                <br />
                mean{' '}
              </>
            }
            highlighted="juggling screens."
          />
        </div>

        <PillCloud rows={PROBLEM_PILL_ROWS} className="mt-[64px]" />
      </div>
    </section>
  );
}
