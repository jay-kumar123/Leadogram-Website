'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { NAV_ITEMS } from '@/data/siteData';
import { Button } from '../ui/Button';

interface NavbarProps {
  onOpenWaitlist: () => void;
}

export function Navbar({ onOpenWaitlist }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[84px] bg-white/60 backdrop-blur-[6px]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-full w-[min(1320px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] items-center justify-between gap-[24px]"
      >
        <Link
          href="#top"
          className="text-[24px] font-extrabold tracking-[-0.045em] leading-none text-ink"
          aria-label="Leadogram home"
        >
          leado<span className="text-brand-purple">gram</span>
        </Link>

        <div
          id="main-nav"
          className={`${
            menuOpen ? 'max-[860px]:flex' : 'max-[860px]:hidden'
          } flex items-center gap-[36px] text-[14px] font-medium text-muted max-[860px]:absolute max-[860px]:inset-x-0 max-[860px]:top-[84px] max-[860px]:flex-col max-[860px]:items-start max-[860px]:gap-[14px] max-[860px]:border-b max-[860px]:border-card-border max-[860px]:bg-white max-[860px]:px-[24px] max-[860px]:py-[20px] max-[860px]:shadow-[0_12px_28px_rgba(17,17,20,0.08)]`}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group relative inline-block h-[1.45em] overflow-hidden leading-[1.45em]"
            >
              <span className="block text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none motion-reduce:transform-none">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 top-full block text-[#7E1BF1] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none motion-reduce:transform-none"
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-[10px]">
          <Button
            variant="primary"
            onClick={onOpenWaitlist}
            className="max-[860px]:hidden min-h-[48px] px-[26px] rounded-[12px]"
          >
            Try Leadogram
          </Button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="hidden max-[860px]:inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-card-border bg-white text-ink"
          >
            {menuOpen ? (
              <X className="h-[20px] w-[20px]" strokeWidth={2} />
            ) : (
              <Menu className="h-[20px] w-[20px]" strokeWidth={2} />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
