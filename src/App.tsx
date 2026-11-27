import { useState } from 'react'
import { GraduationCap, Layers3, Sprout } from 'lucide-react'
import { ArrowDown } from './components/animate-ui/icons/arrow-down'
import { ArrowRight } from './components/animate-ui/icons/arrow-right'
import { ArrowUp } from './components/animate-ui/icons/arrow-up'
import { ArrowUpRight } from './components/animate-ui/icons/arrow-up-right'
import { Mail } from './components/animate-ui/icons/mail'
import { Menu } from './components/animate-ui/icons/menu'
import { Phone } from './components/animate-ui/icons/phone'
import { IconTrigger } from './components/IconTrigger'
import { articles, company, navigation, offerings, project } from './content'
import { Button } from './components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from './components/ui/sheet'
import { IntroOverlay } from './components/IntroOverlay'
import { usePageMotion, useServicesSequence } from './motion'

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`

function Brand() {
  return <a className="brand" href="#top" aria-label="Beyond Sustainability home">
    <span className="brand-mark"><Sprout size={24} strokeWidth={1.65} /></span>
    <span>Beyond<span className="brand-sub">Sustainability</span></span>
  </a>
}

function BookCall({ closeMenu = false }: { closeMenu?: boolean }) {
  const link = <IconTrigger><Button asChild><a href={company.contact}>Book a call <ArrowUpRight size={17} aria-hidden /></a></Button></IconTrigger>
  return closeMenu ? <SheetClose asChild>{link}</SheetClose> : link
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="shell header" id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Brand />
    <nav className="desktop-nav" aria-label="Main navigation">
      {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
    </nav>
    <div className="desktop-book"><BookCall /></div>
    <div className="mobile-nav">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild><button type="button" className="menu-toggle" aria-label="Open navigation"><Menu size={23} animate={menuOpen} speed={1.5} aria-hidden /></button></SheetTrigger>
        <SheetContent aria-describedby={undefined}>
          <nav aria-label="Mobile navigation">
            {navigation.map(link => <IconTrigger key={link.href}><SheetClose asChild><a href={link.href} onClick={() => {
              requestAnimationFrame(() => document.getElementById(link.href.slice(1))?.focus({ preventScroll: true }))
            }}>{link.label}<ArrowUpRight size={20} aria-hidden /></a></SheetClose></IconTrigger>)}
          </nav>
          <BookCall closeMenu />
        </SheetContent>
      </Sheet>
    </div>
  </header>
}

function Hero() {
  const motion = usePageMotion(true)
  return <section className="hero" ref={motion} aria-labelledby="hero-title">
    <div className="hero-landscape">
      <picture data-drift>
        <source media="(max-width: 700px)" srcSet={asset('hero-mobile')} />
        <img src={asset('hero')} alt="Morning mist between green forest canopy and cultivated hills" width="1536" height="1024" fetchPriority="high" />
      </picture>
    </div>
    <div className="hero-copy">
      <p className="eyebrow hero-label" data-enter><span /> Advisory · Technology · Education</p>
      <h1 id="hero-title" data-enter>From sustainability <em>to regeneration.</em></h1>
      <p className="hero-description" data-enter>Beyond Sustainability helps organisations measure environmental impact, manage ESG, and build sustainability skills through advisory, technology, and education.</p>
      <div className="actions" data-enter>
        <IconTrigger speed={2.5} animation="default-loop"><Button asChild><a href="#services">Explore our services <ArrowDown size={17} aria-hidden /></a></Button></IconTrigger>
        <IconTrigger><Button asChild variant="outline"><a href={company.contact}>Book a call <ArrowUpRight size={17} aria-hidden /></a></Button></IconTrigger>
      </div>
    </div>
    <div className="hero-links">
      {offerings.slice(1).map(({ id, title, category }) => {
        const Icon = id === 'beyos' ? Layers3 : GraduationCap
        return <IconTrigger key={id}><a data-enter data-hover className="quick-link" href={`#${id}`}>
          <span className="quick-icon"><Icon size={20} strokeWidth={1.65} /></span>
          <span><small>{category}</small><strong>{title}</strong></span>
          <ArrowUpRight size={17} aria-hidden />
        </a></IconTrigger>
      })}
    </div>
  </section>
}

function Services() {
  const motion = usePageMotion()
  const sequence = useServicesSequence()
  return <section id="services" aria-labelledby="services-title" tabIndex={-1} className="section services" ref={motion}>
    <div className="services-pin" ref={sequence}>
      <div className="services-intro" data-reveal>
        <p className="eyebrow"><span /> What we do</p>
        <h2 id="services-title">Sustainability in practice.</h2>
        <p>Get expert advice, tools to measure progress, and training to build your team’s skills.</p>
        <IconTrigger><a className="text-link" href={company.services}>View all services <ArrowRight size={17} aria-hidden /></a></IconTrigger>
      </div>
      <div className="offering-grid" data-reveal data-sequence>
        {offerings.map(item => <IconTrigger key={item.id}><a id={item.id} className="offering" data-hover href={item.href}>
          <div className="offering-media" data-parallax><img src={asset(item.image)} alt={item.alt} width="512" height="690" loading="lazy" /></div>
          <div className="offering-content">
            <p>{item.category}</p>
            <h3>{item.title}</h3>
            <div>{item.description}</div>
          </div>
          <span className="round-arrow"><ArrowUpRight size={19} aria-hidden /></span>
        </a></IconTrigger>)}
      </div>
    </div>
  </section>
}

function Projects() {
  const motion = usePageMotion()
  return <section className="section" id="projects" aria-labelledby="projects-title" tabIndex={-1} ref={motion}>
    <div className="project" data-reveal>
      <img src={asset(project.image)} alt={project.alt} width="600" height="410" loading="lazy" />
      <div className="project-copy">
        <p className="eyebrow"><span /> Featured project</p>
        <h2 id="projects-title">{project.title}</h2>
        <p>{project.description}</p>
        <IconTrigger><Button variant="outline" asChild><a href={company.projects}>Explore our projects <ArrowUpRight size={17} aria-hidden /></a></Button></IconTrigger>
      </div>
    </div>
  </section>
}

function Insights() {
  const motion = usePageMotion()
  return <section className="section" id="insights" aria-labelledby="insights-title" tabIndex={-1} ref={motion}>
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow"><span /> From the journal</p>
        <h2 id="insights-title">Sustainability Insights</h2>
      </div>
      <IconTrigger><a className="text-link" href={company.blog}>View all insights <ArrowRight size={17} aria-hidden /></a></IconTrigger>
    </div>
    <div className="article-grid" data-reveal>
      {articles.map(article => <article key={article.href}>
        <IconTrigger><a className="article" href={article.href} data-hover>
          <div className="article-image">
            <img src={asset(article.image)} alt={article.alt} width="520" height="330" loading="lazy" />
          </div>
          <div className="article-copy">
            <div className="article-meta"><span>{article.category}</span><time dateTime={article.published}>{article.date}</time></div>
            <h3>{article.title}</h3>
            <span className="text-link">Read article <ArrowUpRight size={16} aria-hidden /></span>
          </div>
        </a></IconTrigger>
      </article>)}
    </div>
  </section>
}

function Contact() {
  const motion = usePageMotion()
  return <section className="section" id="contact" aria-labelledby="contact-title" tabIndex={-1} ref={motion}>
    <div className="contact" data-reveal>
      <div>
        <p className="eyebrow"><span /> Get in touch</p>
        <h2 id="contact-title">Let’s talk about your sustainability goals.</h2>
      </div>
      <div className="contact-links">
        <IconTrigger><Button variant="dark" asChild><a href={company.contact}>Send an enquiry <ArrowUpRight size={17} aria-hidden /></a></Button></IconTrigger>
        <IconTrigger speed={2} animation="open"><a href={`mailto:${company.email}`}><Mail size={17} aria-hidden />{company.email}</a></IconTrigger>
        <IconTrigger speed={1} animation="nudge"><a href={company.phoneHref}><Phone size={17} aria-hidden />{company.phone}</a></IconTrigger>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="shell footer">
    <div className="footer-main">
      <div><Brand /><address>{company.address}</address></div>
      <nav aria-label="Footer navigation">{navigation.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</nav>
      <IconTrigger><a className="text-link" href={company.linkedin}>LinkedIn <ArrowUpRight size={16} aria-hidden /></a></IconTrigger>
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
      <Services />
      <Projects />
      <Insights />
      <Contact />
    </main>
    <Footer />
  </>
}
