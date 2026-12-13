import { ROADMAP_STAGES } from '../data/content';

export function RoadmapAndMarket() {
  return (
    <>
      {/* SECTION 9: OUR VISION & ROADMAP */}
      <section id="roadmap" className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono text-sky-400">Our Vision &amp; Roadmap</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Building the Future of Textile Quality Inspection
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed tracking-[0.01em]">
                Our long-term vision is to build a practical, scalable automated fabric inspection
                solution accessible across Indian and global textile manufacturing hubs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-800">
            {ROADMAP_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className={`p-7 border-r border-b border-slate-800 flex flex-col justify-between ${
                  stage.isCurrent ? 'bg-slate-900' : 'bg-slate-950'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        stage.isCurrent ? 'text-sky-400' : 'text-slate-400'
                      }`}
                    >
                      {stage.stage}
                    </span>
                    {stage.isCurrent && (
                      <span className="font-mono text-xs font-medium text-sky-400">
                        Current Stage
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">{stage.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800">
                  <span className="text-xs font-mono text-slate-400">
                    {stage.stage === 'Stage 01'
                      ? 'Completed Integration'
                      : stage.isCurrent
                        ? 'Active Priority'
                        : 'Planned Milestone'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: BUSINESS & MARKET OPPORTUNITY */}
      <section id="market" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Business Opportunity */}
            <div className="lg:col-span-7">
              <p className="text-xs font-mono text-sky-700">Business &amp; Market Opportunity</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Making Textile Quality Inspection Smarter
              </h2>
              <p className="mt-5 text-[15px] text-slate-600 leading-relaxed max-w-[62ch]">
                Weave Kiran is positioned as an industrial technology solution for textile mills and
                fabric manufacturers looking to modernize quality inspection on existing factory lines
                through structured, long-term B2B partnerships.
              </p>

              <dl className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-slate-900">Target Customers</dt>
                  <dd className="sm:col-span-2 text-sm text-slate-600">
                    Textile mills and fabric manufacturers across weaving, processing, and export
                    quality control.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-slate-900">Initial Target Markets</dt>
                  <dd className="sm:col-span-2 text-sm text-slate-600">
                    Bhilwara and Surat — major Indian textile manufacturing clusters with strong
                    potential for expansion into additional hubs.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-slate-900">Business Model</dt>
                  <dd className="sm:col-span-2 text-sm text-slate-600">
                    B2B industrial technology model centered on machine retrofit adoption, reliability,
                    and long-term manufacturing partnerships.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Honest Current Business Status Ledger */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 border border-slate-200 p-7 sm:p-8">
                <p className="text-xs font-mono text-sky-700">Transparent Venture Status</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                  Current Business Status
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Weave Kiran is an emerging textile technology product currently focused on real-world
                  industrial validation prior to commercial rollout.
                </p>

                <dl className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-500">Product Stage</dt>
                    <dd className="text-sm font-semibold text-slate-900 text-right">
                      Development &amp; Testing Phase
                    </dd>
                  </div>
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-500">Current Revenue</dt>
                    <dd className="font-mono text-base font-medium text-slate-900 tabular-nums text-right">
                      ₹0 (Pre-revenue)
                    </dd>
                  </div>
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-500">Commercial Deployment</dt>
                    <dd className="text-sm font-medium text-slate-800 text-right">
                      No commercial deployment claimed yet
                    </dd>
                  </div>
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-500">Initial Focus Hubs</dt>
                    <dd className="text-sm font-medium text-slate-800 text-right">
                      Bhilwara &amp; Surat
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
