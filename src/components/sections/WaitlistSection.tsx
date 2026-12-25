import { BOTTOM_PILL_ROWS } from '@/data/siteData';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';
import { PillCloud } from '../ui/PillCloud';
import { SectionHeading } from '../ui/SectionHeading';
import { StickerBadge } from '../ui/StickerBadge';

interface WaitlistSectionProps {
  onOpenWaitlist: () => void;
}

export function WaitlistSection({ onOpenWaitlist }: WaitlistSectionProps) {
  return (
    <section id="waitlist" className="relative pt-[68px] pb-[96px] overflow-x-clip">
      <div className="relative mx-auto flex w-[min(1240px,calc(100%-48px))] max-[640px]:w-[calc(100%-32px)] flex-col items-center text-center">
        <StickerBadge
          variant="thumbs-up"
          className="absolute left-[24px] top-[0px] -rotate-[8deg] max-[1120px]:hidden"
        />
        <StickerBadge
          variant="smile"
          className="absolute right-[24px] top-[4px] rotate-[6deg] max-[1120px]:hidden"
        />

        <div data-reveal="eyebrow">
          <Eyebrow className="mb-[14px] normal-case text-[clamp(18px,1.8vw,22px)]">
            And When That Person Starts A Conversation?
          </Eyebrow>
        </div>

        <div className="w-full max-w-[1080px]">
          <SectionHeading
            sparkLeft
            before={
              <>
                Manage ads, leads and
                <br />
                WhatsApp Marketing in{' '}
              </>
            }
            highlighted="one place."
          />
        </div>

        <p
          data-reveal="body"
          className="mt-[28px] mb-[32px] max-w-[680px] text-[15px] leading-[1.65] text-muted"
        >
          Get your WhatsApp Business account ready. Organise contacts, prepare approved messages,
          plan marketing campaigns, and handle the replies that follow.
        </p>

        <div data-reveal="cta">
          <Button variant="gradient" showArrow onClick={onOpenWaitlist}>
            Join the waitlist
          </Button>
        </div>

        <PillCloud rows={BOTTOM_PILL_ROWS} className="mt-[68px]" />
      </div>
    </section>
  );
}
