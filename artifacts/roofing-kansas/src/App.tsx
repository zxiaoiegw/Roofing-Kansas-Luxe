import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  CloudLightning,
  Clock3,
  ExternalLink,
  Hammer,
  Home as HomeIcon,
  MapPin,
  Menu,
  Phone,
  Quote,
  Ruler,
  Send,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';
import heroImage from './assets/kansas-roof-hero.jpg';

const queryClient = new QueryClient();

const services = [
  {
    number: '01',
    title: 'Roof replacement',
    description:
      'A roof built for the next chapter of your home. We help you choose the right system, then install it with quiet precision.',
    icon: HomeIcon,
    detail: 'Architectural shingles · 25–50 year systems',
  },
  {
    number: '02',
    title: 'Storm response',
    description:
      'When hail or wind moves through, we make the next step simple: a careful inspection, honest findings, and a plan you can trust.',
    icon: CloudLightning,
    detail: 'Hail · wind · emergency tarping',
  },
  {
    number: '03',
    title: 'Repairs & maintenance',
    description:
      'Small signs deserve attention before they become large decisions. We track down leaks and extend the life of a sound roof.',
    icon: Hammer,
    detail: 'Leak tracing · flashing · annual care',
  },
];

const reviews = [
  {
    initials: 'MC',
    name: 'Melissa C.',
    location: 'Overland Park, KS',
    date: '3 weeks ago',
    text: 'After the June hailstorm, Roofing Kansas inspected everything without making us feel rushed. The crew was thoughtful, tidy, and finished exactly when they said they would.',
  },
  {
    initials: 'DW',
    name: 'Daniel W.',
    location: 'Wichita, KS',
    date: '2 months ago',
    text: 'The communication was exceptional from the first call. We always knew what was happening, what it would cost, and what our options were. The new roof looks beautiful.',
  },
  {
    initials: 'AR',
    name: 'Anna R.',
    location: 'Manhattan, KS',
    date: '4 months ago',
    text: 'They repaired our older farmhouse roof instead of pushing a replacement. That kind of honesty is rare. We will call them first for anything overhead from now on.',
  },
];

const faqs = [
  {
    question: 'How soon can someone inspect my roof after a storm?',
    answer:
      'We reserve quick-turn inspection appointments after significant Kansas weather. Tell us what happened and where you are located; we will give you the clearest available window before we visit.',
  },
  {
    question: 'Do I need to call my insurance company first?',
    answer:
      'Not necessarily. An inspection can help you understand what you are seeing before you make a claim. We document findings clearly and can answer process questions without acting as your insurer.',
  },
  {
    question: 'How long does a typical replacement take?',
    answer:
      'Most residential replacements are completed in one to two working days once materials are on site. Weather, roof complexity, and ventilation work can change that timeline; we will set expectations before work begins.',
  },
];

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow flex items-center ${light ? 'text-[#d8c8b5]' : 'text-[#a76049]'}`}>
      <span className="rule-mark" aria-hidden="true" />
      {children}
    </div>
  );
}

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '#services', label: 'Services' },
    { href: '#why-us', label: 'Why us' },
    { href: '#reviews', label: 'Reviews' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40 text-[#f7f3eb]">
      <div className="border-b border-white/15 bg-[#1d282c]/20">
        <div className="container-wide flex min-h-10 items-center justify-between text-[10px] tracking-[0.12em] text-[#d6d4cb]">
          <span className="hidden sm:block">ROOFING FOR THE WEATHER AHEAD</span>
          <span className="sm:ml-auto">
            Serving homeowners across Kansas <span className="mx-2 text-[#c1785a]">•</span> Est. 2008
          </span>
        </div>
      </div>
      <nav className="container-wide flex h-[76px] items-center justify-between">
        <a href="#" onClick={closeMenu} className="focus-ring flex items-center gap-3" data-testid="link-brand">
          <span className="flex h-10 w-10 items-center justify-center border border-[#d8c8b5]/50 text-[#e7b58d]">
            <span className="font-display text-2xl leading-none">R</span>
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-bold tracking-[0.18em]">ROOFING</span>
            <span className="block pt-1 text-[10px] tracking-[0.39em] text-[#d8c8b5]">KANSAS</span>
          </span>
        </a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="focus-ring text-xs tracking-[0.08em] text-[#e6e2d8] transition-colors hover:text-[#e7b58d]" data-testid={`link-nav-${link.label.toLowerCase().replace(' ', '-')}`}>
              {link.label}
            </a>
          ))}
          <a href="#quote" className="focus-ring group flex items-center gap-3 border border-[#d8c8b5]/60 px-4 py-3 text-xs tracking-[0.08em] transition-colors hover:border-[#e7b58d] hover:bg-[#e7b58d] hover:text-[#1d282c]" data-testid="link-nav-quote">
            Get a quote <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
        <button type="button" className="focus-ring inline-flex items-center justify-center border border-white/25 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-white/15 bg-[#1d282c]/95 px-5 py-5 backdrop-blur-md md:hidden">
          <div className="container-wide flex flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="focus-ring border-b border-white/10 py-4 text-sm tracking-[0.08em] text-[#e6e2d8]" data-testid={`link-mobile-${link.label.toLowerCase().replace(' ', '-')}`}>
                {link.label}
              </a>
            ))}
            <a href="#quote" onClick={closeMenu} className="mt-4 flex items-center justify-between bg-[#c1785a] px-4 py-4 text-sm font-semibold text-[#f7f3eb]" data-testid="link-mobile-quote">
              Request a quote <ArrowRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[720px] items-end overflow-hidden bg-[#28373b] pb-14 pt-40 text-[#f7f3eb] md:min-h-[790px] md:pb-20">
      <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover object-center opacity-55" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#18272b]/95 via-[#24353a]/70 to-[#24353a]/10" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#18272b]/75 to-transparent" aria-hidden="true" />
      <div className="container-wide relative z-10 grid gap-12 md:grid-cols-[1fr_340px] md:items-end">
        <div className="max-w-[730px]">
          <div className="reveal" data-reveal>
            <SectionLabel light>Roofing built for Kansas</SectionLabel>
          </div>
          <h1 className="reveal reveal-delay-1 font-display text-[clamp(3.7rem,9vw,7.7rem)] leading-[.84] tracking-[-0.035em] text-[#f7f3eb]" data-reveal>
            A roof you can<br /><em className="text-[#e7b58d]">count on.</em>
          </h1>
          <p className="reveal reveal-delay-2 mt-8 max-w-[490px] text-[16px] leading-7 text-[#dfded6] md:text-lg" data-reveal>
            Calm, capable roofing for the homes and places Kansas families count on. From the first inspection to the final sweep, we make protecting your property feel straightforward.
          </p>
          <div className="reveal reveal-delay-3 mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center" data-reveal>
            <a href="#quote" className="focus-ring group inline-flex items-center gap-5 bg-[#c1785a] px-5 py-4 text-sm font-semibold text-[#f7f3eb] transition-colors hover:bg-[#d28a68]" data-testid="link-hero-quote">
              Request a thoughtful quote <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="tel:+17855550184" className="focus-ring inline-flex items-center gap-2 px-2 py-3 text-sm text-[#e5ddd1] transition-colors hover:text-[#e7b58d]" data-testid="link-hero-phone">
              <Phone size={16} /> (785) 555-0184
            </a>
          </div>
        </div>
        <div className="reveal reveal-delay-3 border-l border-[#d8c8b5]/45 pl-5 md:mb-1" data-reveal>
          <div className="mb-4 flex items-center gap-2 text-[#e7b58d]">
            <ShieldCheck size={19} strokeWidth={1.5} />
            <span className="eyebrow">The Roofing Kansas standard</span>
          </div>
          <p className="font-display text-2xl leading-[1.05] text-[#f0e8dc]">“Leave every home better than we found it.”</p>
          <p className="mt-3 text-xs leading-5 text-[#c0c1ba]">A promise measured in clean job sites, clear communication, and roofs that hold through the next season.</p>
        </div>
      </div>
      <div className="absolute bottom-6 right-6 hidden items-center gap-3 text-[10px] tracking-[0.15em] text-[#d8c8b5] md:flex">
        <span className="h-px w-10 bg-[#d8c8b5]/60" /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-[#cfc5b5] bg-[#e9e0d2]">
      <div className="container-wide grid divide-y divide-[#cfc5b5] md:grid-cols-4 md:divide-x md:divide-y-0">
        {[
          { icon: BadgeCheck, title: 'Licensed & insured', copy: 'Good people, proper paperwork.' },
          { icon: ClipboardCheck, title: 'Clear inspection', copy: 'Findings you can understand.' },
          { icon: Clock3, title: 'Built to last', copy: 'Materials chosen for the plains.' },
          { icon: MapPin, title: 'Kansas based', copy: 'Local crews, local accountability.' },
        ].map(({ icon: Icon, title, copy }, index) => (
          <div key={title} className="flex items-center gap-4 py-5 md:px-6 md:py-7 first:md:pl-0 last:md:pr-0" data-testid={`trust-signal-${index}`}>
            <Icon size={22} strokeWidth={1.4} className="shrink-0 text-[#a76049]" />
            <div>
              <p className="text-sm font-semibold text-[#26383d]">{title}</p>
              <p className="mt-1 text-xs text-[#647071]">{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-8 bg-[#f2ede4] py-24 md:py-32">
      <div className="container-wide">
        <div className="grid gap-10 md:grid-cols-[.82fr_1.3fr] md:gap-20">
          <div className="reveal" data-reveal>
            <SectionLabel>What we do</SectionLabel>
            <h2 className="mt-5 max-w-[370px] font-display text-5xl leading-[.92] tracking-[-0.025em] text-[#26383d] md:text-6xl">
              More than a roof over your head.
            </h2>
            <p className="mt-7 max-w-[330px] text-[15px] leading-7 text-[#596667]">
              Your roof is a system, a first impression, and the quiet line between your family and the weather. We respect all three.
            </p>
            <a href="#quote" className="focus-ring group mt-8 inline-flex items-center gap-3 border-b border-[#a76049] pb-2 text-sm font-semibold text-[#a76049]" data-testid="link-services-quote">
              Talk through your project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="divide-y divide-[#d3c8b9] border-y border-[#d3c8b9]">
            {services.map(({ number, title, description, icon: Icon, detail }, index) => (
              <article key={title} className={`reveal reveal-delay-${index + 1} group grid gap-5 py-7 md:grid-cols-[58px_1fr_auto] md:items-start md:gap-7 md:py-9`} data-reveal data-testid={`card-service-${number}`}>
                <span className="font-mono-label pt-1 text-xs text-[#a76049]">{number}</span>
                <div>
                  <div className="flex items-center gap-3">
                    <Icon size={21} strokeWidth={1.4} className="text-[#26383d] transition-transform group-hover:-rotate-6" />
                    <h3 className="font-display text-3xl text-[#26383d]">{title}</h3>
                  </div>
                  <p className="mt-3 max-w-[470px] text-sm leading-6 text-[#657273]">{description}</p>
                  <p className="font-mono-label mt-4 text-[10px] uppercase text-[#a76049]">{detail}</p>
                </div>
                <ArrowUpRight size={19} className="hidden text-[#a76049] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:block" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-8 overflow-hidden bg-[#26383d] text-[#f7f3eb]">
      <div className="container-wide grid min-h-[610px] items-stretch gap-12 py-20 md:grid-cols-[.9fr_1.1fr] md:gap-24 md:py-28">
        <div className="reveal flex flex-col justify-center" data-reveal>
          <SectionLabel light>Why Roofing Kansas</SectionLabel>
          <h2 className="mt-5 max-w-[480px] font-display text-5xl leading-[.92] tracking-[-0.025em] md:text-7xl">
            No pressure.<br /><em className="text-[#e7b58d]">Just good work.</em>
          </h2>
          <p className="mt-8 max-w-[430px] text-[15px] leading-7 text-[#c5cbc7]">
            Storm work can feel urgent. A big project can feel overwhelming. Our job is to bring the temperature down and give you a clear, honest path forward.
          </p>
          <div className="mt-10 grid max-w-[450px] grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-6">
            <div><span className="font-display text-4xl text-[#e7b58d]">16</span><p className="mt-1 text-xs text-[#b6c0bd]">years in Kansas</p></div>
            <div><span className="font-display text-4xl text-[#e7b58d]">4.9</span><p className="mt-1 text-xs text-[#b6c0bd]">illustrative review average</p></div>
          </div>
        </div>
        <div className="reveal reveal-delay-2 relative flex items-center" data-reveal>
          <div className="absolute -right-36 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-[#d8c8b5]/10" aria-hidden="true" />
          <div className="absolute -right-12 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full border border-[#d8c8b5]/10" aria-hidden="true" />
          <div className="relative grid w-full gap-3 sm:grid-cols-2">
            <div className="border border-white/15 bg-[#304449] p-6 sm:mt-10">
              <Ruler size={24} strokeWidth={1.2} className="mb-16 text-[#e7b58d]" />
              <h3 className="font-display text-3xl">We measure twice.</h3>
              <p className="mt-3 text-sm leading-6 text-[#b8c3bf]">The right answer starts with a thorough look at what is actually happening above you.</p>
            </div>
            <div className="border border-white/15 bg-[#304449] p-6">
              <ShieldCheck size={24} strokeWidth={1.2} className="mb-16 text-[#e7b58d]" />
              <h3 className="font-display text-3xl">We say what we see.</h3>
              <p className="mt-3 text-sm leading-6 text-[#b8c3bf]">You get photos, plain language, and options. Never a surprise disguised as a recommendation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-[#d8c8b5] py-20 md:py-28">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="reveal" data-reveal>
            <SectionLabel>The clear path</SectionLabel>
            <h2 className="mt-5 max-w-[620px] font-display text-5xl leading-[.9] text-[#26383d] md:text-6xl">From first call to final sweep.</h2>
          </div>
          <p className="reveal max-w-[285px] text-sm leading-6 text-[#596667]" data-reveal>One thoughtful conversation can take a lot of uncertainty off your plate.</p>
        </div>
        <div className="mt-14 grid gap-0 border-y border-[#b8a995] md:grid-cols-3">
          {[
            { number: '01', title: 'Tell us what happened', copy: 'Call, text, or use the form. A real person will get back to you and learn the shape of the problem.' },
            { number: '02', title: 'Get a clear read', copy: 'We inspect, photograph, and explain. If a repair is the right call, we will tell you that too.' },
            { number: '03', title: 'Feel good about the work', copy: 'Our crew arrives when expected, protects your property, and leaves the site cleaner than it found it.' },
          ].map((step, index) => (
            <div key={step.number} className={`reveal reveal-delay-${index + 1} border-b border-[#b8a995] py-8 md:border-b-0 md:border-r md:px-8 md:py-10 first:md:pl-0 last:md:border-r-0 last:md:pr-0`} data-reveal data-testid={`process-step-${step.number}`}>
              <span className="font-mono-label text-xs text-[#a76049]">{step.number}</span>
              <h3 className="mt-10 font-display text-3xl text-[#26383d]">{step.title}</h3>
              <p className="mt-4 max-w-[280px] text-sm leading-6 text-[#596667]">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectProof() {
  return (
    <section className="bg-[#f2ede4] py-24 md:py-32">
      <div className="container-wide">
        <div className="grid items-end gap-7 md:grid-cols-[1fr_auto]">
          <div className="reveal" data-reveal>
            <SectionLabel>Recent work</SectionLabel>
            <h2 className="mt-5 font-display text-5xl leading-[.9] text-[#26383d] md:text-6xl">The details hold up.</h2>
          </div>
          <p className="reveal max-w-[285px] text-sm leading-6 text-[#596667]" data-reveal>Good roofing is practical. It should also look like it belongs there.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-[1.18fr_.82fr]">
          <div className="reveal group relative min-h-[380px] overflow-hidden bg-[#637c84]" data-reveal data-testid="project-card-prairie-village">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,#8fa4a4_0%,#526a70_48%,#293b40_100%)] transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute left-[-8%] top-[31%] h-[55%] w-[120%] rotate-[-7deg] bg-[#b4a791] shadow-[0_-10px_0_#81786b,0_12px_0_#28393d]" />
            <div className="absolute bottom-0 left-0 right-0 h-[36%] bg-[#344c43]" />
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#1d282c]/95 to-transparent p-6 pt-24 text-[#f7f3eb]">
              <span className="eyebrow text-[#e7b58d]">Prairie Village · 2024</span>
              <h3 className="mt-2 font-display text-3xl">A quiet, architectural finish</h3>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
            <div className="reveal group relative min-h-[220px] overflow-hidden bg-[#b66b52] p-6 text-[#f7f3eb]" data-reveal data-testid="project-card-wichita">
              <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[38px] border-[#d89a75]/35 transition-transform duration-700 group-hover:scale-110" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="eyebrow text-[#f4d8c1]">Wichita · 2024</span>
                <div><h3 className="font-display text-3xl">Storm-ready, without the drama</h3><p className="mt-2 text-xs text-[#f4d8c1]">Hail restoration · full system</p></div>
              </div>
            </div>
            <div className="reveal reveal-delay-1 group relative min-h-[220px] overflow-hidden bg-[#c9b9a0] p-6 text-[#26383d]" data-reveal data-testid="project-card-manhattan">
              <div className="roofline absolute -bottom-4 -left-8 h-48 w-[120%] bg-[#536d72] transition-transform duration-700 group-hover:translate-y-[-8px]" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="eyebrow text-[#a76049]">Manhattan · 2023</span>
                <div><h3 className="font-display text-3xl">Respect for the original</h3><p className="mt-2 text-xs text-[#596667]">Farmhouse repair · flashing</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-8 bg-[#e9e0d2] py-24 md:py-32">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="reveal" data-reveal>
            <SectionLabel>What neighbors say</SectionLabel>
            <h2 className="mt-5 max-w-[600px] font-display text-5xl leading-[.9] text-[#26383d] md:text-6xl">Good work travels by word of mouth.</h2>
          </div>
          <a href="https://www.google.com/maps" target="_blank" rel="noreferrer" className="focus-ring reveal inline-flex items-center gap-2 self-start border-b border-[#a76049] pb-2 text-sm font-semibold text-[#a76049] md:self-end" data-reveal data-testid="link-google-reviews">
            View us on Google <ExternalLink size={15} />
          </a>
        </div>
        <div className="reveal mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-y border-[#cfc2b0] py-5" data-reveal data-testid="google-reviews-proof">
          <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#4285f4] text-sm font-bold text-white">G</span><span className="text-sm font-semibold text-[#26383d]">Google Reviews</span></div>
          <span className="h-5 w-px bg-[#cfc2b0]" />
          <span className="text-xs text-[#647071]">Illustrative customer feedback · replace with verified profile data</span>
          <div className="ml-auto hidden items-center gap-1 sm:flex" aria-label="Illustrative five star display">
            {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="#b66b52" strokeWidth={0} />)}
            <span className="ml-2 font-mono-label text-[10px] text-[#647071]">PROFILE PLACEHOLDER</span>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article key={review.name} className={`reveal reveal-delay-${index + 1} relative flex min-h-[300px] flex-col border border-[#d2c5b4] bg-[#f4efe7] p-6`} data-reveal data-testid={`review-card-${index}`}>
              <Quote size={25} strokeWidth={1} className="absolute right-6 top-6 text-[#c1785a]/60" />
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#536d72] text-xs font-bold text-[#f7f3eb]">{review.initials}</span>
                <div><p className="text-sm font-semibold text-[#26383d]">{review.name}</p><p className="text-xs text-[#778180]">{review.location}</p></div>
              </div>
              <div className="mt-7 flex gap-1">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="#b66b52" strokeWidth={0} />)}</div>
              <p className="mt-5 font-display text-[23px] leading-[1.08] text-[#34464a]">“{review.text}”</p>
              <p className="mt-auto pt-6 font-mono-label text-[9px] uppercase text-[#8b918d]">{review.date} · Illustrative</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', service: 'Not sure yet', message: '' });

  const updateField = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-[#d3c8b9] bg-[#f4efe7] p-7 md:p-10" data-testid="status-quote-success">
        <div className="flex h-12 w-12 items-center justify-center bg-[#c1785a] text-[#f7f3eb]"><Check size={25} /></div>
        <h3 className="mt-8 font-display text-4xl leading-none text-[#26383d]">We have your note.</h3>
        <p className="mt-4 max-w-[390px] text-sm leading-6 text-[#596667]">Thanks, {form.name || 'there'}. A Roofing Kansas team member will reach out soon to talk through what you are seeing and find a good time to take a look.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href="tel:+17855550184" className="focus-ring inline-flex items-center justify-center gap-2 bg-[#26383d] px-4 py-3 text-sm font-semibold text-[#f7f3eb]" data-testid="link-success-phone"><Phone size={16} /> Call if it is urgent</a>
          <button type="button" onClick={() => setSubmitted(false)} className="focus-ring px-4 py-3 text-sm font-semibold text-[#a76049]" data-testid="button-submit-another">Send another request</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#d3c8b9] bg-[#f4efe7] p-6 md:p-8" data-testid="form-quote">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#26383d]">Your name <input required value={form.name} onChange={(event) => updateField('name', event.target.value)} type="text" placeholder="First and last" className="focus-ring mt-2 w-full border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-[#969a93] focus:border-[#a76049]" data-testid="input-quote-name" /></label>
        <label className="text-xs font-semibold text-[#26383d]">Phone number <input required value={form.phone} onChange={(event) => updateField('phone', event.target.value)} type="tel" placeholder="(785) 555-0184" className="focus-ring mt-2 w-full border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-[#969a93] focus:border-[#a76049]" data-testid="input-quote-phone" /></label>
        <label className="text-xs font-semibold text-[#26383d]">Email <input value={form.email} onChange={(event) => updateField('email', event.target.value)} type="email" placeholder="you@example.com" className="focus-ring mt-2 w-full border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-[#969a93] focus:border-[#a76049]" data-testid="input-quote-email" /></label>
        <label className="text-xs font-semibold text-[#26383d]">Property address <input required value={form.address} onChange={(event) => updateField('address', event.target.value)} type="text" placeholder="Street, city, Kansas" className="focus-ring mt-2 w-full border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-[#969a93] focus:border-[#a76049]" data-testid="input-quote-address" /></label>
        <label className="text-xs font-semibold text-[#26383d] sm:col-span-2">What can we help with? <select value={form.service} onChange={(event) => updateField('service', event.target.value)} className="focus-ring mt-2 w-full border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal text-[#596667] outline-none focus:border-[#a76049]" data-testid="select-quote-service"><option>Not sure yet</option><option>Roof replacement</option><option>Storm or hail damage</option><option>Roof repair or leak</option><option>Inspection / maintenance</option></select></label>
        <label className="text-xs font-semibold text-[#26383d] sm:col-span-2">A few details <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} rows={3} placeholder="Tell us what you have noticed, or what the storm left behind." className="focus-ring mt-2 w-full resize-none border-b border-[#b8afa1] bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-[#969a93] focus:border-[#a76049]" data-testid="textarea-quote-message" /></label>
      </div>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[250px] text-[11px] leading-5 text-[#7b817e]">No obligation. No hard sell. Just a useful next conversation.</p>
        <button type="submit" className="focus-ring group inline-flex items-center justify-center gap-4 bg-[#c1785a] px-5 py-4 text-sm font-semibold text-[#f7f3eb] transition-colors hover:bg-[#a76049]" data-testid="button-submit-quote">Send my request <Send size={16} className="transition-transform group-hover:translate-x-1" /></button>
      </div>
    </form>
  );
}

function QuoteSection() {
  return (
    <section id="quote" className="scroll-mt-8 bg-[#f2ede4] py-24 md:py-32">
      <div className="container-wide grid gap-12 md:grid-cols-[.82fr_1.18fr] md:gap-20">
        <div className="reveal" data-reveal>
          <SectionLabel>Let’s make a plan</SectionLabel>
          <h2 className="mt-5 font-display text-6xl leading-[.88] tracking-[-0.025em] text-[#26383d] md:text-[5.5rem]">A little peace of mind starts here.</h2>
          <p className="mt-7 max-w-[370px] text-[15px] leading-7 text-[#596667]">Share a few details and we will follow up with a useful next step. If the roof can wait, we will say so. If it cannot, we will help you move quickly.</p>
          <div className="mt-10 border-l-2 border-[#c1785a] pl-5">
            <p className="font-display text-2xl leading-tight text-[#34464a]">Prefer a human voice?</p>
            <a href="tel:+17855550184" className="focus-ring mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#a76049]" data-testid="link-quote-phone"><Phone size={16} /> (785) 555-0184</a>
          </div>
        </div>
        <div className="reveal reveal-delay-2" data-reveal><QuoteForm /></div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <section className="bg-[#d8c8b5] py-20 md:py-24">
      <div className="container-wide grid gap-10 md:grid-cols-[.72fr_1.28fr] md:gap-24">
        <div className="reveal" data-reveal><SectionLabel>Good to know</SectionLabel><h2 className="mt-5 font-display text-5xl leading-[.9] text-[#26383d] md:text-6xl">Questions, answered plainly.</h2></div>
        <div className="reveal divide-y divide-[#b8a995] border-y border-[#b8a995]" data-reveal>
          {faqs.map((faq, index) => (
            <div key={faq.question} data-testid={`faq-item-${index}`}>
              <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="focus-ring flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold text-[#26383d]" aria-expanded={openFaq === index} data-testid={`button-faq-${index}`}>
                {faq.question}<ChevronDown size={18} className={`shrink-0 text-[#a76049] transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === index && <p className="max-w-[620px] pb-6 pr-8 text-sm leading-6 text-[#596667]" data-testid={`text-faq-answer-${index}`}>{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d282c] py-12 text-[#f7f3eb] md:py-16">
      <div className="container-wide">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <a href="#" className="focus-ring inline-flex items-center gap-3" data-testid="link-footer-brand">
              <span className="flex h-10 w-10 items-center justify-center border border-[#d8c8b5]/50 text-[#e7b58d]"><span className="font-display text-2xl">R</span></span>
              <span className="leading-none"><span className="block text-[15px] font-bold tracking-[0.18em]">ROOFING</span><span className="block pt-1 text-[10px] tracking-[0.39em] text-[#d8c8b5]">KANSAS</span></span>
            </a>
            <p className="mt-7 max-w-[280px] font-display text-3xl leading-none text-[#d8c8b5]">A steady roof in unsettled weather.</p>
          </div>
          <div><p className="eyebrow text-[#e7b58d]">Explore</p><div className="mt-5 flex flex-col items-start gap-3 text-sm text-[#bdc5c1]"><a href="#services" className="focus-ring hover:text-[#e7b58d]" data-testid="link-footer-services">Services</a><a href="#why-us" className="focus-ring hover:text-[#e7b58d]" data-testid="link-footer-why">Why Roofing Kansas</a><a href="#reviews" className="focus-ring hover:text-[#e7b58d]" data-testid="link-footer-reviews">Reviews</a></div></div>
          <div><p className="eyebrow text-[#e7b58d]">Reach us</p><div className="mt-5 flex flex-col items-start gap-3 text-sm text-[#bdc5c1]"><a href="tel:+17855550184" className="focus-ring hover:text-[#e7b58d]" data-testid="link-footer-phone">(785) 555-0184</a><a href="#quote" className="focus-ring hover:text-[#e7b58d]" data-testid="link-footer-quote">Request a quote</a><span>Serving Kansas, from city to prairie.</span></div></div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-[10px] tracking-[0.08em] text-[#82908d] sm:flex-row"><span>© 2025 Roofing Kansas. All rights reserved.</span><span>Licensed where required · Fully insured · Built with care</span></div>
      </div>
    </footer>
  );
}

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain min-h-[100dvh] overflow-hidden">
      <NavBar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyUs />
        <Process />
        <ProjectProof />
        <Reviews />
        <QuoteSection />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;