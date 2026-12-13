import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, MEDIA } from '../data/content';
import { ResilientImage } from './ResilientImage';

type HeroVisualKey = 'retrofit' | 'prototype' | 'mill';

interface HeroSectionProps {
  onPartnerClick: () => void;
}

const HERO_TABS: { key: HeroVisualKey; label: string }[] = [
  { key: 'retrofit', label: 'Retrofit Setup' },
  { key: 'prototype', label: 'Working Prototype' },
  { key: 'mill', label: 'Existing Mill Machines' },
];

export function HeroSection({ onPartnerClick }: HeroSectionProps) {
  const [activeVisual, setActiveVisual] = useState<HeroVisualKey>('retrofit');

  const currentMedia =
    activeVisual === 'retrofit'
      ? MEDIA.heroRetrofit
      : activeVisual === 'prototype'
        ? MEDIA.realPrototype
        : MEDIA.realMillMachines;

  return (
    <section id="top" className="bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-wider text-sky-400">
                Textile Inspection Technology · Development &amp; Testing Stage
              </p>

              <h1 className="mt-4 font-display font-bold tracking-tight text-white text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.06]">
                {BRAND.name}
              </h1>

              <p className="mt-4 font-display text-xl sm:text-2xl font-medium text-slate-200 leading-snug">
                {BRAND.subtitle}
              </p>

              <p className="mt-6 text-[15px] sm:text-base text-slate-300 leading-relaxed tracking-[0.01em] max-w-[60ch]">
                Weave Kiran is an AI-powered automated fabric defect detection solution designed to help
                textile manufacturers identify fabric defects more efficiently, improve inspection
                consistency, and reduce dependency on traditional manual inspection.
              </p>

              <p className="mt-4 text-[15px] text-slate-300 leading-relaxed tracking-[0.01em] max-w-[60ch]">
                Engineered to mount directly onto existing manual fabric inspection machines, the system
                transforms conventional inspection tables into camera-assisted, AI-powered quality units
                without requiring full machine replacement.
              </p>

              <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                Our vision is to bring intelligent, automated quality inspection to textile manufacturing.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#technology"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0"
                >
                  Explore Our Technology
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={onPartnerClick}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-100 bg-transparent border border-slate-600 hover:border-slate-300 hover:bg-slate-900 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0"
                >
                  Partner With Us
                </a>
              </div>
            </div>

            {/* Bottom Core Brand Message Strip */}
            <div className="mt-10 pt-6 border-t border-slate-800">
              <p className="text-xs font-mono text-slate-400">Core Direction</p>
              <p className="mt-1 text-sm font-medium text-slate-200">{BRAND.coreMessage}</p>
            </div>
          </div>

          {/* Right Column: Industrial Visual Carrier & Switcher */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900 border border-slate-800">
            {/* Segmented Switcher */}
            <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-400">Visual Proof</span>
              <div
                role="tablist"
                aria-label="Inspection setup views"
                className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 border border-slate-800"
              >
                {HERO_TABS.map((tab) => {
                  const isActive = activeVisual === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveVisual(tab.key)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Visual Frame */}
            <div className="flex-1 flex flex-col justify-center bg-slate-950">
              <ResilientImage
                src={currentMedia.src}
                alt={currentMedia.alt}
                aspectClassName="aspect-video"
                fallbackTitle="Weave Kiran Fabric Inspection Setup"
                loading="eager"
              />
            </div>

            {/* Caption & Honest Technical Footnote */}
            <div className="px-5 py-4 border-t border-slate-800 bg-slate-900">
              <p className="text-sm text-slate-200 leading-snug">{currentMedia.caption}</p>
              <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-400 tabular-nums">
                <span>12+ Current Defect Scope</span>
                <span aria-hidden="true">·</span>
                <span>Camera &amp; Software Integrated</span>
                <span aria-hidden="true">·</span>
                <span>Seeking Mill Validation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
