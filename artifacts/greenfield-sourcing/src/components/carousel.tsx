import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { VisualSlot } from './visual-slot';

const slides = [
  ['Material language', 'Interior design / visual study', 'image-slot-warm'],
  ['The quiet reset', 'Interior cleaning / visual study', 'image-slot-deep'],
  ['Light, held gently', 'Interior design / visual study', 'image-slot'],
  ['A closer look', 'Interior cleaning / visual study', 'image-slot-plum'],
];

export function WorkCarousel() {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);
  return <div className="relative" onTouchStart={(event) => { start.current = event.touches[0].clientX; }} onTouchEnd={(event) => { const delta = event.changedTouches[0].clientX - start.current; if (Math.abs(delta) > 35) move(delta < 0 ? 1 : -1); }} data-testid="carousel-work">
    <div className="overflow-hidden rounded-[1.5rem]"><div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>{slides.map(([title, subtitle, tone], index) => <div className="min-w-full" key={title}><VisualSlot tone={tone} label={`Local image slot ${index + 1}`} alt={`${title} placeholder image`} className="aspect-[16/8] w-full" /><div className="flex items-center justify-between bg-card px-5 py-4 md:px-7"><div><p className="display text-2xl">{title}</p><p className="mt-1 text-xs text-muted-foreground">{subtitle}</p></div><span className="mono text-[9px] text-muted-foreground">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span></div></div>)}</div></div>
    <div className="mt-4 flex items-center justify-between"><div className="flex gap-2">{slides.map((slide, index) => <button type="button" aria-label={`Show slide ${index + 1}`} data-testid={`button-carousel-dot-${index}`} key={slide[0]} onClick={() => setActive(index)} className={`h-1 rounded-full transition-all ${active === index ? 'w-8 bg-primary' : 'w-3 bg-border'}`} />)}</div><div className="flex gap-2"><button type="button" aria-label="Previous image" data-testid="button-carousel-previous" onClick={() => move(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted"><ArrowLeft size={16} /></button><button type="button" aria-label="Next image" data-testid="button-carousel-next" onClick={() => move(1)} className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted"><ArrowRight size={16} /></button></div></div>
  </div>;
}