import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_CAPABILITIES,
  DEFECT_CATEGORIES,
  MEDIA,
  TECHNOLOGY_PILLARS,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

export function CapabilitiesAndTech() {
  const [selectedDefectId, setSelectedDefectId] = useState<string>(DEFECT_CATEGORIES[0].id);

  const selectedDefect =
    DEFECT_CATEGORIES.find((d) => d.id === selectedDefectId) ?? DEFECT_CATEGORIES[0];

  return (
    <>
      {/* SECTION 5: WHAT DOES WEAVE KIRAN DO? */}
      <section id="capabilities" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Core Capabilities */}
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-sky-700">What Does Weave Kiran Do?</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                One Platform. Multiple Fabric Defects. Smarter Inspection.
              </h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                Weave Kiran assists textile quality control teams by combining optical fabric capture
                with automated defect identification during roll inspection.
              </p>

              <ol className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {CORE_CAPABILITIES.map((capability, idx) => (
                  <li key={capability} className="py-3.5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-sky-700 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] text-slate-800 leading-snug">{capability}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right Column: Representative Defect Categories + Scope Progression */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Representative Defect Categories
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    Select a category to view inspection context
                  </span>
                </div>

                {/* Clean Interactive Category Grid (Buttons, No Static Pills) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200">
                  {DEFECT_CATEGORIES.map((defect) => {
                    const isSelected = defect.id === selectedDefect.id;
                    return (
                      <button
                        key={defect.id}
                        type="button"
                        onClick={() => setSelectedDefectId(defect.id)}
                        aria-pressed={isSelected}
                        className={`p-4 text-left border-r border-b border-slate-200 min-h-[76px] transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span className="block font-display text-sm font-semibold leading-snug">
                          {defect.name}
                        </span>
                        <span
                          className={`mt-1 block text-xs ${
                            isSelected ? 'text-sky-400' : 'text-slate-500'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Inspect'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Defect Specification Readout */}
                <div className="mt-4 p-6 bg-slate-50 border border-slate-200">
                  <p className="text-xs font-mono text-sky-700">Selected Category</p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-slate-900">
                    {selectedDefect.name}
                  </h4>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {selectedDefect.summary}
                  </p>
                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                    {selectedDefect.inspectionNote}
                  </p>
                </div>
              </div>

              {/* Honest Scope Progression Bar: 12+ Current Development Scope -> 50+ Future Vision */}
              <div className="bg-slate-950 text-white p-6 sm:p-8 border border-slate-800">
                <p className="text-xs font-mono text-sky-400">Detection Scope &amp; Roadmap Target</p>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div>
                    <p className="font-mono text-3xl sm:text-4xl font-medium text-white tabular-nums">
                      12+
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-200">
                      Current Development Scope
                    </p>
                  </div>

                  <div className="flex items-center text-sky-400">
                    <ArrowRight className="w-6 h-6 rotate-90 sm:rotate-0" />
                  </div>

                  <div>
                    <p className="font-mono text-3xl sm:text-4xl font-medium text-sky-400 tabular-nums">
                      50+
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-200">Future Vision</p>
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                  Current development covers up to 12 textile defect categories. Expanding detection
                  capabilities to approximately 50 categories is a planned future roadmap goal informed
                  by real-world mill testing, not an already completed capability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR TECHNOLOGY – HIGH-LEVEL OVERVIEW */}
      <section id="technology" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: High-Level Overview & Optical Visual */}
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-sky-700">Our Technology</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Built for Textile Manufacturing
              </h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                Weave Kiran brings together industrial camera hardware and AI-driven computer vision in
                a practical system being engineered specifically for real textile manufacturing floors
                rather than controlled laboratory conditions alone.
              </p>

              <div className="mt-8 border border-slate-200 bg-white">
                <ResilientImage
                  src={MEDIA.opticalScan.src}
                  alt={MEDIA.opticalScan.alt}
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Industrial Optical Fabric Inspection"
                />
                <div className="p-4 border-t border-slate-200">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {MEDIA.opticalScan.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: 6 High-Level Technology Pillars */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200 bg-white">
                {TECHNOLOGY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="p-6 sm:p-7 border-r border-b border-slate-200"
                  >
                    <span className="font-mono text-xs text-sky-700 tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
