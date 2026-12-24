import { ASSETS } from '../data/homepage';
import { TryLeadogramAction } from './TryLeadogramAction';

export function FinalStageSection() {
  return (
    <section
      className="relative overflow-hidden bg-white px-[24px] pb-[100px] max-[800px]:px-[16px] max-[800px]:pb-[72px]"
      id="final"
      aria-labelledby="final-title"
    >
      <div className="relative z-[1] w-[min(100%,1200px)] mx-auto">
        <div className="text-center mx-auto max-w-[820px] pt-[94px] px-[24px] pb-[62px] max-[800px]:pt-[72px] max-[800px]:px-[16px] max-[800px]:pb-[46px] max-[560px]:pt-[62px] max-[560px]:px-[4px] max-[560px]:pb-[36px]">
          <h2
            id="final-title"
            className="text-[clamp(36px,4vw,52px)] max-[560px]:text-[34px] font-semibold mb-[16px]"
          >
            Ready to manage the work from one place?
          </h2>
          <p className="text-[16px] max-[560px]:text-[13px] text-secondary mb-[24px]">
            Your next campaign, enquiry and conversation can start in Leadogram.
          </p>
          <TryLeadogramAction />
        </div>
        <div className="relative overflow-hidden rounded-[24px] max-[800px]:rounded-[20px] max-[560px]:rounded-[16px] py-[64px] px-[52px] max-[800px]:py-[36px] max-[800px]:px-[26px] max-[560px]:py-[18px] max-[560px]:px-[12px] bg-[radial-gradient(circle_at_50%_46%,rgba(250,142,26,.34),transparent_55%),linear-gradient(90deg,#E7DDF1_0%,#F2D7E8_22%,#F8D1BD_42%,#F9BD9A_55%,#F2CCE1_77%,#E6DDF2_100%)] before:content-[''] before:absolute before:inset-0 before:bg-[repeating-linear-gradient(90deg,transparent_0_150px,rgba(255,255,255,.16)_150px_230px,transparent_230px_340px)] before:pointer-events-none">
          <div
            className="relative z-[1] w-[min(100%,1080px)] mx-auto border border-border rounded-[20px] max-[560px]:rounded-[12px] bg-white shadow-[0_16px_40px_rgba(37,31,68,.17)] overflow-hidden"
            aria-label="Leadogram first-time business dashboard"
          >
            <img
              className="block w-full h-auto"
              src={ASSETS.dashboardPreview}
              alt="Leadogram business dashboard with first campaign action, Meta Ads and WhatsApp connection cards, campaigns and team invitation"
              width={2048}
              height={1422}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
