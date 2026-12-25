import { Smile, ThumbsUp } from 'lucide-react';

interface StickerBadgeProps {
  variant: 'thumbs-up' | 'smile';
  className?: string;
}

export function StickerBadge({ variant, className = '' }: StickerBadgeProps) {
  if (variant === 'thumbs-up') {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-[48px] w-[48px] items-center justify-center rounded-full border-[3px] border-ink bg-sticker-green text-ink shadow-[2px_3px_0_#111114] -rotate-[12deg] ${className}`}
      >
        <ThumbsUp className="h-[24px] w-[24px]" strokeWidth={2.4} />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border-[3px] border-ink bg-sticker-blue text-ink shadow-[2px_3px_0_#111114] rotate-[10deg] ${className}`}
    >
      <Smile className="h-[28px] w-[28px]" strokeWidth={2.4} />
    </span>
  );
}
