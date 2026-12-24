'use client';

import { forwardRef } from 'react';

export const PrototypeDialog = forwardRef<HTMLDialogElement>(function PrototypeDialog(_props, ref) {
  return (
    <dialog
      id="prototype-dialog"
      aria-labelledby="prototype-dialog-title"
      ref={ref}
      className="m-auto border border-border rounded-[16px] max-w-[min(420px,calc(100%-32px))] p-[32px] shadow-[0_12px_32px_rgba(23,21,31,.12)] font-[inherit] text-ink backdrop:bg-[rgba(37,31,68,.45)]"
    >
      <h2 id="prototype-dialog-title" className="text-[24px] font-semibold mb-[20px]">
        Leadogram website prototype
      </h2>
      <p className="text-secondary mb-[14px]">
        The signup page has not been connected to this prototype yet.
      </p>
      <form method="dialog">
        <button className="inline-flex items-center justify-center gap-[8px] min-h-[48px] px-[22px] rounded-[12px] border border-transparent bg-purple text-white font-semibold whitespace-nowrap transition-[background,transform,color] duration-200 hover:-translate-y-[2px] hover:bg-purple-hover">
          Close
        </button>
      </form>
    </dialog>
  );
});
