import { ArrowRight } from 'lucide-react';
import { COMPARISON_POSTER, MEDIA } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function ComparisonPoster() {
  return (
    <section id="comparison" className="bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Section Intro */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono text-sky-700">Side-by-Side Comparison</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Manual Inspection vs. Automated Retrofit Inspection
          </h2>
          <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
            A direct comparison between traditional human-dependent fabric inspection and Weave Kiran's
            camera-mounted AI system designed to upgrade existing manual inspection machines on the
            mill floor.
          </p>
        </div>

        {/* Full-Width Industrial Comparison Poster Frame */}
        <div className="border border-slate-300 bg-white">
          {/* Two-Column Poster Core */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-300">
            {/* LEFT SIDE: MANUAL INSPECTION */}
            <div className="bg-white flex flex-col">
              <div className="px-6 sm:px-8 py-5 border-b border-slate-200 bg-slate-50">
                <p className="text-xs font-mono text-slate-500">Traditional Approach</p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {COMPARISON_POSTER.manualTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{COMPARISON_POSTER.manualSubtitle}</p>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="border border-slate-200">
                  <ResilientImage
                    src={MEDIA.manualOperator.src}
                    alt={MEDIA.manualOperator.alt}
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle="Manual Fabric Inspection Table"
                  />
                  <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200">
                    <p className="text-xs text-slate-600">{MEDIA.manualOperator.caption}</p>
                  </div>
                </div>

                <ul className="mt-7 divide-y divide-slate-200 border-t border-b border-slate-200">
                  {COMPARISON_POSTER.manualPoints.map((point, idx) => (
                    <li key={point} className="py-3.5 flex items-baseline gap-4">
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] text-slate-700 leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT SIDE: WEAVE KIRAN – AUTOMATED INSPECTION */}
            <div className="bg-slate-950 text-white flex flex-col">
              <div className="px-6 sm:px-8 py-5 border-b border-slate-800 bg-slate-900">
                <p className="text-xs font-mono text-sky-400">Automated Retrofit Approach</p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {COMPARISON_POSTER.automatedTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{COMPARISON_POSTER.automatedSubtitle}</p>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="border border-slate-800">
                  <ResilientImage
                    src={MEDIA.heroRetrofit.src}
                    alt={MEDIA.heroRetrofit.alt}
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle="Weave Kiran Camera-Mounted Setup"
                  />
                  <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800">
                    <p className="text-xs text-slate-300">{MEDIA.heroRetrofit.caption}</p>
                  </div>
                </div>

                <ul className="mt-7 divide-y divide-slate-800 border-t border-b border-slate-800">
                  {COMPARISON_POSTER.automatedPoints.map((point, idx) => (
                    <li key={point} className="py-3.5 flex items-baseline gap-4">
                      <span className="font-mono text-xs text-sky-400 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] text-slate-100 leading-snug tracking-[0.01em]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Real-World Hardware Retrofit Strip (Using Both Uploaded Real Photographs) */}
          <div className="border-t border-slate-300 bg-slate-50 px-6 sm:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-mono text-sky-700">Retrofit Architecture in Practice</p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                  Built to Mount Directly on Existing Manual Inspection Machines
                </h3>
              </div>
              <p className="text-sm text-slate-600 max-w-xl">
                Rather than asking mills to scrap existing infrastructure, the Weave Kiran camera and
                detection unit is being engineered to mount onto standard manual inspection machines,
                converting legacy units into AI-assisted inspection stations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-center">
              <div className="lg:col-span-5 border border-slate-300 bg-white">
                <ResilientImage
                  src={MEDIA.realMillMachines.src}
                  alt={MEDIA.realMillMachines.alt}
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle="Existing Manual Inspection Machines"
                />
                <div className="p-4 border-t border-slate-200">
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Existing Mill Manual Inspection Machines
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Standard angled inspection tables already installed across textile manufacturing
                    floors.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-1 flex items-center justify-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-slate-900 text-sky-400">
                  <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" />
                </div>
              </div>

              <div className="lg:col-span-5 border border-slate-300 bg-white">
                <ResilientImage
                  src={MEDIA.realPrototype.src}
                  alt={MEDIA.realPrototype.alt}
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle="Working Weave Kiran Prototype"
                />
                <div className="p-4 border-t border-slate-200">
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Weave Kiran Working Prototype (Camera + Live Software)
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Functional bench prototype demonstrating overhead optical capture and live digital
                    defect identification on moving cloth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Poster Closing Banner */}
          <div className="bg-slate-900 border-t border-slate-800 px-6 sm:px-8 py-6 text-center">
            <p className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight">
              {COMPARISON_POSTER.bottomBanner}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
