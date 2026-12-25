import type { ReactNode } from 'react';
import { ShortUnderline, SparkBurst } from './Doodles';

interface EyebrowProps {
  children: ReactNode;
  size?: 'sm' | 'lg';
  underline?: 'orange' | 'magenta' | 'none';
  spark?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'text-[clamp(18px,2vw,26px)] leading-[1.6]',
  lg: 'text-[clamp(24px,3.93vw,56.64px)] leading-[1.1]',
} as const;

export function Eyebrow({
  children,
  size = 'sm',
  underline = 'none',
  spark = false,
  className = '',
}: EyebrowProps) {
  const isNormalCase = className.includes('normal-case');
  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      {spark && (
        <SparkBurst
          className={`absolute max-[640px]:hidden ${
            size === 'lg'
              ? '-left-[46px] -top-[16px] w-[38px] h-[38px]'
              : '-left-[34px] -top-[14px] w-[28px] h-[28px]'
          }`}
        />
      )}
      <p
        className={`m-0 font-[family-name:var(--font-marker)] font-normal ${
          isNormalCase ? '' : 'uppercase'
        } text-[#7E1BF1] ${SIZE_CLASSES[size]} tracking-normal text-center`}
      >
        {children}
      </p>
      {underline !== 'none' && (
        <ShortUnderline
          color={underline === 'orange' ? '#FF7A2F' : '#FF00C8'}
          className="mt-[6px]"
        />
      )}
    </div>
  );
}
