'use client';

import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'gradient';
  showArrow?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES = {
  primary:
    'min-h-[46px] px-[22px] text-[14px] bg-brand-purple text-white rounded-[10px] hover:bg-brand-purple-hover hover:-translate-y-[1px] hover:shadow-[0_8px_20px_-6px_rgba(124,31,248,0.45)] active:translate-y-0 active:scale-[0.98]',
  gradient:
    "relative overflow-hidden min-w-[208px] h-[56px] px-[22px] bg-[linear-gradient(90deg,#831CE9_0%,#D2277D_50%,#EE5E3F_100%)] text-white text-[16.33px] leading-[1.6] rounded-[14px] hover:-translate-y-[2px] hover:brightness-[1.06] hover:shadow-[0_12px_26px_-6px_rgba(131,28,233,0.4),0_6px_16px_-6px_rgba(238,94,63,0.35)] active:translate-y-0 active:scale-[0.98] before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.34)_50%,transparent_75%)] before:-translate-x-[130%] before:transition-transform before:duration-700 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:translate-x-[130%]",
} as const;

export function Button({
  variant = 'primary',
  showArrow = false,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`group inline-flex items-center justify-center gap-[8px] font-semibold whitespace-nowrap transition-[background-color,transform,box-shadow,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-[8px]">
        {children}
        {showArrow && (
          <ArrowRight
            className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        )}
      </span>
    </button>
  );
}
