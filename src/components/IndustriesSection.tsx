import { HOME_CONTAINER } from '../constants/styles';
import { INDUSTRIES } from '../data/homepage';

export function IndustriesSection() {
  return (
    <section className="py-[112px] max-[560px]:py-[72px] bg-base" id="industries">
      <div className={HOME_CONTAINER}>
        <div className="max-w-[720px] mb-[48px]">
          <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
            Industries
          </div>
          <h2 className="text-[clamp(30px,3.2vw,44px)] max-[560px]:text-[30px] font-semibold mb-[0.83em]">
            Different businesses. The same need to follow every enquiry.
          </h2>
        </div>
        <div className="grid grid-cols-5 max-[1000px]:grid-cols-3 max-[560px]:grid-cols-2 gap-[12px]">
          {INDUSTRIES.map((industry) => (
            <article
              className="bg-white border border-border rounded-[16px] py-[24px] px-[18px] min-h-[215px] max-[560px]:min-h-[170px] flex flex-col"
              key={industry.title}
            >
              <svg className="w-[30px] h-[30px] text-purple mb-[24px]" aria-hidden="true">
                <use href={`#${industry.iconId}`} />
              </svg>
              <h3 className="text-[15px] font-semibold leading-[1.4] mb-[10px]">
                {industry.title}
              </h3>
              <p className="text-[11px] text-secondary m-0 leading-[1.7]">{industry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
