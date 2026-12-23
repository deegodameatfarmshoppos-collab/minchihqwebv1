import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  Users,
  Clock,
  BarChart2,
  ShieldCheck,
  Heart,
  UserCheck,
  Palmtree,
  Leaf,
  Target,
  Moon,
  Users2,
  Monitor,
  Sparkles,
  Handshake,
  Camera,
  TrendingUp,
  Crown,
  UserCog,
  HardHat,
  Calculator,
  LineChart,
  Rocket,
  RefreshCw,
  MessageSquare,
  MapPin,
  UtensilsCrossed,
  Hotel,
  Bed,
  Star,
  Store,
  ChevronDown,
  Check,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

/* ─── Wave divider SVG ─── */
function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-16 sm:h-20"
      >
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill="url(#waveGrad)"
        />
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5C1A" />
            <stop offset="100%" stopColor="#FFCB01" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ─── Icon card used in pain-points, benefits, etc. ─── */
function IconCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="group relative flex flex-col gap-3 border-l-2 border-navy-100 pl-5 transition-all duration-300 hover:border-brand-orange">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-5 w-5 text-brand-orange" />
      </span>
      <h3 className="text-base font-bold text-navy-800">{title}</h3>
      <p className="text-sm leading-relaxed text-navy-500">{body}</p>
    </div>
  );
}

/* ─── Section header helper ─── */
function SectionHeader({
  pre,
  title,
  highlight,
  body,
  center = false,
}: {
  pre?: string;
  title: string;
  highlight?: string;
  body?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}>
      {pre && (
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
            {pre}
          </span>
        </Reveal>
      )}
      <Reveal delay={1}>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 sm:text-5xl">
          {title}{' '}
          {highlight && <span className="gradient-brand-text">{highlight}</span>}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={2}>
          <p className="mt-5 text-lg leading-relaxed text-navy-500">{body}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ─── FAQ item ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-navy-100">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-navy-800">{q}</span>
        <ChevronDown
          className={`mt-0.5 h-4 w-4 shrink-0 text-navy-400 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden text-sm leading-relaxed text-navy-500 transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-40 opacity-100 pb-5' : 'max-h-0 opacity-0'
        }`}
      >
        {a}
      </div>
    </div>
  );
}

/* ─── Client list ─── */
const imageSources = {
  hero: 'https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  reality: 'https://images.pexels.com/photos/5899096/pexels-photo-5899096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  balance: 'https://images.pexels.com/photos/8623373/pexels-photo-8623373.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  forward: 'https://images.pexels.com/photos/39219411/pexels-photo-39219411.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  hands: 'https://images.pexels.com/photos/8938259/pexels-photo-8938259.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  partnership: 'https://images.pexels.com/photos/36729739/pexels-photo-36729739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  investment: 'https://images.pexels.com/photos/319941/pexels-photo-319941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  contact: 'https://images.pexels.com/photos/10975691/pexels-photo-10975691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const clientLogos = [
  'Malu','Cactus','The Roost','Breathe Collections','A2','Crave','Hakuna Matata','Kisa',
  'Dream Cabana','The Cinnamon Trail','Mellow','Kabala Sunset','Aliment','COCO Kitchen',
  'Rollingpin','Ling','Tapioca','Crust','Heimat Hugs','KOBA Lounge','Smoke Kitchen',
  'Shans Star','The Bus Stop','Unsung','Baboo Ocean','Kabalana Surf Hostel','Cozy Corner',
  'HASHI Japanese','K Plus Food','Lamana','Mermaids Kitchen','Roaming Retreat','Tap Bar',
  'The Garlic','Townhouse','Zupiri',
];

/* ─── FAQs ─── */
const faqs = [
  { q: 'What is MinchiHQ?', a: 'A managed business service that organises your business information, runs key operations and delivers useful insights.' },
  { q: 'Do we need to assign a person?', a: 'Yes. Please assign one point of contact from your side for uploading documents and all communications with our team.' },
  { q: 'How soon can we get started?', a: 'We can start immediately after a brief discussion and business inspection.' },
  { q: 'Will it disrupt our day-to-day operations?', a: "No. There's no training, no process changes and no extra work for your team." },
  { q: 'What do we need to provide?', a: 'Your business documents (e.g., bills, invoices, receipts, statements, payroll, etc.) regularly.' },
  { q: 'Who does the work?', a: 'Our dedicated MinchiHQ team manages the data, verification, setup and ongoing operations for you.' },
  { q: 'Which businesses is it for?', a: 'Cafes, restaurants, hotels, hostels, resorts and other hospitality & tourism businesses (including multi-location setups).' },
  { q: "What's included in the service?", a: 'Business operations, connected apps, management finance, AI insights, professional access and ongoing support.' },
  { q: 'How is the monthly fee decided?', a: 'The fee is customised based on your business size, locations and specific requirements.' },
  { q: 'When will we know the monthly fee?', a: 'Within Days 1 – 3, after an initial business inspection and understanding your needs.' },
  { q: 'What kind of insights do we get?', a: 'Clear and practical insights on performance, costs, staff, stock and overall business health.' },
  { q: 'Is our business data safe?', a: 'Yes. Your data is securely managed with modern, enterprise-grade security and access controls.' },
  { q: 'Can our accountant or auditor access it?', a: 'Yes. You can give access to your accountant, auditor or other professionals (e.g., tax, compliance) when needed.' },
  { q: 'Does it work for multiple locations?', a: 'Yes. MinchiHQ is designed to support single or multi-location businesses under one connected setup.' },
  { q: 'Can it grow with our business?', a: "Yes. It's built to scale — you can add modules, locations and services as your business grows." },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Business. Refreshed. | MinchiHQ"
        description="A complete business ecosystem for hospitality, F&B and tourism businesses in Sri Lanka. People-powered, technology-enabled — MinchiHQ delivers real outcomes, not just software."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Business. Refreshed. | MinchiHQ',
            '/',
            'A complete business ecosystem for hospitality, F&B and tourism businesses in Sri Lanka.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ══════════════════════════════════════════════════════
          PAGE 1 — HERO
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white pt-24 pb-0 lg:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            {/* Left — text */}
            <div className="relative z-10 pb-10 lg:pb-20">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500">
                  <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                  A KEENFOR COMPANY
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-6 font-display text-6xl font-extrabold leading-[0.95] tracking-tightest text-navy-800 sm:text-7xl lg:text-8xl">
                  Business.<br />
                  <span className="gradient-brand-text">Refreshed.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <div className="mt-5 h-1 w-12 rounded-full gradient-brand" />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-500">
                  A complete business ecosystem for hospitality, F&B and tourism businesses in Sri Lanka.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.45)]"
                  >
                    Let's Talk
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/overview"
                    className="group inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-7 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3 hover:border-navy-300"
                  >
                    Explore Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>

              {/* Industry type pills */}
              <Reveal delay={4}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  {[
                    { icon: UtensilsCrossed, label: 'F&B' },
                    { icon: Hotel, label: 'Hotels & Villas' },
                    { icon: Bed, label: 'Hostels & Stays' },
                    { icon: Palmtree, label: 'Resorts' },
                    { icon: Star, label: 'Events & Experiences' },
                    { icon: Store, label: 'Multi-Location' },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1.5 text-xs font-medium text-navy-600"
                    >
                      <item.icon className="h-3.5 w-3.5 text-brand-orange" />
                      {item.label}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right — photo with wave overlay */}
            <Reveal delay={1} className="relative h-[460px] overflow-hidden fade-left-bottom sm:h-[540px] lg:h-[640px]">
              <img
                src={imageSources.hero}
                alt="Beachfront hospitality resort at sunset"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Gradient wave overlay at the bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/60 to-transparent" />
              {/* Decorative wave shape */}
              <div className="absolute -bottom-1 left-0 right-0">
                <svg viewBox="0 0 800 60" preserveAspectRatio="none" className="w-full h-14">
                  <path d="M0,20 C133,60 267,0 400,30 C533,60 667,0 800,20 L800,60 L0,60 Z" fill="white" />
                </svg>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 2 — THE REALITY
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                pre="The Reality"
                title="The reality of running a"
                highlight="business."
                body="It's rewarding, but it can also be overwhelming — especially when you're expected to be everywhere and handle everything."
              />
            </div>
            <Reveal delay={1} className="relative h-72 overflow-hidden fade-left sm:h-80">
              <img
                src={imageSources.reality}
                alt="Business owner stressed at laptop"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </Reveal>
          </div>
        </div>

        {/* Wave */}
        <WaveDivider />

        {/* Pain-point cards */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: FileText, title: 'Too many documents', body: 'Bills, receipts, invoices, reports... it never ends.' },
              { icon: Users, title: 'Too many responsibilities', body: 'People, operations, stock, money, compliance and more.' },
              { icon: Clock, title: 'Not enough time', body: 'Important work often gets postponed or rushed.' },
              { icon: BarChart2, title: 'Limited visibility', body: "It's hard to see the full picture and make confident decisions." },
              { icon: ShieldCheck, title: 'Growing regulatory pressure', body: 'Tax, VAT, EPF/ETF, and other compliance needs keep increasing.' },
              { icon: Heart, title: 'The personal cost', body: 'Stress, less family time, missed experiences and a constant mental load.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <IconCard icon={item.icon} title={item.title} body={item.body} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 3 — A BETTER BALANCE
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#FFFBF5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal delay={1} className="order-2 lg:order-1 relative h-80 overflow-hidden fade-right-bottom sm:h-[26rem] lg:-ml-20">
              <img
                src={imageSources.balance}
                alt="Family enjoying life on the beach"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeader
                pre="A Better Balance"
                title="Business shouldn't consume"
                highlight="your life."
                body="A successful business should create more freedom, not take it away."
              />
            </div>
          </div>

          <WaveDivider />

          <div className="pt-16">
            <Reveal>
              <h3 className="text-xl font-bold text-navy-800 mb-8">Imagine having more...</h3>
            </Reveal>
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { icon: Users2, title: 'Family time', body: 'Be more present for the people who matter most.' },
                { icon: Palmtree, title: 'Personal freedom', body: 'Travel, explore and enjoy life without constant business stress.' },
                { icon: Leaf, title: 'Better wellbeing', body: 'Less pressure, more peace of mind.' },
                { icon: Target, title: 'Time for what matters', body: 'Focus on growth, strategy and new opportunities.' },
                { icon: Moon, title: 'A calmer mind', body: 'Sleep better, worry less and feel in control again.' },
              ].map((item, i) => (
                <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <IconCard icon={item.icon} title={item.title} body={item.body} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={2}>
              <div className="mt-10 flex items-start gap-4 rounded-2xl border-l-4 border-brand-orange bg-white px-7 py-5 shadow-sm">
                <p className="text-lg font-bold text-navy-800">
                  It's possible —{' '}
                  <span className="gradient-brand-text">with the right support.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 4 — A DIFFERENT WAY FORWARD
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#FFFBF5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative z-10">
              <SectionHeader
                pre="A Different Way Forward"
                title="A different way"
                highlight="forward."
              />
              <Reveal delay={2}>
                <p className="mt-5 text-lg leading-relaxed text-navy-500">
                  Meet MinchiHQ — an{' '}
                  <strong className="text-navy-800">Outcome-as-a-Service (OaaS)</strong>{' '}
                  that takes care of the information behind your business, so you can focus on what truly matters.
                </p>
              </Reveal>
            </div>
            <Reveal delay={1} className="relative h-72 overflow-hidden fade-left sm:h-80">
              <img
                src={imageSources.forward}
                alt="Relaxed entrepreneur at laptop"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
          </div>
        </div>

        <WaveDivider />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-navy-800">
              An OaaS<sup className="text-sm">®</sup> (Outcome-as-a-Service).
            </h3>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-3 max-w-2xl text-navy-500">
              A people-powered, technology-enabled service that delivers real outcomes — not just software.
            </p>
          </Reveal>
          <div className="mt-10 divide-y divide-navy-100 border-y border-navy-100 sm:grid sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {[
              { icon: Users, title: 'People', body: 'A dedicated team that gets the work done for you.' },
              { icon: Monitor, title: 'Technology', body: 'Simple, connected tools to capture, organise and manage information.' },
              { icon: Sparkles, title: 'Intelligence', body: 'AI-powered insights to give you clarity and control.' },
              { icon: Handshake, title: 'Outcomes', body: 'More time, less stress and a business that runs with greater visibility.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <IconCard icon={item.icon} title={item.title} body={item.body} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-navy-100 bg-white px-7 py-5">
              <img src="/Minchi_Logo.png" alt="MinchiHQ" className="h-10 w-10 object-contain" />
              <p className="text-lg font-bold text-navy-800">
                You run your business.{' '}
                <span className="gradient-brand-text">We take care of the rest.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 5 — YOUR BUSINESS IN YOUR HANDS
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#FFFBF5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                pre="Your Business, in Your Hands"
                title="Your Business,"
                highlight="in Your Hands."
                body="A simple, powerful way to capture records, keep your business organised and get clear insights — anytime, anywhere."
              />
              <Reveal delay={3}>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: Camera, title: 'Capture & Upload', body: 'Send invoices, receipts and business documents in seconds.' },
                    { icon: BarChart2, title: 'Check Insights', body: "See what's happening in your business at a glance." },
                    { icon: Sparkles, title: 'Ask Minchi', body: 'Get clear answers, analysis and guidance for better decisions.' },
                  ].map((f) => (
                    <div key={f.title} className="rounded-2xl border border-navy-100 bg-white p-5">
                      <f.icon className="h-5 w-5 text-brand-orange mb-3" />
                      <p className="text-sm font-bold text-navy-800">{f.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-navy-500">{f.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={1} className="relative h-80 overflow-hidden fade-left-bottom sm:h-[30rem] lg:mr-[-8rem]">
              <img
                src={imageSources.hands}
                alt="Business owner using mobile app"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-navy-100 bg-white px-7 py-5">
              <img src="/Minchi_Logo.png" alt="" className="h-10 w-10 object-contain" />
              <div>
                <p className="text-base font-bold text-navy-800">Simple. Practical. Powerful.</p>
                <p className="text-sm text-navy-500">Everything you need to run a more organised and valuable business.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TRUSTED BY — marquee
      ══════════════════════════════════════════════════════ */}
      <section className="relative bg-white py-16 overflow-hidden border-y border-navy-100">
        <Reveal>
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
            Trusted by growing businesses
          </p>
        </Reveal>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
          <div className="marquee w-max items-center gap-14 pr-14">
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex shrink-0 items-center gap-2.5 text-base font-display font-semibold text-navy-300 whitespace-nowrap"
              >
                <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 12 — EVERYONE BENEFITS
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative mb-16 border-b-2 border-brand-orange pb-10">
            <WaveDivider />
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <Reveal>
                <h2 className="font-display text-4xl font-extrabold leading-tight text-navy-800 sm:text-5xl">
                  Everyone benefits.
                </h2>
              </Reveal>
              <Reveal delay={1}>
                <p className="mt-4 max-w-2xl text-lg text-navy-500">
                  MinchiHQ brings clarity, control and confidence to everyone who is part of your business.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Crown,
                title: 'Owners',
                body: 'More time, less stress and a clearer view of the business — anywhere, anytime.',
                checks: ['Real business visibility and control.', 'Stay informed, even when you\'re not on-site.', 'Make faster, confident decisions.'],
              },
              {
                icon: UserCog,
                title: 'Managers',
                body: 'The right information to run daily operations smoothly and efficiently.',
                checks: ['Track performance easily.', 'Manage teams and resources.', 'Keep operations on target.'],
              },
              {
                icon: HardHat,
                title: 'Staff',
                body: 'Simple, practical tools that make everyday work easier.',
                checks: ['Easy to use, on any device.', 'Clear tasks and records.', 'Less paperwork, more focus.'],
              },
              {
                icon: Calculator,
                title: 'Accountants',
                body: 'Organised, accurate and ready information for compliance and reporting.',
                checks: ['Access the right data anytime.', 'Simpler reconciliation and reporting.', 'Be audit and tax ready.'],
              },
              {
                icon: LineChart,
                title: 'Investors',
                body: 'A trusted, transparent view of performance, operations and growth.',
                checks: ['Real, reliable business insights.', 'Greater transparency and control.', 'Confidence in long-term value.'],
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className={`h-full rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.14)] ${i === 0 ? 'border-orange-100 bg-[#FFF4E8] lg:col-span-2' : 'border-navy-100 bg-white'}`}>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50">
                    <item.icon className="h-5 w-5 text-brand-orange" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-800">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">{item.body}</p>
                  <ul className="mt-4 space-y-2">
                    {item.checks.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs text-navy-600">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-50">
                          <Check className="h-2.5 w-2.5 text-brand-orange" />
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-navy-100 bg-navy-50 px-7 py-5">
              <img src="/Minchi_Logo.png" alt="" className="h-10 w-10 object-contain" />
              <p className="text-base font-bold text-navy-800">
                A stronger, more aligned business.{' '}
                <span className="gradient-brand-text">Better decisions, at every level.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 15 — A PARTNERSHIP
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#FFFBF5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                pre="A Partnership"
                title="A partnership, not another"
                highlight="software purchase."
                body="MinchiHQ is an outcome-focused service that gives you the people, technology and clarity to run a healthier, more valuable business."
              />
            </div>
            <Reveal delay={1} className="relative h-72 overflow-hidden fade-left sm:h-80">
              <img
                src={imageSources.partnership}
                alt="Confident cafe owner"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
          </div>
        </div>

        <WaveDivider />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Users, title: 'A Team for Your Business', body: 'A dedicated team that works behind the scenes for you.' },
              { icon: Monitor, title: 'A Complete Platform', body: 'Business apps, finance, insights and professional access — all connected.' },
              { icon: Rocket, title: 'Ready in 28 Days', body: 'Get organised and up and running in just 28 days.' },
              { icon: Target, title: 'Real Business Outcomes', body: 'More control, better decisions, compliance readiness and long-term value.' },
              { icon: RefreshCw, title: 'No Disruption', body: 'No training, no process changes and no extra work for your team.' },
              { icon: TrendingUp, title: 'Built to Grow', body: 'A scalable foundation for more locations, new investments and future expansion.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <IconCard icon={item.icon} title={item.title} body={item.body} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-navy-100 bg-white px-7 py-6">
              <img src="/Minchi_Logo.png" alt="" className="h-12 w-12 object-contain" />
              <div className="flex-1">
                <p className="text-xl font-extrabold text-navy-800">Let's Refresh.</p>
                <p className="text-sm text-navy-500 mt-1">Business. Refreshed.</p>
              </div>
              <ul className="space-y-1.5">
                {['Run your business with less stress.', 'Get clear, trusted information.', 'Focus on what matters most — growth.'].map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm text-navy-600">
                    <Check className="h-4 w-4 text-brand-orange shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 16 — INVESTMENT / PRICING
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                pre="Pricing & Investment"
                title="Your investment, tailored to"
                highlight="your business."
                body="Every business is different. That's why we provide a customised monthly fee based on your business size, locations and specific requirements."
              />
            </div>
            <Reveal delay={1} className="relative h-72 overflow-hidden fade-left sm:h-80">
              <img
                src={imageSources.investment}
                alt="Tropical Sri Lanka beach sunset"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
          </div>
        </div>

        <WaveDivider />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Pricing card */}
            <Reveal>
              <div className="rounded-3xl border border-navy-100 bg-white p-8 h-full">
                <div className="flex items-start gap-6">
                  <div className="flex flex-col items-center justify-center rounded-2xl gradient-brand px-5 py-4 text-center text-white min-w-[88px]">
                    <span className="text-xs font-semibold uppercase tracking-wide opacity-80">Monthly Fee</span>
                    <span className="mt-1 text-xs opacity-80">Delivered within</span>
                    <span className="mt-1 font-display text-5xl font-extrabold leading-none">28</span>
                    <span className="text-xs font-semibold uppercase tracking-wide mt-1">DAYS</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy-800">A simple and clear process.</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500">
                      After an initial business inspection, we will provide a customised monthly fee within Days 1 – 3, with a clear scope and inclusion.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* What's included */}
            <Reveal delay={1}>
              <div className="rounded-3xl border border-navy-100 bg-white p-8 h-full">
                <h3 className="text-lg font-bold text-navy-800 mb-4">What's Included</h3>
                <p className="text-sm text-navy-500 mb-6">A complete, managed service to run and grow your business.</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {['Minchi Business','Minchi Apps','Minchi AI','Minchi Pro','Dedicated Team','Setup & Onboarding','Ongoing Support'].map((item) => (
                    <div key={item} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-2.5 text-xs font-semibold text-navy-700">
                      <Check className="h-3.5 w-3.5 text-brand-orange shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-navy-100 bg-navy-50 px-7 py-5">
              <BarChart2 className="h-8 w-8 text-brand-orange shrink-0" />
              <div>
                <p className="font-bold text-navy-800">A flexible investment that grows with you.</p>
                <div className="mt-2 flex flex-wrap gap-4">
                  {['Based on your business needs.','Transparent scope and pricing.','Scale up or adjust as your business grows.'].map((c) => (
                    <span key={c} className="flex items-center gap-1.5 text-sm text-navy-600">
                      <Check className="h-3.5 w-3.5 text-brand-orange shrink-0" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 19 — FAQs
      ══════════════════════════════════════════════════════ */}
      <section className="relative bg-[#FFFBF5] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader
                pre="FAQs"
                title="Frequently Asked"
                highlight="Questions."
                body="Quick answers to the most common questions about working with MinchiHQ."
              />
              <Reveal delay={3}>
                <a
                  href="https://wa.me/94777640246"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.4)]"
                >
                  Chat with Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Reveal>
            </div>
            <Reveal delay={1}>
              <div>
                {faqs.map((faq) => (
                  <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PAGE 17 — LET'S TALK / CTA
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-navy-800 py-24 lg:py-32">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Reveal>
                <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tightest text-white sm:text-6xl">
                  Let's talk about{' '}
                  <span className="gradient-brand-text">your business.</span>
                </h2>
              </Reveal>
              <Reveal delay={1}>
                <p className="mt-5 text-lg leading-relaxed text-navy-200">
                  A short conversation is all it takes to understand your business, explore the possibilities and see how MinchiHQ can help.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <div className="mt-8 flex flex-wrap gap-4 text-sm text-navy-300">
                  {['Understand your business', 'Explore the right solution', 'Get a clear plan & investment', 'Start your 28-day journey'].map((step) => (
                    <span key={step} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full gradient-brand shrink-0" />
                      {step}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-6 space-y-2 text-sm text-navy-300">
                  <p>minchihq.com</p>
                  <p>hi@minchihq.com</p>
                  <p>+94 777 640 246</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={1} className="relative h-72 overflow-hidden fade-left sm:h-80">
              <img
                src={imageSources.contact}
                alt="Laptop and coffee at tropical beach workspace"
                className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <MessageSquare className="h-7 w-7 text-brand-orange mb-4" />
                <h3 className="text-lg font-bold text-white">Business Chat</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">
                  Have a quick, focused conversation about your business, goals and needs.
                </p>
                <a
                  href="https://wa.me/94777640246"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:gap-3"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <MapPin className="h-7 w-7 text-brand-orange mb-4" />
                <h3 className="text-lg font-bold text-white">Business Visit</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">
                  Prefer a deeper discussion? We can visit your business, see your operations and recommend the right approach.
                </p>
                <Link
                  to="/contact"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/10"
                >
                  Request a Visit
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
