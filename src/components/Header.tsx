import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/content';

interface HeaderProps {
  onPartnerClick: () => void;
}

export function Header({ onPartnerClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handlePartnerAction = () => {
    setMobileMenuOpen(false);
    onPartnerClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark and wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND.logoMark}
            alt="Weave Kiran logo"
            className="h-9 w-9 rounded-sm object-cover shrink-0"
          />
          <span>{BRAND.name}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-slate-600 hover:text-slate-950 border-b-2 border-transparent hover:border-sky-600 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + menu button (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={handlePartnerAction}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-sky-700 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0"
          >
            Partner With Us
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-slate-700 hover:text-slate-950 border border-slate-200 rounded-xs"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav aria-label="Mobile Navigation" className="px-4 py-3 flex flex-col divide-y divide-slate-100">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 text-sm font-medium text-slate-700 hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 pb-1">
              <a
                href="#contact"
                onClick={handlePartnerAction}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-sky-700 transition-colors rounded-xs"
              >
                Partner With Us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
