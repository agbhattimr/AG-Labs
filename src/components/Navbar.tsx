import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onScopeClick: () => void;
}

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Process', href: '#process' },
  { label: 'Scope', href: '#scope' },
];

export function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="4"
        stroke="#38BDF8"
        strokeWidth="1.5"
      />
      <path
        d="M7 16.5L10.75 7.5H12.25L16 16.5M8.4 13.5H14.6"
        stroke="#F8FAFC"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="6.5" r="1.5" fill="#2563EB" />
    </svg>
  );
}

export function Navbar({ onScopeClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileScopeClick = () => {
    setMobileMenuOpen(false);
    onScopeClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#090D16]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md text-base font-semibold tracking-tight text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
        >
          <BrandMark />
          <span className="font-display">AG Labs</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onScopeClick}
            className="hidden min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] md:inline-flex"
          >
            Scope a Build
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#1E293B] bg-[#111827] text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#1E293B] bg-[#090D16] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-200 transition-colors hover:bg-[#111827] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-[#1E293B] pt-3">
              <button
                type="button"
                onClick={handleMobileScopeClick}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Scope a Build
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
