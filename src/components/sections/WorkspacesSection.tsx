import workspacesGroupImg from '@/assets/workspaces-group.png';
import { SwirlAccent } from '../ui/Doodles';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionHeading } from '../ui/SectionHeading';
import { HandshakeDoodle } from '../ui/SketchDoodles';

export function WorkspacesSection() {
  return (
    <section id="workspaces" className="relative scroll-mt-[84px] pt-[56px] pb-[92px] overflow-x-clip">
      {/* Subtle scattered pastel squares snapped to the 76px graph grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden max-[640px]:hidden">
        <span className="absolute left-[152px] top-[228px] h-[76px] w-[76px] bg-[#F5F1FD]/80" />
        <span className="absolute left-[304px] top-[304px] h-[76px] w-[76px] bg-[#F8F5FE]/75" />
        <span className="absolute left-[912px] top-[228px] h-[76px] w-[76px] bg-[#F5F1FD]/75" />
        <span className="absolute left-[760px] top-[532px] h-[76px] w-[76px] bg-[#F5F1FD]/80" />
      </div>

      <div className="relative z-10 mx-auto flex w-[min(1200px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <div className="relative" data-reveal="eyebrow">
          <SwirlAccent className="absolute -left-[156px] -bottom-[42px] max-[1060px]:hidden" />
          <Eyebrow size="lg" spark underline="magenta">
            ONE PLACE TO UNDERSTAND WHAT&apos;S
            <br />
            RUNNING, WHAT NEEDS ATTENTION,
            <br />
            AND WHAT TO DO NEXT.
          </Eyebrow>
          <HandshakeDoodle className="absolute -right-[162px] -bottom-[28px] w-[112px] max-[1060px]:hidden" />
        </div>

        <SectionHeading
          className="mt-[48px]"
          highlighted="One platform."
          after=" Two ways to work."
        />

        <div className="relative mt-[52px] w-full max-w-[980px]" data-reveal="media">
          {/* "For agencies" pill positioned above-right yellow card */}
          <span className="absolute right-[4%] top-[10%] z-10 inline-flex items-center justify-center rounded-full border-2 border-ink bg-brand-yellow-soft px-[34px] py-[14px] text-[16px] font-bold text-ink -rotate-[2deg] shadow-[2px_3px_0_rgba(17,17,20,0.08)] max-[760px]:hidden">
            For agencies
          </span>

          <img
            src={workspacesGroupImg.src}
            alt="Business owner and agency owner illustrated cards connected by a looped arrow"
            width={workspacesGroupImg.width}
            height={workspacesGroupImg.height}
            className="block w-full h-auto"
          />

          {/* "For business owners" pill positioned below-left coral card */}
          <span className="absolute left-[0%] bottom-[10%] z-10 inline-flex items-center justify-center rounded-full border-2 border-ink bg-brand-lavender px-[34px] py-[14px] text-[16px] font-bold text-ink -rotate-[2deg] shadow-[2px_3px_0_rgba(17,17,20,0.08)] max-[760px]:hidden">
            For business owners
          </span>

          {/* Mobile stacked pills */}
          <div className="hidden max-[760px]:flex flex-wrap items-center justify-center gap-[12px] mt-[16px]">
            <span className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-brand-lavender px-[20px] py-[8px] text-[13px] font-bold text-ink -rotate-[2deg]">
              For business owners
            </span>
            <span className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-brand-yellow-soft px-[20px] py-[8px] text-[13px] font-bold text-ink rotate-[1deg]">
              For agencies
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
