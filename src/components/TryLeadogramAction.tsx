'use client';

import { useRef } from 'react';
import { BRAND_GRADIENT } from '../constants/styles';
import { PrototypeDialog } from './PrototypeDialog';

export function TryLeadogramAction() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={`inline-flex items-center justify-center gap-[8px] min-h-[48px] px-[22px] rounded-[12px] border border-transparent text-white font-semibold whitespace-nowrap ${BRAND_GRADIENT} transition-[background,transform,color] duration-200 hover:-translate-y-[2px]`}
        id="try-link"
        onClick={() => dialogRef.current?.showModal()}
      >
        Try Leadogram <span aria-hidden="true">↗</span>
      </button>
      <PrototypeDialog ref={dialogRef} />
    </>
  );
}
