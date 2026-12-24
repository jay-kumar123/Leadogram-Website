import { HOME_CONTAINER } from '../constants/styles';
import { FAQ_ITEMS } from '../data/homepage';

export function FaqSection() {
  return (
    <section className="py-[112px] max-[560px]:py-[72px]" id="questions">
      <div className={HOME_CONTAINER}>
        <div className="max-w-[720px] mb-[48px] mx-auto text-center">
          <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
            Questions
          </div>
          <h2 className="text-[clamp(30px,3.2vw,44px)] max-[560px]:text-[30px] font-semibold mb-[0.83em]">
            Questions people will ask
          </h2>
        </div>
        <div className="max-w-[850px] mx-auto">
          {FAQ_ITEMS.map((item) => (
            <details className="group border-b border-border py-[18px]" key={item.question}>
              <summary className="cursor-pointer list-none flex items-center justify-between gap-[16px] font-semibold text-[15px] [&::-webkit-details-marker]:hidden after:content-['+'] after:text-purple after:text-[24px] after:font-normal group-open:after:content-['−']">
                {item.question}
              </summary>
              <p className="text-secondary pt-[12px] m-0 leading-[1.8]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
