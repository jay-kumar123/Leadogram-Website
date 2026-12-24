import { HOME_CONTAINER } from '../constants/styles';
import { ROADMAP_STATUSES } from '../data/homepage';

export function RoadmapSection() {
  return (
    <section className={HOME_CONTAINER} aria-labelledby="roadmap-title">
      <div className="flex max-[800px]:block items-center justify-between gap-[48px] py-[40px] border-y border-divider">
        <div>
          <h2 id="roadmap-title" className="text-[28px] font-semibold m-0 mb-[10px]">
            More channels are coming.
          </h2>
          <p className="text-secondary m-0 max-w-[700px]">
            Leadogram starts with Meta Ads and WhatsApp Business. Google Ads is planned next;
            LinkedIn Ads is a later possibility. The product is being built for{' '}
            <strong>cross-platform ad management</strong> as those integrations become available.
          </p>
        </div>
        <div className="flex gap-[8px] flex-wrap min-w-[255px] max-[800px]:mt-[20px]">
          {ROADMAP_STATUSES.map((status) => {
            const variantClasses =
              status.variant === 'now'
                ? 'bg-success-bg text-success border-transparent'
                : status.variant === 'next'
                  ? 'bg-warning-bg text-warning border-transparent'
                  : 'border-border';
            return (
              <span
                className={`text-[11px] rounded-[8px] py-[8px] px-[10px] border whitespace-nowrap ${variantClasses}`}
                key={status.label}
              >
                {status.label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
