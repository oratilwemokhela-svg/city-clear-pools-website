import { useState, type FormEvent } from 'react'

const address = 'Ext 7B, Phokojwe Crescent, Orange Farm, 1841'
const phone = '083 975 1867'
const tel = 'tel:+27839751867'
const whatsapp = 'https://wa.me/27839751867'
const mapQuery = encodeURIComponent(`${address}, South Africa`)
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`
const nav = [
  ['Pool Services', '#services'],
  ['Why City Clear', '#about'],
  ['Reviews', '#reviews'],
  ['Service Area', '#area'],
  ['Get a Quote', '#quote'],
]

const paths = {
  waves: 'M2 6c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.5 2.1L8 10a14 14 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5l3 .6a2 2 0 0 1 1.7 2Z',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  diagonal: 'M6 18 18 6M8 6h10v10',
  star: 'm12 2 3 6.1 6.7 1-4.9 4.8 1.2 6.7-6-3.2-6 3.2 1.2-6.7-4.9-4.8 6.7-1L12 2Z',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  pump: 'M4 20h16M8 20v-3m8 3v-3M4 8H2v7h2m16-6h2v5h-2M9 5h7v3H9zM4 11a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z',
  filter: 'M3 4h18l-7 8v6l-4 2v-8L3 4Zm4 4h10',
  droplet: 'M12 2c3 5 7 8.5 7 13a7 7 0 0 1-14 0c0-4.5 4-8 7-13Zm-3 14a3 3 0 0 0 3 3',
  house: 'm2 11 10-8 10 8M5 10v10h14V10m-9 10v-6h4v6',
  check: 'm5 12 4 4L19 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  message: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a8.5 8.5 0 1 1 16.1-4ZM8 12h8',
} as const

type IconName = keyof typeof paths

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-pool px-5 py-3 text-sm font-extrabold text-[#04192b] transition hover:bg-[#65d4ff]'
const title = 'font-display text-[2rem] leading-[1.12] font-extrabold tracking-[-.045em] text-navy sm:text-[2.65rem]'

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#top" className="inline-flex min-h-11 w-fit items-center gap-3" aria-label="City Clear Pools home">
      <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-[10px] bg-navy ring-1 ring-inset ring-white/20">
        <span className="font-display text-[14px] leading-none font-extrabold tracking-tight text-white">CCP</span>
        <Icon name="waves" className="mt-[2px] h-3 w-6 text-[#59d5ff]" />
      </span>
      <span className="grid gap-0.5">
        <span className={`font-display text-[15px] leading-tight font-extrabold tracking-[.035em] ${footer ? 'text-white' : 'text-navy'}`}>CITY CLEAR POOLS</span>
        <span className={`hidden text-sm leading-tight min-[395px]:block ${footer ? 'text-slate-200' : 'text-muted'}`}>Johannesburg South · Open Till 9 PM</span>
      </span>
    </a>
  )
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`inline-flex items-center gap-2.5 text-sm font-extrabold tracking-[.13em] uppercase ${light ? 'text-[#8ae1ff]' : 'text-[#006b9a]'}`}><span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />{children}</p>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="bg-navy text-white">
        <div className={`${shell} flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-sm`}>
          <span className="flex items-center gap-2"><Icon name="pin" className="size-4 text-[#6ddaff]" /><span>Orange Farm, Johannesburg South</span></span>
          <div className="flex flex-wrap items-center gap-x-6">
            <span className="hidden items-center gap-2 md:flex"><Icon name="clock" className="size-4 text-[#6ddaff]" />Open Daily · Closes 9:00 PM</span>
            <a href={tel} className="hidden min-h-11 items-center gap-2 font-semibold hover:underline sm:inline-flex"><Icon name="phone" className="size-4 text-[#6ddaff]" />{phone}</a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-[0_3px_12px_#0b254508]" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          document.getElementById('menu-toggle')?.focus()
        }
      }}>
        <div className={`${shell} flex min-h-[76px] items-center justify-between gap-4`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
            {nav.map(([label, link]) => <a key={link} href={link} className="inline-flex min-h-11 items-center text-sm font-semibold text-navy hover:underline">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#quote" className={`${primary} hidden min-[590px]:inline-flex`}>Request a Quote <Icon name="diagonal" className="size-4" /></a>
            <button id="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center rounded-lg bg-mist text-navy xl:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
          </div>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="border-t border-slate-200 bg-white px-5 py-2 xl:hidden">
          {nav.map(([label, link]) => <a key={link} href={link} onClick={() => { setOpen(false); requestAnimationFrame(() => document.querySelector<HTMLElement>(link)?.focus({ preventScroll: true })) }} className="flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-navy hover:bg-mist">{label}</a>)}
        </nav>
      </header>
    </>
  )
}

function PoolPhoto({ hero = false }: { hero?: boolean }) {
  const [failed, setFailed] = useState(false)
  const alt = 'Sparkling turquoise pool beside a landscaped residential patio'
  if (failed) return <div role={hero ? undefined : 'img'} aria-label={hero ? undefined : alt} className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_bottom_right,#0ea5e9,#0b2545_80%)] text-white">{!hero && <Icon name="waves" className="size-24" />}</div>
  return <img src={hero ? '/images/pool-hero.webp' : '/images/pool-about.webp'} alt={hero ? '' : alt} fetchPriority={hero ? 'high' : undefined} loading={hero ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`absolute inset-0 size-full object-cover ${hero ? 'object-[62%_52%]' : 'object-center'}`} />
}

const trust: Array<[IconName, string, string]> = [
  ['star', '4.8 ★ Google Rated', 'Based on 20 verified client reviews'],
  ['bolt', 'Fast Response Till 9 PM', 'Same-day quotes & quick callouts'],
  ['shield', 'Best Prices & Quality', 'Honest advice & guaranteed pool work'],
]

function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-heading">
        <PoolPhoto hero />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,23,46,.98)_0%,rgba(5,23,46,.91)_29%,rgba(5,23,46,.67)_54%,rgba(5,23,46,.12)_100%)]" />
        <div className="absolute inset-0 bg-[#061b34]/35 sm:bg-transparent" />
        <div className={`${shell} relative pt-[72px] pb-[108px] sm:pt-[85px] sm:pb-[120px] lg:pt-[86px] lg:pb-[136px]`}>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#71dcff]/55 bg-[#0b2545]/85 px-3.5 py-2 text-sm font-bold leading-snug tracking-[.055em] text-[#a4eaff]"><Icon name="star" className="size-4 fill-[#fbbf24] text-[#fbbf24]" /> 4.8 GOOGLE RATED <span aria-hidden="true">·</span> OPEN DAILY UNTIL 9:00 PM</p>
          <h1 id="hero-heading" className="mt-6 max-w-[800px] font-display text-[clamp(2.6rem,5.25vw,4.65rem)] leading-[1.04] font-extrabold tracking-[-.058em]">Crystal-Clear Pools <br className="hidden sm:block" />&amp; Fast Pump Repairs <br className="hidden sm:block" /><span className="text-[#62d6ff]">Across Joburg South.</span></h1>
          <p className="mt-6 max-w-[546px] text-base leading-relaxed text-[#edf7ff] sm:text-[18px]">Led by Victor and a dedicated technical team—delivering fast communication, honest advice, and affordable pool repairs and property maintenance.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className={`${primary} min-h-[54px] px-6`}>Get a Free Quote <Icon name="arrow" className="size-4" /></a>
            <a href={tel} className="inline-flex min-h-[54px] items-center gap-2.5 rounded-lg border border-white/80 bg-[#081e39]/80 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy"><Icon name="phone" className="size-4" /> Call / WhatsApp {phone}</a>
          </div>
        </div>
      </section>
      <div className={`${shell} relative z-10 -mt-12`}>
        <div className="grid divide-y divide-slate-200 rounded-2xl border border-[#e0edf5] bg-white shadow-[0_16px_40px_-17px_#0b25454d] md:grid-cols-3 md:divide-x md:divide-y-0">
          {trust.map(([icon, label, description]) => (
            <div key={label} className="flex items-center gap-4 px-5 py-5 lg:px-7 lg:py-6">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e9f7ff] text-[#006b9a]"><Icon name={icon} className="size-6" /></div>
              <div><p className="font-display text-base font-extrabold text-navy">{label}</p><p className="mt-1 text-sm text-muted">{description}</p></div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

const services: Array<{ icon: IconName; title: string; option: string; description: string }> = [
  { icon: 'pump', title: 'Pool Pump & Motor Repairs', option: 'Pool Pump / Motor Repair', description: 'Rapid fault-finding, pump replacements, seals, and circulation fixes.' },
  { icon: 'filter', title: 'Filter & Sand Changes', option: 'Filter / Leak Repair', description: 'Multiport valve repairs, filter sand replacements, and leak detection.' },
  { icon: 'droplet', title: 'Green Pool Recovery & Cleaning', option: 'Green Pool Clean-Up', description: 'Deep chemical balancing, algae treatment, and regular pool care.' },
  { icon: 'house', title: 'General Property Maintenance', option: 'Property Maintenance', description: 'Reliable residential upkeep, plumbing fixes, and exterior maintenance.' },
]

function Services({ choose }: { choose: (service: string) => void }) {
  return (
    <section id="services" tabIndex={-1} className={`${shell} scroll-mt-24 py-16 sm:py-22`}>
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Our services</Eyebrow>
        <h2 className={`${title} mt-3`}>Pool Repairs &amp; Property Maintenance</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">From a broken pump to a green pool, Victor and his team will get things working again.</p>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {services.map((service) => (
          <article key={service.option} className="flex flex-col rounded-2xl border border-[#dce9f2] bg-white p-6 shadow-[0_8px_25px_-20px_#0b25454d] transition hover:border-pool">
            <div className="grid size-12 place-items-center rounded-xl bg-[#e9f7ff] text-[#006b9a]"><Icon name={service.icon} className="size-6" /></div>
            <h3 className="mt-5 font-display text-[19px] leading-snug font-extrabold tracking-tight text-navy">{service.title}</h3>
            <p className="mt-3 mb-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
            <a href="#quote" onClick={() => choose(service.option)} aria-label={`Get a quote for ${service.title}`} className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-[#006b9a] hover:underline">Get a quote <Icon name="arrow" className="size-4" /></a>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} className="scroll-mt-24 bg-mist py-16 sm:py-22">
      <div className={`${shell} grid items-center gap-10 md:grid-cols-2 lg:gap-16`}>
        <div className="relative min-h-[290px] sm:min-h-[405px]">
          <div className="absolute inset-0 overflow-hidden rounded-3xl bg-navy"><PoolPhoto /></div>
          <div className="absolute -bottom-4 right-3 flex max-w-[calc(100%-24px)] items-center gap-3 rounded-xl border border-[#e2eef4] bg-white p-3 shadow-lg sm:right-5 sm:px-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e9f7ff] text-[#006b9a]"><Icon name="shield" /></span>
            <div><p className="text-sm font-medium text-muted">Direct Service by</p><p className="font-display font-extrabold text-navy">Victor &amp; Team</p></div>
          </div>
        </div>
        <div>
          <Eyebrow>Why City Clear Pools</Eyebrow>
          <h2 className={`${title} mt-3`}>Fast Communication, Honest Advice &amp; Unbeatable Value</h2>
          <p className="mt-5 leading-relaxed text-muted">Speak directly with Victor and get practical advice, clear pricing, and a team that stands behind its work. Open daily until 9:00 PM, so you can get in touch when it suits you.</p>
          <ul className="mt-5 grid gap-2 text-sm font-semibold text-navy">
            {['Personal service from a local team', 'Clear quotes before work begins', 'Evening availability for busy homeowners'].map((item) => <li key={item} className="flex items-center gap-2"><Icon name="check" className="size-4 text-[#006b9a]" />{item}</li>)}
          </ul>
          <dl className="mt-7 grid grid-cols-3 gap-2 border-t border-[#d6e5ef] pt-5">
            {[['4.8★', 'Google Rating'], ['9:00 PM', 'Late Closing'], ['100%', 'Client Satisfaction']].map(([value, label]) => <div key={label} className="flex flex-col gap-1"><dt className="order-2 text-sm text-muted">{label}</dt><dd className="font-display text-[clamp(1.35rem,3vw,1.9rem)] leading-tight font-extrabold tracking-tight text-navy">{value}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

const reviews = [
  ['Martin Maritz', 'Victor and his team came in at a good price and an even better service. Will definitely recommend them! Thanks Vic!'],
  ['Jack Edwards', 'Victor was great, his communication was fast and his service great. He sorted out my broken pool pump super quick and now my pool is working again.'],
  ['Wendell Crawford', 'Awesome service thanks 🙏🏽'],
]

function Stars() {
  return <span className="inline-flex items-center gap-0.5" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="star" className="size-4 fill-[#e8a411] text-[#a66600]" />)}</span>
}

function ReviewsAndArea() {
  return (
    <div className={`${shell} grid gap-12 py-16 sm:py-22 lg:grid-cols-2 lg:gap-14`}>
      <section id="reviews" tabIndex={-1} className="min-w-0 scroll-mt-24">
        <Eyebrow>Client reviews</Eyebrow>
        <h2 className={`${title} mt-3`}>What Our Clients Say</h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-[#dce9f2] bg-mist px-4 py-3.5">
          <strong className="font-display text-3xl text-navy" aria-label="4.8 out of 5">4.8</strong>
          <div><Stars /><p className="text-sm text-muted">Google Rating · 20 reviews</p></div>
        </div>
        <div className="mt-3 grid gap-3">
          {reviews.map(([name, quote]) => <figure key={name} className="rounded-xl border border-[#dce9f2] bg-white p-4">
            <blockquote className="text-sm leading-relaxed text-muted">“{quote}”</blockquote>
            <figcaption className="mt-3 flex items-center gap-2.5 text-sm font-bold text-navy"><span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e9f7ff] text-[#006b9a]">{name.split(' ').map((word) => word[0]).join('')}</span>{name}</figcaption>
          </figure>)}
        </div>
      </section>
      <section id="area" tabIndex={-1} className="min-w-0 scroll-mt-24">
        <Eyebrow>Service area</Eyebrow>
        <h2 className={`${title} mt-3`}>Local to Joburg South</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#dce9f2] bg-white shadow-[0_8px_25px_-20px_#0b254566]">
          <iframe title="Map of City Clear Pools in Orange Farm" className="block h-[300px] w-full border-0 bg-mist sm:h-[330px]" src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          <div className="grid gap-2.5 p-5">
            <p className="flex items-start gap-2.5 text-sm text-muted"><Icon name="pin" className="size-5 text-[#006b9a]" /><span>{address}, South Africa</span></p>
            <p className="flex items-center gap-2.5 text-sm text-muted"><Icon name="clock" className="size-5 text-[#006b9a]" />Open daily · Closes 9:00 PM</p>
            <div className="flex flex-wrap items-center gap-x-5">
              <a href={tel} className="inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-navy hover:underline"><Icon name="phone" className="size-5 text-[#006b9a]" />{phone}</a>
              <a href={directions} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#006b9a] hover:underline">Get directions <Icon name="diagonal" className="size-4" /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const field = 'min-h-12 w-full rounded-lg border border-[#9daebc] bg-white px-3 text-base text-ink placeholder:text-muted focus:border-[#006b9a] focus:outline-[#006b9a]'

function Quote({ service, choose }: { service: string; choose: (service: string) => void }) {
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = [
      'Hi Victor, I’d like a free quote from City Clear Pools.',
      `Name: ${fields.get('name')}`,
      `Phone / WhatsApp: ${fields.get('phone')}`,
      `Suburb / Area: ${fields.get('area')}`,
      `Service: ${fields.get('service')}`,
      `Issue details: ${fields.get('details')}`,
    ].join('\n')
    window.location.href = `${whatsapp}?text=${encodeURIComponent(message)}`
  }
  return (
    <section id="quote" tabIndex={-1} className="scroll-mt-24 bg-[#eaf6fd] py-16 sm:py-20">
      <div className={`${shell} grid items-center gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <div>
          <Eyebrow>Get a free quote</Eyebrow>
          <h2 className={`${title} mt-3 max-w-md`}>Let’s Get Your Pool Back in Shape.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">Tell Victor what needs fixing. The form opens WhatsApp with your details ready to send.</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-lg border border-[#8bb9d1] bg-white px-4 py-2 text-sm font-extrabold text-navy transition hover:bg-mist"><Icon name="message" className="size-5 text-[#006b9a]" /> WhatsApp Victor</a>
        </div>
        <form onSubmit={send} className="grid gap-4 rounded-2xl border border-[#d5e8f3] bg-white p-5 shadow-[0_14px_30px_-18px_#0b254540] sm:grid-cols-2 sm:p-7">
          <label className="grid gap-1.5 text-sm font-bold text-navy">Full Name<input required name="name" autoComplete="name" placeholder="e.g. Sam Mokoena" className={field} /></label>
          <label className="grid gap-1.5 text-sm font-bold text-navy">Phone / WhatsApp<input required name="phone" type="tel" pattern={String.raw`\+?[0-9][0-9 ]{6,18}`} title="Enter a phone number using digits, spaces and an optional leading plus." autoComplete="tel" placeholder="e.g. 083 123 4567" className={field} /></label>
          <label className="grid gap-1.5 text-sm font-bold text-navy">Suburb / Area<input required name="area" autoComplete="address-level2" placeholder="e.g. Orange Farm" className={field} /></label>
          <label className="grid gap-1.5 text-sm font-bold text-navy">Service Needed<select required name="service" value={service} onChange={(event) => choose(event.target.value)} className={`${field} pr-7`}><option value="" disabled>Select a service</option>{services.map(({ option }) => <option key={option}>{option}</option>)}</select></label>
          <label className="grid gap-1.5 text-sm font-bold text-navy sm:col-span-2">Issue Details<textarea required name="details" rows={3} placeholder="What can we help you with?" className={`${field} resize-y py-2.5`} /></label>
          <button type="submit" className={`${primary} w-full cursor-pointer sm:col-span-2`}>Send Quote Request <Icon name="arrow" className="size-4" /></button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className={`${shell} grid gap-9 py-11 md:grid-cols-[1.1fr_.8fr_1fr]`}>
        <div><Brand footer /><p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-200">Swimming pool repairs and property maintenance in Orange Farm and greater Johannesburg South.</p></div>
        <div><h2 className="font-display font-extrabold">Quick Links</h2><nav aria-label="Footer navigation" className="mt-1 grid grid-cols-2 gap-x-2">{nav.map(([label, link]) => <a key={label} href={link} className="flex min-h-11 items-center text-sm text-slate-200 hover:text-white hover:underline">{label}</a>)}</nav></div>
        <div><h2 className="font-display font-extrabold">Contact Victor &amp; Team</h2><address className="mt-1 grid text-sm text-slate-200 not-italic">
          <a href={directions} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 hover:underline"><Icon name="pin" className="size-4 text-[#6ddaff]" />{address}</a>
          <a href={tel} className="flex min-h-11 w-fit items-center gap-2 hover:underline"><Icon name="phone" className="size-4 text-[#6ddaff]" />{phone}</a>
          <span className="flex min-h-11 items-center gap-2"><Icon name="clock" className="size-4 text-[#6ddaff]" />Open Daily till 9:00 PM</span>
        </address></div>
      </div>
      <div className="border-t border-white/20"><p className={`${shell} py-5 text-sm text-slate-200`}>© {new Date().getFullYear()} City Clear Pools. All rights reserved.</p></div>
    </footer>
  )
}

export default function App() {
  const [service, setService] = useState('')
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:font-bold focus:text-navy">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services choose={setService} />
        <About />
        <ReviewsAndArea />
        <Quote service={service} choose={setService} />
      </main>
      <Footer />
    </div>
  )
}
