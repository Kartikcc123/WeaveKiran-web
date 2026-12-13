import { BRAND, CONTACT, NAV_ITEMS } from '../data/content';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="md:col-span-6">
            <a
              href="#top"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
              aria-label={BRAND.name}
            >
              <img
                src={BRAND.logoFull}
                alt="Weave Kiran — AI-Powered Fabric Inspection"
                className="h-24 w-auto rounded-sm border border-slate-800/80 bg-[#020c15] p-2"
              />
            </a>
            <p className="mt-4 text-sm font-medium text-slate-200">{BRAND.footerSub}</p>
            <p className="mt-1.5 text-sm italic text-slate-400">{BRAND.footerTagline}</p>
            <p className="mt-4 text-xs font-mono text-sky-400">{BRAND.coreMessage}</p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-mono text-slate-400">Sections</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#problem" className="text-slate-300 hover:text-white transition-colors">
                  Industry Challenge
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-slate-300 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#milestones" className="text-slate-300 hover:text-white transition-colors">
                  Milestones
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-mono text-slate-400">Direct Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="font-medium text-white">{CONTACT.name}</li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="font-mono tabular-nums hover:text-white transition-colors"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>{CONTACT.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Rajasthan, India · Emerging Textile Inspection Technology</p>
        </div>
      </div>
    </footer>
  );
}
