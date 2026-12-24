import { HOME_CONTAINER } from '../constants/styles';
import { WORKSPACE_ROLES } from '../data/homepage';

export function WorkspacesSection() {
  return (
    <section className="py-[112px] max-[560px]:py-[72px]" id="workspaces">
      <div className={HOME_CONTAINER}>
        <div className="max-w-[720px] mb-[48px]">
          <div className="text-purple text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
            Workspaces
          </div>
          <h2 className="text-[clamp(30px,3.2vw,44px)] max-[560px]:text-[30px] font-semibold mb-[0.83em]">
            One business to run? Or clients to manage?
          </h2>
          <p className="text-[15px] text-secondary leading-[1.75] mb-[1em]">
            Leadogram brings <strong>ad management for agencies and businesses</strong> into the
            right workspace for each.
          </p>
        </div>

        <div className="grid grid-cols-2 max-[800px]:grid-cols-1 gap-[24px]">
          {WORKSPACE_ROLES.map((role) => (
            <article
              className="border border-border rounded-[20px] bg-white overflow-hidden flex flex-col min-h-0"
              key={role.tag}
            >
              <div className="pt-[36px] px-[36px] pb-[28px] min-h-[285px] max-[800px]:min-h-0 max-[560px]:p-[24px]">
                <span className="inline-block text-purple bg-purple-soft text-[11px] font-semibold rounded-[6px] py-[6px] px-[10px] mb-[16px]">
                  {role.tag}
                </span>
                <h3 className="text-[27px] font-semibold mb-[14px]">{role.title}</h3>
                <p className="text-secondary text-[13px] leading-[1.75] min-h-[78px] mb-[1em]">
                  {role.description}
                </p>
                <span className="inline-flex items-center gap-[8px] text-purple font-semibold text-[12px] leading-[1.5] whitespace-normal hover:underline">
                  {role.linkText}
                </span>
              </div>
              <div className="border-t border-border py-[24px] px-[36px] max-[560px]:py-[18px] max-[560px]:px-[24px] bg-base min-h-[174px] max-[800px]:min-h-0">
                <div className="bg-white border border-border rounded-[12px] p-[17px]">
                  <b className="block text-[13px] mb-[13px]">{role.miniTitle}</b>
                  <div className="grid grid-cols-3 gap-[8px] max-[560px]:gap-[5px]">
                    {role.items.map((item) => (
                      <div
                        className="flex flex-col items-start gap-[9px] min-h-[92px] max-[560px]:min-h-[90px] p-[12px] max-[560px]:p-[9px] border border-border rounded-[10px] bg-white text-ink text-[11px] max-[560px]:text-[10px] font-medium leading-[1.4]"
                        key={item.label}
                      >
                        <span className="grid place-items-center w-[30px] h-[30px] max-[560px]:w-[28px] max-[560px]:h-[28px] rounded-[8px] bg-purple-soft text-purple">
                          <svg className="w-[18px] h-[18px]" aria-hidden="true">
                            <use href={`#${item.iconId}`} />
                          </svg>
                        </span>
                        <span className="text-ink text-[11px] max-[560px]:text-[10px] block">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative h-auto aspect-[3/2] flex-none overflow-hidden mt-auto border-t border-border after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(126,27,241,.01),rgba(126,27,241,.09))] after:pointer-events-none">
                <img
                  className="block w-full h-full object-cover object-center"
                  src={role.image}
                  alt={role.imageAlt}
                  width={role.imageWidth}
                  height={role.imageHeight}
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
