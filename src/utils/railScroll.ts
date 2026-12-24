export function scrollFeatureRail(rail: HTMLDivElement | null, direction: -1 | 1): void {
  if (!rail) return;
  const card = rail.querySelector<HTMLElement>('.showcase-card');
  if (!card) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rail.scrollBy({
    left: direction * (card.getBoundingClientRect().width + 24),
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}
