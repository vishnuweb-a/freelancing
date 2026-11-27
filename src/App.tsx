import { useRef, useState } from 'react'
import { Layers3, Sprout, Trees } from 'lucide-react'
import { ArrowDown } from './components/animate-ui/icons/arrow-down'
import { ArrowRight } from './components/animate-ui/icons/arrow-right'
import { ArrowUp } from './components/animate-ui/icons/arrow-up'
import { ArrowUpRight } from './components/animate-ui/icons/arrow-up-right'
import { Menu } from './components/animate-ui/icons/menu'
import { Phone } from './components/animate-ui/icons/phone'
import { IconTrigger } from './components/IconTrigger'
import { biochar, company, navigation, topics } from './content'
import { Button } from './components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from './components/ui/sheet'
import { IntroOverlay } from './components/IntroOverlay'
import { usePageMotion, useServicesSequence } from './motion'

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`

function Brand() {
  return <a className="brand" href="#top" aria-label={`${company.name} home`}>
    <span className="brand-mark"><Sprout size={24} strokeWidth={1.65} /></span>
    <span>2dot0 <span className="brand-sub">Farms</span></span>
  </a>
}

function CallUs({ closeMenu = false }: { closeMenu?: boolean }) {
  const link = <IconTrigger speed={1} animation="nudge"><Button asChild><a href={company.phoneHref} aria-label={`Call ${company.name} on ${company.phone}`}>Call us <Phone size={17} aria-hidden /></a></Button></IconTrigger>
  return closeMenu ? <SheetClose asChild>{link}</SheetClose> : link
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuTarget = useRef<HTMLElement | null>(null)
  return <header className="shell header" id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Brand />
    <nav className="desktop-nav" aria-label="Main navigation">
      {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
    </nav>
    <div className="desktop-book"><CallUs /></div>
    <div className="mobile-nav">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild><button type="button" className="menu-toggle" aria-label="Open navigation"><Menu size={23} animate={menuOpen} speed={1.5} aria-hidden /></button></SheetTrigger>
        <SheetContent aria-describedby={undefined} onCloseAutoFocus={event => {
          // Radix would refocus the menu button and scroll back to the header; land on the chosen section instead.
          const target = menuTarget.current
          if (!target) return
          menuTarget.current = null
          event.preventDefault()
          target.scrollIntoView()
          target.focus({ preventScroll: true })
        }}>
          <nav aria-label="Mobile navigation">
            {navigation.map(link => <IconTrigger key={link.href}><SheetClose asChild><a href={link.href} onClick={() => {
              menuTarget.current = document.getElementById(link.href.slice(1))
            }}>{link.label}<ArrowUpRight size={20} aria-hidden /></a></SheetClose></IconTrigger>)}
          </nav>
          <CallUs closeMenu />
        </SheetContent>
      </Sheet>
    </div>
  </header>
}

const quickIcons: Record<string, typeof Trees> = { 'carbon-sequestration': Trees, 'biochar-topic': Layers3 }

function Hero() {
  const motion = usePageMotion(true)
  return <section className="hero" ref={motion} aria-labelledby="hero-title">
    <div className="hero-landscape">
      <picture data-drift>
        <source media="(max-width: 700px)" srcSet={asset('hero-mobile')} />
        {/* Illustrative landscape, not a 2dot0 Farms location. */}
        <img src={asset('hero')} alt="Illustrative view of mist over forested hills and cultivated slopes" width="1536" height="1024" fetchPriority="high" />
      </picture>
    </div>
    <div className="hero-copy">
      <p className="eyebrow hero-label" data-enter><span /> Soil health · Carbon removal · Biochar</p>
      <h1 id="hero-title" data-enter>Soil Health and <em>Carbon Sequestration</em></h1>
      <p className="hero-description" data-enter>{company.goal}</p>
      <div className="actions" data-enter>
        <IconTrigger speed={2.5} animation="default-loop"><Button asChild><a href="#biochar">Explore Biochar <ArrowDown size={17} aria-hidden /></a></Button></IconTrigger>
        <IconTrigger speed={1} animation="nudge"><Button asChild variant="outline"><a href={company.phoneHref} aria-label={`Call ${company.name} on ${company.phone}`}>Call us <Phone size={17} aria-hidden /></a></Button></IconTrigger>
      </div>
    </div>
    <div className="hero-links">
      {topics.slice(1).map(({ id, title, kicker }) => {
        const Icon = quickIcons[id]
        return <IconTrigger key={id}><a data-enter data-hover className="quick-link" href={`#${id}`}>
          <span className="quick-icon"><Icon size={20} strokeWidth={1.65} /></span>
          <span><small>{kicker}</small><strong>{title}</strong></span>
          <ArrowUpRight size={17} aria-hidden />
        </a></IconTrigger>
      })}
    </div>
  </section>
}

function Topics() {
  const motion = usePageMotion()
  const sequence = useServicesSequence()
  return <section id="topics" aria-labelledby="topics-title" tabIndex={-1} className="section services" ref={motion}>
    <div className="services-pin" ref={sequence}>
      <div className="services-intro" data-reveal>
        <p className="eyebrow"><span /> What matters</p>
        <h2 id="topics-title">Soil health and planet health.</h2>
        <p>Healthy soils determine our health. Carbon removal determines our survival. Biochar helps both happen faster.</p>
        <IconTrigger><a className="text-link" href="#biochar">Explore Biochar <ArrowRight size={17} aria-hidden /></a></IconTrigger>
      </div>
      <div className="offering-grid" data-sequence>
        {topics.map(item => <IconTrigger key={item.id}><a id={item.id} className="offering" data-hover data-reveal-item href={item.href}>
          <div className="offering-media" data-parallax><img src={asset(item.image)} alt={item.alt} width="512" height="690" loading="lazy" /></div>
          <div className="offering-content">
            <p>{item.kicker}</p>
            <h3>{item.title}</h3>
            <div>{item.description}</div>
          </div>
          <span className="round-arrow"><ArrowUpRight size={19} aria-hidden /></span>
        </a></IconTrigger>)}
      </div>
    </div>
  </section>
}

function Biochar() {
  const motion = usePageMotion()
  return <section className="section" id="biochar" aria-labelledby="biochar-title" tabIndex={-1} ref={motion}>
    <div className="project biochar" data-reveal>
      <div className="project-copy">
        <p className="eyebrow"><span /> Biochar</p>
        <h2 id="biochar-title">{biochar.title}</h2>
        <p>{biochar.intro}</p>
      </div>
      <ol className="biochar-steps">
        {biochar.steps.map(step => <li key={step.id} id={step.id} tabIndex={-1} data-reveal-item>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

function Reasons() {
  const motion = usePageMotion()
  return <section className="section" id="why-biochar" aria-labelledby="why-title" tabIndex={-1} ref={motion}>
    <div data-reveal>
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> Why act now</p>
          <h2 id="why-title">Act fast, big and bold.</h2>
        </div>
      </div>
      <div className="article-grid">
        {biochar.reasons.map(reason => <article key={reason.id} id={reason.id} tabIndex={-1} className="article reason" data-reveal-item>
          <div className="article-copy">
            <h3>{reason.title}</h3>
            <p>{reason.text}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Contact() {
  const motion = usePageMotion()
  return <section className="section" id="contact" aria-labelledby="contact-title" tabIndex={-1} ref={motion}>
    <div className="contact" data-reveal>
      <div>
        <p className="eyebrow"><span /> Enquiries</p>
        <h2 id="contact-title">{biochar.cta}</h2>
      </div>
      <div className="contact-links">
        <IconTrigger><Button variant="dark" asChild><a href={company.enquiry} aria-label="Send an enquiry on the official 2dot0 Farms Biochar page">Send an enquiry <ArrowUpRight size={17} aria-hidden /></a></Button></IconTrigger>
        <IconTrigger speed={1} animation="nudge"><a href={company.phoneHref} aria-label={`Call ${company.name} on ${company.phone}`}><Phone size={17} aria-hidden />{company.phone}</a></IconTrigger>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="shell footer">
    <div className="footer-main">
      <Brand />
      <nav aria-label="Footer navigation">{navigation.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</nav>
    </div>
    <div className="footer-end"><small>© {new Date().getFullYear()} {company.name}</small><IconTrigger><a className="text-link" href="#top"><ArrowUp size={16} aria-hidden /> Back to top</a></IconTrigger></div>
  </footer>
}

export function App() {
  return <>
    <IntroOverlay />
    <Header />
    <main className="shell" id="main" tabIndex={-1}>
      <Hero />
      <Topics />
      <Biochar />
      <Reasons />
      <Contact />
    </main>
    <Footer />
  </>
}
