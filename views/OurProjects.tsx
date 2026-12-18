"use client";

import { useMemo, useRef, useState } from 'react';
import { m, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import RevealText from '../components/RevealText';
import MagneticButton from '../components/MagneticButton';
import CircleArrowButton from '../components/CircleArrowButton';
import PageTransition from '../components/PageTransition';
import ParticleField from '../components/ParticleField';
import ImageModal from '../components/ImageModal';
import BookingModal from '../components/BookingModal';
import { urlFor } from '../lib/sanity';
import { slowEase } from '../lib/animationEasing';
import { portfolioProjects, type PortfolioProject } from '../lib/ourProjectsData';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  industrySlug?: string;
  services?: string[];
  summary: string;
  overview?: string;
  results?: string[];
  image?: unknown;
}

const FILTER_OPTIONS = [
  'All',
  'Brand Identity',
  'Digital Product',
  'Web Experience',
  'Creative Direction',
  'Growth & SEO',
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

function resolveCaseStudyImage(image: unknown): string {
  if (typeof image === 'string') return image;
  if (image) return urlFor(image).width(960).height(540).url();
  return '/images/image-case.png';
}

function HeroSection({ totalCount, onBook }: { totalCount: number; onBook: () => void }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(useTransform(mouseX, [-500, 500], [-8, 8]), { damping: 50, stiffness: 30, mass: 2 });
  const glowY = useSpring(useTransform(mouseY, [-500, 500], [-8, 8]), { damping: 50, stiffness: 30, mass: 2 });

  const stats = [
    { value: `${totalCount}`, label: 'Documented Projects' },
    { value: '5', label: 'Core Disciplines' },
    { value: '+340%', label: 'Peak Engagement Lift' },
    { value: '$45M+', label: 'Client Revenue Impact' },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[60vh] md:min-h-[80vh] flex items-center overflow-hidden"
      onMouseMove={(e) => {
        mouseX.set(e.clientX - window.innerWidth / 2);
        mouseY.set(e.clientY - window.innerHeight / 2);
      }}
    >
      <ParticleField />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <m.div style={{ x: glowX, y: glowY }} className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full bg-signal/[0.015] blur-[260px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-ink/[0.007] blur-[200px]" />
      </div>

      <m.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-16 w-full pt-28 md:pt-40 pb-20 md:pb-32">
        <m.p
          initial={{ opacity: 0, filter: 'blur(12px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.2, ease: slowEase }}
          className="font-lato text-[11px] tracking-[0.3em] uppercase text-signal mb-8"
        >
          Portfolio &amp; Selected Work
        </m.p>

        <h1 className="font-syne text-[clamp(2.8rem,5.5vw,6.5rem)] font-800 leading-[0.88] tracking-[-0.04em] mb-10 max-w-4xl">
          <m.span
            initial={{ opacity: 0, filter: 'blur(40px)', y: 50 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.6, delay: 0.35, ease: slowEase }}
            className="block"
          >
            Our Projects<span className="text-signal">.</span>
          </m.span>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <m.p
            initial={{ opacity: 0, filter: 'blur(20px)', y: 24 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.4, delay: 0.7, ease: slowEase }}
            className="font-lato text-base md:text-[17px] text-text-secondary max-w-lg leading-[1.9]"
          >
            Brand identities, digital products, immersive web experiences, and organic growth systems engineered for measurable impact.
          </m.p>

          <m.div
            initial={{ opacity: 0, filter: 'blur(16px)', y: 16 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.4, delay: 0.95, ease: slowEase }}
            className="flex flex-col items-start gap-4 flex-shrink-0"
          >
            <CircleArrowButton label="Start a Project" onClick={onBook} />
            <MagneticButton strength={0.15}>
              <a href="/case-studies" className="font-lato text-sm text-text-muted hover:text-ink transition-colors duration-700 sig-hover">
                View Case Studies
              </a>
            </MagneticButton>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.2, ease: slowEase }}
          className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-20 border-t border-border/50 pt-10"
        >
          {stats.map((stat, i) => (
            <m.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.3 + i * 0.08, ease: slowEase }}
              className="pr-6 md:pr-8 md:border-r border-border/40 last:border-r-0 mb-6 md:mb-0"
            >
              <span className="font-lato text-2xl md:text-3xl font-700 text-signal block mb-1">{stat.value}</span>
              <p className="font-lato text-xs text-text-muted tracking-wide">{stat.label}</p>
            </m.div>
          ))}
        </m.div>
      </m.div>
    </section>
  );
}

function PortfolioProjectRow({ project, index }: { project: PortfolioProject; index: number }) {
  const isReversed = index % 2 === 1;

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.24), ease: slowEase }}
      className="py-12 md:py-20 border-b border-border/60 last:border-b-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Visual column */}
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <ImageModal images={project.images} captions={project.tags} className="cursor-zoom-in">
            <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-surface/40">
              <div className="aspect-[16/10] overflow-hidden">
                <m.img
                  src={project.images[0]}
                  alt={`${project.title} — ${project.category}`}
                  loading="lazy"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 1.2, ease: slowEase }}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1400ms]"
                />
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="font-lato text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded bg-paper/90 text-ink border border-border/50 backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <span className="absolute bottom-4 right-4 font-lato text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 rounded bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Inspect Gallery ({project.images.length})
              </span>
            </div>
          </ImageModal>

          {project.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3 mt-3">
              {project.images.map((img, imgIdx) => (
                <ImageModal
                  key={`${project.id}-${img}-${imgIdx}`}
                  images={[img, ...project.images.filter((_, idx) => idx !== imgIdx)]}
                  captions={[project.title, ...project.tags]}
                  className="cursor-zoom-in"
                >
                  <div className="group overflow-hidden rounded-lg border border-border/50 aspect-[16/10] bg-surface/30">
                    <img
                      src={img}
                      alt={`${project.title} preview ${imgIdx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                </ImageModal>
              ))}
            </div>
          )}
        </div>

        {/* Details column */}
        <div className={`lg:col-span-6 flex flex-col justify-between ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-lato text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 text-signal border border-signal/30 bg-signal/10">
                {project.category}
              </span>
              <span className="font-lato text-[11px] tracking-[0.12em] uppercase text-text-muted">
                {project.year}
              </span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="font-lato text-xs text-text-muted">{project.client}</span>
            </div>

            <a href={`/work?id=${project.id}`} className="group inline-block">
              <h2 className="font-syne text-3xl md:text-4xl lg:text-[2.75rem] font-800 tracking-[-0.03em] leading-[1.02] mb-5 group-hover:text-signal transition-colors duration-700">
                {project.title}<span className="text-signal">.</span>
              </h2>
            </a>

            <p className="font-lato text-base md:text-[17px] text-text-secondary leading-[1.85] mb-6">
              {project.overview}
            </p>

            {/* Challenge & Solution summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-t border-b border-border/50 mb-6">
              <div>
                <span className="font-lato text-[10px] tracking-[0.2em] uppercase text-signal block mb-2">
                  Challenge
                </span>
                <p className="font-lato text-xs md:text-sm text-text-secondary leading-[1.7]">
                  {project.challenge}
                </p>
              </div>
              <div>
                <span className="font-lato text-[10px] tracking-[0.2em] uppercase text-ink block mb-2">
                  Solution
                </span>
                <p className="font-lato text-xs md:text-sm text-text-secondary leading-[1.7]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Results */}
            <div className="mb-6">
              <span className="font-lato text-[10px] tracking-[0.2em] uppercase text-text-muted block mb-3">
                Verified Outcomes
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.results.map((result) => (
                  <div
                    key={result}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-surface/50 border border-border/40"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-signal flex-shrink-0" />
                    <span className="font-lato text-xs md:text-sm font-medium text-ink">{result}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-7">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-lato text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 text-text-muted border border-border/50 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <a
              href={`/work?id=${project.id}`}
              className="font-lato text-sm font-medium text-signal hover:text-ink transition-colors duration-700 sig-hover inline-flex items-center gap-2"
            >
              View Project Breakdown
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </m.article>
  );
}

function CaseStudyProjectCard({ cs, index }: { cs: ProjectCaseStudy; index: number }) {
  const imageSrc = resolveCaseStudyImage(cs.image);
  const services = cs.services ?? [];
  const results = cs.results ?? [];

  return (
    <m.div
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.24), ease: slowEase }}
    >
      <a
        href={`/case-studies/${cs.slug}`}
        className="group flex flex-col h-full bg-paper border border-border/60 rounded-xl overflow-hidden hover:border-signal/30 transition-all duration-500"
      >
        <div className="overflow-hidden">
          <m.div
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 1.2, ease: slowEase }}
            className="w-full aspect-video overflow-hidden bg-surface/20"
          >
            <img
              src={imageSrc}
              alt={cs.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1400ms]"
              loading="lazy"
            />
          </m.div>
        </div>

        <div className="p-5 md:p-6 flex flex-col flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="font-lato text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 text-signal border border-signal/30 bg-signal/10">
              {cs.industry}
            </span>
            {services.slice(0, 2).map((service) => (
              <span
                key={service}
                className="font-lato text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 text-ink/50 border border-border/50"
              >
                {service}
              </span>
            ))}
          </div>

          <h3 className="font-syne text-lg md:text-xl font-800 tracking-tight mb-2 group-hover:text-signal transition-colors duration-[1000ms] line-clamp-2">
            {cs.title}
          </h3>
          <p className="font-lato text-xs text-text-muted tracking-wider uppercase mb-3">{cs.client}</p>
          <p className="font-lato text-sm text-text-secondary leading-[1.7] line-clamp-3 mb-4 flex-1">
            {cs.summary}
          </p>

          {results.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {results.slice(0, 2).map((result) => (
                <span
                  key={result}
                  className="font-lato text-[11px] text-text-secondary bg-surface/60 border border-border/40 px-2.5 py-1 rounded-md"
                >
                  {result}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto pt-4 border-t border-border/40">
            <span className="font-lato text-sm text-signal group-hover:text-ink transition-colors duration-700 sig-hover inline-flex items-center gap-2">
              Explore Case Study
              <span>→</span>
            </span>
          </div>
        </div>
      </a>
    </m.div>
  );
}

export default function OurProjects({ caseStudies }: { caseStudies: ProjectCaseStudy[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const totalCount = portfolioProjects.length + caseStudies.length;

  const filteredPortfolio = useMemo(() => {
    if (activeFilter === 'All') return portfolioProjects;
    if (activeFilter === 'Growth & SEO') return [];
    return portfolioProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const filteredCaseStudies = useMemo(() => {
    if (activeFilter === 'All' || activeFilter === 'Growth & SEO') return caseStudies;
    return [];
  }, [activeFilter, caseStudies]);

  const visibleCount = filteredPortfolio.length + filteredCaseStudies.length;

  return (
    <PageTransition>
      <HeroSection totalCount={totalCount} onBook={() => setIsBookingOpen(true)} />

      {/* Sticky Filter Bar */}
      <div className="border-t border-b border-border/60 py-5 sticky top-0 z-30 backdrop-blur-2xl bg-paper/80">
        <div className="max-w-[1400px] mx-auto px-4 md:px-16">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="font-lato text-[10px] tracking-[0.25em] uppercase text-text-muted flex-shrink-0">
                Discipline
              </span>
              <div className="flex gap-2 items-center overflow-x-auto scrollbar-hide">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => setActiveFilter(option)}
                    className={`font-lato text-[11px] tracking-wider uppercase px-3 py-1.5 border transition-all duration-500 flex-shrink-0 whitespace-nowrap ${
                      activeFilter === option
                        ? 'bg-signal text-paper border-signal'
                        : 'bg-transparent text-text-muted border-border/40 hover:border-signal/50 hover:text-ink'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-shrink-0">
              <span className="font-lato text-[11px] text-text-muted">
                Showing <span className="text-ink font-semibold">{visibleCount}</span> of{' '}
                <span className="text-ink font-semibold">{totalCount}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {visibleCount === 0 && (
        <section className="py-24 md:py-32">
          <div className="max-w-[1400px] mx-auto px-4 md:px-16 text-center">
            <p className="font-syne text-2xl font-800 text-text-muted mb-4">
              No projects match this filter.
            </p>
            <button
              onClick={() => setActiveFilter('All')}
              className="font-lato text-sm text-signal sig-hover"
            >
              Show all projects →
            </button>
          </div>
        </section>
      )}

      {/* Featured Portfolio Projects */}
      {filteredPortfolio.length > 0 && (
        <section className="py-10 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-16">
            <div className="mb-4 md:mb-8">
              <RevealText>
                <p className="font-lato text-[11px] tracking-[0.3em] uppercase text-signal mb-3">
                  Featured Work
                </p>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="font-syne text-3xl md:text-5xl font-800 tracking-[-0.03em]">
                  Brand, Product &amp; Web Systems<span className="text-signal">.</span>
                </h2>
              </RevealText>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((project, index) => (
                <PortfolioProjectRow key={project.id} project={project} index={index} />
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* Client Growth & SEO Projects */}
      {filteredCaseStudies.length > 0 && (
        <section className={`py-14 md:py-28 ${filteredPortfolio.length > 0 ? 'border-t border-border/60' : ''}`}>
          <div className="max-w-[1400px] mx-auto px-4 md:px-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
              <div>
                <RevealText>
                  <p className="font-lato text-[11px] tracking-[0.3em] uppercase text-signal mb-3">
                    Growth &amp; Search Engineering
                  </p>
                </RevealText>
                <RevealText delay={0.1}>
                  <h2 className="font-syne text-3xl md:text-5xl font-800 tracking-[-0.03em]">
                    Client Growth Projects<span className="text-signal">.</span>
                  </h2>
                </RevealText>
              </div>
              <MagneticButton strength={0.12}>
                <a href="/case-studies" className="font-lato text-sm text-signal sig-hover">
                  View Full Case Studies Archive →
                </a>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredCaseStudies.map((cs, index) => (
                  <CaseStudyProjectCard key={cs.slug} cs={cs} index={index} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-16 md:py-40 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-signal/[0.018] blur-[280px]" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-7">
              <RevealText>
                <p className="font-lato text-[11px] tracking-[0.3em] uppercase text-signal mb-6">
                  Build With Us
                </p>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="font-syne text-4xl md:text-6xl lg:text-[5rem] font-800 tracking-[-0.04em] leading-[0.88]">
                  Have a project worth building<span className="text-signal">?</span>
                </h2>
              </RevealText>
              <RevealText delay={0.2}>
                <p className="font-lato text-base md:text-[17px] text-text-secondary max-w-lg leading-[1.85] mt-8">
                  Partner directly with our senior engineers and strategists to ship high-converting web systems, brand architecture, and compounding search growth.
                </p>
              </RevealText>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <RevealText delay={0.3}>
                <div className="flex flex-col items-start gap-5">
                  <CircleArrowButton
                    label="Book a Strategy Call"
                    onClick={() => setIsBookingOpen(true)}
                  />
                  <MagneticButton strength={0.15}>
                    <a
                      href="/services"
                      className="font-lato text-sm text-text-muted hover:text-ink transition-colors duration-700 sig-hover"
                    >
                      Explore Our Services
                    </a>
                  </MagneticButton>
                </div>
              </RevealText>
            </div>
          </div>
        </div>
      </section>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </PageTransition>
  );
}
