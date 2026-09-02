import { useState } from 'react';
import { VisualSlot } from './visual-slot';

export function BeforeAfter({ beforeSrc, afterSrc, beforeAlt = 'Greenfield work image one', afterAlt = 'Greenfield work image two', beforeLabel = 'Image one', afterLabel = 'Image two', note = 'Real Greenfield work — drag to compare' }: { beforeSrc: string; afterSrc: string; beforeAlt?: string; afterAlt?: string; beforeLabel?: string; afterLabel?: string; note?: string }) {
  const [position, setPosition] = useState(56);
  return <div className="relative overflow-hidden rounded-[1.5rem] bg-muted" data-testid="before-after-comparison">
    <div className="relative aspect-[4/3] min-h-[330px]">
      <VisualSlot tone="image-slot-deep" label={afterLabel} src={afterSrc} alt={afterAlt} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}><div className="image-slot image-slot-warm absolute inset-0 h-full" style={{ width: `calc(100vw - 10vw)`, maxWidth: '760px' }} role="img" aria-label={beforeAlt}><img src={beforeSrc} alt={beforeAlt} className="absolute inset-0 h-full w-full object-cover" /><span className="absolute bottom-4 left-4 z-10 rounded-full border border-white/40 bg-black/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[.16em] text-white">{beforeLabel}</span></div></div>
      <div className="absolute inset-y-0 z-10 w-px bg-white/80" style={{ left: `${position}%` }}><span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-primary/80 text-xs text-primary-foreground">↔</span></div>
      <label className="absolute inset-x-4 bottom-4 z-20" htmlFor="comparison-range"><span className="sr-only">Drag to compare before and after</span><input id="comparison-range" data-testid="input-before-after" type="range" min="8" max="92" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="w-full accent-accent" /></label>
    </div>
    <div className="flex items-center justify-between gap-4 border-t border-border bg-card px-5 py-4"><span className="mono text-[9px] text-muted-foreground">Comparison interaction</span><span className="text-right text-xs text-muted-foreground">{note}</span></div>
  </div>;
}