import swirlAccentImg from '@/assets/swirl-accent.png';
import squiggleUnderlineImg from '@/assets/squiggle-underline.png';
import zigzagUnderlineImg from '@/assets/zigzag-underline.png';

export function SquiggleUnderline({ className = '' }: { className?: string }) {
  return (
    <img
      src={squiggleUnderlineImg.src}
      alt=""
      aria-hidden="true"
      width={850}
      height={57}
      className={`pointer-events-none block w-full h-auto select-none ${className}`}
    />
  );
}

export function ShortUnderline({
  color = '#FF7A2F',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  if (color.toUpperCase() === '#FF00C8') {
    return (
      <img
        src={zigzagUnderlineImg.src}
        alt=""
        aria-hidden="true"
        width={550}
        height={63}
        className={`pointer-events-none block mx-auto w-[124px] h-auto select-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 156 12"
      fill="none"
      aria-hidden="true"
      className={`block mx-auto w-[148px] h-[10px] ${className}`}
    >
      <path
        d="M3 8.5C44 3.5 108 3.2 153 7.5"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkBurst({
  color = '#FF00C8',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-[32px] h-[32px] ${className}`}
    >
      <path d="M12 24 4 19" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M15 16 10 6" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M23 14 27 4" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M28 21 37 16" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M27 29 36 33" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function CurvedArrow({
  size = 'lg',
  className = '',
}: {
  size?: 'lg' | 'sm';
  className?: string;
}) {
  const sizeClass = size === 'sm' ? 'w-[54px] h-[78px]' : 'w-[66px] h-[96px]';
  return (
    <svg
      viewBox="0 0 80 116"
      fill="none"
      aria-hidden="true"
      className={`mx-auto ${sizeClass} ${className}`}
    >
      <path
        d="M24 8C38 28 46 62 46 102"
        stroke="#23201F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M31 86C37 94 42 101 46 106C52 96 58 84 62 76"
        stroke="#23201F"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SwirlAccent({ className = '' }: { className?: string }) {
  return (
    <img
      src={swirlAccentImg.src}
      alt=""
      aria-hidden="true"
      width={235}
      height={159}
      className={`pointer-events-none w-[78px] h-auto select-none ${className}`}
    />
  );
}

