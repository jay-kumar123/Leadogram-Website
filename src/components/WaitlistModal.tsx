'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from './ui/Button';

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
}

export function WaitlistModal({ open, onClose }: WaitlistModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="waitlist-title"
      className="m-auto w-[min(440px,calc(100%-32px))] rounded-[20px] border-2 border-ink bg-white p-[32px] text-ink shadow-[6px_6px_0_#111114] backdrop:bg-ink/40 backdrop:backdrop-blur-[2px]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="absolute right-[16px] top-[16px] inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-card-border text-muted hover:border-ink hover:text-ink"
      >
        <X className="h-[18px] w-[18px]" strokeWidth={2} />
      </button>

      {submitted ? (
        <div className="flex flex-col items-center text-center py-[12px]">
          <CheckCircle2 className="h-[44px] w-[44px] text-[#168A4A] mb-[14px]" strokeWidth={2} />
          <h3 id="waitlist-title" className="text-[24px] font-bold tracking-[-0.03em] mb-[8px]">
            You&apos;re on the list!
          </h3>
          <p className="text-[14px] text-muted mb-[24px]">
            We&apos;ll notify you as soon as Leadogram opens early access.
          </p>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      ) : (
        <div>
          <p className="m-0 font-[family-name:var(--font-marker)] uppercase text-brand-purple text-[18px] mb-[6px]">
            LEADOGRAM · EARLY ACCESS
          </p>
          <h3 id="waitlist-title" className="text-[26px] font-extrabold tracking-[-0.03em] mb-[8px]">
            Join the waitlist
          </h3>
          <p className="text-[14px] text-muted mb-[22px]">
            Enter your work email and we&apos;ll invite you when your workspace is ready.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-[12px]">
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-h-[46px] w-full rounded-[10px] border border-card-border bg-white px-[14px] text-[14px] text-ink placeholder:text-muted focus:border-brand-purple focus:outline-none"
            />
            <Button type="submit" variant="gradient" showArrow className="w-full">
              Join the waitlist
            </Button>
          </form>
        </div>
      )}
    </dialog>
  );
}
