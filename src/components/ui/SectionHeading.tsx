import type { ReactNode } from 'react';
import { SparkBurst, SquiggleUnderline } from './Doodles';

interface SectionHeadingProps {
  as?: 'h1' | 'h2';
  before?: ReactNode;
  highlighted: string;
  after?: ReactNode;
  sparkLeft?: boolean;
  sparkRight?: boolean;
  className?: string;
}

export function SectionHeading({
  as = 'h2',
  before,
  highlighted,
  after,
  sparkLeft = false,
  sparkRight = false,
  className = '',
}: SectionHeadingProps) {
  const Tag = as;
  const sizeClasses =
    as === 'h1'
      ? 'text-[clamp(30px,4.3vw,62px)] leading-[1.14] font-extrabold tracking-[-0.032em]'
      : 'text-[clamp(30px,4.44vw,64px)] leading-[1.25] font-bold tracking-[-0.037em]';

  return (
    <Tag
      data-reveal="heading"
      className={`relative m-0 text-[#17151F] text-center ${sizeClasses} ${className}`}
    >
      {sparkLeft && (
        <span className="relative inline-block w-0 align-top">
          <SparkBurst className="absolute -left-[40px] -top-[16px] max-[900px]:hidden" />
        </span>
      )}
      {before}
      <span className="relative inline-block">
        {highlighted}
        <SquiggleUnderline className="absolute left-0 -bottom-[0.34em] w-full" />
      </span>
      {after}
      {sparkRight && (
        <span className="relative inline-block w-0 align-top">
          <SparkBurst className="absolute -left-[6px] -top-[16px] rotate-[60deg] max-[900px]:hidden" />
        </span>
      )}
    </Tag>
  );
}
