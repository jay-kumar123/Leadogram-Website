'use client';

import { useRef } from 'react';
import { HOME_CONTAINER } from '../constants/styles';
import { scrollFeatureRail } from '../utils/railScroll';

export function MetaAdsShowcase() {
  const railRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="py-[112px] max-[560px]:py-[72px] bg-base"
      id="features"
      aria-labelledby="meta-title"
    >
      <div
        className={`${HOME_CONTAINER} bg-white border border-border rounded-[32px] max-[800px]:rounded-[24px] pt-[64px] px-[64px] pb-[56px] max-[800px]:py-[40px] max-[800px]:px-[28px] max-[560px]:pt-[32px] max-[560px]:px-[20px] max-[560px]:pb-[36px] overflow-hidden`}
      >
        <div className="flex max-[560px]:block items-end max-[800px]:items-start justify-between gap-[24px] mb-[48px] max-[800px]:mb-[30px]">
          <div className="max-w-[690px]">
            <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
              Meta Ads · Facebook and Instagram
            </div>
            <h2
              id="meta-title"
              className="text-[clamp(30px,3.2vw,44px)] max-[800px]:text-[32px] max-[560px]:text-[29px] font-semibold max-w-[680px] mb-[20px]"
            >
              Boost a post. Or build a full campaign.
            </h2>
            <p className="text-[15px] max-[560px]:text-[13px] text-secondary max-w-[570px] m-0">
              Start with a post you already have, or create a campaign for the result you want.
              Manage both without the usual clutter.
            </p>
          </div>
          <div
            className="flex gap-[8px] shrink-0 max-[560px]:mt-[20px]"
            aria-label="Meta Ads feature cards"
          >
            <button
              type="button"
              id="feature-prev"
              aria-label="Previous features"
              className="w-[44px] h-[44px] rounded-full border border-border bg-white text-ink text-[20px] leading-none hover:border-purple hover:text-purple"
              onClick={() => scrollFeatureRail(railRef.current, -1)}
            >
              ←
            </button>
            <button
              type="button"
              id="feature-next"
              aria-label="Next features"
              className="w-[44px] h-[44px] rounded-full border border-border bg-white text-ink text-[20px] leading-none hover:border-purple hover:text-purple"
              onClick={() => scrollFeatureRail(railRef.current, 1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="flex gap-[24px] overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-pl-[2px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-[4px]"
          id="meta-feature-rail"
          aria-label="Meta Ads features"
          tabIndex={0}
          ref={railRef}
        >
          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.38] before:-rotate-[8deg] bg-[radial-gradient(circle_at_22%_12%,rgba(250,142,26,.3),transparent_44%),radial-gradient(circle_at_85%_75%,rgba(126,27,241,.18),transparent_50%),#E9E5F2]"
              aria-label="Illustrative post boosting setup"
            >
              <div className="absolute z-[1] top-[35px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Boost post <span className="font-normal text-muted text-[9px]">Step 1 of 2</span>
                </div>
                <div className="flex gap-[11px] items-center py-[12px]">
                  <div className="relative w-[70px] h-[65px] flex-none rounded-[7px] overflow-hidden bg-[linear-gradient(#DED4F2,#F6E6E4)]">
                    <span className="absolute w-[19px] h-[19px] right-[12px] top-[11px] rounded-full bg-orange" />
                    <span className="absolute -inset-x-[12px] -bottom-[28px] h-[65px] rounded-[50%_50%_0_0] bg-purple opacity-40" />
                  </div>
                  <div className="grid gap-[4px]">
                    <b className="text-[11px]">Choose your post</b>
                    <small className="text-secondary text-[9px]">Facebook · Instagram</small>
                    <span className="w-max bg-purple-soft text-purple text-[8px] rounded-[5px] py-[3px] px-[6px]">
                      Selected
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-divider py-[9px] text-[9px]">
                  <span className="text-secondary">Audience</span>
                  <b className="font-medium">
                    People near your business{' '}
                    <i className="not-italic text-purple ml-[7px]">⌄</i>
                  </b>
                </div>
                <div className="flex items-center justify-between border-t border-divider py-[9px] text-[9px]">
                  <span className="text-secondary">Budget</span>
                  <b className="font-medium">
                    Set your budget <i className="not-italic text-purple ml-[7px]">⌄</i>
                  </b>
                </div>
                <div className="inline-flex items-center justify-center bg-purple text-white rounded-[8px] text-[9px] font-semibold min-h-[27px] px-[12px] whitespace-nowrap float-right mt-[3px]">
                  Continue
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px]">Post boosting</h3>
              <p className="text-[13px] leading-[1.75] text-secondary m-0 max-w-[350px]">
                Pick a post, set the audience and budget, and see how it performs.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.38] before:-rotate-[8deg] bg-[radial-gradient(circle_at_80%_12%,rgba(225,41,104,.17),transparent_44%),radial-gradient(circle_at_15%_80%,rgba(126,27,241,.16),transparent_50%),#ECE9F5]"
              aria-label="Illustrative campaign goal selection"
            >
              <div className="absolute z-[1] top-[35px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Create campaign <span className="font-normal text-muted text-[9px]">Meta Ads</span>
                </div>
                <b className="block text-[12px] mt-[15px] mb-[11px]">
                  What do you want this campaign to do?
                </b>
                <div className="grid grid-cols-2 gap-[8px]">
                  <span className="flex items-center gap-[7px] border border-purple bg-purple-soft rounded-[9px] py-[11px] px-[8px] text-[9px]">
                    <i className="not-italic text-purple text-[17px] leading-none">◎</i>
                    <b className="font-medium">Get leads</b>
                  </span>
                  <span className="flex items-center gap-[7px] border border-border rounded-[9px] py-[11px] px-[8px] text-[9px]">
                    <i className="not-italic text-secondary text-[17px] leading-none">◌</i>
                    <b className="font-medium">Start chats</b>
                  </span>
                  <span className="flex items-center gap-[7px] border border-border rounded-[9px] py-[11px] px-[8px] text-[9px]">
                    <i className="not-italic text-secondary text-[17px] leading-none">↗</i>
                    <b className="font-medium">Get visits</b>
                  </span>
                  <span className="flex items-center gap-[7px] border border-border rounded-[9px] py-[11px] px-[8px] text-[9px]">
                    <i className="not-italic text-secondary text-[17px] leading-none">◈</i>
                    <b className="font-medium">Drive sales</b>
                  </span>
                </div>
                <div className="flex justify-between items-center gap-[8px] pt-[14px] text-secondary text-[9px]">
                  <span>Goal: Leads</span>
                  <span className="inline-flex items-center justify-center bg-purple text-white rounded-[8px] text-[9px] font-semibold min-h-[27px] px-[12px] whitespace-nowrap">
                    Continue
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px]">Ad campaigns</h3>
              <p className="text-[13px] leading-[1.75] text-secondary m-0 max-w-[350px]">
                Create campaigns for leads, messages, traffic or sales. Choose the goal that fits
                your business.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.38] before:-rotate-[8deg] bg-[radial-gradient(circle_at_84%_20%,rgba(51,61,240,.17),transparent_46%),radial-gradient(circle_at_5%_85%,rgba(126,27,241,.13),transparent_48%),#E6ECF3]"
              aria-label="Illustrative campaign manager with campaign, ad set and ad"
            >
              <div className="absolute z-[1] top-[32px] left-[25px] w-[330px] max-[560px]:left-[15px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-30px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Campaign manager <span className="font-normal text-muted text-[9px]">Overview</span>
                </div>
                <div className="flex gap-[15px] pt-[13px] pb-[7px] border-b border-divider text-secondary text-[10px]">
                  <b className="text-purple border-b-2 border-purple pb-[5px]">Campaigns</b>
                  <span>Ad sets</span>
                  <span>Ads</span>
                </div>
                <div className="flex justify-between items-center gap-[8px] py-[10px] border-b border-divider text-[10px]">
                  <span className="font-medium">
                    <i className="inline-block w-[7px] h-[7px] bg-purple rounded-[2px] mr-[6px]" />
                    Campaign
                  </span>
                  <small className="text-success bg-success-bg text-[8px] rounded-[4px] py-[3px] px-[6px]">
                    Running
                  </small>
                </div>
                <div className="flex justify-between items-center gap-[8px] py-[10px] pl-[16px] border-b border-divider text-[10px]">
                  <span className="font-medium">└ Ad set</span>
                  <em className="not-italic text-muted text-[8px]">Audience · Budget</em>
                </div>
                <div className="flex justify-between items-center gap-[8px] py-[10px] pl-[16px] border-b border-divider text-[10px]">
                  <span className="font-medium">└ Ad</span>
                  <em className="not-italic text-muted text-[8px]">Creative · Status</em>
                </div>
                <div className="grid grid-cols-3 gap-[6px] pt-[11px]">
                  <div className="border border-border rounded-[7px] p-[7px]">
                    <small className="block text-muted text-[8px]">Reach</small>
                    <b className="text-[9px] font-semibold">See data</b>
                  </div>
                  <div className="border border-border rounded-[7px] p-[7px]">
                    <small className="block text-muted text-[8px]">Leads</small>
                    <b className="text-[9px] font-semibold">See data</b>
                  </div>
                  <div className="border border-border rounded-[7px] p-[7px]">
                    <small className="block text-muted text-[8px]">Spend</small>
                    <b className="text-[9px] font-semibold">See data</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px]">Simplified campaign manager</h3>
              <p className="text-[13px] leading-[1.75] text-secondary m-0 max-w-[350px]">
                Create a campaign, manage its ad sets and ads, and see the performance data in the
                same place.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.38] before:-rotate-[8deg] bg-[radial-gradient(circle_at_78%_12%,rgba(250,142,26,.2),transparent_45%),radial-gradient(circle_at_15%_75%,rgba(225,41,104,.12),transparent_48%),#EFE9ED]"
              aria-label="Illustrative Meta ad template picker"
            >
              <div className="absolute z-[1] top-[33px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_10px_24px_rgba(23,21,31,.1)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Ad templates{' '}
                  <span className="font-normal text-muted text-[9px]">
                    Choose a starting point
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-[9px] pt-[12px]">
                  <div className="border border-purple bg-purple-soft rounded-[9px] p-[7px] grid gap-[4px]">
                    <div className="h-[94px] rounded-[5px] bg-[linear-gradient(145deg,#EADAFB,#F4F3F8)] grid place-items-center">
                      <span className="w-[65%] h-[56%] border-2 border-purple rounded-[5px] -rotate-[6deg]" />
                    </div>
                    <b className="text-[9px]">Lead enquiry</b>
                    <small className="text-[8px] text-secondary">Selected</small>
                  </div>
                  <div className="border border-border rounded-[9px] p-[7px] grid gap-[4px]">
                    <div className="h-[94px] rounded-[5px] bg-[linear-gradient(145deg,#FDEEDB,#F4F3F8)] grid place-items-center">
                      <span className="w-[65%] h-[56%] border-2 border-orange rounded-[5px] rotate-[7deg]" />
                    </div>
                    <b className="text-[9px]">Product feature</b>
                    <small className="text-[8px] text-secondary">Preview</small>
                  </div>
                </div>
                <div className="flex justify-between items-center gap-[8px] pt-[14px] text-secondary text-[9px]">
                  <span>Edit it for your business</span>
                  <span className="inline-flex items-center justify-center bg-purple text-white rounded-[8px] text-[9px] font-semibold min-h-[27px] px-[12px] whitespace-nowrap">
                    Use template
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px]">Ad templates</h3>
              <p className="text-[13px] leading-[1.75] text-secondary m-0 max-w-[350px]">
                Start from a ready-made Meta ad template, then make it yours.
              </p>
            </div>
          </article>
        </div>

        <p className="text-secondary text-[13px] leading-[1.9] mt-[52px] max-[560px]:mt-[34px] mb-0 max-w-[960px] border-t border-divider pt-[25px]">
          <strong className="text-ink">Facebook and Instagram ads management</strong> starts with a
          quick boost or a full campaign. Leadogram&apos;s{' '}
          <strong className="text-ink">Meta ads management platform</strong> gives you both. The{' '}
          <strong className="text-ink">campaign management software</strong> keeps campaign, ad set
          and ad in order; the <strong className="text-ink">Meta ads management software</strong>{' '}
          shows what is running and what needs a change.
        </p>
      </div>
    </section>
  );
}
