import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity, ArrowDown, ArrowRight, Baby, BadgeCheck, Brain, CalendarDays,
  Check, Clock3, HeartHandshake, House, MapPin, Menu, Phone, Pill,
  Play, ShieldCheck, Stethoscope, Syringe, Users, X, Zap, Star, Mail,
  Image as ImageIcon, ChevronRight, UserRound, Accessibility, HeartPulse,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const phone = '+91 9935963221';
const phoneLink = '+919935963221';
const address = 'Gate no 6, Abhi medical store, nearby medanta hospital, lucknow';
const navLinks = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Gallery', '/gallery'], ['Contact', '/contact'],
];

const services = [
  { name: 'Nursing care', image: '/site/services/nursing-care.jpg', icon: Stethoscope, text: 'Professional home nursing care for people who need reliable healthcare support in familiar surroundings.' },
  { name: 'Patient Care', image: '/site/services/patient-care.jpg', icon: HeartPulse, text: 'Personalized support for patients and families, planned around day-to-day care needs.' },
  { name: 'Physiotherapy', image: '/site/services/physiotherapy.png', icon: Activity, text: 'Physiotherapy support at home to help patients work toward comfortable movement and recovery.' },
  { name: 'Injection visit', image: '/site/services/injection-administration.jpg', icon: Syringe, text: 'Convenient home visits for injection assistance, arranged around the patient’s care plan.' },
  { name: 'Baby Care', image: '/site/services/baby-care.jfif', icon: Baby, text: 'Attentive baby care at home, with practical support for families and little ones.' },
  { name: 'Elder Care', image: '/site/services/elderly-care-service.webp', icon: HeartHandshake, text: 'Companionship and everyday assistance that supports comfort and dignity for older adults.' },
  { name: 'Doctor visit', image: '/site/services/doctor-on-call-visit.jpg', icon: UserRound, text: 'Doctor home visit support for patients who need a medical consultation at home.' },
  { name: 'X-ray', image: '/site/services/x-ray.jfif', icon: Activity, text: 'At-home X-ray service coordination for convenient diagnostic support.' },
  { name: 'ECG', image: '/site/services/nursing-care.jpg', icon: HeartPulse, text: 'Home ECG service support to make diagnostic care more accessible.' },
];

const gallery = [1, 2, 3, 4, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 24, 25]
  .map((n) => `/site/gallery/${String(n).padStart(2, '0')}.jpeg`)
  .concat(Array.from({ length: 6 }, (_, i) => `/site/widget/gallery-${i + 1}.jpg`));

function Brand({ footer = false }) {
  return <Link className={`brand ${footer ? 'brand-footer' : ''}`} to="/" aria-label="Day Night Elder Care homepage">
    <img src="/site/logo.png" alt="Day Night Elder Care & Home Nursing Care Services" />
  </Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <>
    <div className="top-strip">
      <div className="page-container flex items-center justify-between gap-4 py-2.5 text-[11px] font-semibold text-white">
        <a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer" className="hidden items-center gap-2 md:flex"><MapPin size={14} className="text-amber-400" />{address}</a>
        <a href={`tel:${phoneLink}`} className="ml-auto flex items-center gap-2 md:ml-0"><Clock3 size={14} className="text-amber-400" />24 Hours Home Nursing Service Available <span className="hidden sm:inline">· {phone}</span></a>
      </div>
    </div>
    <header className="site-header sticky top-0 z-40 bg-white/95 shadow-[0_5px_24px_rgba(26,32,51,.08)] backdrop-blur-lg">
      <div className="page-container flex h-[76px] items-center justify-between gap-4">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>{label}</NavLink>)}
        </nav>
        <a href={`tel:${phoneLink}`} className="consult-button hidden items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold text-white md:inline-flex">Call Anytime <ArrowRight size={15} /></a>
        <button className="mobile-menu lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav className={`mobile-nav ${open ? 'mobile-nav-open' : ''} lg:hidden`} aria-label="Mobile navigation">
        {navLinks.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-orange-600' : ''}`}>{label}<ChevronRight size={16} /></NavLink>)}
        <a className="mobile-call" href={`tel:${phoneLink}`}><Phone size={16} /> Call {phone}</a>
      </nav>
    </header>
  </>;
}

function Footer() {
  return <footer className="site-footer text-white">
    <div className="page-container grid gap-10 py-12 md:grid-cols-[1.2fr_.8fr_1fr] md:py-14">
      <div><Brand footer /><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Day Night Elder Care &amp; Home Nursing Care Services is dedicated to professional and compassionate healthcare in the comfort of your home.</p><a className="footer-phone mt-5 inline-flex items-center gap-3" href={`tel:${phoneLink}`}><span className="footer-icon"><Phone size={17} /></span>{phone}</a></div>
      <div><h3 className="footer-heading">Quick Links</h3><div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">{navLinks.map(([label, to]) => <Link key={to} className="footer-link" to={to}><ArrowRight size={13} />{label === 'Contact' ? 'Contact-us' : label}</Link>)}</div></div>
      <div><h3 className="footer-heading">Visiting Hours</h3><div className="mt-5 flex items-center justify-between border-b border-white/10 py-3 text-sm"><span className="text-white/65">Monday – Sunday</span><strong>24 Hours</strong></div><div className="mt-4 flex items-start gap-3 text-sm leading-6 text-white/70"><MapPin size={17} className="mt-1 shrink-0 text-amber-400" />{address}</div><a className="footer-link mt-3" href={`tel:${phoneLink}`}><Phone size={14} />{phone}</a></div>
    </div>
    <div className="border-t border-white/10"><div className="page-container flex flex-col justify-between gap-2 py-4 text-[11px] text-white/55 sm:flex-row"><span>© 2026 Day Night Elder Care &amp; Home Nursing Care Services</span><span>Care Today. Comfort Always.</span></div></div>
  </footer>;
}

function App() {
  const location = useLocation();
  const pageRef = useRef(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-enter', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .08, ease: 'power3.out', clearProps: 'all' });
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power2.out', clearProps: 'all', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
    }, pageRef);
    return () => ctx.revert();
  }, [location.pathname]);
  return <div ref={pageRef} className="min-h-screen overflow-hidden bg-[#fffaf5] text-[#211c19]">
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
    <Footer />
  </div>;
}

function Hero({ kicker, title, highlight, description, image = '/site/services/home-nursing-care.png', children }) {
  return <section className="inner-hero" style={{ '--hero-image': `url("${image}")` }}>
    <div className="inner-hero-shape" />
    <div className="page-container relative z-10 py-17 md:py-24">
      <p className="eyebrow page-enter">{kicker}</p>
      <h1 className="page-enter mt-3 max-w-3xl font-serif text-[clamp(2.7rem,6vw,5.3rem)] font-bold leading-[1.02] tracking-[-.045em] text-white">{title} {highlight && <em>{highlight}</em>}</h1>
      {description && <p className="page-enter mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">{description}</p>}
      {children && <div className="page-enter mt-7">{children}</div>}
    </div>
  </section>;
}

function SectionTitle({ kicker, title, text, center = false }) {
  return <div className={`mb-8 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
    <p className="eyebrow">{kicker}</p><h2 className="mt-2 font-serif text-3xl font-bold leading-tight tracking-tight text-[#211c19] md:text-[2.6rem]">{title}</h2>{text && <p className="mt-3 text-sm leading-7 text-[#756a61] md:text-base">{text}</p>}
  </div>;
}

function ButtonLink({ to, children, outline = false }) {
  return <Link to={to} className={`action-button ${outline ? 'action-button-outline' : ''}`}>{children}<ArrowRight size={17} /></Link>;
}

function HomePage() {
  return <main>
    <section className="home-hero" style={{ '--hero-image': 'url("/site/services/home-nursing-care.png")' }}>
      <div className="home-hero-overlay" /><div className="home-hero-glow" />
      <div className="page-container relative z-10 grid min-h-[540px] items-center py-14 md:min-h-[580px] md:grid-cols-[1.1fr_.9fr] md:py-20">
        <div className="max-w-2xl"><p className="eyebrow page-enter">PROFESSIONAL HOME HEALTHCARE</p><h1 className="page-enter mt-4 font-serif text-[clamp(2.9rem,7vw,5.7rem)] font-bold leading-[.99] tracking-[-.05em] text-white">Day Night Elder Care <span className="text-[#ff8a32]">&amp; Home Nursing</span></h1><p className="page-enter mt-5 max-w-xl text-sm leading-7 text-white/80 md:text-base">Best Home Nursing Care Services in Lucknow. Professional, compassionate care for seniors, patients recovering at home, and families who need dependable healthcare support.</p><div className="page-enter mt-7 flex flex-wrap gap-3"><ButtonLink to="/contact">Call Anytime 24/7</ButtonLink><ButtonLink outline to="/services">Explore Services</ButtonLink></div><div className="page-enter mt-8 flex items-center gap-3 text-xs text-white/75"><span className="live-dot" />Home nursing visits available across Lucknow</div></div>
        <div className="hero-note-card page-enter hidden md:block"><div className="hero-note-icon"><HeartHandshake size={26} /></div><div><strong>Care at home</strong><span>Comfort, dignity &amp; dependable support</span></div><ArrowRight size={19} className="ml-auto text-orange-500" /></div>
      </div>
      <a className="hero-scroll" href="#services"><ArrowDown size={15} /> Scroll to explore</a>
    </section>
    <section id="services" className="section-pad page-container">
      <SectionTitle kicker="OUR SERVICES" title="Professional care, at home" text="From nursing care to home diagnostics, explore the services Day Night Elder Care offers in Lucknow." center />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => <ServiceCard key={service.name} service={service} index={i} compact />)}</div>
      <div className="mt-8 text-center"><ButtonLink to="/services">View all services</ButtonLink></div>
    </section>
    <section className="page-container pb-20">
      <div className="home-about reveal grid overflow-hidden rounded-[28px] bg-white shadow-[0_18px_55px_rgba(50,32,18,.09)] md:grid-cols-2">
        <div className="relative min-h-[300px] md:min-h-[440px]"><img src="/site/services/patient-caretaker.webp" alt="Caregiver supporting a patient at home" className="absolute inset-0 h-full w-full object-cover" /><div className="image-tag"><strong>24/7</strong><span>Home care availability</span></div></div>
        <div className="flex flex-col justify-center p-7 md:p-12"><p className="eyebrow">PROFESSIONAL HOME HEALTHCARE</p><h2 className="mt-2 font-serif text-3xl font-bold leading-tight md:text-[2.5rem]">We’re here to care for you</h2><p className="mt-4 text-sm leading-7 text-[#70665e]">Day Night Elder Care &amp; Home Nursing Care Services is dedicated to providing professional and compassionate healthcare at the comfort of your home. We offer personalized nursing and caregiving solutions for patients of all ages, supporting safety, comfort, and quality care.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{['24/7 Home Care', 'Qualified Nurses', 'Affordable Service', 'Home Visit Available', 'Experienced Caregivers', 'Elderly Patient Care'].map((text) => <div key={text} className="check-row"><Check size={16} />{text}</div>)}</div><div className="mt-7"><ButtonLink to="/about">Learn more about us</ButtonLink></div></div>
      </div>
    </section>
    <section className="stats-band"><div className="page-container grid grid-cols-1 divide-y divide-white/15 py-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{[['24/7','Emergency Home Care',Clock3],['10+','Professional Services',Stethoscope],['100%','Patient Satisfaction',BadgeCheck]].map(([count,label,Icon]) => <div key={label} className="stat-item reveal"><Icon size={24} /><strong>{count}</strong><span>{label}</span></div>)}</div></section>
    <section className="section-pad page-container"><div className="gallery-callout reveal grid gap-8 rounded-[28px] bg-[#fff0e3] p-7 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-10"><div><p className="eyebrow">A LOOK AT OUR WORK</p><h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">Care that feels close to home</h2><p className="mt-3 text-sm leading-7 text-[#74685e]">Explore photos from Day Night Elder Care and Home Nursing Care Services.</p><div className="mt-6"><ButtonLink to="/gallery">View gallery</ButtonLink></div></div><div className="gallery-preview">{gallery.slice(0, 4).map((src, i) => <img key={src} src={src} alt={`Day Night Elder Care gallery ${i + 1}`} />)}</div></div></section>
    <Callout />
  </main>;
}

function ServiceCard({ service, index, compact = false }) {
  const Icon = service.icon;
  return <article className={`service-card reveal group ${compact ? 'service-card-compact' : ''}`}>
    <div className="service-card-image"><img src={service.image} alt={`${service.name} service`} loading={index > 3 ? 'lazy' : 'eager'} /><span className="service-card-icon"><Icon size={21} /></span></div>
    <div className="p-5 md:p-6"><p className="service-number">0{index + 1} / HOME CARE</p><h3>{service.name}</h3><p className="mt-2 text-sm leading-6 text-[#756a61]">{service.text}</p><Link className="service-read-more" to="/contact">Know more <ArrowRight size={15} /></Link></div>
  </article>;
}

function ServicesPage() {
  return <main><Hero kicker="DAY NIGHT ELDER CARE · LUCKNOW" title="Home healthcare for" highlight="every need." description="Professional home nursing, patient care and diagnostic visit services, arranged around your family’s needs." />
    <section className="section-pad page-container"><div className="service-intro-ribbon reveal"><img src="/site/feature-icon.png" alt="Nursing care"/><div><strong>Professional home healthcare</strong><span>Qualified nurses · Experienced caregivers · Home visit available</span></div><a href={`tel:${phoneLink}`}>Call {phone}<ArrowRight size={15}/></a></div><SectionTitle kicker="OUR SERVICES" title="A range of professional home services" text="Day Night Elder Care provides 10+ professional services, with home visits available across Lucknow." center /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => <ServiceCard key={service.name} service={service} index={i} />)}</div></section>
    <section className="page-container pb-20"><div className="care-process reveal"><div><p className="eyebrow">CARE, MADE ACCESSIBLE</p><h2>Support in the comfort of your home</h2><p>Our trained caregivers and nursing professionals can help with daily activities, personal care, medication reminders, mobility support, patient observation, hygiene assistance and other essential needs.</p></div><div className="care-process-points">{[['01','Tell us what you need'],['02','Plan a home visit'],['03','Get care at home']].map(([n,t])=><div key={n}><span>{n}</span><strong>{t}</strong></div>)}</div></div></section><Callout /></main>;
}

function AboutPage() {
  return <main><Hero kicker="PROFESSIONAL HOME HEALTHCARE" title="Day Night Elder Care &" highlight="Home Nursing Care Services" description="Caring for elderly family members requires patience, attention, and consistent support. We’re here to help families in Lucknow." image="/site/services/elderly-care-service.webp" />
    <section className="section-pad page-container"><div className="split-story reveal"><div className="split-image"><img src="/site/services/patient-caretaker.webp" alt="A caregiver helping a patient at home" /><span className="image-badge"><HeartHandshake />Compassionate care, at home</span></div><div><p className="eyebrow">BEST ELDER CARE SERVICES IN LUCKNOW</p><h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-[2.7rem]">Comfort, dignity, and dependable support</h2><p className="mt-4 text-sm leading-7 text-[#70665e]">DayNight Elder Care offers dependable elder care services in Lucknow to help senior citizens maintain a comfortable and dignified lifestyle at home. Our caregivers provide companionship, assistance with routine activities, mobility support, personal hygiene, meal assistance, and general supervision while keeping the family’s requirements in mind.</p><p className="mt-4 text-sm leading-7 text-[#70665e]">We offer personalized nursing and caregiving solutions for patients of all ages, with safety, comfort, and quality care at the heart of our approach.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{['24/7 Home Care','Qualified Nurses','Affordable Service','Experienced Caregivers'].map((item)=><div key={item} className="check-row"><Check size={16}/>{item}</div>)}</div><div className="mt-7"><ButtonLink to="/contact">Talk to our care team</ButtonLink></div></div></div></section>
    <section className="stats-band"><div className="page-container grid grid-cols-1 divide-y divide-white/15 py-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{[['24/7','Home Care',Clock3],['10+','Professional Services',Stethoscope],['100%','Patient Satisfaction',BadgeCheck]].map(([count,label,Icon])=><div key={label} className="stat-item reveal"><Icon size={24}/><strong>{count}</strong><span>{label}</span></div>)}</div></section><Callout /></main>;
}

function GalleryPage() {
  const [selected, setSelected] = useState(null);
  useEffect(() => { if (selected === null) return; const onKey = (event) => { if (event.key === 'Escape') setSelected(null); if (event.key === 'ArrowRight') setSelected((v) => (v + 1) % gallery.length); if (event.key === 'ArrowLeft') setSelected((v) => (v + gallery.length - 1) % gallery.length); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [selected]);
  return <main><Hero kicker="DAY NIGHT ELDER CARE" title="A closer look at" highlight="our work." description="Photos from Day Night Elder Care & Home Nursing Care Services in Lucknow." image="/site/services/nursing-care.jpg" />
    <section className="section-pad page-container"><SectionTitle kicker="OUR GALLERY" title="Care, captured in moments" text="A collection of photos from our home nursing and elder care work." center /><div className="gallery-grid">{gallery.map((src,i)=><button key={src} className={`gallery-tile gallery-tile-${(i%6)+1} reveal`} onClick={()=>setSelected(i)} aria-label={`Open gallery photo ${i+1}`}><img src={src} alt={`Day Night Elder Care photo ${i+1}`} loading="lazy"/><span><ImageIcon size={18}/><small>View photo</small></span></button>)}</div></section>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery photo viewer" onClick={()=>setSelected(null)}><button className="lightbox-close" onClick={()=>setSelected(null)} aria-label="Close photo"><X/></button><button className="lightbox-prev" onClick={(e)=>{e.stopPropagation();setSelected((selected+gallery.length-1)%gallery.length)}} aria-label="Previous photo">‹</button><img src={gallery[selected]} alt={`Day Night Elder Care photo ${selected+1}`} onClick={(e)=>e.stopPropagation()}/><button className="lightbox-next" onClick={(e)=>{e.stopPropagation();setSelected((selected+1)%gallery.length)}} aria-label="Next photo">›</button></div>}
  </main>;
}

function ContactPage() {
  return <main><Hero kicker="WE’RE HERE TO HELP" title="Contact Day Night" highlight="Elder Care." description="Get in touch to discuss professional home nursing care and home visits in Lucknow." />
    <section className="section-pad page-container"><div className="contact-layout"><div className="contact-details"><SectionTitle kicker="CONTACT US" title="We’re here to provide professional home nursing care." text="Call anytime or send our team a message. We’re available around the clock, Monday to Sunday." />
      <a className="contact-method reveal" href={`tel:${phoneLink}`}><span><Phone/></span><div><small>CALL ANYTIME 24/7</small><strong>{phone}</strong></div><ArrowRight className="ml-auto" size={18}/></a>
      <div className="contact-method reveal"><span><MapPin/></span><div><small>ADDRESS</small><strong className="capitalize">{address}</strong></div></div>
      <div className="contact-method reveal"><span><Clock3/></span><div><small>OPENING HOURS</small><strong>Monday – Sunday · 24 Hours Service</strong></div></div>
      <div className="contact-map reveal"><MapPin size={28}/><strong>Lucknow, Uttar Pradesh</strong><span>Gate no 6 · nearby Medanta Hospital</span><a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={14}/></a></div>
    </div><ContactForm /></div></section>
  </main>;
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventDefault(); setSent(true); };
  return <form className="contact-form reveal" onSubmit={submit}><p className="eyebrow">SEND US A MESSAGE</p><h2>How can we help?</h2><p className="mt-2 text-sm leading-6 text-white/65">Share a few details and we’ll help you plan the next step.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="form-field"><span>Your Name</span><input name="name" placeholder="Your name" required /></label><label className="form-field"><span>E-mail</span><input name="email" type="email" placeholder="you@example.com" required /></label><label className="form-field sm:col-span-2"><span>Message</span><textarea name="message" rows="5" placeholder="Tell us what kind of care you’re looking for" required /></label></div><button className="action-button mt-5" type="submit">Send Message <ArrowRight size={16}/></button>{sent && <p className="mt-3 text-xs text-amber-200">Thanks. To submit your enquiry, please call {phone}; this front-end form needs the site’s message service connected.</p>}</form>;
}

function Callout() {
  return <section className="page-container pb-16"><div className="callout reveal"><div><p className="eyebrow">24 HOURS · MONDAY TO SUNDAY</p><h2>Need care at home? We’re here to help.</h2><p>Talk with Day Night Elder Care about home nursing and home visit services in Lucknow.</p></div><a className="callout-phone" href={`tel:${phoneLink}`}><Phone size={18}/>{phone}<ArrowRight size={17}/></a></div></section>;
}

export default App;
