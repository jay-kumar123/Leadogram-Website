'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface SplitResult {
  chars: HTMLElement[];
  revert: () => void;
}

/**
 * Splits visible text nodes inside `root` into per-word overflow-masked
 * inline-block character spans (matching paulfurey.com's SplitType mechanic)
 * while leaving <br>, <img>, and aria-hidden SVG decorations untouched.
 */
function splitElementChars(root: HTMLElement): SplitResult {
  const chars: HTMLElement[] = [];
  const replacements: Array<{ parent: Node; original: Text; inserted: Node[] }> = [];

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const el = node.parentElement;
      if (!el || el.closest('[aria-hidden="true"], svg')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const textNodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }

  for (const textNode of textNodes) {
    const parent = textNode.parentNode;
    if (!parent) continue;

    const raw = textNode.nodeValue ?? '';
    const tokens = raw.split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    const inserted: Node[] = [];

    for (const token of tokens) {
      if (!token) continue;
      if (/^\s+$/.test(token)) {
        const space = document.createTextNode(token);
        fragment.appendChild(space);
        inserted.push(space);
        continue;
      }

      const wordMask = document.createElement('span');
      wordMask.style.display = 'inline-block';
      wordMask.style.overflow = 'hidden';
      wordMask.style.verticalAlign = 'top';
      wordMask.style.padding = '0.08em 0.06em 0.24em';
      wordMask.style.margin = '-0.08em -0.06em -0.24em';

      for (const ch of token) {
        const charSpan = document.createElement('span');
        charSpan.textContent = ch;
        charSpan.style.display = 'inline-block';
        charSpan.style.willChange = 'transform';
        wordMask.appendChild(charSpan);
        chars.push(charSpan);
      }

      fragment.appendChild(wordMask);
      inserted.push(wordMask);
    }

    parent.insertBefore(fragment, textNode);
    parent.removeChild(textNode);
    replacements.push({ parent, original: textNode, inserted });
  }

  return {
    chars,
    revert() {
      for (const { parent, original, inserted } of replacements) {
        const anchor = inserted[0];
        if (anchor && anchor.parentNode === parent) {
          parent.insertBefore(original, anchor);
        }
        for (const node of inserted) {
          if (node.parentNode === parent) parent.removeChild(node);
        }
      }
    },
  };
}

function getSplitTiming(charCount: number) {
  return charCount > 60
    ? { duration: 0.35, stagger: 0.009 }
    : { duration: 0.5, stagger: 0.014 };
}

export function RevealController() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const splits: SplitResult[] = [];

    const ctx = gsap.context(() => {
      // Hero: immediate load sequence matching paulfurey.com
      const hero = document.querySelector<HTMLElement>('#top');
      if (hero) {
        const eyebrow = hero.querySelector<HTMLElement>('[data-reveal="eyebrow"]');
        const heading = hero.querySelector<HTMLElement>('[data-reveal="heading"]');
        const body = hero.querySelector<HTMLElement>('[data-reveal="body"]');
        const cta = hero.querySelector<HTMLElement>('[data-reveal="cta"]');
        const decor = heading?.querySelectorAll<HTMLElement>('img, svg');

        const tl = gsap.timeline({ delay: 0.08 });

        if (eyebrow) {
          tl.from(
            eyebrow,
            {
              y: '1.5em',
              opacity: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0
          );
        }

        if (heading) {
          const split = splitElementChars(heading);
          splits.push(split);
          const { duration, stagger } = getSplitTiming(split.chars.length);

          tl.from(
            split.chars,
            {
              y: '1.5em',
              rotation: 30,
              duration,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
            },
            eyebrow ? '-=0.32' : 0
          );

          if (decor && decor.length > 0) {
            tl.from(
              decor,
              {
                opacity: 0,
                duration: 0.35,
                stagger: 0.08,
                ease: 'power4.out',
                clearProps: 'opacity',
              },
              '-=0.22'
            );
          }
        }

        if (body) {
          tl.from(
            body,
            {
              y: '1.5em',
              opacity: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.2'
          );
        }

        if (cta) {
          tl.from(
            cta,
            {
              y: '1.2em',
              opacity: 0,
              duration: 0.45,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.25'
          );
        }
      }

      // Lower sections: per-element triggers so each eyebrow, heading, body, CTA, and media
      // animates precisely as it enters the viewport and stays settled when scrolling back up.
      document.querySelectorAll<HTMLElement>('main section:not(#top)').forEach((section) => {
        const eyebrow = section.querySelector<HTMLElement>('[data-reveal="eyebrow"]');
        const heading = section.querySelector<HTMLElement>('[data-reveal="heading"]');
        const body = section.querySelector<HTMLElement>('[data-reveal="body"]');
        const cta = section.querySelector<HTMLElement>('[data-reveal="cta"]');
        const media = section.querySelector<HTMLElement>('[data-reveal="media"]');

        if (eyebrow) {
          const split = splitElementChars(eyebrow);
          splits.push(split);
          const { duration, stagger } = getSplitTiming(split.chars.length);
          const eyebrowDecor = eyebrow.querySelectorAll<HTMLElement>('img, svg');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: eyebrow,
              start: 'top 84%',
              toggleActions: 'play none none none',
              once: true,
            },
          });

          tl.from(
            split.chars,
            {
              y: '1.5em',
              rotation: 30,
              duration,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
            },
            0
          );

          if (eyebrowDecor.length > 0) {
            tl.from(
              eyebrowDecor,
              {
                opacity: 0,
                duration: 0.35,
                stagger: 0.08,
                ease: 'power4.out',
                clearProps: 'opacity',
              },
              '-=0.2'
            );
          }
        }

        if (heading) {
          const split = splitElementChars(heading);
          splits.push(split);
          const { duration, stagger } = getSplitTiming(split.chars.length);
          const decor = heading.querySelectorAll<HTMLElement>('img, svg');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heading,
              start: 'top 82%',
              toggleActions: 'play none none none',
              once: true,
            },
          });

          tl.from(
            split.chars,
            {
              y: '1.5em',
              rotation: 30,
              duration,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
            },
            0
          );

          if (decor.length > 0) {
            tl.from(
              decor,
              {
                opacity: 0,
                duration: 0.35,
                stagger: 0.08,
                ease: 'power4.out',
                clearProps: 'opacity',
              },
              '-=0.22'
            );
          }
        }

        if (body) {
          gsap.from(body, {
            y: '1.5em',
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: body,
              start: 'top 88%',
              toggleActions: 'play none none none',
              once: true,
            },
          });
        }

        if (cta) {
          gsap.from(cta, {
            y: '1.2em',
            opacity: 0,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cta,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          });
        }

        if (media) {
          gsap.from(media, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: media,
              start: 'top 85%',
              toggleActions: 'play none none none',
              once: true,
            },
          });
        }
      });
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleRefresh);
    document.fonts?.ready.then(handleRefresh).catch(() => {});

    return () => {
      window.removeEventListener('load', handleRefresh);
      ctx.revert();
      splits.forEach((s) => s.revert());
    };
  }, []);

  return null;
}
