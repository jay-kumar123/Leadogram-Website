import pillsRow1Img from '@/assets/pills-row-1.png';
import pillsRow2Img from '@/assets/pills-row-2.png';
import { PILL_ROW_PRIMARY, type FeaturePillItem } from '@/data/siteData';
import { SparkBurst } from './Doodles';
import { FeaturePill } from './FeaturePill';

interface PillCloudProps {
  rows: FeaturePillItem[][];
  showSpark?: boolean;
  className?: string;
}

export function PillCloud({ rows, showSpark = false, className = '' }: PillCloudProps) {
  return (
    <div className={`flex w-full flex-col items-center gap-[12px] max-[640px]:gap-[12px] ${className}`}>
      {rows.map((row, rowIdx) => {
        const isPrimary = row === PILL_ROW_PRIMARY;
        const rowImg = isPrimary ? pillsRow1Img : pillsRow2Img;
        const rowWidth = isPrimary ? 'w-[min(100%,760px)]' : 'w-[min(100%,960px)]';

        return (
          <div
            key={rowIdx}
            className="relative flex w-full items-center justify-center"
          >
            {/* Exact Figma tilted sticker row on tablet/desktop */}
            <img
              src={rowImg.src}
              alt={row.map((pill) => pill.label).join(', ')}
              width={isPrimary ? 1980 : 2000}
              height={isPrimary ? 202 : 159}
              className={`h-auto ${rowWidth} select-none max-[640px]:hidden`}
            />

            {/* Accessible wrapping pills on narrow mobile screens */}
            <div className="hidden flex-wrap items-center justify-center gap-[10px] max-[640px]:flex">
              {row.map((pill, pillIdx) => (
                <FeaturePill
                  key={`${rowIdx}-${pillIdx}-${pill.label}`}
                  label={pill.label}
                  variant={pill.variant}
                />
              ))}
            </div>

            {showSpark && rowIdx === 0 && (
              <SparkBurst className="absolute right-[calc(50%-376px)] top-1/2 -translate-y-1/2 rotate-[120deg] w-[28px] h-[28px] max-[900px]:hidden" />
            )}
          </div>
        );
      })}
    </div>
  );
}
