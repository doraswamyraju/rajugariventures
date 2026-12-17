import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  MessageSquare,
  Phone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  CLIENT_LOGOS_MARQUEE,
  CLIENT_WEBSITES,
  FLAGSHIP_ECOSYSTEMS,
  WebsiteProject,
} from '../data/projects';

type IndustryFilter = 'All' | WebsiteProject['industry'];

const INDUSTRY_FILTERS: IndustryFilter[] = [
  'All',
  'Travel & Hospitality',
  'Real Estate & Energy',
  'IT, Telecom & Industrial',
  'Software & POS',
  'Community & Non-Profit',
];

const TRUST_BADGES = [
  { src: '/images/trust-logos/iso-certified.png', alt: 'ISO Certified' },
  { src: '/images/trust-logos/msme.png', alt: 'MSME Registered' },
  { src: '/images/trust-logos/startup-india.png', alt: 'Startup India Recognized' },
];

const SectionHeading = ({
  subtitle,
  title,
  description,
  align = 'center',
}: {
  subtitle: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) => (
  <div className={`mb-14 ${align === 'center' ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-3xl'}`}>
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/25 text-brand-orange font-mono text-[11px] uppercase tracking-[0.22em] mb-5 ${
        align === 'center' ? 'mx-auto' : ''
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
      {subtitle}
    </div>
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase leading-[0.94] tracking-tight text-white">
      {title}
    </h2>
    {description && (
      <p className="text-white/60 text-base md:text-lg mt-5 leading-relaxed font-light">
        {description}
      </p>
    )}
  </div>
);

const Home = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const [selectedAppIndex, setSelectedAppIndex] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState<IndustryFilter>('All');

  const activeApp = FLAGSHIP_ECOSYSTEMS[selectedAppIndex];
  const filteredWebsites =
    activeIndustry === 'All'
      ? CLIENT_WEBSITES
      : CLIENT_WEBSITES.filter((site) => site.industry === activeIndustry);

  return (
    <>
      <Helmet>
        <title>Rajugari Ventures | Web, Android & iOS Apps, Software & AI Growth</title>
        <meta
          name="description"
          content="Rajugari Ventures builds production websites, Android & iOS apps, custom POS/CRM software, AI automation systems, and digital marketing engines."
        />
      </Helmet>

      {/* 1. HERO SECTION + INTERACTIVE DEVICE STAGE */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 overflow-hidden bg-[#030509]"
      >
        {/* Atmospheric Glows + Grid */}
        <div className="absolute inset-0 grid-bg opacity-25" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-40 left-1/4 w-[650px] h-[650px] rounded-full bg-brand-orange/15 blur-[150px] pointer-events-none"
        />
        <div className="absolute bottom-0 right-0 w-[550px] h-[550px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/85">
                  Web • Android • iOS • Software • AI
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.4rem] font-display font-bold uppercase leading-[0.88] tracking-tighter mb-6"
              >
                <span className="text-white block">Build Beyond</span>
                <span className="text-gradient-orange block mt-1">Websites.</span>
                <span className="text-white/90 text-3xl sm:text-4xl md:text-5xl block mt-3 tracking-tight font-semibold">
                  Apps, Software & AI That Scale.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-base sm:text-lg text-white/65 max-w-xl mb-8 leading-relaxed font-light"
              >
                We engineer complete digital ecosystems—high-converting <strong className="text-white font-medium">websites</strong>, production <strong className="text-white font-medium">Android & iOS apps</strong>, custom <strong className="text-white font-medium">POS & CRM software</strong>, <strong className="text-white font-medium">AI automation</strong>, and ROI-driven <strong className="text-white font-medium">digital marketing</strong>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="flex flex-col sm:flex-row gap-4 mb-10"
              >
                <Link
                  to="/contact"
                  className="bg-brand-orange text-black px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white transition-all flex items-center justify-center gap-2 shadow-[0_0_35px_rgba(255,107,0,0.35)]"
                >
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#flagship-apps"
                  className="bg-white/[0.04] border border-white/15 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/10 hover:border-white/30 transition-all flex items-center justify-center gap-2"
                >
                  Explore Live Work <Layers className="w-4 h-4 text-brand-orange" />
                </a>
              </motion.div>

              {/* Trust Strip + Mini Proof Numbers */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="flex items-center gap-3">
                  {TRUST_BADGES.map((badge) => (
                    <div
                      key={badge.alt}
                      className="bg-white rounded-xl px-2.5 py-1.5 h-10 flex items-center justify-center shadow-lg"
                    >
                      <img src={badge.src} alt={badge.alt} className="h-6 w-auto object-contain" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="text-xl font-display font-bold text-brand-orange block leading-none">
                      16+
                    </span>
                    <span className="text-white/45 uppercase text-[10px]">Live Platforms</span>
                  </div>
                  <div className="w-px h-7 bg-white/10" />
                  <div>
                    <span className="text-xl font-display font-bold text-white block leading-none">
                      6
                    </span>
                    <span className="text-white/45 uppercase text-[10px]">Web + Android + iOS</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Interactive Desktop + Mobile Device Stage */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="relative"
            >
              <div
                className="absolute -inset-6 rounded-[3rem] blur-3xl opacity-35 transition-colors duration-700 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${activeApp.accentHex}, transparent 70%)` }}
              />

              <div className="relative premium-surface rounded-[2rem] border border-white/15 p-5 sm:p-6 backdrop-blur-2xl">
                {/* Selector Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-5 border-b border-white/10">
                  {FLAGSHIP_ECOSYSTEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedAppIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                        selectedAppIndex === idx
                          ? 'bg-brand-orange text-black font-bold shadow-md shadow-brand-orange/30'
                          : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.shortName}
                    </button>
                  ))}
                </div>

                {/* Animated Device Showcase (Browser + Floating Phone) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeApp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="relative"
                  >
                    {/* Desktop Browser Frame */}
                    <div className="rounded-2xl bg-[#070A12] border border-white/15 overflow-hidden shadow-2xl">
                      {/* Browser Top Bar */}
                      <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <div className="px-3 py-1 rounded-md bg-black/50 border border-white/10 text-[11px] font-mono text-white/70 truncate max-w-[200px] sm:max-w-xs">
                          {activeApp.domain}
                        </div>
                        <span className="text-[10px] font-mono uppercase text-emerald-400">Live</span>
                      </div>

                      {/* Simulated App Interface Canvas */}
                      <div className={`p-5 sm:p-6 bg-gradient-to-br ${activeApp.gradientClass} min-h-[270px] flex flex-col justify-between`}>
                        <div className="pr-0 sm:pr-28">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg shrink-0">
                              <img
                                src={activeApp.logo}
                                alt={activeApp.name}
                                className="w-full h-full object-contain rounded-lg"
                              />
                            </div>
                            <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/50 border border-white/10 text-white/85">
                              {activeApp.category}
                            </span>
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-display font-bold uppercase text-white leading-tight mb-2">
                            {activeApp.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                            {activeApp.tagline}
                          </p>
                        </div>

                        {/* Simulated UI Module Chips */}
                        <div className="grid grid-cols-3 gap-2.5 sm:pr-24">
                          {activeApp.mockCards.map((cardLabel) => (
                            <div
                              key={cardLabel}
                              className="p-3 rounded-xl bg-black/55 border border-white/10 backdrop-blur-md"
                            >
                              <div
                                className="w-5 h-1 rounded-full mb-2"
                                style={{ backgroundColor: activeApp.accentHex }}
                              />
                              <p className="text-[11px] font-medium text-white/90 leading-snug">
                                {cardLabel}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Floating Mobile App Frame (Desktop/Tablet Overlay) */}
                    <div className="hidden sm:flex flex-col justify-between w-40 h-60 rounded-[1.75rem] bg-[#0B101B] border-2 border-white/25 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] absolute -right-3 bottom-14">
                      <div>
                        <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-3" />
                        <div className="rounded-xl bg-white p-2 mb-2.5 flex items-center gap-2 shadow">
                          <img
                            src={activeApp.logo}
                            alt={activeApp.shortName}
                            className="w-8 h-8 object-contain rounded-md shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[8px] font-mono uppercase text-slate-500">App</p>
                            <p className="text-[11px] font-display font-bold text-slate-900 truncate">
                              {activeApp.shortName}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-6 rounded-lg bg-white/10 px-2 flex items-center justify-between">
                            <span className="text-[9px] font-mono text-white/70">Android</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          </div>
                          <div className="h-6 rounded-lg bg-white/10 px-2 flex items-center justify-between">
                            <span className="text-[9px] font-mono text-white/70">iOS</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          </div>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-center">
                        <p className="text-[9px] font-mono text-white/50">{activeApp.mockMetricLabel}</p>
                        <p className="text-[11px] font-bold text-white">{activeApp.mockMetricValue}</p>
                      </div>
                    </div>

                    {/* Footer Action Bar */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-1.5">
                        {activeApp.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-white/85"
                          >
                            {platform === 'Web' ? (
                              <Globe className="w-3 h-3 text-brand-orange" />
                            ) : (
                              <Smartphone className="w-3 h-3 text-brand-orange" />
                            )}
                            {platform}
                          </span>
                        ))}
                      </div>

                      <a
                        href={activeApp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-brand-orange transition-colors"
                      >
                        Open App Link <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EDGE-FADED CLIENT & PLATFORM LOGO TICKER */}
      <section className="py-10 border-y border-white/10 bg-[#070A10] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-6 mb-5 text-center">
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/45">
            Live Client Logos — Websites, Mobile Apps & Software Engineered by Us
          </p>
        </div>
        <div className="mask-x-fade flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-5 px-3">
              {CLIENT_LOGOS_MARQUEE.map((brand) => (
                <a
                  key={`${loopIdx}-${brand.name}`}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-brand-orange/50 transition-all shrink-0 group"
                >
                  {brand.logo ? (
                    <div className="h-9 min-w-9 max-w-[110px] rounded-xl bg-white px-2 py-1 flex items-center justify-center shadow-sm">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="h-full w-auto max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-9 px-3 rounded-xl bg-slate-900 border border-cyan-400/40 flex items-center justify-center">
                      <span className="font-display font-bold text-sm text-white">
                        Rocksvel<span className="text-cyan-400">.</span>
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-display font-semibold uppercase tracking-wide text-white/75 group-hover:text-brand-orange transition-colors">
                    {brand.name}
                  </span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO CAPABILITIES */}
      <section className="py-24 md:py-32 bg-[#030509] relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Core Capabilities"
            title="Five Divisions. One Engineering Partner."
            description="Every digital layer built to work together—websites, mobile apps, enterprise software, AI automation, and digital growth."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1: Web + Android & iOS Apps (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 premium-surface rounded-3xl border border-white/10 hover:border-brand-orange/50 p-8 md:p-10 flex flex-col justify-between transition-all relative overflow-hidden group"
            >
              <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-orange/15 rounded-full blur-3xl group-hover:bg-brand-orange/25 transition-colors pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-brand-orange/15 border border-brand-orange/30 text-brand-orange font-mono text-[11px] uppercase tracking-widest">
                    01 & 02 • Web + Mobile Engineering
                  </span>
                  <div className="flex gap-2">
                    <Globe className="w-5 h-5 text-white/50" />
                    <Smartphone className="w-5 h-5 text-brand-orange" />
                  </div>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold uppercase mb-3">
                  Websites, Android & iOS Apps
                </h3>
                <p className="text-white/65 leading-relaxed max-w-xl mb-8">
                  We build blazing-fast corporate & e-commerce websites alongside native-grade Android and iOS apps shipped through Google Play Console and Apple App Store Connect.
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-3">
                {[
                  { label: 'Web Platforms', val: '16+ Live' },
                  { label: 'Google Play', val: 'Production' },
                  { label: 'App Store iOS', val: 'Distribution' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-black/50 border border-white/10"
                  >
                    <p className="text-[10px] font-mono uppercase text-white/45">{stat.label}</p>
                    <p className="text-sm sm:text-base font-display font-bold text-white mt-1">
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bento 2: AI Automation & Agents (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-5 premium-surface rounded-3xl border border-white/10 hover:border-brand-orange/50 p-8 md:p-10 flex flex-col justify-between transition-all relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-mono text-[11px] uppercase tracking-widest">
                    03 • AI Automation
                  </span>
                  <Cpu className="w-5 h-5 text-purple-300" />
                </div>
                <h3 className="text-3xl font-display font-bold uppercase mb-3">
                  AI Agents & Workflows
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Gemini-powered customer assistants, automated lead qualification, smart review engines, and custom business automations.
                </p>
              </div>

              {/* Mini Visual Automation Pipeline */}
              <div className="rounded-2xl bg-black/60 border border-white/10 p-4 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between text-white/80">
                  <span className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-brand-orange" /> Lead / Customer Trigger
                  </span>
                  <span className="text-emerald-400 text-[10px]">AUTO</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between text-white/80">
                  <span className="flex items-center gap-2">
                    <Bot className="w-3.5 h-3.5 text-purple-400" /> Gemini AI Qualification
                  </span>
                  <span className="text-purple-300 text-[10px]">0.4s</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between text-white/80">
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-sky-400" /> CRM + WhatsApp Sync
                  </span>
                  <span className="text-sky-300 text-[10px]">24/7</span>
                </div>
              </div>
            </motion.div>

            {/* Bento 3: Custom Software & POS/CRM (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="lg:col-span-5 premium-surface rounded-3xl border border-white/10 hover:border-brand-orange/50 p-8 md:p-10 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 font-mono text-[11px] uppercase tracking-widest">
                    04 • Software & SaaS
                  </span>
                  <Code2 className="w-5 h-5 text-sky-300" />
                </div>
                <h3 className="text-3xl font-display font-bold uppercase mb-3">
                  POS, BMS & Custom CRM
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Tailored operational software built around your business—billing, inventory, field staff tracking, and multi-branch dashboards.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['VR Here BMS', 'LetsTrack CRM', 'Sri Balaji POS', 'Custom APIs'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Bento 4: Digital Marketing & Growth (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-7 premium-surface rounded-3xl border border-white/10 hover:border-brand-orange/50 p-8 md:p-10 flex flex-col justify-between transition-all relative overflow-hidden"
            >
              <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[11px] uppercase tracking-widest">
                      05 • Digital Marketing
                    </span>
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-3xl font-display font-bold uppercase mb-3">
                    SEO, Reviews & Performance Growth
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    Rank higher on Google, turn walk-in customers into 5-star reviews automatically, and scale qualified leads with Meta, Google Ads & WhatsApp funnels.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange hover:text-white transition-colors"
                  >
                    Launch Growth Campaign <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visual Growth Chart */}
                <div className="p-5 rounded-2xl bg-black/55 border border-white/10">
                  <div className="flex items-center justify-between text-xs font-mono text-white/50 mb-4">
                    <span>Growth Velocity</span>
                    <span className="text-emerald-400 font-bold">↑ ROI</span>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {[28, 42, 38, 58, 72, 86, 100].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          className="w-full rounded-t-md transition-all"
                          style={{
                            height: `${height}%`,
                            background:
                              i >= 5
                                ? 'linear-gradient(180deg, #FF6B00 0%, #FFB067 100%)'
                                : 'rgba(255,255,255,0.14)',
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. FLAGSHIP OMNICHANNEL PLATFORMS (WEB + ANDROID + IOS) */}
      <section id="flagship-apps" className="py-24 md:py-32 bg-[#070A10] border-y border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/25 text-brand-orange font-mono text-[11px] uppercase tracking-[0.22em] mb-5">
                Web • Android App • iOS App
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase leading-[0.94] tracking-tight">
                Flagship Multi-Platform Products
              </h2>
              <p className="text-white/60 text-base md:text-lg mt-4 leading-relaxed font-light">
                Each platform below was built across <strong className="text-white font-medium">Website, Android, and iOS</strong>. Click any card to visit the platform directly.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 hover:border-brand-orange text-xs font-mono uppercase tracking-widest text-white hover:text-brand-orange transition-all shrink-0"
            >
              View All Work <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {FLAGSHIP_ECOSYSTEMS.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group rounded-[2rem] bg-[#0B0F19] border border-white/10 hover:border-brand-orange/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-2xl"
              >
                {/* Visual Device Composition Header */}
                <div className={`p-6 sm:p-7 bg-gradient-to-br ${project.gradientClass} border-b border-white/10 relative overflow-hidden`}>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full bg-black/60 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-white/85">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 border border-white/15 text-[10px] font-mono uppercase text-white"
                        >
                          {platform === 'Web' ? (
                            <Globe className="w-3 h-3 text-brand-orange" />
                          ) : (
                            <Smartphone className="w-3 h-3 text-brand-orange" />
                          )}
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Overlapping Browser + Phone Wireframe Preview */}
                  <div className="relative flex items-end gap-3">
                    <div className="flex-1 rounded-2xl bg-[#060911]/90 border border-white/15 p-4 backdrop-blur-md shadow-xl">
                      <div className="flex items-center gap-1.5 mb-3 pb-2 border-b border-white/10">
                        <span className="w-2 h-2 rounded-full bg-red-400/70" />
                        <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                        <span className="ml-2 text-[10px] font-mono text-white/50 truncate">
                          {project.domain}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {project.mockCards.map((item) => (
                          <div key={item} className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
                            <div
                              className="w-4 h-1 rounded-full mb-1.5"
                              style={{ backgroundColor: project.accentHex }}
                            />
                            <p className="text-[10px] text-white/80 font-medium truncate">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="hidden sm:flex w-20 h-28 rounded-2xl bg-[#060911]/95 border border-white/25 p-2 flex-col justify-between shadow-2xl shrink-0">
                      <div className="w-6 h-0.5 rounded-full bg-white/30 mx-auto" />
                      <div className="h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow">
                        <img
                          src={project.logo}
                          alt={project.shortName}
                          className="w-full h-full object-contain rounded-md"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="h-1.5 rounded bg-white/15" />
                        <div className="h-1.5 w-2/3 rounded bg-white/10" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-2xl font-display font-bold uppercase text-white group-hover:text-brand-orange transition-colors">
                        {project.name}
                      </h3>
                      <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-brand-orange group-hover:text-black group-hover:border-brand-orange transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed mb-5">{project.tagline}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] text-white/75 border border-white/10"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-mono uppercase text-brand-orange flex items-center gap-1">
                      Visit <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WEBSITES & PORTALS DIRECTORY */}
      <section className="py-24 md:py-32 bg-[#030509]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Live Websites & Portals"
            title="Websites Built Across Industries"
            description="From hospitality and travels to clean energy, real estate, IT consulting, telecom, and non-profits—every site is live and engineered for conversions."
          />

          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {INDUSTRY_FILTERS.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveIndustry(industry)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeIndustry === industry
                    ? 'bg-brand-orange text-black font-bold shadow-lg shadow-brand-orange/25'
                    : 'bg-white/[0.04] text-white/65 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredWebsites.map((site) => (
              <a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl premium-surface border border-white/10 hover:border-brand-orange/60 transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {site.logo ? (
                        <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md shrink-0">
                          <img
                            src={site.logo}
                            alt={site.name}
                            className="w-full h-full object-contain rounded-md"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-[#0B1220] border border-cyan-400/40 flex items-center justify-center font-display font-bold text-sm text-white shrink-0">
                          R<span className="text-cyan-400">.</span>
                        </div>
                      )}
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full truncate">
                        {site.industry}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-brand-orange transition-colors shrink-0" />
                  </div>

                  <h3 className="text-lg font-display font-bold uppercase text-white group-hover:text-brand-orange transition-colors mb-1.5">
                    {site.name}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-5">{site.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/45 group-hover:text-brand-orange transition-colors">
                  <span className="truncate">{site.domain}</span>
                  <span className="shrink-0">Open Site ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROPRIETARY PRODUCTS & AI LAB */}
      <section className="py-24 bg-[#070A10] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="In-House Product Lab"
            title="Products Built By Our Team"
            description="Proprietary platforms running live under Rajugari Ventures—proving our full-stack & AI engineering in production."
          />

          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/swarnaamahal"
              className="group p-8 rounded-3xl premium-surface border border-white/10 hover:border-amber-400/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 mb-6">
                  <div className="text-amber-400 text-sm tracking-widest mb-1">★ ★ ★ ★ ★</div>
                  <p className="text-xs text-white/75 font-medium">
                    One-time review pool → clipboard copy → Google Maps redirect
                  </p>
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-2 group-hover:text-amber-400 transition-colors">
                  Google Review Engine
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Multi-client review landing pages with pool management, logo customization, and low-inventory email alerts.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange">
                View Live Demo <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/ai-masterclass"
              className="group p-8 rounded-3xl premium-surface border border-white/10 hover:border-brand-orange/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 mb-6 flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-brand-orange font-bold">
                    5-Day Cohort
                  </span>
                  <Bot className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-2 group-hover:text-brand-orange transition-colors">
                  AI Productivity Masterclass
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Hands-on AI workflow bootcamp with dynamic course CMS, video testimonials, student showcase, and enrollment portal.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange">
                Explore Masterclass <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/certificate"
              className="group p-8 rounded-3xl premium-surface border border-white/10 hover:border-emerald-400/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 mb-6 flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-emerald-400 font-bold">
                    PDF + Email Auto
                  </span>
                  <Award className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-2 group-hover:text-emerald-400 transition-colors">
                  Certificate Issuance Engine
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Candidate request portal with admin approval, dynamic PDF certificate generation, and instant SMTP dispatch.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange">
                Open Portal <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. CONNECTED 4-STEP DELIVERY TIMELINE */}
      <section className="py-24 md:py-32 bg-[#030509]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="How We Deliver"
            title="From Blueprint To Play Store & Revenue"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: '01',
                title: 'Discovery & Architecture',
                desc: 'Map workflows, data models, and UI across web, Android, iOS, and AI.',
                icon: MessageSquare,
              },
              {
                step: '02',
                title: 'Design & Engineering',
                desc: 'Build responsive React web apps, APIs, POS/CRM software, and native mobile builds.',
                icon: Code2,
              },
              {
                step: '03',
                title: 'Cloud & Store Launch',
                desc: 'Deploy on VPS/cloud and ship to Google Play Console & Apple App Store Connect.',
                icon: Rocket,
              },
              {
                step: '04',
                title: 'AI & Marketing Scale',
                desc: 'Activate SEO, Google Review engines, ads, and AI automation for compounding ROI.',
                icon: ShieldCheck,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-3xl premium-surface border border-white/10 hover:border-brand-orange/50 transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="w-10 h-10 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center font-mono text-xs font-bold text-brand-orange">
                    {item.step}
                  </span>
                  <item.icon className="w-5 h-5 text-white/40" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase mb-2">{item.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-24 bg-[#070A10] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading subtitle="FAQ" title="Questions Before We Start" />

          <div className="space-y-4">
            {[
              {
                q: 'Can you build a website along with Android and iOS apps together?',
                a: 'Yes. Systems like VR Here BMS, MedMarg, LetsTrack, ManaCity, Thodu, and Sri Balaji Renewables share unified backends powering web portals, Android apps, and iOS apps seamlessly.',
              },
              {
                q: 'Do you handle Google Play Store and Apple App Store publishing?',
                a: 'Yes. We handle the complete release pipeline—store builds, screenshots, compliance review, and production publishing on Google Play Console and Apple App Store Connect.',
              },
              {
                q: 'What custom software and AI automation can you build for my business?',
                a: 'We build POS systems, business management software (BMS), live chat & CRM platforms, Gemini AI chatbots, automated review growth tools, and WhatsApp lead workflows.',
              },
              {
                q: 'Do you support digital marketing and SEO after launch?',
                a: 'Yes. We run technical SEO, local search optimization, Google Review automation, and paid Meta/Google campaigns to turn your platform into a lead machine.',
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white/[0.03] rounded-2xl border border-white/10 open:bg-white/[0.06] transition-all"
              >
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none gap-4">
                  <span className="text-base sm:text-lg font-bold">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-brand-orange shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-white/65 text-sm sm:text-base leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-brand-orange via-orange-500 to-amber-500 text-black relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10 mix-blend-multiply" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] bg-black/15 px-4 py-1.5 rounded-full mb-6 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" /> Web • Apps • Software • AI • Marketing
          </span>
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold uppercase leading-[0.88] mb-6 tracking-tighter">
            Let&apos;s Engineer Your Next Launch.
          </h2>
          <p className="text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto text-black/80">
            Ready for a high-converting website, Android & iOS app, custom software, or AI automation? Talk directly with our team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-black text-white px-9 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-2xl"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:7997991101"
              className="bg-white/25 backdrop-blur-md border-2 border-black text-black px-9 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call 7997991101
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
