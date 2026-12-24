'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BRAND_GRADIENT } from '../constants/styles';
import {
  CAMPAIGN_LEVEL_ROWS,
  CHART_PATHS,
  META_ASSETS,
  META_FAQS,
  META_REASONS,
  META_STEPS,
  type CampaignLevel,
  type ChartRange,
  type StatusKind,
} from '../data/metaAds';

const CONTAINER = 'w-[min(1240px,calc(100%-64px))] mx-auto max-[760px]:w-[min(100%-36px,1240px)]';
const EYEBROW =
  "inline-flex items-center gap-[12px] text-purple text-[11px] max-[480px]:text-[10px] font-bold uppercase tracking-[0.105em] mb-[22px] before:content-[''] before:w-[25px] before:h-[2px] before:bg-current";
const BTN_BASE =
  'min-h-[48px] inline-flex items-center justify-center gap-[10px] border border-transparent rounded-[12px] py-[11px] px-[22px] text-[14px] font-bold whitespace-nowrap transition-[transform,background,border-color,box-shadow] duration-250 hover:-translate-y-[2px]';
const BTN_PRIMARY = `${BTN_BASE} bg-purple text-white hover:bg-purple-hover hover:shadow-[0_12px_25px_#7e1bf12b]`;
const BTN_SECONDARY = `${BTN_BASE} bg-white border-[#cda7fa] text-purple hover:border-purple hover:bg-[#fbf8ff]`;
const BTN_BRAND = `${BTN_BASE} ${BRAND_GRADIENT} text-white`;
const REVEAL =
  'opacity-0 translate-y-[26px] transition-[opacity,transform] duration-700 ease-out data-[in-view=true]:opacity-100 data-[in-view=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0';
const TINT_PEACH =
  'bg-[radial-gradient(circle_at_8%_8%,#f6ded3,transparent_62%),linear-gradient(130deg,#eee9f5,#e3d5f4_75%,#f4effa)]';
const TINT_LILAC =
  'bg-[radial-gradient(circle_at_90%_5%,#f4d7e7,transparent_54%),linear-gradient(140deg,#ebe7f6,#e2d3f5)]';
const TINT_BLUE =
  'bg-[radial-gradient(circle_at_94%_10%,#dce4f7,transparent_65%),linear-gradient(135deg,#e9eff7,#e5d6f7_75%,#f8ecf2)]';

function statusBadgeClasses(status: StatusKind): string {
  if (status === 'In review') return 'text-warning bg-warning-bg';
  if (status === 'Paused') return 'text-secondary bg-base';
  return 'text-success bg-success-bg';
}

export function MetaAdsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const chartCardRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [level, setLevel] = useState<CampaignLevel>('campaigns');
  const [range, setRange] = useState<ChartRange>('30');
  const [chartDrawn, setChartDrawn] = useState(false);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll<HTMLElement>('[data-reveal]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.setAttribute('data-in-view', 'true'));
      setChartDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.setAttribute('data-in-view', 'true');
            if (el === chartCardRef.current) setChartDrawn(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    if (chartCardRef.current) observer.observe(chartCardRef.current);

    return () => observer.disconnect();
  }, []);

  const handleRangeChange = (next: ChartRange) => {
    setRange(next);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setChartDrawn(true);
      return;
    }
    setChartDrawn(false);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setChartDrawn(true));
    });
  };

  const activeRows = CAMPAIGN_LEVEL_ROWS[level];
  const [clicksPath, leadsPath] = CHART_PATHS[range];

  return (
    <div ref={pageRef} className="bg-white text-ink text-[15px] leading-[1.65] overflow-x-clip">
      <header className="h-[76px] max-[760px]:h-[68px] sticky top-0 z-50 bg-white/[0.93] backdrop-blur-[18px] border-b border-border/[0.72]">
        <div className={`${CONTAINER} h-full flex items-center justify-between gap-[32px]`}>
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-[10px] text-[22px] max-[760px]:text-[20px] leading-none text-violet font-bold tracking-[-0.06em] whitespace-nowrap"
            aria-label="Leadogram home"
          >
            <span className="grid place-items-center w-[32px] h-[32px] bg-purple text-white rounded-[9px] text-[21px] tracking-normal">
              l
            </span>
            leadogram
          </Link>

          <button
            type="button"
            className="hidden max-[760px]:block ml-auto border border-border bg-white rounded-[10px] p-[9px] text-violet"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="meta-site-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              className="w-[23px] h-[23px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <nav
            id="meta-site-nav"
            aria-label="Main navigation"
            className={`${
              menuOpen ? 'max-[760px]:flex' : 'max-[760px]:hidden'
            } flex items-center gap-[32px] max-[1000px]:gap-[17px] ml-auto max-[760px]:ml-0 max-[760px]:absolute max-[760px]:top-[68px] max-[760px]:inset-x-0 max-[760px]:pt-[17px] max-[760px]:px-[20px] max-[760px]:pb-[22px] max-[760px]:bg-white max-[760px]:border-b max-[760px]:border-border max-[760px]:shadow-[0_18px_35px_#251f4418] max-[760px]:items-stretch max-[760px]:flex-col max-[760px]:gap-[6px]`}
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-[13px] max-[760px]:text-[14px] max-[760px]:py-[9px] max-[760px]:px-[10px] text-secondary font-bold hover:text-purple"
            >
              Home
            </Link>
            <a
              href="#top"
              aria-current="page"
              onClick={() => setMenuOpen(false)}
              className="text-[13px] max-[760px]:text-[14px] max-[760px]:py-[9px] max-[760px]:px-[10px] text-purple font-bold hover:text-purple"
            >
              Product
            </a>
          </nav>

          <a className={`${BTN_BRAND} max-[1000px]:hidden`} href="#campaign-templates">
            Explore Meta Ads <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="top" className="scroll-mt-[88px] max-[760px]:scroll-mt-[76px]">
        {/* Hero */}
        <section className="pt-[74px] pb-[30px] max-[760px]:pt-[56px] max-[760px]:pb-[18px] text-center">
          <div className={CONTAINER}>
            <span className={`${EYEBROW} justify-center`}>Product / Meta Ads</span>
            <h1 className="max-w-[940px] mx-auto text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(42px,5vw,66px)] max-[480px]:text-[39px]">
              Run Meta ads with more control and a clearer view of results.
            </h1>
            <p className="max-w-[840px] mt-[23px] mx-auto text-[18px] max-[760px]:text-[15px] text-secondary">
              Leadogram is a <strong>Meta ads management platform</strong> for business owners and
              agencies. Create Facebook and Instagram campaigns, manage audiences and ad sets, and
              understand performance alongside the leads and conversations that follow.
            </p>
            <div className="flex gap-[12px] flex-wrap justify-center mt-[32px] max-[760px]:mt-[25px] max-[480px]:flex-col">
              <a className={`${BTN_PRIMARY} max-[480px]:w-full`} href="#campaign-templates">
                Explore campaign creation <span aria-hidden="true">↗</span>
              </a>
              <a className={`${BTN_SECONDARY} max-[480px]:w-full`} href="#features">
                See what you can do
              </a>
            </div>

            <div
              className="relative mt-[63px] max-[760px]:mt-[48px] pt-[44px] px-[60px] max-[1000px]:pt-[38px] max-[1000px]:px-[38px] max-[760px]:pt-[20px] max-[760px]:px-[18px] pb-0 min-h-[445px] max-[760px]:min-h-[300px] max-[760px]:h-[330px] max-[480px]:h-[272px] max-[480px]:min-h-0 rounded-[24px] bg-[radial-gradient(circle_at_18%_16%,#f7ded6_0,transparent_30%),radial-gradient(circle_at_80%_24%,#dbc3f5_0,transparent_45%),linear-gradient(130deg,#eee8f7,#f5e9f3_65%,#f1e6fb)] overflow-hidden after:content-[''] after:absolute after:border after:border-white/[0.63] after:rounded-full after:w-[650px] after:h-[650px] after:-left-[300px] after:-bottom-[500px] after:pointer-events-none"
              aria-label="Illustrative Leadogram campaign dashboard"
            >
              <svg
                className="absolute z-[2] stroke-violet stroke-[2.6] fill-none [stroke-linecap:round] [stroke-linejoin:round] w-[62px] left-[24px] top-[36px] -rotate-[13deg] max-[760px]:hidden"
                viewBox="0 0 70 70"
                aria-hidden="true"
              >
                <path d="m9 28 39-18-8 47-11-15-14-3z" />
                <path className="stroke-purple" d="m29 42 19-32M7 55c8-2 12-1 17 4" />
                <path className="stroke-orange" d="M54 39l6 2m-7 6 4 6" />
              </svg>
              <svg
                className="absolute z-[2] stroke-violet stroke-[2.6] fill-none [stroke-linecap:round] [stroke-linejoin:round] w-[62px] right-[24px] top-[82px] rotate-[12deg] max-[760px]:hidden"
                viewBox="0 0 70 70"
                aria-hidden="true"
              >
                <path d="M11 15h43a7 7 0 0 1 7 7v25a7 7 0 0 1-7 7H31L18 64V54h-7a7 7 0 0 1-7-7V22a7 7 0 0 1 7-7z" />
                <path className="stroke-purple" d="M17 31h32M17 40h22" />
                <path className="stroke-orange" d="m55 5 3-4m8 14 5-2" />
              </svg>

              <div className="relative z-[1] mx-auto bg-white border border-[#e4e0e9] rounded-t-[20px] shadow-[0_26px_70px_#251f441c] overflow-hidden text-left max-w-[1090px] grid grid-cols-[200px_1fr] max-[1000px]:grid-cols-[165px_1fr] max-[760px]:grid-cols-[160px_1fr] min-h-[430px] max-[760px]:min-w-[650px] max-[760px]:min-h-[290px] max-[760px]:origin-top-left max-[760px]:scale-[0.74] max-[760px]:w-[calc(100%/0.74)] max-[480px]:scale-[0.55] max-[480px]:w-[calc(100%/0.55)]">
                <aside className="py-[24px] px-[18px] max-[760px]:py-[16px] max-[760px]:px-[13px] border-r border-border">
                  <span className="inline-flex items-center gap-[10px] text-[19px] leading-none text-violet font-bold tracking-[-0.06em] whitespace-nowrap mb-[25px]">
                    <span className="grid place-items-center w-[26px] h-[26px] bg-purple text-white rounded-[9px] text-[17px] tracking-normal">
                      l
                    </span>
                    leadogram
                  </span>
                  <div className="border border-border rounded-[10px] p-[10px] text-[11px] leading-[1.4] mb-[22px]">
                    <strong className="block text-[12px]">Bloom Cafe⌄</strong>
                    Business workspace
                  </div>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] bg-purple-soft text-purple font-bold text-[11px]">
                    ▣ &nbsp; Dashboard
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ♧ &nbsp; Campaigns
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ♧ &nbsp; Leads
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ▤ &nbsp; Conversations
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ⌁ &nbsp; Analytics
                  </span>
                </aside>
                <div className="min-w-0">
                  <div className="h-[54px] max-[760px]:h-[44px] border-b border-border flex items-center justify-between px-[26px] text-[12px] text-secondary">
                    <span>Meta Ads / Campaigns</span>
                    <span>ⓘ &nbsp; ♧ &nbsp; BC</span>
                  </div>
                  <div className="py-[25px] px-[28px] max-[760px]:p-[16px]">
                    <div className="flex items-center justify-between gap-[10px]">
                      <h3 className="text-[26px] text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                        Campaigns
                      </h3>
                      <a
                        className="inline-flex items-center justify-center min-h-[36px] py-[7px] px-[13px] rounded-[8px] bg-purple text-white text-[11px] font-bold hover:bg-purple-hover"
                        href="#campaign-templates"
                      >
                        Create campaign
                      </a>
                    </div>
                    <div
                      className="flex gap-[30px] border-b border-border mt-[24px]"
                      role="tablist"
                      aria-label="Preview campaign level"
                    >
                      {(['campaigns', 'adsets', 'ads'] as CampaignLevel[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={level === tab}
                          onClick={() => setLevel(tab)}
                          className={`border-0 border-b-2 pb-[11px] bg-transparent text-[12px] ${
                            level === tab
                              ? 'text-purple border-purple font-bold'
                              : 'text-secondary border-transparent'
                          }`}
                        >
                          {tab === 'campaigns' ? 'Campaigns' : tab === 'adsets' ? 'Ad sets' : 'Ads'}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-[8px] mt-[17px] mb-[16px]">
                      <span className="flex-1 border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                        Search campaigns
                      </span>
                      <span className="border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                        Filters
                      </span>
                      <span className="border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                        Saved views
                      </span>
                    </div>
                    <table className="w-full border-collapse text-[11px]">
                      <thead>
                        <tr>
                          <th scope="col" className="text-left text-muted font-normal border-b border-border p-[10px]">
                            Name
                          </th>
                          <th scope="col" className="text-left text-muted font-normal border-b border-border p-[10px]">
                            Status
                          </th>
                          <th scope="col" className="text-left text-muted font-normal border-b border-border p-[10px]">
                            Spend
                          </th>
                          <th scope="col" className="text-left text-muted font-normal border-b border-border p-[10px]">
                            Results
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeRows.map((row) => (
                          <tr key={row.name}>
                            <td className="py-[14px] px-[10px] border-b border-border font-bold text-violet">
                              {row.name}
                            </td>
                            <td className="py-[14px] px-[10px] border-b border-border">
                              <span
                                className={`rounded-[20px] py-[4px] px-[8px] text-[10px] ${statusBadgeClasses(
                                  row.status
                                )}`}
                              >
                                {row.status}
                              </span>
                            </td>
                            <td className="py-[14px] px-[10px] border-b border-border">See data</td>
                            <td className="py-[14px] px-[10px] border-b border-border">View report</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          className="py-[112px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="features"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] ${REVEAL}`}>
              <span className={EYEBROW}>What you can do with Leadogram</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Start simple. Keep the controls you need.
              </h2>
              <p className="text-[17px] max-w-[690px] mt-[22px] text-secondary">
                Boost an existing post, create a campaign for your objective, and keep the work
                organized in one place.
              </p>
            </div>

            <div className="grid grid-cols-3 max-[760px]:grid-cols-1 gap-[24px] max-[760px]:gap-[37px]">
              <article data-reveal className={REVEAL}>
                <div
                  className={`h-[240px] max-[1000px]:h-[215px] max-[760px]:h-[235px] rounded-[20px] p-[28px] max-[1000px]:p-[16px] max-[760px]:p-[22px] flex items-center overflow-hidden ${TINT_PEACH}`}
                >
                  <div className="bg-white border border-[#eae7ee] rounded-[16px] shadow-[0_14px_26px_#251f4411] w-full p-[18px] text-violet text-[11px] leading-[1.45]">
                    <div className="flex justify-between gap-[10px] items-center pb-[13px] border-b border-border">
                      <strong className="text-[15px]">Boost post</strong>
                      <span className="text-muted">Step 1 of 2</span>
                    </div>
                    <div className="flex items-center gap-[13px] my-[13px]">
                      <div className="w-[56px] h-[55px] flex-none rounded-[9px] bg-[linear-gradient(145deg,#ead8f8_48%,#ba88eb_49%)] relative before:content-[''] before:w-[15px] before:h-[15px] before:absolute before:top-[10px] before:right-[10px] before:bg-orange before:rounded-full" />
                      <div>
                        <strong className="block text-[12px]">Choose your post</strong>
                        <span className="text-[10px] text-secondary">Facebook · Instagram</span>
                      </div>
                    </div>
                    <div className="py-[9px] border-t border-border flex justify-between gap-[6px]">
                      <span className="text-secondary">Audience</span>
                      <strong className="text-[10px]">People near your business ⌄</strong>
                    </div>
                    <div className="py-[9px] border-t border-border flex justify-between gap-[6px]">
                      <span className="text-secondary">Budget</span>
                      <strong className="text-[10px]">Set your budget ⌄</strong>
                    </div>
                  </div>
                </div>
                <div className="pt-[24px] max-[760px]:pt-[18px] px-[2px]">
                  <h3 className="text-[23px] max-[1000px]:text-[19px] text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                    Post boosting
                  </h3>
                  <p className="mt-[14px] text-[15px] text-secondary">
                    Pick an eligible post, set the audience and budget, and see how it performs.
                  </p>
                </div>
              </article>

              <article data-reveal className={`${REVEAL} delay-100`}>
                <div
                  className={`h-[240px] max-[1000px]:h-[215px] max-[760px]:h-[235px] rounded-[20px] p-[28px] max-[1000px]:p-[16px] max-[760px]:p-[22px] flex items-center overflow-hidden ${TINT_LILAC}`}
                >
                  <div className="bg-white border border-[#eae7ee] rounded-[16px] shadow-[0_14px_26px_#251f4411] w-full p-[18px] text-violet text-[11px] leading-[1.45]">
                    <div className="flex justify-between gap-[10px] items-center pb-[13px] border-b border-border">
                      <strong className="text-[15px]">Create campaign</strong>
                      <span className="text-muted">Meta Ads</span>
                    </div>
                    <strong className="block mt-[12px] text-[12px]">
                      What do you want this campaign to do?
                    </strong>
                    <div className="grid grid-cols-2 gap-[8px] my-[14px]">
                      <span className="border border-purple bg-purple-soft rounded-[9px] p-[9px] text-[10px]">
                        ◉ &nbsp;Get leads
                      </span>
                      <span className="border border-border rounded-[9px] p-[9px] text-[10px]">
                        ◌ &nbsp;Start chats
                      </span>
                      <span className="border border-border rounded-[9px] p-[9px] text-[10px]">
                        ↗ &nbsp;Get visits
                      </span>
                      <span className="border border-border rounded-[9px] p-[9px] text-[10px]">
                        ◇ &nbsp;Drive sales
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pt-[24px] max-[760px]:pt-[18px] px-[2px]">
                  <h3 className="text-[23px] max-[1000px]:text-[19px] text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                    Ad campaigns
                  </h3>
                  <p className="mt-[14px] text-[15px] text-secondary">
                    Create campaigns for leads, conversations, traffic or sales. Choose the goal
                    that fits your business.
                  </p>
                </div>
              </article>

              <article data-reveal className={`${REVEAL} delay-200`}>
                <div
                  className={`h-[240px] max-[1000px]:h-[215px] max-[760px]:h-[235px] rounded-[20px] p-[28px] max-[1000px]:p-[16px] max-[760px]:p-[22px] flex items-center overflow-hidden ${TINT_BLUE}`}
                >
                  <div className="bg-white border border-[#eae7ee] rounded-[16px] shadow-[0_14px_26px_#251f4411] w-full p-[18px] text-violet text-[11px] leading-[1.45]">
                    <div className="flex justify-between gap-[10px] items-center pb-[13px] border-b border-border">
                      <strong className="text-[15px]">Campaign manager</strong>
                      <span className="text-muted">Overview</span>
                    </div>
                    <div className="flex gap-[16px] text-secondary my-[13px]">
                      <b className="text-purple border-b-2 border-purple">Campaigns</b>
                      <span>Ad sets</span>
                      <span>Ads</span>
                    </div>
                    <div className="py-[9px] border-t border-border flex justify-between gap-[6px]">
                      <strong className="text-[10px]">Campaign</strong>
                      <span className="text-secondary">Active</span>
                    </div>
                    <div className="py-[9px] border-t border-border flex justify-between gap-[6px]">
                      <strong className="text-[10px]">↳ Ad set</strong>
                      <span className="text-secondary">View</span>
                    </div>
                    <div className="py-[9px] border-t border-border flex justify-between gap-[6px]">
                      <strong className="text-[10px]">↳ Ad</strong>
                      <span className="text-secondary">View</span>
                    </div>
                  </div>
                </div>
                <div className="pt-[24px] max-[760px]:pt-[18px] px-[2px]">
                  <h3 className="text-[23px] max-[1000px]:text-[19px] text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                    Simplified campaign manager
                  </h3>
                  <p className="mt-[14px] text-[15px] text-secondary">
                    Create a campaign, manage its ad sets and ads, and see performance data in the
                    same workspace.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Campaign Templates */}
        <section
          className="py-[112px] max-[760px]:py-[76px] scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="campaign-templates"
        >
          <div
            className={`${CONTAINER} grid grid-cols-[1fr_1.08fr] max-[760px]:grid-cols-1 gap-[80px] max-[1000px]:gap-[35px] max-[760px]:gap-[34px] items-center`}
          >
            <div data-reveal className={`max-w-[550px] max-[760px]:max-w-full ${REVEAL}`}>
              <span className={EYEBROW}>Campaign templates</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Start with a template that fits your goal.
              </h2>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Want more enquiries, WhatsApp conversations, or attention for an existing post?
                Browse predefined templates for supported objectives, choose a starting point, and
                make it your own.
              </p>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                A template organizes the setup. You still choose the audience, review the creative,
                and publish the campaign.
              </p>
              <a className={`${BTN_SECONDARY} mt-[34px] max-[760px]:mt-[22px]`} href="#how-it-works">
                See how campaign creation works <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] rounded-[24px] min-w-0 ${TINT_LILAC} ${REVEAL}`}
            >
              <div className="border border-border rounded-[18px] bg-white p-[28px] max-[760px]:p-[20px] max-[480px]:p-[16px] shadow-[0_18px_40px_#251f4410]">
                <div className="flex justify-between items-center border-b border-border pb-[18px] mb-[18px]">
                  <h3 className="text-[20px] text-violet font-bold tracking-[-0.044em]">
                    Choose your campaign goal
                  </h3>
                  <span className="inline-block rounded-full bg-purple-soft text-purple text-[11px] font-bold py-[5px] px-[11px]">
                    Templates
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-[12px] max-[480px]:gap-[8px]">
                  <div className="border border-purple bg-[#f8f2ff] rounded-[12px] p-[17px] max-[480px]:p-[12px]">
                    <span className="inline-flex w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px] mb-[12px]">
                      ◎
                    </span>
                    <strong className="block text-violet text-[13px]">Get enquiries</strong>
                    <p className="text-[11px] mt-[5px] text-secondary">
                      Start a lead-focused campaign.
                    </p>
                  </div>
                  <div className="border border-border bg-white rounded-[12px] p-[17px] max-[480px]:p-[12px]">
                    <span className="inline-flex w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px] mb-[12px]">
                      ◌
                    </span>
                    <strong className="block text-violet text-[13px]">Start conversations</strong>
                    <p className="text-[11px] mt-[5px] text-secondary">
                      Bring people to WhatsApp.
                    </p>
                  </div>
                  <div className="border border-border bg-white rounded-[12px] p-[17px] max-[480px]:p-[12px]">
                    <span className="inline-flex w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px] mb-[12px]">
                      ↗
                    </span>
                    <strong className="block text-violet text-[13px]">Promote a post</strong>
                    <p className="text-[11px] mt-[5px] text-secondary">Give a post more reach.</p>
                  </div>
                  <div className="border border-border bg-white rounded-[12px] p-[17px] max-[480px]:p-[12px]">
                    <span className="inline-flex w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px] mb-[12px]">
                      ⌘
                    </span>
                    <strong className="block text-violet text-[13px]">Start from scratch</strong>
                    <p className="text-[11px] mt-[5px] text-secondary">
                      Build a campaign yourself.
                    </p>
                  </div>
                </div>
                <div className="border-t border-border mt-[22px] pt-[18px] flex items-center justify-between gap-[15px]">
                  <span className="text-[12px] text-muted">Choose a starting point and adjust it.</span>
                  <a
                    className="inline-flex items-center justify-center min-h-[38px] py-[7px] px-[16px] text-[11px] font-bold rounded-[9px] bg-purple text-white hover:bg-purple-hover"
                    href="#how-it-works"
                  >
                    Continue
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Audiences */}
        <section
          className="py-[112px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="audiences"
        >
          <div
            className={`${CONTAINER} grid grid-cols-[1.08fr_1fr] max-[760px]:grid-cols-1 gap-[80px] max-[1000px]:gap-[35px] max-[760px]:gap-[34px] items-center`}
          >
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] max-[760px]:order-2 rounded-[24px] min-w-0 ${TINT_BLUE} ${REVEAL}`}
            >
              <div className="border border-border rounded-[18px] bg-white p-[28px] max-[760px]:p-[20px] max-[480px]:p-[16px] shadow-[0_18px_40px_#251f4410]">
                <div className="flex justify-between items-center border-b border-border pb-[18px] mb-[18px]">
                  <h3 className="text-[20px] text-violet font-bold tracking-[-0.044em]">
                    Choose an audience
                  </h3>
                  <span className="text-[12px] text-muted">Ad set settings</span>
                </div>
                <div className="grid gap-[12px]">
                  <div className="flex gap-[17px] items-start border border-border rounded-[12px] p-[17px] bg-white">
                    <span className="inline-flex flex-none w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px]">
                      ♙
                    </span>
                    <div>
                      <strong className="block text-violet text-[13px]">New audience</strong>
                      <p className="text-[11px] mt-[5px] text-secondary">
                        Choose relevant location, age and demographic controls.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[17px] items-start border border-border rounded-[12px] p-[17px] bg-white">
                    <span className="inline-flex flex-none w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px]">
                      ◎
                    </span>
                    <div>
                      <strong className="block text-violet text-[13px]">Custom audience</strong>
                      <p className="text-[11px] mt-[5px] text-secondary">
                        Reach people connected to your business.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[17px] items-start border border-purple bg-[#f8f2ff] rounded-[12px] p-[17px]">
                    <span className="inline-flex flex-none w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px]">
                      ⌘
                    </span>
                    <div>
                      <strong className="block text-violet text-[13px]">Lookalike audience</strong>
                      <p className="text-[11px] mt-[5px] text-secondary">
                        Find new people similar to an eligible source.
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-[12px] text-muted mt-[16px]">
                  Available controls depend on the objective, account and data source.
                </p>
              </div>
            </div>
            <div data-reveal className={`max-w-[550px] max-[760px]:max-w-full ${REVEAL}`}>
              <span className={EYEBROW}>Audiences and targeting</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Reach the people your campaign is meant for.
              </h2>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Build or select an audience at the ad set level. Use supported location, age,
                demographic and interest controls.
              </p>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Where the connected account and Meta&apos;s rules allow it, work with saved or
                custom audiences and create a lookalike from an eligible source.
              </p>
            </div>
          </div>
        </section>

        {/* Multiple Ad Sets */}
        <section
          className="py-[112px] max-[760px]:py-[76px] scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="ad-sets"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] ${REVEAL}`}>
              <span className={EYEBROW}>Multiple ad sets</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                One campaign can hold more than one audience plan.
              </h2>
              <p className="text-[17px] max-w-[690px] mt-[22px] text-secondary">
                Create multiple ad sets when you need meaningful differences in audiences,
                schedules, placements or budgets. Keep them under the same campaign goal, then
                compare results at the right level.
              </p>
            </div>
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] rounded-[24px] min-w-0 ${TINT_PEACH} ${REVEAL}`}
            >
              <div className="border border-border rounded-[18px] bg-white p-[28px] max-[760px]:p-[20px] max-[480px]:p-[16px] shadow-[0_18px_40px_#251f4410] flex items-center gap-[20px] max-[480px]:gap-[8px] justify-between">
                <div className="border-0 bg-purple-soft rounded-[12px] py-[13px] px-[16px] max-[480px]:p-[9px] min-w-0 flex-1">
                  <strong className="block text-violet text-[14px] max-[480px]:text-[10px]">
                    Campaign
                  </strong>
                  <span className="text-secondary text-[11px] max-[480px]:text-[9px]">
                    One objective
                  </span>
                </div>
                <div className="w-[26px] max-[480px]:w-[10px] h-[2px] bg-[#b27aed] flex-none" />
                <div className="grid gap-[11px] flex-[1.55] relative before:content-[''] before:absolute before:-left-[19px] before:top-[15%] before:h-[70%] before:border-l-2 before:border-[#b27aed] max-[480px]:before:hidden">
                  {(['Ad set A', 'Ad set B', 'Ad set C'] as const).map((adSet) => (
                    <div
                      key={adSet}
                      className="relative border border-border bg-white rounded-[12px] py-[13px] px-[16px] max-[480px]:p-[9px] min-w-0 before:content-[''] before:absolute before:w-[19px] before:border-t-2 before:border-[#b27aed] before:-left-[19px] before:mt-[18px] max-[480px]:before:hidden"
                    >
                      <strong className="block text-violet text-[14px] max-[480px]:text-[10px]">
                        {adSet}
                      </strong>
                      <span className="text-secondary text-[11px] max-[480px]:text-[9px]">
                        Audience / settings
                      </span>
                    </div>
                  ))}
                </div>
                <div className="grid gap-[11px] flex-[1.55] relative before:content-[''] before:absolute before:-left-[19px] before:top-[15%] before:h-[70%] before:border-l-2 before:border-[#b27aed] max-[480px]:before:hidden">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="relative border border-border bg-white rounded-[12px] py-[13px] px-[16px] max-[480px]:p-[9px] min-w-0 before:content-[''] before:absolute before:w-[19px] before:border-t-2 before:border-[#b27aed] before:-left-[19px] before:mt-[18px] max-[480px]:before:hidden"
                    >
                      <strong className="block text-violet text-[14px] max-[480px]:text-[10px]">
                        Ads and results
                      </strong>
                      <span className="text-secondary text-[11px] max-[480px]:text-[9px]">
                        Review performance
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[12px] text-muted mt-[16px]">
              Use additional ad sets when the distinction helps you manage or compare delivery.
            </p>
          </div>
        </section>

        {/* Placements */}
        <section
          className="py-[112px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="placements"
        >
          <div
            className={`${CONTAINER} grid grid-cols-[1fr_1.08fr] max-[760px]:grid-cols-1 gap-[80px] max-[1000px]:gap-[35px] max-[760px]:gap-[34px] items-center`}
          >
            <div data-reveal className={`max-w-[550px] max-[760px]:max-w-full ${REVEAL}`}>
              <span className={EYEBROW}>Placement controls</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Choose where your ads can appear.
              </h2>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Review the available placements across supported Facebook and Instagram surfaces.
                Use applicable automatic or manual controls and check exclusions when your objective
                and account allow them.
              </p>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                See the placement choice beside the audience and creative before publishing.
              </p>
            </div>
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] rounded-[24px] min-w-0 ${TINT_BLUE} ${REVEAL}`}
            >
              <div className="border border-border rounded-[18px] bg-white p-[28px] max-[760px]:p-[20px] max-[480px]:p-[16px] shadow-[0_18px_40px_#251f4410]">
                <div className="flex justify-between items-center border-b border-border pb-[18px] mb-[18px]">
                  <h3 className="text-[20px] text-violet font-bold tracking-[-0.044em]">
                    Placement selection
                  </h3>
                  <span className="text-[12px] text-muted">Preview</span>
                </div>
                <div className="grid gap-[12px]">
                  {[
                    { icon: '▣', title: 'Facebook Feed', desc: 'Feed placement' },
                    { icon: '▯', title: 'Instagram Stories', desc: 'Vertical placement' },
                    { icon: '▣', title: 'Instagram Reels', desc: 'Video placement' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex gap-[12px] items-center p-[14px] border border-border rounded-[12px] bg-white"
                    >
                      <span className="inline-flex flex-none w-[35px] h-[35px] items-center justify-center bg-purple-soft text-purple rounded-[9px]">
                        {item.icon}
                      </span>
                      <div>
                        <strong className="block text-violet text-[13px]">{item.title}</strong>
                        <p className="text-[11px] mt-[2px] text-secondary">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[12px] text-muted mt-[15px]">
                  Options depend on objective, format and eligibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Manager */}
        <section
          className="py-[112px] max-[760px]:py-[76px] scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="manager"
        >
          <div
            className={`${CONTAINER} grid grid-cols-[1.08fr_1fr] max-[760px]:grid-cols-1 gap-[80px] max-[1000px]:gap-[35px] max-[760px]:gap-[34px] items-center`}
          >
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] max-[760px]:order-2 rounded-[24px] min-w-0 ${TINT_LILAC} ${REVEAL}`}
            >
              <div className="border border-border rounded-[18px] bg-white p-[28px] max-[760px]:p-[20px] max-[480px]:p-[16px] shadow-[0_18px_40px_#251f4410] max-[480px]:overflow-x-auto">
                <div className="flex justify-between items-center border-b border-border pb-[18px] mb-[18px]">
                  <h3 className="text-[20px] text-violet font-bold tracking-[-0.044em]">
                    Campaigns
                  </h3>
                  <span className="inline-block rounded-full bg-purple-soft text-purple text-[11px] font-bold py-[5px] px-[11px]">
                    Meta Ads
                  </span>
                </div>
                <div className="flex gap-[30px] border-b border-border mt-[18px]">
                  <button
                    type="button"
                    aria-selected="true"
                    tabIndex={-1}
                    className="border-0 border-b-2 border-purple pb-[11px] bg-transparent text-[12px] text-purple font-bold"
                  >
                    Campaigns
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    className="border-0 border-b-2 border-transparent pb-[11px] bg-transparent text-[12px] text-secondary"
                  >
                    Ad sets
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    className="border-0 border-b-2 border-transparent pb-[11px] bg-transparent text-[12px] text-secondary"
                  >
                    Ads
                  </button>
                </div>
                <div className="flex gap-[8px] mt-[17px] mb-[16px]">
                  <span className="flex-1 border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                    Search campaigns
                  </span>
                  <span className="border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                    Filters
                  </span>
                  <span className="border border-border rounded-[7px] text-muted py-[7px] px-[12px] text-[11px]">
                    Saved views
                  </span>
                </div>
                <table className="w-full border-collapse text-[10px] max-[480px]:min-w-[450px]">
                  <thead>
                    <tr>
                      <th className="text-left text-muted font-normal border-b border-border py-[8px] px-[7px]">
                        Campaign
                      </th>
                      <th className="text-left text-muted font-normal border-b border-border py-[8px] px-[7px]">
                        Status
                      </th>
                      <th className="text-left text-muted font-normal border-b border-border py-[8px] px-[7px]">
                        Spend
                      </th>
                      <th className="text-left text-muted font-normal border-b border-border py-[8px] px-[7px]">
                        Results
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        { name: 'New collection', status: 'Active' },
                        { name: 'Local enquiries', status: 'In review' },
                        { name: 'Service enquiries', status: 'Paused' },
                      ] as const
                    ).map((row) => (
                      <tr key={row.name}>
                        <td className="py-[11px] px-[7px] border-b border-border font-bold text-violet">
                          {row.name}
                        </td>
                        <td className="py-[11px] px-[7px] border-b border-border">
                          <span
                            className={`rounded-[20px] py-[4px] px-[8px] text-[10px] ${statusBadgeClasses(
                              row.status
                            )}`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-[11px] px-[7px] border-b border-border">View</td>
                        <td className="py-[11px] px-[7px] border-b border-border">View</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-[12px] text-muted mt-[17px]">
                  Conceptual preview; no account data shown.
                </p>
              </div>
            </div>
            <div data-reveal className={`max-w-[550px] max-[760px]:max-w-full ${REVEAL}`}>
              <span className={EYEBROW}>Simplified campaign manager</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Manage several campaigns without losing the details.
              </h2>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Keep campaigns, ad sets and ads connected. Find what is active, paused, in review or
                needs attention, then open the level you need to review or edit.
              </p>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Filters and saved views help you focus on the work that matters today. Agencies stay
                inside the selected client workspace and ad account.
              </p>
              <p className="text-[12px] text-muted mt-[24px]">
                A clearer Meta ads dashboard to manage Facebook and Instagram ads together.
              </p>
            </div>
          </div>
        </section>

        {/* Performance & Graphs */}
        <section
          className="py-[95px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="analytics"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] ${REVEAL}`}>
              <span className={EYEBROW}>Performance and graphs</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                See what is happening. Decide what to do next.
              </h2>
              <p className="text-[17px] max-w-[690px] mt-[22px] text-secondary">
                Follow trends over time, compare relevant dates, and move between campaign, ad set
                and ad views. Read available spend, reach, clicks, CTR, CPC, leads and cost per lead
                in the context of your goal.
              </p>
            </div>
            <div
              data-reveal
              className={`p-[26px] max-[760px]:p-[17px] rounded-[24px] min-w-0 ${TINT_BLUE} ${REVEAL}`}
            >
              <div
                ref={chartCardRef}
                className="mt-[44px] bg-white border border-border rounded-[18px] py-[28px] px-[32px] max-[760px]:p-[18px]"
              >
                <div className="flex items-center justify-between gap-[15px] max-[760px]:items-start max-[480px]:block">
                  <h3 className="text-[20px] max-[760px]:text-[17px] text-violet font-bold tracking-[-0.044em]">
                    Campaign performance
                  </h3>
                  <div className="flex gap-[16px] text-[12px] max-[760px]:text-[10px] text-secondary max-[480px]:mt-[10px]">
                    <span>
                      <i className="inline-block w-[13px] h-[3px] align-middle mr-[5px] bg-purple" />
                      Clicks
                    </span>
                    <span>
                      <i className="inline-block w-[13px] h-[3px] align-middle mr-[5px] bg-blue" />
                      Leads
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-4 max-[760px]:grid-cols-2 gap-[12px] my-[22px]">
                  {(['Spend', 'Reach', 'Clicks', 'Leads'] as const).map((metric) => (
                    <span
                      key={metric}
                      className="bg-base rounded-[10px] py-[12px] px-[14px] text-[12px] text-secondary"
                    >
                      {metric}
                      <br />
                      <strong>See data</strong>
                    </span>
                  ))}
                </div>
                <svg
                  className="w-full h-[255px] max-[760px]:h-[190px] max-[480px]:h-[155px]"
                  viewBox="0 0 1000 245"
                  role="img"
                  aria-label="Illustrative clicks and leads trend lines"
                >
                  <path className="stroke-border stroke-1" d="M0 35H1000M0 90H1000M0 145H1000M0 200H1000" />
                  <path
                    pathLength={1000}
                    d={clicksPath}
                    className="fill-none stroke-purple stroke-[3] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:1000] transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:[stroke-dashoffset:0!important]"
                    style={{ strokeDashoffset: chartDrawn ? 0 : 1000 }}
                  />
                  <path
                    pathLength={1000}
                    d={leadsPath}
                    className="fill-none stroke-blue stroke-[3] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:1000] transition-[stroke-dashoffset] duration-[1600ms] ease-out delay-[180ms] motion-reduce:[stroke-dashoffset:0!important]"
                    style={{ strokeDashoffset: chartDrawn ? 0 : 1000 }}
                  />
                </svg>
                <div className="flex gap-[6px] mt-[14px]" role="group" aria-label="Chart time range">
                  {(['30', '90'] as ChartRange[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={range === r}
                      onClick={() => handleRangeChange(r)}
                      className={`border py-[6px] px-[10px] rounded-[8px] text-[11px] ${
                        range === r
                          ? 'bg-purple-soft text-purple border-[#dec6fa]'
                          : 'border-border bg-white text-secondary'
                      }`}
                    >
                      Last {r} days
                    </button>
                  ))}
                </div>
                <p className="text-[11px] mt-[8px] text-muted">
                  Illustrative trend shapes. No customer performance data or numerical results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ads to conversations */}
        <section
          className="py-[112px] max-[760px]:py-[76px] scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="whatsapp"
        >
          <div
            className={`${CONTAINER} grid grid-cols-[1fr_1.08fr] max-[760px]:grid-cols-1 gap-[80px] max-[1000px]:gap-[35px] max-[760px]:gap-[34px] items-center`}
          >
            <div data-reveal className={`max-w-[550px] max-[760px]:max-w-full ${REVEAL}`}>
              <span className={EYEBROW}>Ads to conversations</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Keep the enquiry connected to the ad that started it.
              </h2>
              <p className="mt-[24px] max-[760px]:mt-[17px] text-[16px] max-[760px]:text-[15px] text-secondary">
                Create an eligible Click to WhatsApp ad so a person can move from Facebook or
                Instagram into a conversation with your business. Follow up with the context your
                team needs.
              </p>
              <a className={`${BTN_SECONDARY} mt-[34px] max-[760px]:mt-[22px]`} href="#how-it-works">
                Explore the workflow <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              data-reveal
              className={`flex justify-center items-center min-h-[340px] ${REVEAL}`}
            >
              <img
                src={META_ASSETS.whatsappIllustration}
                alt="Hand-drawn illustration of a business owner responding to an enquiry from an ad"
                loading="lazy"
                className="w-[min(100%,560px)] h-auto"
              />
            </div>
          </div>
        </section>

        {/* Why Leadogram */}
        <section
          className="py-[112px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="why-leadogram"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] ${REVEAL}`}>
              <span className={EYEBROW}>Why Leadogram for Meta Ads?</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Full campaign control, with a clearer way to work.
              </h2>
            </div>
            <div className="grid grid-cols-2 max-[760px]:grid-cols-1 gap-x-[80px] mt-[44px]">
              {META_REASONS.map((reason) => (
                <div
                  key={reason.num}
                  data-reveal
                  className={`grid grid-cols-[45px_1fr] gap-[8px] py-[27px] border-t border-border ${REVEAL}`}
                >
                  <span className="text-purple text-[13px] font-bold">{reason.num}</span>
                  <div>
                    <h3 className="text-[18px] text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                      {reason.title}
                    </h3>
                    <p className="text-[14px] mt-[6px] text-secondary">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="max-w-[900px] mt-[34px] text-[14px] text-secondary">
              If you are comparing <strong>Facebook ads management software</strong>, an{' '}
              <strong>Instagram ads management tool</strong>, or a{' '}
              <strong>Meta Ads Manager alternative</strong>, compare the specific controls your
              workflow needs. Leadogram brings the supported work into one understandable workspace.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section
          className="py-[112px] max-[760px]:py-[76px] scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="how-it-works"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] ${REVEAL}`}>
              <span className={EYEBROW}>How it works</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                From connected account to your next campaign decision.
              </h2>
            </div>
            <div className="grid grid-cols-5 max-[760px]:grid-cols-2 gap-[18px] max-[1000px]:gap-[12px] max-[760px]:gap-[32px] max-[480px]:gap-y-[26px] max-[480px]:gap-x-[16px] mt-[56px]">
              {META_STEPS.map((step, i) => (
                <div
                  key={step.num}
                  data-reveal
                  className={`relative ${
                    i < META_STEPS.length - 1
                      ? "before:content-[''] before:absolute before:top-[18px] before:left-[44px] before:w-[calc(100%-23px)] max-[1000px]:before:w-[calc(100%-16px)] before:h-px before:bg-border max-[760px]:before:hidden"
                      : ''
                  } ${REVEAL}`}
                >
                  <span className="grid place-items-center w-[38px] h-[38px] rounded-[9px] bg-purple-soft text-purple font-bold text-[13px] mb-[25px] max-[760px]:mb-[12px]">
                    {step.num}
                  </span>
                  <h3 className="text-[16px] min-h-[40px] max-[760px]:min-h-0 text-violet font-bold tracking-[-0.044em] leading-[1.18]">
                    {step.title}
                  </h3>
                  <p className="text-[12px] mt-[12px] text-secondary">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          className="py-[112px] max-[760px]:py-[76px] bg-base scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="faq"
        >
          <div className={CONTAINER}>
            <div data-reveal className={`max-w-[830px] mb-[48px] text-center mx-auto ${REVEAL}`}>
              <span className={`${EYEBROW} justify-center`}>Frequently asked questions</span>
              <h2 className="text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Meta Ads with Leadogram.
              </h2>
            </div>
            <div data-reveal className={`max-w-[920px] mt-[42px] mx-auto ${REVEAL}`}>
              {META_FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-border">
                  <summary className="py-[23px] pr-[32px] relative list-none cursor-pointer text-[16px] font-bold text-violet [&::-webkit-details-marker]:hidden after:content-['+'] after:absolute after:right-[4px] after:top-[19px] after:text-purple after:text-[26px] after:font-normal group-open:after:content-['−']">
                    {faq.question}
                  </summary>
                  <p className="pb-[24px] pr-[34px] text-[14px] max-w-[780px] text-secondary">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          className="text-center pt-[105px] max-[760px]:pt-[76px] overflow-hidden scroll-mt-[88px] max-[760px]:scroll-mt-[76px]"
          id="get-started"
        >
          <div className={CONTAINER}>
            <div data-reveal className={REVEAL}>
              <span className={`${EYEBROW} justify-center`}>Leadogram</span>
              <h2 className="max-w-[870px] mx-auto text-violet font-bold tracking-[-0.044em] leading-[1.18] text-[clamp(32px,3.55vw,48px)] max-[480px]:text-[32px]">
                Create the campaign. Understand the result. Know what to do next.
              </h2>
              <p className="mt-[20px] mb-[27px] mx-auto max-w-[700px] text-[17px] text-secondary">
                Build a clearer path from your Meta ad to the next customer enquiry.
              </p>
              <a className={`${BTN_BRAND} mx-auto`} href="#campaign-templates">
                Explore campaign creation <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              data-reveal
              className={`mt-[75px] max-[760px]:mt-[50px] pt-[54px] px-[55px] max-[760px]:pt-[20px] max-[760px]:px-[18px] pb-0 max-[760px]:h-[230px] rounded-t-[24px] bg-[radial-gradient(circle_at_45%_0,#f8d5be,transparent_45%),linear-gradient(100deg,#e9dff5,#e8d8f6_55%,#f1d9e6)] ${REVEAL}`}
            >
              <div className="relative z-[1] mx-auto bg-white border border-[#e4e0e9] rounded-t-[20px] shadow-[0_24px_60px_#251f441e] overflow-hidden text-left max-w-[1000px] grid grid-cols-[200px_1fr] max-[1000px]:grid-cols-[165px_1fr] max-[760px]:grid-cols-[160px_1fr] min-h-[270px] max-h-[330px] max-[760px]:min-w-[650px] max-[760px]:origin-top-left max-[760px]:scale-[0.52] max-[760px]:w-[calc(100%/0.52)] max-[480px]:scale-[0.38] max-[480px]:w-[calc(100%/0.38)]">
                <aside className="py-[24px] px-[18px] border-r border-border">
                  <span className="inline-flex items-center gap-[10px] text-[19px] leading-none text-violet font-bold tracking-[-0.06em] whitespace-nowrap mb-[25px]">
                    <span className="grid place-items-center w-[26px] h-[26px] bg-purple text-white rounded-[9px] text-[17px] tracking-normal">
                      l
                    </span>
                    leadogram
                  </span>
                  <div className="border border-border rounded-[10px] p-[10px] text-[11px] leading-[1.4] mb-[22px]">
                    <strong className="block text-[12px]">Bloom Cafe</strong>
                    Business workspace
                  </div>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] bg-purple-soft text-purple font-bold text-[11px]">
                    ▣ &nbsp; Dashboard
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ♧ &nbsp; Campaigns
                  </span>
                  <span className="flex items-center gap-[8px] rounded-[8px] p-[10px] text-secondary text-[11px]">
                    ♧ &nbsp; Leads
                  </span>
                </aside>
                <div className="min-w-0">
                  <div className="h-[54px] border-b border-border flex items-center justify-between px-[26px] text-[12px] text-secondary">
                    Dashboard <span>ⓘ &nbsp; BC</span>
                  </div>
                  <div className="pt-[16px] px-[28px] pb-[25px]">
                    <h3 className="text-[22px] text-violet font-bold tracking-[-0.044em]">
                      Welcome, Bloom Cafe
                    </h3>
                    <div className="border border-border rounded-[16px] p-[25px] mt-[17px] flex items-center justify-between gap-[15px]">
                      <div>
                        <h3 className="text-[19px] text-violet font-bold tracking-[-0.044em]">
                          Your next ad starts here
                        </h3>
                        <p className="text-[12px] mt-[9px] mb-[15px] text-secondary">
                          Reach more customers on Facebook and Instagram.
                        </p>
                        <span
                          className={`inline-flex items-center justify-center rounded-[12px] ${BRAND_GRADIENT} text-white font-bold min-h-[36px] py-[7px] px-[14px] text-[11px]`}
                        >
                          Create your campaign
                        </span>
                      </div>
                      <img
                        src={META_ASSETS.ctaIllustration}
                        alt=""
                        className="w-[205px] max-h-[150px] object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-[28px] bg-white">
        <div
          className={`${CONTAINER} flex max-[760px]:flex-col max-[760px]:items-start items-center justify-between gap-[20px]`}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-[10px] text-[22px] leading-none text-violet font-bold tracking-[-0.06em] whitespace-nowrap"
          >
            <span className="grid place-items-center w-[32px] h-[32px] bg-purple text-white rounded-[9px] text-[21px] tracking-normal">
              l
            </span>
            leadogram
          </Link>
          <p className="text-[12px] text-secondary">
            Meta Ads · WhatsApp Business · Leads · Conversations
          </p>
          <a href="#top" className="text-[12px] text-secondary hover:text-purple">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
