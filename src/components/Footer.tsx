import { BrandMark } from './Navbar';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../data/architecture';

export function Footer() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#090D16] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
            >
              <BrandMark />
              <span className="font-display">AG Labs</span>
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-slate-400">
              Software &amp; Systems Studio. Custom web, mobile, and AI MVP
              architecture with 100% client IP and cloud ownership.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            <a href="#capabilities" className="transition-colors hover:text-white">
              Capabilities
            </a>
            <a href="#portfolio" className="transition-colors hover:text-white">
              Portfolio
            </a>
            <a href="#case-studies" className="transition-colors hover:text-white">
              Case Studies
            </a>
            <a href="#process" className="transition-colors hover:text-white">
              Process
            </a>
            <a href="#scope" className="transition-colors hover:text-white">
              Scope
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#1E293B] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 AG Labs · All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5 font-mono text-slate-400">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors hover:text-[#38BDF8]"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#38BDF8]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
