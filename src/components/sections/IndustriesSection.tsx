import avatarsRowImg from '@/assets/avatars-row.png';
import { INDUSTRIES } from '@/data/siteData';
import { SparkBurst } from '../ui/Doodles';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionHeading } from '../ui/SectionHeading';

export function IndustriesSection() {
  return (
    <section id="industries" className="relative scroll-mt-[84px] pt-[56px] pb-[84px] overflow-x-clip">
      <div className="mx-auto flex w-[min(1240px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <div data-reveal="eyebrow">
          <Eyebrow size="lg" spark underline="magenta" className="mb-[34px]">
            AND THE BUSINESSES BEHIND
            <br />
            THOSE CAMPAIGNS?
          </Eyebrow>
        </div>

        <SectionHeading
          before={
            <>
              They&apos;re all different.
              <span className="relative inline-block w-0 align-top">
                <SparkBurst className="absolute left-[6px] -top-[20px] rotate-[48deg] max-[900px]:hidden" />
              </span>
              <br />
              The next step{' '}
            </>
          }
          highlighted="still matters."
        />

        <div className="mt-[48px] w-full max-w-[1060px]">
          <img
            src={avatarsRowImg.src}
            alt="Row of eight hand-drawn business owners across different industries"
            width={2000}
            height={312}
            className="w-full h-auto select-none"
          />
        </div>

        <div className="mt-[44px] grid w-full max-w-[1200px] grid-cols-5 max-[1024px]:grid-cols-3 max-[640px]:grid-cols-2 gap-[12px] text-left">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <article
                key={industry.title}
                className="flex min-h-[215px] flex-col rounded-[16px] border border-[#E7E4EC] bg-white px-[19px] pt-[25px] pb-[24px] transition-[border-color,transform] duration-200 hover:-translate-y-[2px] hover:border-[#7E1BF1]/40"
              >
                <Icon
                  className="mb-[24px] h-[30px] w-[30px] text-[#7E1BF1]"
                  strokeWidth={1.64}
                  aria-hidden="true"
                />
                <h3 className="m-0 mb-[11px] text-[15px] font-semibold leading-[1.4] tracking-[-0.525px] text-[#17151F]">
                  {industry.title}
                </h3>
                <p className="m-0 text-[11px] font-normal leading-[19px] text-[#686474]">
                  {industry.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
