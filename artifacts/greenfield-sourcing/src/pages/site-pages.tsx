import { useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, MessageCircle, MoveRight, Phone, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import { SEO } from '@/components/seo';
import { VisualSlot } from '@/components/visual-slot';
import { WorkCarousel } from '@/components/carousel';
import { BeforeAfter } from '@/components/before-after';
import { business, cleaningFaqs, cleaningServices, designServices, getWhatsAppLink, images, interiorDesignFaqs, projects } from '@/data/site';

function ButtonLink({
  href = '/contact',
  children = 'Request a quote',
  inverse = false,
  isWhatsApp = false,
  waText,
}: {
  href?: string;
  children?: ReactNode;
  inverse?: boolean;
  isWhatsApp?: boolean;
  waText?: string;
}) {
  const targetHref = isWhatsApp ? getWhatsAppLink(waText) : href;
  const testIdLabel = typeof children === 'string' ? children : 'cta';

  if (isWhatsApp) {
    return (
      <a
        href={targetHref}
        target="_blank"
        rel="noreferrer"
        data-testid={`link-cta-${testIdLabel.toLowerCase().replace(/\s+/g, '-')}`}
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-[11px] font-semibold text-white transition-transform hover:-translate-y-0.5 shadow-md hover:bg-[#20bd5a]"
      >
        <MessageCircle size={15} />
        {children}
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <Link
      href={targetHref}
      data-testid={`link-cta-${testIdLabel.toLowerCase().replace(/\s+/g, '-')}`}
      className={`group inline-flex items-center gap-3 rounded-full px-5 py-3 text-[11px] font-semibold transition-transform hover:-translate-y-0.5 ${
        inverse ? 'bg-background text-foreground' : 'bg-primary text-primary-foreground'
      }`}
    >
      {children}
      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className={light ? 'text-primary-foreground' : ''}>
      <p className={`eyebrow ${light ? 'text-primary-foreground/55' : ''}`}>{eyebrow}</p>
      <h2 className="display text-balance mt-4 max-w-2xl text-4xl leading-[.94] tracking-[-.03em] md:text-6xl">
        {title}
      </h2>
      {copy && (
        <p className={`mt-6 max-w-xl text-sm leading-6 ${light ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>
          {copy}
        </p>
      )}
    </div>
  );
}

function SplitService({
  title,
  copy,
  href,
  tone,
  image,
  imageAlt,
  side = 'left',
}: {
  title: string;
  copy: string;
  href: string;
  tone: string;
  image: string;
  imageAlt: string;
  side?: 'left' | 'right';
}) {
  return (
    <article
      className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
        side === 'right' ? 'md:[&>*:first-child]:order-2' : ''
      }`}
    >
      <VisualSlot tone={tone} label="Greenfield work" src={image} alt={imageAlt} className="aspect-[4/3] rounded-[1.5rem]" />
      <div className="max-w-md">
        <p className="eyebrow">Division / 0{side === 'left' ? '1' : '2'}</p>
        <h3 className="display mt-4 text-4xl leading-[.95] md:text-5xl">{title}</h3>
        <p className="mt-6 text-sm leading-6 text-muted-foreground">{copy}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={href} children="Explore service" />
          <ButtonLink isWhatsApp waText={`Hello, I would like to inquire about ${title} in Kenya.`}>
            WhatsApp Inquiry
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

function ServiceCards({ items }: { items: typeof designServices }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
      {items.map((item, index) => (
        <Link
          href={item.href}
          data-testid={`card-service-${index}`}
          key={item.title}
          className="group rounded-[1.25rem] border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <VisualSlot
            tone={item.tone}
            label={item.imageLabel}
            src={item.image}
            alt={`${item.title} — Greenfield interior services in Kenya`}
            className="aspect-[1.3/1] rounded-[.9rem]"
          />
          <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-5">
            <div>
              <h3 className="display text-2xl group-hover:text-accent transition-colors">{item.title}</h3>
              <p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">{item.description}</p>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function FaqAccordion({ items, title = 'Frequently Asked Questions' }: { items: { q: string; a: string }[]; title?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="page-shell py-20 md:py-32">
      <SectionHeading
        eyebrow="Direct answers"
        title={title}
        copy="Everything you need to know about our scope, timelines, pricing, and process in Kenya."
      />
      <div className="mt-12 divide-y divide-border border-y border-border">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q} className="py-6 transition-colors">
              <button
                type="button"
                className="flex w-full items-center justify-between text-left text-lg font-medium text-foreground transition-colors hover:text-accent focus:outline-none"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span className="pr-4">{item.q}</span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-sm transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-accent text-accent-foreground' : ''
                  }`}
                >
                  <ChevronDown size={16} />
                </span>
              </button>
              {isOpen && (
                <div className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-10 flex items-center gap-4">
        <p className="text-xs text-muted-foreground">Have a specific question about your project?</p>
        <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I have a question about your services in Kenya.">
          Ask us on WhatsApp
        </ButtonLink>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <SEO />
      <div className="page-shell pb-20 pt-12 md:pb-32 md:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-[.9fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow">Interior design / interior care in Kenya</p>
            <h1 className="display text-balance mt-7 max-w-[650px] text-[4rem] leading-[.88] tracking-[-.055em] md:text-[7.5rem]">
              Spaces with <em>presence.</em>
              <br />
              <span className="text-primary/50">Care with purpose.</span>
            </h1>
            <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">
              Greenfield Sourcing delivers turnkey residential and commercial interior design, bespoke TV walls, gypsum ceilings, and professional deep cleaning across Nairobi and nationwide in Kenya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Get a quote</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I would like a consultation for interior design in Kenya.">
                WhatsApp Us
              </ButtonLink>
              <Link
                href="/projects"
                data-testid="link-hero-projects"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] font-semibold hover:bg-muted"
              >
                View projects <ArrowDownRight size={15} />
              </Link>
            </div>
          </div>
          <div className="relative reveal reveal-delay">
            <VisualSlot
              tone="image-slot-deep"
              label="Greenfield work"
              src={images.hero}
              alt="Finished architectural TV feature wall with warm fluted timber, sintered stone and integrated lighting in Kenya"
              priority
              className="aspect-[.95/1] rounded-[2rem] md:aspect-[1.12/1]"
            />
            <div className="absolute -bottom-7 -left-4 max-w-[240px] rounded-[1.25rem] border border-border bg-card p-5 shadow-lg md:-left-10">
              <p className="mono text-[9px] text-muted-foreground uppercase tracking-wider">Turnkey Kenya</p>
              <p className="display mt-2 text-2xl leading-none">Warm, architectural, deeply considered.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="border-y border-border bg-secondary/35 py-20 md:py-28">
        <div className="page-shell grid gap-20">
          <SplitService
            title="Interior design in Kenya"
            copy="Custom residential and commercial spaces designed around the way Kenyans live and work. From 3D architectural renders to custom cabinetry, gypsum ceilings, and turnkey fit-outs."
            href="/interior-design"
            tone="image-slot-warm"
            image={images.tvWall}
            imageAlt="Greenfield completed TV feature wall interior design work in Kenya"
          />
          <SplitService
            title="Professional interior cleaning"
            copy="Meticulous post-construction cleanup, upholstery shampooing, deep carpet care, and house cleaning. Where style meets immaculate cleanliness."
            href="/interior-cleaning"
            tone="image-slot"
            image={images.sofaCleaning}
            imageAlt="Greenfield professional team providing upholstery cleaning in Kenya"
            side="right"
          />
        </div>
      </section>

      <section className="page-shell py-24 md:py-36">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our signature dual discipline"
            title="Design with vision. Cleaning with precision."
            copy="Two disciplines, one sensibility: thoughtful architectural fit-outs paired with immaculate handover cleaning across Kenya."
          />
          <span className="hidden pb-1 font-mono text-[10px] uppercase tracking-[.15em] text-muted-foreground md:block">
            01 — 08
          </span>
        </div>
        <div className="grid gap-20">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="mono text-[10px] text-muted-foreground uppercase tracking-[.15em]">
                Interior Design Services
              </p>
              <Link href="/interior-design" className="text-xs font-semibold hover:text-accent flex items-center gap-1">
                Explore all design <ArrowUpRight size={13} />
              </Link>
            </div>
            <ServiceCards items={designServices} />
          </div>
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="mono text-[10px] text-muted-foreground uppercase tracking-[.15em]">
                Professional Cleaning Services
              </p>
              <Link href="/interior-cleaning" className="text-xs font-semibold hover:text-accent flex items-center gap-1">
                Explore all cleaning <ArrowUpRight size={13} />
              </Link>
            </div>
            <ServiceCards items={cleaningServices} />
          </div>
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground md:py-36">
        <div className="page-shell">
          <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <SectionHeading
              light
              eyebrow="Nationwide Coverage"
              title="Serving Nairobi, Sabaki, and all across Kenya."
              copy="Whether you are fitting out a contemporary residence in Nairobi, renovating an executive corporate suite, or booking a deep upholstery clean, our mobile teams travel across Kenya."
            />
            <div>
              <div className="grid gap-8 border-t border-primary-foreground/20 pt-7 sm:grid-cols-3">
                {[
                  { title: 'Architectural Vision', desc: 'Space planning and 3D concept visualization tailored to Kenyan architecture.' },
                  { title: 'Turnkey Craftsmanship', desc: 'Precision cabinetry, joinery, fluted panels, and lighting installed to perfection.' },
                  { title: 'Immaculate Finish', desc: 'Complete post-fit-out deep cleaning so you move into a spotless sanctuary.' },
                ].map((item, i) => (
                  <div key={item.title}>
                    <span className="mono text-[10px] text-accent">0{i + 1}</span>
                    <h3 className="mt-4 text-lg font-medium">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-primary-foreground/65">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12 flex flex-wrap gap-4">
                <ButtonLink href="/about" inverse>
                  About Greenfield
                </ButtonLink>
                <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I want to discuss a project in Kenya.">
                  Chat with Our Team
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-24 md:py-36">
        <div className="mb-12 flex items-end justify-between">
          <SectionHeading eyebrow="Real Kenyan projects" title="Our work in motion." />
          <Link href="/projects" data-testid="link-home-all-projects" className="hidden items-center gap-2 text-xs font-semibold md:flex hover:text-accent">
            See all projects <MoveRight size={15} />
          </Link>
        </div>
        <WorkCarousel />
      </section>

      <FaqAccordion items={interiorDesignFaqs} title="Interior Design & Care in Kenya — FAQs" />

      <CTA />
    </>
  );
}

function CTA() {
  return (
    <section className="page-shell pb-20 md:pb-32">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-accent px-7 py-14 md:px-16 md:py-20 text-accent-foreground">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-accent-foreground/20" />
        <p className="eyebrow text-accent-foreground/60 uppercase tracking-widest">Ready to begin?</p>
        <h2 className="display mt-5 max-w-xl text-4xl leading-[.92] md:text-6xl">
          Transform your interior with Greenfield Sourcing.
        </h2>
        <p className="mt-5 max-w-md text-sm text-accent-foreground/80 leading-6">
          Schedule your on-site interior design consultation or book professional cleaning services anywhere in Kenya today.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact" inverse>
            Start a conversation
          </ButtonLink>
          <a
            href={getWhatsAppLink('Hello Greenfield Sourcing, I would like to get a quote.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent-foreground/30 bg-accent-foreground/10 px-5 py-3 text-[11px] font-semibold text-accent-foreground hover:bg-accent-foreground/20 transition-colors"
          >
            <MessageCircle size={15} /> WhatsApp +254 724 724781
          </a>
        </div>
      </div>
    </section>
  );
}

export function DesignPage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="Interior design in Kenya"
        title={
          <>
            Spaces designed for
            <br />
            <em>Kenyan living.</em>
          </>
        }
        copy="Turnkey residential interior design and commercial office fit-outs in Kenya. Crafted through considered space planning, custom joinery, architectural gypsum ceilings, and ambient lighting."
        tone="image-slot-warm"
        image={images.tvWall}
        imageAlt="Finished Greenfield interior design feature wall with warm timber and stone in Kenya"
      />

      <section className="page-shell py-20 md:py-32">
        <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="The Greenfield Standard"
            title="Complete turnkey interior design & execution across Kenya."
          />
          <div className="space-y-6 text-sm leading-7 text-muted-foreground">
            <p>
              Interior design in Kenya requires more than aesthetic taste; it demands disciplined project management, reliable local material sourcing, and skilled artisans who take pride in millimeters.
            </p>
            <p>
              At Greenfield Sourcing, we manage every phase under one roof: 2D space planning, photorealistic 3D visualization, custom fluted paneling, bespoke media units, modular kitchens, luxury gypsum ceiling work, and the final deep handover clean.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book design consultation</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello, I want to discuss an interior design project in Kenya.">
                Inquire on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="bg-secondary/35 py-24 md:py-36">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Our Process"
            title="From initial concept to turnkey handover."
            copy="A structured 5-stage design journey that guarantees transparency, predictable timelines, and breathtaking results."
          />
          <div className="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
            {[
              {
                step: 'Site Consultation & Brief',
                desc: 'We visit your property in Nairobi, Sabaki, or across Kenya to measure, understand your lifestyle, and define your functional requirements.',
              },
              {
                step: '2D Planning & 3D Renderings',
                desc: 'Detailed architectural floor layouts, color palettes, and photorealistic 3D visualizations showing your exact finished interior.',
              },
              {
                step: 'Material Sourcing & Costing',
                desc: 'Transparent bill of quantities (BOQ) with itemized costs in KES. We source premium timbers, stone veneers, tiles, and fixtures.',
              },
              {
                step: 'Fabrication & On-Site Fit-Out',
                desc: 'Skilled carpentry, gypsum installation, LED lighting integration, and painting executed by vetted craftsmen under strict supervision.',
              },
              {
                step: 'Deep Handover Clean & Reveal',
                desc: 'Our signature advantage: our professional cleaning team executes a comprehensive builder’s cleanup so your space is spotless.',
              },
            ].map((s, i) => (
              <div className="flex gap-5 border-b border-border pb-7" key={s.step}>
                <span className="mono text-[11px] font-bold text-accent">0{i + 1}</span>
                <div>
                  <h3 className="display text-2xl md:text-3xl">{s.step}</h3>
                  <p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-24 md:py-36">
        <SectionHeading
          eyebrow="Specialized Design Offerings"
          title="Crafted for homes, apartments, and corporate workspaces in Kenya."
        />
        <div className="mt-12">
          <ServiceCards items={designServices} />
        </div>
      </section>

      <FaqAccordion items={interiorDesignFaqs} title="Interior Design in Kenya — FAQs" />

      <CTA />
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  copy,
  tone = '',
  image,
  imageAlt,
  imageLabel = 'Greenfield work',
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  tone?: string;
  image?: string;
  imageAlt?: string;
  imageLabel?: string;
}) {
  return (
    <section className="page-shell pb-20 pt-14 md:pb-32 md:pt-24">
      <div className="grid items-end gap-12 md:grid-cols-[1fr_.72fr]">
        <div className="reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-7 text-balance text-[4.2rem] leading-[.88] tracking-[-.05em] md:text-[7.5rem]">
            {title}
          </h1>
          <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">{copy}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Book Service</ButtonLink>
            <ButtonLink isWhatsApp waText={`Hello Greenfield Sourcing, I would like to inquire about ${eyebrow} in Kenya.`}>
              WhatsApp Us
            </ButtonLink>
          </div>
        </div>
        <VisualSlot
          tone={tone}
          label={imageLabel}
          src={image}
          alt={imageAlt ?? `${eyebrow} image from Greenfield Sourcing in Kenya`}
          className="aspect-[1.1/1] rounded-[1.75rem] reveal reveal-delay"
        />
      </div>
    </section>
  );
}

export function CleaningPage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="Interior cleaning Kenya"
        title={
          <>
            Care for the
            <br />
            <em>lived-in space.</em>
          </>
        }
        copy="Professional deep cleaning and sanitization services across Kenya. Specialized upholstery shampooing, wall care, carpet restoration, and post-construction cleanups."
        tone="image-slot-deep"
        image={images.sofaCleaning}
        imageAlt="Greenfield team providing professional sofa cleaning in Kenya"
      />

      <section className="page-shell pb-24 md:pb-36">
        <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Our approach"
            title="Thorough, respectful, detail-led."
            copy="We treat each home and workplace with total reverence. High-suction extraction machinery, eco-friendly fabric-safe detergents, and immaculate standards."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { title: 'High-Suction Extraction', desc: 'Deep dust and stain extraction that dries fast without leaving moisture rings.' },
              { title: 'Eco-Friendly & Hypoallergenic', desc: 'Biodegradable cleaning products safe for toddlers, pets, and sensitive fabrics.' },
              { title: 'Trained & Vetted Technicians', desc: 'Professional, uniformed staff dedicated to promptness, respect, and meticulousness.' },
              { title: 'Nationwide Mobile Teams', desc: 'Fully equipped mobile units serving Nairobi, Sabaki, Machakos, Kiambu, and all of Kenya.' },
            ].map((item) => (
              <div className="rounded-[1.25rem] border border-border bg-card p-6" key={item.title}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Check size={15} />
                </span>
                <h3 className="mt-8 display text-xl font-medium">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/35 py-24 md:py-36">
        <div className="page-shell">
          <SectionHeading eyebrow="Cleaning services" title="A clear answer for every interior surface." />
          <div className="mt-12">
            <ServiceCards items={cleaningServices} />
          </div>
        </div>
      </section>

      <section className="page-shell py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <BeforeAfter
            beforeSrc={images.sofaCleaning}
            afterSrc={images.sofaCleaningFinished}
            beforeAlt="Greenfield upholstery cleaning in progress in Kenya"
            afterAlt="Greenfield finished upholstery cleaning result in Kenya"
            beforeLabel="In progress"
            afterLabel="Spotless finish"
            note="Two real Greenfield service moments in Kenya — drag to compare"
          />
          <div>
            <SectionHeading
              eyebrow="Real Transformations"
              title="See the difference in texture and tone."
              copy="Real Greenfield cleaning results photographed on-site in Kenyan homes. Notice the restored fabric tone, lifted pile, and total removal of stains."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book sofa cleaning</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I want to book an interior cleaning service.">
                WhatsApp Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={cleaningFaqs} title="Professional Cleaning in Kenya — FAQs" />

      <CTA />
    </>
  );
}

export function CarpetPage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="Carpet cleaning Kenya"
        title={
          <>
            Underfoot,
            <br />
            <em>restored.</em>
          </>
        }
        copy="Professional residential and commercial carpet cleaning across Kenya. High-suction steam extraction that revitalizes colors and eliminates stubborn stains and odors."
        tone="image-slot-plum"
        image={images.carpetCleaning}
        imageAlt="Greenfield professional carpet cleaning in progress in Kenya"
      />

      <section className="page-shell py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-[.7fr_1.3fr]">
          <SectionHeading eyebrow="The service" title="Care that begins with the material." />
          <div className="max-w-xl space-y-6 text-sm leading-7 text-muted-foreground">
            <p>
              Carpets in Kenyan homes and offices bear the brunt of everyday dust, foot traffic, and spills. Our high-power extraction method cleans deep into the carpet pile, pulling out embedded grit that standard vacuuming cannot touch.
            </p>
            <p>
              Share your carpet size and fiber type with us, and we will dispatch a fully equipped technician anywhere in Nairobi, Sabaki, or nationwide Kenya.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">Request carpet quote</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I would like a quote for carpet cleaning.">
                WhatsApp Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground md:py-36">
        <div className="page-shell grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              light
              eyebrow="Greenfield work"
              title="Restored texture, fast drying."
              copy="From residential living room rugs to large commercial office floors, our industrial extraction technology ensures maximum cleanliness with minimal downtime."
            />
          </div>
          <BeforeAfter
            beforeSrc={images.carpetCleaning}
            afterSrc={images.commercialCarpet}
            beforeAlt="Greenfield residential carpet cleaning in progress in Kenya"
            afterAlt="Greenfield commercial carpet cleaning in progress in Kenya"
            beforeLabel="Home carpet"
            afterLabel="Commercial carpet"
            note="Two real Greenfield carpet transformations — drag to compare"
          />
        </div>
      </section>

      <section className="page-shell py-24 md:py-36">
        <SectionHeading eyebrow="Related care" title="More ways to care for your interior." />
        <div className="mt-12">
          <ServiceCards items={cleaningServices.filter((item) => item.title !== 'Deep Carpet & Rug Cleaning')} />
        </div>
      </section>

      <CTA />
    </>
  );
}

export function SofaPage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="Sofa cleaning Kenya"
        title={
          <>
            Soft surfaces,
            <br />
            <em>well cared for.</em>
          </>
        }
        copy="Professional sofa and upholstery cleaning for homes and offices nationwide across Kenya. On-site fabric shampooing, stain extraction, and leather conditioning."
        tone="image-slot-plum"
        image={images.sofaCleaning}
        imageAlt="Greenfield team providing professional sofa cleaning in Kenya"
      />

      <section className="page-shell py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-[.7fr_1.3fr]">
          <SectionHeading eyebrow="The service" title="Care for the pieces that anchor the room." />
          <div className="max-w-xl space-y-6 text-sm leading-7 text-muted-foreground">
            <p>
              Sofas are the heart of Kenyan living rooms: family gatherings, guests, and quiet moments. Our deep shampooing and extraction process safely lifts coffee stains, oil marks, pet dander, and dust mites from all types of upholstery.
            </p>
            <p>
              Tell us the number of seats and your location, and we will provide an instant fixed quote.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">Request sofa cleaning</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I need sofa cleaning for my couch in Kenya.">
                Inquire on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/35 py-24 md:py-36">
        <div className="page-shell grid gap-10 md:grid-cols-3">
          {[
            {
              title: 'Fabric & Leather Care',
              desc: 'Tailored chemical formulas designed for delicate velvet, linen, synthetics, and conditioned leather.',
            },
            {
              title: 'Detailed Seam Extraction',
              desc: 'Attention to seams, folds, piping, and back cushions where dust and allergens hide.',
            },
            {
              title: '3-5 Hour Rapid Drying',
              desc: 'Powerful water recovery motors ensure your couch is ready to lounge on by evening.',
            },
          ].map((item, index) => (
            <div key={item.title} className="border-t border-border pt-5">
              <span className="mono text-[10px] text-accent">0{index + 1}</span>
              <h2 className="display mt-7 text-2xl md:text-3xl">{item.title}</h2>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

export function HousePage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="House cleaning Kenya"
        title={
          <>
            A complete reset for
            <br />
            <em>your sanctuary.</em>
          </>
        }
        copy="Meticulous house cleaning for Kenyan homes. Move-in, move-out, post-tenancy resets, and routine residential deep cleaning."
        tone="image-slot-warm"
        image={images.loungeCleaning}
        imageAlt="Greenfield professional interior cleaning in a residential lounge in Kenya"
      />

      <section className="page-shell py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-[1.1fr_.9fr] md:items-center">
          <VisualSlot
            tone="image-slot"
            label="Greenfield work"
            src={images.wallCare}
            alt="Greenfield team member caring for an interior wall in Kenya"
            className="aspect-[1.2/1] rounded-[1.5rem]"
          />
          <div>
            <SectionHeading
              eyebrow="Thorough Housekeeping"
              title="Quietly thorough, never clinical."
              copy="From scrubbing kitchen range hoods and bathroom descaling to window tracks and architectural wall care, our team brings five-star hotel hygiene to your residence."
            />
            <div className="mt-8 space-y-4">
              {[
                'Full residential deep house cleaning',
                'Move-in & move-out sanitization resets',
                'Kitchen degreasing & appliance cleaning',
                'Bathroom limescale removal & disinfection',
                'Delicate architectural wall & ceiling care',
              ].map((item) => (
                <div className="flex items-center gap-3 text-sm" key={item}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Check size={13} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book house cleaning</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I would like to book a house cleaning in Kenya.">
                WhatsApp Booking
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export function ProjectsPage() {
  const [filter, setFilter] = useState('All work');
  const filters = ['All work', 'Interior Design', 'Cleaning', 'Before & After'];
  const filtered = filter === 'All work' ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <SEO />
      <section className="page-shell pb-16 pt-16 md:pb-24 md:pt-28">
        <p className="eyebrow">Projects & Portfolio in Kenya</p>
        <div className="mt-7 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h1 className="display text-[4.5rem] leading-[.85] tracking-[-.05em] md:text-[7.5rem]">
            The work
            <br />
            <em>in Kenya.</em>
          </h1>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">
            A visual showcase of Greenfield Sourcing interior design transformations, bespoke TV walls, and professional cleaning results across Kenya.
          </p>
        </div>
      </section>

      <section className="page-shell pb-24 md:pb-36">
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2">
          {filters.map((item) => (
            <button
              type="button"
              data-testid={`button-filter-${item.toLowerCase().replace(/\s+/g, '-')}`}
              key={item}
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-[11px] font-medium transition-colors ${
                filter === item
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:bg-muted text-muted-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length ? (
          <div className="grid gap-6 md:grid-cols-12">
            {filtered.map((project) => (
              <article
                key={project.id}
                data-testid={`card-project-${project.id}`}
                className={`${
                  project.size === 'featured'
                    ? 'md:col-span-7'
                    : project.size === 'tall'
                    ? 'md:col-span-5'
                    : project.size === 'wide'
                    ? 'md:col-span-7'
                    : 'md:col-span-5'
                } group rounded-[1.5rem] border border-border bg-card p-3 transition-all hover:shadow-lg`}
              >
                <VisualSlot
                  tone={project.tone}
                  label={project.imageLabel}
                  src={project.image}
                  alt={`${project.title} — Greenfield ${project.category.toLowerCase()} project in Kenya`}
                  className={`rounded-[1.25rem] ${
                    project.size === 'featured'
                      ? 'aspect-[1.25/1]'
                      : project.size === 'tall'
                      ? 'aspect-[.9/1]'
                      : project.size === 'wide'
                      ? 'aspect-[1.8/1]'
                      : 'aspect-[1.2/1]'
                  }`}
                />
                <div className="flex items-start justify-between gap-5 p-4">
                  <div>
                    <p className="mono text-[9px] uppercase tracking-wider text-accent">{project.category}</p>
                    <h2 className="display mt-2 text-2xl md:text-3xl">{project.title}</h2>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{project.description}</p>
                  </div>
                  <a
                    href={getWhatsAppLink(`Hello Greenfield Sourcing, I love your project "${project.title}" and want something similar for my space.`)}
                    target="_blank"
                    rel="noreferrer"
                    title="Inquire about this project on WhatsApp"
                    className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-border py-24 text-center">
            <Sparkles className="mx-auto text-accent" />
            <p className="display mt-4 text-3xl">More work is on its way.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try another filter or return to all work.</p>
          </div>
        )}
      </section>

      <CTA />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <SEO />
      <PageHero
        eyebrow="About Greenfield Sourcing"
        title={
          <>
            Designing the
            <br />
            <em>feeling of home.</em>
          </>
        }
        copy="Greenfield Sourcing is a Kenyan studio uniting two essential disciplines: architectural interior design and professional interior cleaning."
        tone="image-slot"
        image={images.interiorInstallation}
        imageAlt="Greenfield interior installation work in a contemporary room in Kenya"
      />

      <section className="page-shell py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-[.7fr_1.3fr]">
          <SectionHeading eyebrow="Our philosophy" title="Beautiful spaces are not precious. They are lived in and cared for." />
          <div className="space-y-6 text-sm leading-7 text-muted-foreground">
            <p>
              There is an essential harmony between creating a room and maintaining it. Good design asks us to envision how light, proportion, and texture elevate everyday life; professional care ensures that those spaces endure through time.
            </p>
            <p>
              Greenfield Sourcing was founded in Sabaki, Kenya to resolve the gap between interior decorators who walk away after installation and generic cleaners who don’t understand sensitive architectural finishes.
            </p>
            <p>
              From custom TV feature walls with sintered stone and fluted slats to specialized deep sofa and carpet extraction, our team brings precision, punctuality, and pride to every square meter.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <ButtonLink href="/contact">Talk to our studio</ButtonLink>
              <ButtonLink isWhatsApp waText="Hello Greenfield Sourcing, I'd like to chat about your background and services.">
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/35 py-24 md:py-36">
        <div className="page-shell grid gap-14 md:grid-cols-2 md:items-center">
          <VisualSlot
            tone="image-slot-deep"
            label="Greenfield work"
            src={images.technician}
            alt="Greenfield technician working on a detailed interior installation in Kenya"
            className="aspect-[1.1/1] rounded-[1.5rem]"
          />
          <div>
            <SectionHeading
              eyebrow="A Calm Standard"
              title="Useful, observant, exact."
              copy="A premium experience is felt in what does not need to be explained: clear communication, itemized transparent quotes, respect for your property, and finishes that stand the test of time."
            />
            <div className="mt-8">
              <ButtonLink href="/contact">Talk to Greenfield</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Interior design');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSent(true);

    // Prepare direct WhatsApp message
    const formattedMsg = `Hello Greenfield Sourcing,\n\n*Name:* ${name}\n*Email:* ${email}\n*Service:* ${service}\n*Preferred Timing:* ${date || 'Flexible'} (${time || 'Anytime'})\n*Details:* ${message}\n\nSent from greenfieldsourcing.co.ke`;
    const waUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(formattedMsg)}`;

    // Open WhatsApp in new tab so lead is immediately received
    window.open(waUrl, '_blank');
  };

  return (
    <>
      <SEO />
      <section className="page-shell pb-20 pt-16 md:pb-32 md:pt-28">
        <div className="grid gap-14 md:grid-cols-[1fr_.75fr]">
          <div>
            <p className="eyebrow">Contact / Next step in Kenya</p>
            <h1 className="display mt-7 max-w-3xl text-[4.5rem] leading-[.86] tracking-[-.05em] md:text-[7.5rem]">
              Let's make
              <br />
              <em>room.</em>
            </h1>
            <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">
              Tell us a little about your space, your location in Kenya, and what you would like your interior to become.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-border bg-card p-6 md:p-8 shadow-sm">
            <p className="mono text-[9px] uppercase tracking-wider text-muted-foreground">Direct lines</p>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href={business.phoneHref}
                data-testid="link-contact-phone"
                className="flex items-center gap-3 font-medium hover:text-accent"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-muted">
                  <Phone size={15} />
                </span>
                Call: {business.phoneDisplay}
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                data-testid="link-contact-whatsapp"
                className="flex items-center gap-3 font-medium text-[#25D366] hover:opacity-80"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366]/10">
                  <MessageCircle size={16} />
                </span>
                WhatsApp: {business.phoneDisplay}
              </a>
              <div className="pt-3 border-t border-border text-xs text-muted-foreground leading-5">
                <p className="font-semibold text-foreground">Office Location:</p>
                <p>{business.location} (Athi River / Nairobi Metropolitan)</p>
                <p className="mt-1">Operating nationwide across Kenya</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">Mon – Sat: 8:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="page-shell grid gap-14 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <SectionHeading
              light
              eyebrow="Inquiry form"
              title={sent ? 'Inquiry forwarded.' : 'A few good details.'}
              copy={
                sent
                  ? 'Your message has been formatted and opened directly in WhatsApp for immediate response.'
                  : 'Submit your inquiry below. It connects directly to our customer support team for an instant response and quote.'
              }
            />
          </div>
          <form className="space-y-6" onSubmit={handleSubmit} data-testid="form-contact">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Your name *</span>
                <input
                  required
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Grace Wanjiku"
                  data-testid="input-contact-name"
                  className="mt-2 w-full border-b border-primary-foreground/25 bg-transparent px-0 py-3 text-sm placeholder:text-primary-foreground/35 focus:border-accent focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Email address *</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  data-testid="input-contact-email"
                  className="mt-2 w-full border-b border-primary-foreground/25 bg-transparent px-0 py-3 text-sm placeholder:text-primary-foreground/35 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Service of interest *</span>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                data-testid="select-contact-service"
                className="mt-2 w-full border-b border-primary-foreground/25 bg-primary py-3 text-sm text-primary-foreground focus:border-accent focus:outline-none"
              >
                <option value="Interior design in Kenya">Interior design (Residential / Commercial)</option>
                <option value="Gypsum ceiling & lighting">Gypsum ceilings & ambient lighting</option>
                <option value="Custom TV feature wall">Custom architectural TV feature wall</option>
                <option value="Professional sofa cleaning">Professional sofa & couch cleaning</option>
                <option value="Deep carpet cleaning">Deep carpet & rug shampooing</option>
                <option value="House deep cleaning">Complete house deep cleaning</option>
                <option value="Post-construction cleaning">Post-construction / move-in cleaning</option>
                <option value="Other customized project">Other custom inquiry</option>
              </select>
            </label>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Preferred date</span>
                <input
                  type="date"
                  name="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  data-testid="input-contact-date"
                  className="mt-2 w-full border-b border-primary-foreground/25 bg-transparent px-0 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Preferred time or location</span>
                <input
                  type="text"
                  name="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. Nairobi, Kilimani (Morning)"
                  data-testid="input-contact-time"
                  className="mt-2 w-full border-b border-primary-foreground/25 bg-transparent px-0 py-3 text-sm placeholder:text-primary-foreground/35 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="mono text-[10px] uppercase tracking-wider text-primary-foreground/60">Project details *</span>
              <textarea
                required
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Tell us about the room, square meters, or specific styling/cleaning requirements..."
                data-testid="textarea-contact-message"
                className="mt-2 w-full resize-none border-b border-primary-foreground/25 bg-transparent px-0 py-3 text-sm placeholder:text-primary-foreground/35 focus:border-accent focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                data-testid="button-submit-contact"
                className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-[11px] font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                Send & Connect on WhatsApp <ArrowUpRight size={15} />
              </button>
              <a
                href={`tel:${business.phoneDisplay}`}
                className="inline-flex items-center gap-2 text-xs text-primary-foreground/75 hover:text-white"
              >
                <Phone size={13} /> Or call us directly at {business.phoneDisplay}
              </a>
            </div>

            {sent && (
              <p role="status" data-testid="status-contact-sent" className="text-sm text-accent">
                Thank you! Your inquiry was opened in WhatsApp. We will reply promptly.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
