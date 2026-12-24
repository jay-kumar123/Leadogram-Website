'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BRAND_GRADIENT, HOME_CONTAINER } from '../constants/styles';
import { NAV_LINKS } from '../data/homepage';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/[0.96] border-b border-divider backdrop-blur-[12px]">
      <nav
        className={`${HOME_CONTAINER} h-[76px] max-[800px]:h-[64px] flex items-center justify-between gap-[32px]`}
        aria-label="Main navigation"
      >
        <Link
          className="text-[23px] font-bold tracking-[-0.055em] text-violet leading-none"
          href="/"
          aria-label="Leadogram home"
          onClick={() => setMenuOpen(false)}
        >
          leado<b className="text-purple">gram</b>
        </Link>

        <div
          className={`${
            menuOpen ? 'max-[800px]:flex' : 'max-[800px]:hidden'
          } flex items-center gap-[32px] max-[1000px]:gap-[16px] text-secondary text-[13px] font-medium max-[800px]:absolute max-[800px]:top-[64px] max-[800px]:inset-x-0 max-[800px]:bg-white max-[800px]:border-b max-[800px]:border-border max-[800px]:py-[20px] max-[800px]:px-[24px] max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-[12px]`}
          id="nav-links"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.href === '/' ? 'page' : undefined}
              className={`${
                link.href === '/' ? 'text-purple font-semibold' : ''
              } hover:text-purple`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-[12px]">
          <a
            className={`inline-flex max-[800px]:hidden items-center justify-center gap-[8px] min-h-[48px] px-[22px] rounded-[12px] border border-transparent ${BRAND_GRADIENT} text-white font-semibold whitespace-nowrap transition-[background,transform,color] duration-200 hover:-translate-y-[2px]`}
            href="#final"
          >
            Try Leadogram
          </a>
          <button
            className="hidden max-[800px]:grid bg-transparent border border-border rounded-[12px] w-[44px] h-[44px] place-items-center text-ink"
            type="button"
            id="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
