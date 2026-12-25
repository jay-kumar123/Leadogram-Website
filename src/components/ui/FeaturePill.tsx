interface FeaturePillProps {
  label: string;
  variant?: 'blue' | 'pink';
  className?: string;
}

export function FeaturePill({ label, variant = 'blue', className = '' }: FeaturePillProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border-2 border-ink px-[28px] py-[11px] max-[640px]:px-[18px] max-[640px]:py-[8px] text-[15px] max-[640px]:text-[13px] font-semibold text-ink whitespace-nowrap shadow-[0_2px_0_rgba(17,17,20,0.06)] ${
        variant === 'pink' ? 'bg-pill-pink' : 'bg-pill-blue'
      } ${className}`}
    >
      {label}
    </span>
  );
}
