import { INDUSTRY_CHALLENGES } from '../data/content';

export function ProblemSection() {
  return (
    <section id="problem" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Section Header & Framing */}
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-sky-700">The Industry Problem</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              The Challenge of Traditional Fabric Inspection
            </h2>
            <p className="mt-5 text-[15px] text-slate-600 leading-relaxed">
              Across textile weaving and finishing mills, fabric quality inspection remains heavily
              manual. Even experienced quality teams face inherent physical and operational limits when
              checking thousands of meters of moving cloth every shift.
            </p>
            <p className="mt-4 text-[15px] font-medium text-slate-900 leading-relaxed">
              Modern textile manufacturing requires a more consistent, machine-assisted inspection
              approach that supports operators and strengthens quality standards across shifts.
            </p>
          </div>

          {/* 6-Point Structured Industrial Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200">
              {INDUSTRY_CHALLENGES.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:p-7 border-r border-b border-slate-200 bg-white"
                >
                  <span className="font-mono text-xs text-slate-400 tabular-nums">{item.index}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
