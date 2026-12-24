import { HOME_CONTAINER } from '../constants/styles';

export function LeadStorySection() {
  return (
    <section
      className="bg-white py-[112px] max-[800px]:py-[72px]"
      id="answers"
      aria-labelledby="lead-story-title"
    >
      <div
        className={`${HOME_CONTAINER} grid grid-cols-[0.92fr_1.08fr] max-[800px]:grid-cols-1 gap-[64px] max-[800px]:gap-[44px] max-[560px]:gap-[30px] items-start`}
      >
        <div className="min-h-[760px] max-[800px]:min-h-0 flex flex-col justify-between max-[800px]:gap-[56px] pt-[42px] pb-[34px] max-[800px]:p-0">
          <div className="max-w-[510px]">
            <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
              Leads and results
            </div>
            <h2
              id="lead-story-title"
              className="text-[clamp(30px,3.2vw,43px)] max-[560px]:text-[30px] font-semibold mb-[18px]"
            >
              Know who replied.
            </h2>
            <p className="text-[14px] leading-[1.8] text-secondary max-w-[485px] mb-[1em]">
              Who contacted the business? See the enquiry, its source and the conversation together.
            </p>
          </div>
          <div className="max-w-[510px] border-t border-dashed border-border pt-[64px] max-[800px]:pt-[40px]">
            <h2 className="text-[clamp(30px,3.2vw,43px)] max-[560px]:text-[30px] font-semibold mb-[18px]">
              See how the campaign is doing.
            </h2>
            <p className="text-[14px] leading-[1.8] text-secondary max-w-[485px] mb-[1em]">
              Which campaign brought them, and how is it performing? Who needs a reply or follow-up?
            </p>
            <p className="text-secondary text-[12px] leading-[1.9] max-w-[820px] mt-[26px] mb-0">
              <strong className="text-ink">Lead tracking software for ads</strong> and{' '}
              <strong className="text-ink">ad performance analytics</strong> bring those answers
              into view without making people search through separate reports.
            </p>
          </div>
        </div>

        <div
          className="relative h-[760px] max-[800px]:h-[650px] max-[560px]:h-[590px] overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_16%_18%,rgba(250,142,26,.24),transparent_38%),radial-gradient(circle_at_84%_24%,rgba(126,27,241,.3),transparent_46%),radial-gradient(circle_at_25%_94%,rgba(225,41,104,.22),transparent_48%),#E5DFEF] before:content-[''] before:absolute before:w-[450px] before:h-[450px] before:border before:border-white/[0.46] before:rounded-full before:-right-[270px] before:-bottom-[100px]"
          aria-label="Illustrative Leadogram lead and campaign views"
        >
          <div className="absolute z-[2] bg-white border border-border rounded-[16px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] overflow-hidden top-[36px] left-[34px] w-[calc(100%-68px)] max-[560px]:top-[22px] max-[560px]:left-[15px] max-[560px]:w-[calc(100%-30px)]">
            <div className="h-[48px] flex items-center justify-between gap-[12px] px-[18px] max-[560px]:px-[11px] border-b border-divider">
              <strong className="text-[12px]">Lead management</strong>
              <span className="text-[9px] text-muted">Sample workspace</span>
            </div>
            <div className="flex items-center justify-between py-[13px] px-[18px] max-[560px]:px-[11px] text-[10px] font-semibold">
              <span>All leads</span>
              <span className="border border-border rounded-[7px] py-[6px] px-[11px] text-muted font-normal">
                Search leads
              </span>
            </div>
            <div className="px-[18px] max-[560px]:px-[11px] pb-[14px]">
              <div className="grid grid-cols-[1.2fr_1fr_1.1fr] items-center gap-[8px] max-[560px]:gap-[4px] min-h-[32px] border-t border-divider text-muted text-[8px]">
                <span>Enquiry</span>
                <span>Source</span>
                <span className="whitespace-nowrap">Next step</span>
              </div>
              <div className="grid grid-cols-[1.2fr_1fr_1.1fr] items-center gap-[8px] max-[560px]:gap-[4px] min-h-[41px] border-t border-divider text-[9px] max-[560px]:text-[8px]">
                <span>
                  <i className="inline-block w-[7px] h-[7px] rounded-full bg-purple mr-[5px]" />
                  New enquiry
                </span>
                <span>Facebook ad</span>
                <span className="whitespace-nowrap text-warning">Needs follow-up</span>
              </div>
              <div className="grid grid-cols-[1.2fr_1fr_1.1fr] items-center gap-[8px] max-[560px]:gap-[4px] min-h-[41px] border-t border-divider text-[9px] max-[560px]:text-[8px]">
                <span>
                  <i className="inline-block w-[7px] h-[7px] rounded-full bg-border mr-[5px]" />
                  Contact history
                </span>
                <span>Meta campaign</span>
                <span className="whitespace-nowrap">View details</span>
              </div>
            </div>
          </div>

          <div
            className="absolute z-[1] top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-[8px] border border-white/[0.72] rounded-full py-[8px] px-[12px] bg-white/[0.85] text-violet text-[9px] max-[560px]:text-[8px] whitespace-nowrap shadow-[0_4px_12px_rgba(23,21,31,.07)]"
            aria-hidden="true"
          >
            <span>Ad</span>
            <b className="text-purple">→</b>
            <span>Enquiry</span>
            <b className="text-purple">→</b>
            <span>Follow-up</span>
          </div>

          <div className="absolute z-[2] bg-white border border-border rounded-[16px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] overflow-hidden bottom-[36px] -right-[22px] w-[90%] max-[560px]:bottom-[22px] max-[560px]:-right-[10px] max-[560px]:w-[calc(100%-25px)]">
            <div className="h-[48px] flex items-center justify-between gap-[12px] px-[18px] max-[560px]:px-[11px] border-b border-divider">
              <strong className="text-[12px]">Campaign view</strong>
              <span className="text-[9px] text-muted">Meta Ads · Sample</span>
            </div>
            <div className="flex items-center justify-between py-[16px] px-[18px] border-b border-divider">
              <div className="grid gap-[4px]">
                <small className="text-[8px] text-muted">Campaign</small>
                <b className="text-[12px]">Lead enquiries</b>
              </div>
              <span className="text-[8px] rounded-[5px] py-[5px] px-[8px] text-success bg-success-bg">
                Running
              </span>
            </div>
            <div className="grid grid-cols-3 gap-[8px] max-[560px]:gap-[5px] py-[14px] px-[18px] max-[560px]:p-[10px]">
              <div className="border border-border rounded-[8px] p-[10px] max-[560px]:p-[6px] grid gap-[6px]">
                <small className="text-[8px] text-muted">Lead source</small>
                <strong className="text-[9px] max-[560px]:text-[8px]">Facebook ad</strong>
              </div>
              <div className="border border-border rounded-[8px] p-[10px] max-[560px]:p-[6px] grid gap-[6px]">
                <small className="text-[8px] text-muted">Performance</small>
                <strong className="text-[9px] max-[560px]:text-[8px]">View data</strong>
              </div>
              <div className="border border-border rounded-[8px] p-[10px] max-[560px]:p-[6px] grid gap-[6px]">
                <small className="text-[8px] text-muted">Next step</small>
                <strong className="text-[9px] max-[560px]:text-[8px]">Reply to lead</strong>
              </div>
            </div>
            <div className="px-[18px] pb-[16px] text-[9px] text-purple">
              Campaign → lead → conversation
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
