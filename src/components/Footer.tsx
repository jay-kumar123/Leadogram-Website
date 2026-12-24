import Link from 'next/link';
import { HOME_CONTAINER } from '../constants/styles';
import { FOOTER_COLUMNS } from '../data/homepage';

export function Footer() {
  return (
    <footer className="pt-[72px] pb-[34px] bg-base mt-0 border-t border-divider">
      <div className={HOME_CONTAINER}>
        <div className="grid grid-cols-[1.8fr_repeat(3,1fr)] max-[800px]:grid-cols-2 max-[560px]:gap-[26px] gap-[48px]">
          <div className="max-[560px]:col-span-full">
            <div className="text-[23px] font-bold tracking-[-0.055em] text-violet leading-none">
              leado<b className="text-purple">gram</b>
            </div>
            <p className="text-secondary max-w-[300px] mb-[1em]">
              Manage ads, leads and WhatsApp in one place.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[13px] font-semibold mb-[18px]">{col.heading}</h3>
              {col.links.map((link) =>
                link.href.startsWith('/') ? (
                  <Link
                    key={`${col.heading}-${link.label}`}
                    href={link.href}
                    className="block text-secondary text-[12px] mb-[10px] hover:text-purple"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={`${col.heading}-${link.label}`}
                    href={link.href}
                    className="block text-secondary text-[12px] mb-[10px] hover:text-purple"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-[22px] mt-[56px] text-muted text-[11px]">
          Leadogram · Homepage design prototype. Product screens and data shown are illustrative.
        </div>
      </div>
    </footer>
  );
}
