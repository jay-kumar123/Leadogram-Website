'use client';

import { useEffect, useRef } from 'react';
import { HOME_CONTAINER } from '../constants/styles';
import { ASSETS, HERO_CONTENT, PROBLEM_CONTENT } from '../data/homepage';

const LINE_X1 = 503.5;
const LINE_Y1 = 542;
const LINE_X2 = 504.5;
const LINE_Y2 = 889;
const IMG_W = 1024;
const IMG_H = 1536;
const LINE_START_RATIO = LINE_Y1 / IMG_H;
const LINE_END_RATIO = LINE_Y2 / IMG_H;
const CLEAR_BAND_MID_RATIO = 710 / IMG_H;
const INITIAL_FADE_OPACITY = 0.28;

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(start: number, end: number, value: number): number {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function HeroSection() {
  const problemWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lastWrapRef = useRef<HTMLDivElement>(null);
  const lastTitleRef = useRef<HTMLHeadingElement>(null);
  const lastSubtitleRef = useRef<HTMLParagraphElement>(null);
  const lastNoteRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const wrap = problemWrapRef.current;
    const eyebrow = eyebrowRef.current;
    const heading = headingRef.current;
    const subtitle = subtitleRef.current;
    const lastWrap = lastWrapRef.current;
    const lastTitle = lastTitleRef.current;
    const lastSubtitle = lastSubtitleRef.current;
    const lastNote = lastNoteRef.current;
    const imgEl = imgRef.current;
    const lineEl = lineRef.current;

    if (
      !wrap ||
      !eyebrow ||
      !heading ||
      !subtitle ||
      !lastWrap ||
      !lastTitle ||
      !lastSubtitle ||
      !lastNote ||
      !imgEl ||
      !lineEl
    ) {
      return;
    }

    const firstItems: Array<{ el: HTMLElement; start: number; end: number }> = [
      { el: eyebrow, start: 0, end: 0.6 },
      { el: heading, start: 0.12, end: 0.8 },
      { el: subtitle, start: 0.24, end: 1 },
    ];

    const lastItems: Array<{
      el: HTMLElement;
      fadeStart: number;
      fadeEnd: number;
      moveStart: number;
      moveEnd: number;
      maxShift: number;
    }> = [
      { el: lastTitle, fadeStart: 0.04, fadeEnd: 0.34, moveStart: 0.38, moveEnd: 0.72, maxShift: 36 },
      { el: lastSubtitle, fadeStart: 0.16, fadeEnd: 0.46, moveStart: 0.5, moveEnd: 0.86, maxShift: 30 },
      { el: lastNote, fadeStart: 0.28, fadeEnd: 0.58, moveStart: 0.62, moveEnd: 1, maxShift: 24 },
    ];

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 800px)');
    let rafId: number | null = null;

    const update = () => {
      rafId = null;

      const vh = window.innerHeight;
      const wrapRect = wrap.getBoundingClientRect();
      const imgRect = imgEl.getBoundingClientRect();
      const isStatic = reduceQuery.matches || mobileQuery.matches;

      const lineXInWrap = imgRect.left - wrapRect.left + imgRect.width * (LINE_X1 / IMG_W);
      const gap = mobileQuery.matches ? 14 : reduceQuery.matches ? 36 : 72;
      const leftPos = lineXInWrap + gap;
      const bandMidY = imgRect.top - wrapRect.top + imgRect.height * CLEAR_BAND_MID_RATIO;
      lastWrap.style.left = `${leftPos.toFixed(1)}px`;
      lastWrap.style.top = `${bandMidY.toFixed(1)}px`;
      lastWrap.style.maxWidth = `${Math.max(120, Math.min(520, wrapRect.width - leftPos)).toFixed(1)}px`;

      if (isStatic) {
        for (const item of firstItems) item.el.style.transform = '';
        for (const item of lastItems) {
          item.el.style.transform = '';
          item.el.style.opacity = '1';
        }
        lineEl.setAttribute('x2', String(LINE_X2));
        lineEl.setAttribute('y2', String(LINE_Y2));
        lineEl.style.opacity = '1';
        return;
      }

      const firstProgress = clamp(window.scrollY / 420);
      for (const { el, start, end } of firstItems) {
        const maxShift = Math.max(0, (wrapRect.width - el.offsetWidth) / 2);
        el.style.transform = `translateX(${(-maxShift * smoothstep(start, end, firstProgress)).toFixed(1)}px)`;
      }

      const lineTopScreen = imgRect.top + imgRect.height * LINE_START_RATIO;
      const lineBotScreen = imgRect.top + imgRect.height * LINE_END_RATIO;
      const lineSpan = Math.max(1, lineBotScreen - lineTopScreen);
      const lineProgress = clamp((vh * 0.6 - lineTopScreen) / lineSpan);
      lineEl.setAttribute('x2', (LINE_X1 + (LINE_X2 - LINE_X1) * lineProgress).toFixed(1));
      lineEl.setAttribute('y2', (LINE_Y1 + (LINE_Y2 - LINE_Y1) * lineProgress).toFixed(1));
      lineEl.style.opacity = lineProgress > 0.004 ? '1' : '0';

      const stageProgress = clamp((vh * 0.65 - lineTopScreen) / (lineSpan * 1.45));
      for (const { el, fadeStart, fadeEnd, moveStart, moveEnd, maxShift } of lastItems) {
        const fade = smoothstep(fadeStart, fadeEnd, stageProgress);
        const move = smoothstep(moveStart, moveEnd, stageProgress);
        el.style.opacity = (INITIAL_FADE_OPACITY + (1 - INITIAL_FADE_OPACITY) * fade).toFixed(3);
        el.style.transform = `translateX(${(-maxShift * move).toFixed(1)}px)`;
      }
    };

    const requestUpdate = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    imgEl.addEventListener('load', requestUpdate);
    reduceQuery.addEventListener('change', requestUpdate);
    mobileQuery.addEventListener('change', requestUpdate);

    update();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      imgEl.removeEventListener('load', requestUpdate);
      reduceQuery.removeEventListener('change', requestUpdate);
      mobileQuery.removeEventListener('change', requestUpdate);
    };
  }, []);

  return (
    <section
      className="min-h-[calc(100svh-76px)] max-[800px]:min-h-0 flex items-center overflow-hidden bg-white border-b border-divider"
      id="top"
      aria-labelledby="hero-title"
    >
      <div
        className={`${HOME_CONTAINER} flex flex-col items-center text-center gap-[42px] max-[1000px]:gap-[24px] max-[800px]:gap-[28px] pt-[72px] pb-[78px] max-[800px]:pt-[64px] max-[800px]:pb-[50px]`}
      >
        <div className="max-w-[850px] flex flex-col items-center">
          <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
            {HERO_CONTENT.eyebrow}
          </div>
          <h1
            id="hero-title"
            className="text-[clamp(40px,5vw,68px)] max-[800px]:text-[clamp(36px,8vw,56px)] font-bold max-w-[800px] mb-[20px]"
          >
            {HERO_CONTENT.title}
          </h1>
          <p className="text-[17px] max-[800px]:text-[15px] leading-[1.65] text-secondary max-w-[650px] mb-[24px]">
            Leadogram is a <strong className="text-ink">unified ad management platform</strong> for
            business owners and agencies. Start with Meta Ads and WhatsApp Business in one
            workspace.
          </p>
          <div className="flex gap-[12px] flex-wrap items-center justify-center">
            <a
              className="inline-flex items-center justify-center gap-[8px] min-h-[48px] px-[22px] rounded-[12px] border border-transparent bg-purple text-white font-semibold whitespace-nowrap transition-[background,transform,color] duration-200 hover:-translate-y-[2px] hover:bg-purple-hover"
              href={HERO_CONTENT.ctaHref}
            >
              {HERO_CONTENT.ctaLabel} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div
          id="problem"
          ref={problemWrapRef}
          className="relative w-full scroll-mt-[96px] flex flex-col items-center"
        >
          <div className="mb-[12px] flex w-full flex-col items-center text-center">
            <div
              ref={eyebrowRef}
              className="w-fit text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px] will-change-transform"
            >
              {PROBLEM_CONTENT.eyebrow}
            </div>
            <h2
              ref={headingRef}
              className="w-fit max-w-[680px] text-[clamp(30px,3.2vw,44px)] max-[560px]:text-[30px] font-semibold m-0 mb-[8px] will-change-transform"
            >
              {PROBLEM_CONTENT.firstTitle}
            </h2>
            <p
              ref={subtitleRef}
              className="w-fit m-0 text-secondary text-[14px] will-change-transform"
            >
              {PROBLEM_CONTENT.firstSubtitle}
            </p>
          </div>

          <div className="relative w-[min(100%,860px)] max-[800px]:w-full mx-auto">
            <img
              ref={imgRef}
              src={ASSETS.problemGraphic}
              alt={HERO_CONTENT.imageAlt}
              width={HERO_CONTENT.imageWidth}
              height={HERO_CONTENT.imageHeight}
              className="block w-full h-auto"
            />
            <svg
              viewBox={`0 0 ${IMG_W} ${IMG_H}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <line
                ref={lineRef}
                x1={LINE_X1}
                y1={LINE_Y1}
                x2={LINE_X1}
                y2={LINE_Y1}
                stroke="#200737"
                strokeWidth="6.5"
                strokeLinecap="round"
                style={{ opacity: 0 }}
              />
            </svg>
          </div>

          <div
            ref={lastWrapRef}
            className="absolute left-[53%] top-[52%] z-10 -translate-y-1/2 flex flex-col items-start text-left"
          >
            <h2
              ref={lastTitleRef}
              className="text-[clamp(22px,2.3vw,32px)] max-[800px]:text-[clamp(14px,3vw,20px)] font-semibold m-0 mb-[8px] max-[800px]:mb-[4px] will-change-transform"
              style={{ opacity: INITIAL_FADE_OPACITY }}
            >
              {PROBLEM_CONTENT.lastTitle}
            </h2>
            <p
              ref={lastSubtitleRef}
              className="m-0 text-secondary text-[14px] max-[800px]:text-[11px] will-change-transform"
              style={{ opacity: INITIAL_FADE_OPACITY }}
            >
              {PROBLEM_CONTENT.lastSubtitle}
            </p>
            <span
              ref={lastNoteRef}
              className="inline-block text-secondary text-[11px] max-[800px]:text-[10px] mt-[12px] max-[800px]:mt-[6px] will-change-transform"
              style={{ opacity: INITIAL_FADE_OPACITY }}
            >
              {PROBLEM_CONTENT.lastNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
