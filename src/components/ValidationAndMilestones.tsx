import { ACHIEVEMENTS, CURRENT_GOALS, TESTING_OPPORTUNITIES } from '../data/content';

export function ValidationAndMilestones() {
  return (
    <>
      {/* SECTION 7: INDUSTRY VALIDATION & TESTING */}
      <section id="validation" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-sky-700">Industry Validation &amp; Testing</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Moving Towards Real-World Textile Industry Validation
            </h2>
            <p className="mt-5 text-[15px] text-slate-600 leading-relaxed">
              Weave Kiran has progressed beyond the conceptual stage. The camera and software
              integration has been completed, and the product is currently in its development and
              testing phase.
            </p>
            <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
              We are actively seeking opportunities to validate our solution in real textile
              manufacturing environments under actual production lighting, fabric varieties, and mill
              workflows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Industry Testing Discussions & Opportunities */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Industry Testing Discussions &amp; Opportunities
                </h3>
                <span className="text-xs font-mono text-slate-500">
                  Exploratory engagements · Not commercial deployments
                </span>
              </div>

              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {TESTING_OPPORTUNITIES.map((item, idx) => (
                  <div key={item.name} className="py-6 flex flex-col sm:flex-row sm:items-start gap-4">
                    <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0 pt-1">
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="font-display text-lg font-semibold text-slate-900">
                          {item.name}
                        </h4>
                        <span className="text-xs font-mono text-sky-700">{item.statusLabel}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{item.location}</p>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                Note: The engagements listed above represent active industry testing discussions and
                opportunities under exploration, not confirmed commercial partnerships or completed
                industrial validation.
              </p>
            </div>

            {/* Right: Our Current Goal */}
            <div className="lg:col-span-5">
              <div className="bg-slate-950 text-white p-7 sm:p-8 border border-slate-800 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono text-sky-400">Validation Focus</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Our Current Goal
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Every decision in our current phase is aimed at proving reliability inside real
                    mill conditions before scaling deployment.
                  </p>

                  <ol className="mt-7 divide-y divide-slate-800 border-t border-b border-slate-800">
                    {CURRENT_GOALS.map((goal, idx) => (
                      <li key={goal} className="py-3.5 flex items-baseline gap-4">
                        <span className="font-mono text-xs text-sky-400 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-sm text-slate-100 leading-snug tracking-[0.01em]">
                          {goal}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800 text-xs font-mono text-slate-400">
                  Phase: Development &amp; Real-World Testing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: ACHIEVEMENTS & RECOGNITION */}
      <section id="milestones" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono text-sky-700">Achievements &amp; Recognition</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Milestones So Far
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              Verified recognition and development progress achieved as Weave Kiran advances from
              prototype engineering toward industrial mill testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.index}
                className="p-7 sm:p-8 border-r border-b border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs font-mono text-slate-500">
                    <span className="tabular-nums text-sky-700">Milestone {item.index}</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm text-slate-700 leading-relaxed flex items-baseline gap-2.5"
                      >
                        <span className="text-sky-700 font-mono text-xs" aria-hidden="true">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
