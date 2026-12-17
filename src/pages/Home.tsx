import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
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
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  CLIENT_BRANDS_MARQUEE,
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

const CAPABILITIES = [
  {
    number: '01',
    title: 'Web Development',
    tag: 'High-Speed Sites & Portals',
    desc: 'Custom React, TypeScript, and full-stack business websites engineered for mobile speed, SEO ranking, and direct lead conversion.',
    proof: '11+ Live Client Websites',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Android & iOS Apps',
    tag: 'Production Mobile Apps',
    desc: 'End-to-end mobile engineering from UI/UX architecture to production releases across Google Play and Apple App Store.',
    proof: 'MedMarg, VR Here, LetsTrack, ManaCity, Thodu',
    icon: Smartphone,
  },
  {
    number: '03',
    title: 'Software Development',
    tag: 'POS, BMS, CRM & SaaS',
    desc: 'Tailored business software including Point-of-Sale systems, Business Management Suites, Live Chat CRMs, and multi-tenant portals.',
    proof: 'VR Here BMS, LetsTrack CRM, Sri Balaji POS',
    icon: Code2,
  },
  {
    number: '04',
    title: 'AI Automation & Agents',
    tag: 'LLM Workflows & Bots',
    desc: 'Custom Gemini/AI chatbots, automated customer workflows, smart review pipelines, and productivity systems that eliminate manual work.',
    proof: 'RV AI Assistant & Automation Lab',
    icon: Cpu,
  },
  {
    number: '05',
    title: 'Digital Marketing & SEO',
    tag: 'Local & Performance Growth',
    desc: 'Search engine dominance, Google Review growth engines, Meta & Google Ads, and WhatsApp marketing built for measurable ROI.',
    proof: 'Automated Review & Lead Engines',
    icon: TrendingUp,
  },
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
    <span className="text-brand-orange font-mono text-xs uppercase tracking-[0.25em] mb-4 block">
      {subtitle}
    </span>
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase leading-[0.95] tracking-tight">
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
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const [activeIndustry, setActiveIndustry] = useState<IndustryFilter>('All');

  const filteredWebsites =
    activeIndustry === 'All'
      ? CLIENT_WEBSITES
      : CLIENT_WEBSITES.filter((site) => site.industry === activeIndustry);

  return (
    <>
      <Helmet>
        <title>Rajugari Ventures | Web, Mobile Apps, Custom Software, AI & Digital Growth</title>
        <meta
          name="description"
          content="Rajugari Ventures builds production websites, Android & iOS apps, POS/CRM software, AI automation systems, and digital marketing engines."
        />
      </Helmet>

      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[94vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-brand-black"
      >
        <div className="absolute inset-0 grid-bg opacity-20" />
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.16),transparent_60%)] pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
            {/* Left Hero Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/80">
                  Web • Android & iOS • Software • AI Automation
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-display font-bold uppercase leading-[0.9] tracking-tighter mb-6"
              >
                We Engineer{' '}
                <span className="text-brand-orange block sm:inline">Digital Products</span>{' '}
                That Scale.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-lg md:text-xl text-white/65 max-w-2xl mb-9 leading-relaxed font-light"
              >
                From high-converting websites and production <strong className="text-white font-medium">Android & iOS apps</strong> to custom <strong className="text-white font-medium">POS/CRM software</strong>, <strong className="text-white font-medium">AI automation</strong>, and <strong className="text-white font-medium">digital marketing</strong> — we build systems that run and grow your business.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-col sm:flex-row gap-4 mb-10"
              >
                <Link
                  to="/contact"
                  className="bg-brand-orange text-black px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/20"
                >
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#flagship-apps"
                  className="bg-white/5 border border-white/15 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  Explore Live Platforms <Layers className="w-4 h-4 text-brand-orange" />
                </a>
              </motion.div>

              {/* Recognized & Certified Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 mr-2">
                  Recognized & Certified
                </span>
                {TRUST_BADGES.map((badge) => (
                  <div
                    key={badge.alt}
                    className="bg-white/95 rounded-xl px-3 py-1.5 h-11 flex items-center justify-center shadow-md"
                  >
                    <img
                      src={badge.src}
                      alt={badge.alt}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Hero Live Ecosystem Bento */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-6 bg-brand-orange/15 blur-3xl rounded-full pointer-events-none" />
              <div className="relative bg-[#0B0F17]/90 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-brand-orange">
                      Production Portfolio
                    </p>
                    <h2 className="text-xl font-display font-bold uppercase mt-1">
                      Shipped Across Web & Mobile
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono uppercase">
                    Live Systems
                  </span>
                </div>

                {/* Highlighted Web + Android + iOS Apps */}
                <div className="space-y-3">
                  {FLAGSHIP_ECOSYSTEMS.slice(0, 4).map((app) => (
                    <a
                      key={app.id}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-brand-orange/50 transition-all"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-sm sm:text-base text-white group-hover:text-brand-orange transition-colors truncate">
                            {app.name}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-brand-orange shrink-0" />
                        </div>
                        <p className="text-xs font-mono text-white/40 truncate">{app.domain}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {app.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono uppercase text-white/75"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>

                {/* Mini Stats Grid */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-display font-bold text-brand-orange">6</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mt-1">
                      Web+Android+iOS
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-display font-bold text-white">16+</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mt-1">
                      Live Platforms
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-display font-bold text-white">5</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mt-1">
                      Core Divisions
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 flex-col items-center gap-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* 2. REAL CLIENT & PLATFORM MARQUEE */}
      <section className="py-10 border-y border-white/10 bg-brand-gray/70 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-6 mb-5 text-center">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/40">
            Platforms, Apps & Brands Powered by Rajugari Ventures
          </p>
        </div>
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-12 px-6">
              {CLIENT_BRANDS_MARQUEE.map((brand) => (
                <div key={`${loopIdx}-${brand}`} className="flex items-center gap-12">
                  <span className="text-xl md:text-2xl font-display font-bold uppercase tracking-tight text-white/25 hover:text-brand-orange transition-colors cursor-default">
                    {brand}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/50" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. 5 CORE CAPABILITIES */}
      <section className="py-24 md:py-32 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="What We Build"
            title="Full-Stack Engineering & Growth"
            description="Every layer under one roof—from pixel-accurate websites and mobile apps to custom enterprise software, AI automation, and measurable marketing."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-brand-orange/60 hover:bg-white/[0.06] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-black transition-colors">
                      <cap.icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs text-white/30 group-hover:text-brand-orange transition-colors">
                      {cap.number}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-brand-orange mb-2">
                    {cap.tag}
                  </p>
                  <h3 className="text-2xl font-display font-bold uppercase mb-3">{cap.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{cap.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-mono text-white/50">
                  <span className="truncate">{cap.proof}</span>
                  <ArrowUpRight className="w-4 h-4 text-brand-orange shrink-0" />
                </div>
              </motion.div>
            ))}

            {/* 6th Card: Custom Project CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-brand-orange to-amber-500 text-black flex flex-col justify-between shadow-xl shadow-brand-orange/15"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/15 text-black font-mono text-[11px] uppercase tracking-wider font-bold mb-6">
                  <Sparkles className="w-3.5 h-3.5" /> End-to-End Delivery
                </span>
                <h3 className="text-3xl font-display font-bold uppercase leading-tight mb-3">
                  Need Web + App + AI Together?
                </h3>
                <p className="text-black/80 text-sm leading-relaxed font-medium">
                  We architect unified ecosystems where your website, Android/iOS apps, CRM, and AI automation talk to one backend.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-between bg-black text-white px-6 py-4 rounded-2xl font-bold uppercase tracking-wider text-xs hover:bg-white hover:text-black transition-colors"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. FLAGSHIP OMNICHANNEL PLATFORMS (WEB + ANDROID + IOS) */}
      <section id="flagship-apps" className="py-24 md:py-32 bg-[#07090E] border-y border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <span className="text-brand-orange font-mono text-xs uppercase tracking-[0.25em] mb-4 block">
                Web • Android App • iOS App
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase leading-[0.95] tracking-tight">
                Multi-Platform Apps Built & Shipped
              </h2>
              <p className="text-white/60 text-base md:text-lg mt-4 leading-relaxed font-light">
                Real production platforms engineered for web browsers, Google Play (Android), and Apple App Store (iOS). Explore each platform directly via its live link.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-brand-orange hover:text-white font-mono text-xs uppercase tracking-widest transition-colors shrink-0"
            >
              Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLAGSHIP_ECOSYSTEMS.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="group rounded-3xl bg-[#0E131D] border border-white/10 hover:border-brand-orange/60 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 shadow-xl"
              >
                {/* Stylized Device Preview Header */}
                <div className={`p-6 bg-gradient-to-br ${project.accent} border-b border-white/10 relative`}>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full bg-black/50 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-white/80">
                      {project.category}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-black/50 border border-white/15 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-black transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Mock Browser + App Bar */}
                  <div className="rounded-2xl bg-black/60 border border-white/10 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="w-2 h-2 rounded-full bg-red-400/70" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                      <span className="ml-2 text-[11px] font-mono text-white/50 truncate">
                        {project.domain}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-mono font-medium text-white"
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
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-display font-bold uppercase text-white group-hover:text-brand-orange transition-colors mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-5">
                      {project.tagline}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.highlights.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-white/70 border border-white/5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-brand-orange">
                      <span>Open Platform Link</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WEBSITES & CUSTOM SOFTWARE DIRECTORY (FILTERABLE) */}
      <section className="py-24 md:py-32 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Live Client Websites & Software"
            title="Websites & Portals We Built"
            description="High-performing websites and cloud portals shipped across travel, hospitality, real estate, clean energy, IT, telecom, and community organizations."
          />

          {/* Industry Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {INDUSTRY_FILTERS.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveIndustry(industry)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeIndustry === industry
                    ? 'bg-brand-orange text-black font-bold shadow-lg shadow-brand-orange/20'
                    : 'bg-white/5 text-white/65 border border-white/10 hover:bg-white/10 hover:text-white'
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
                className="group p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-brand-orange/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-brand-orange bg-brand-orange/10 border border-brand-orange/20 px-2.5 py-1 rounded-full">
                      {site.industry}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-brand-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="text-lg font-display font-bold uppercase text-white group-hover:text-brand-orange transition-colors mb-1.5">
                    {site.name}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-4">{site.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors">
                  <span className="truncate">{site.domain}</span>
                  <span className="shrink-0">Visit ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IN-HOUSE AI & GROWTH LAB (WHAT WE BUILT FOR OUR OWN PLATFORM) */}
      <section className="py-24 bg-[#07090E] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Built In-House at Rajugari Ventures"
            title="Proprietary AI & Growth Systems"
            description="Beyond client work, we engineer our own automation platforms—the same engines we deploy for ambitious businesses."
          />

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-3">
                  Google Review Growth Engine
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Automated client review landing pages with one-time review pools, clipboard copy, Google Maps redirect, and low-inventory email alerts.
                </p>
              </div>
              <Link
                to="/swarnaamahal"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange hover:text-white transition-colors"
              >
                View Live Client Example <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center text-brand-orange mb-6">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-3">
                  AI Productivity Masterclass
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  Our 5-day practical training funnel helping founders, professionals, and teams automate workflows with ChatGPT, Gemini, and AI tools.
                </p>
              </div>
              <Link
                to="/ai-masterclass"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange hover:text-white transition-colors"
              >
                Explore AI Masterclass <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-3">
                  Automated Certificate Portal
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  End-to-end credential workflow with student submission, admin approval, dynamic PDF generation, and automated email dispatch.
                </p>
              </div>
              <Link
                to="/certificate"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-orange hover:text-white transition-colors"
              >
                Open Certificate Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW WE DELIVER (4-STEP PROCESS + WHY CHOOSE US) */}
      <section className="py-24 md:py-32 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <SectionHeading
                subtitle="Execution Methodology"
                title="From Idea To Play Store, App Store & Revenue"
                description="We don't hand over disconnected mockups. Our engineering and growth teams ship complete, production-ready systems."
                align="left"
              />

              <div className="space-y-4">
                {[
                  'Unified Web, Android & iOS Architecture',
                  'Custom Software, POS, BMS & CRM Engineering',
                  'Gemini AI Chatbots & Business Workflow Automation',
                  'SEO, Performance Ads & Local Growth Systems',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                    <span className="font-medium text-sm sm:text-base text-white/90">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  step: '01',
                  title: 'Discovery & Scope',
                  desc: 'Map business workflows, user journeys, and technical architecture across web, mobile, and AI.',
                  icon: MessageSquare,
                },
                {
                  step: '02',
                  title: 'UI/UX & Build',
                  desc: 'Design mobile-first interfaces and engineer fast React web apps, APIs, and Android/iOS builds.',
                  icon: Code2,
                },
                {
                  step: '03',
                  title: 'Launch & Stores',
                  desc: 'Deploy to cloud VPS/servers and manage Google Play & Apple App Store production releases.',
                  icon: Rocket,
                },
                {
                  step: '04',
                  title: 'AI & Growth Scale',
                  desc: 'Plug in AI automation, SEO, review growth engines, and ad funnels for continuous ROI.',
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-brand-orange/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono text-brand-orange font-bold">STEP {item.step}</span>
                    <item.icon className="w-5 h-5 text-white/40" />
                  </div>
                  <h3 className="text-xl font-display font-bold uppercase mb-2">{item.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-24 bg-[#07090E] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading subtitle="Common Questions" title="Frequently Asked Questions" />

          <div className="space-y-4">
            {[
              {
                q: 'Can you build a website along with Android and iOS apps together?',
                a: 'Yes. Platforms like VR Here BMS, MedMarg, LetsTrack, ManaCity, Thodu, and Sri Balaji Renewables were engineered as unified systems with a shared backend powering the web portal, Android app, and iOS app.',
              },
              {
                q: 'Do you handle Google Play Store and Apple App Store publishing?',
                a: 'Yes. We manage the complete release cycle—from store builds, compliance checks, and metadata to production publishing on both Google Play Console and Apple App Store Connect.',
              },
              {
                q: 'What kind of custom software and AI automation do you build?',
                a: 'We build POS systems, business management software (BMS), live chat & CRM platforms, booking engines, Gemini-powered AI chatbots, automated review growth tools, and WhatsApp workflow automations.',
              },
              {
                q: 'Do you also handle SEO and digital marketing after launch?',
                a: 'Yes. Alongside engineering, we run local SEO, Google Business Profile & review growth systems, Meta/Google performance ads, and conversion optimization.',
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
      <section className="py-24 md:py-32 bg-brand-orange text-black relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10 mix-blend-multiply" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] bg-black/10 px-4 py-1.5 rounded-full mb-6 font-bold">
            Web • Apps • Software • AI • Marketing
          </span>
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold uppercase leading-[0.88] mb-6 tracking-tighter">
            Ready to Build Your Next Platform?
          </h2>
          <p className="text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto text-black/80">
            Let's discuss your website, Android/iOS app, custom software, or AI automation roadmap.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-black text-white px-9 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:7997991101"
              className="bg-transparent border-2 border-black text-black px-9 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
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
