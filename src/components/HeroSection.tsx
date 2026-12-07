import { ArrowRight, Briefcase, MessageCircle } from 'lucide-react';
import { WHAT_WE_BUILD, WHATSAPP_URL } from '../data/architecture';

interface HeroSectionProps {
  onScopeClick: () => void;
}

export function HeroSection({ onScopeClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#1E293B] bg-[#090D16]"
    >
      {/* Subtle Architectural Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(37,99,235,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Broad Software, Web, Mobile & AI Positioning */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium tracking-wide text-[#38BDF8]">
              <span>Software &amp; Systems Studio</span>
              <span aria-hidden="true" className="text-slate-600">•</span>
              <span>100% Client IP &amp; Cloud Ownership</span>
            </p>

            <h1
              id="hero-heading"
              className="font-display max-w-2xl text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
            >
              Custom Web, Mobile &amp; AI MVP Architecture for Founders
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              AG Labs builds custom web platforms, cross-platform mobile apps,
              SaaS products, marketplaces, real-time backends, and AI-powered
              workflows—engineered cleanly without agency bloat or profit-sharing traps.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onScopeClick}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Scope a Build</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#111827] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Briefcase className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Explore Portfolio</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#111827] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <MessageCircle className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#1E293B] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs text-slate-400">Product Scope</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Web, Mobile &amp; AI
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">Code &amp; Infra Custody</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  100% Client Owned
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">Delivery Model</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Direct Senior Engineers
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Crisp, Scannable What We Build Summary Panel */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] p-6">
              <div>
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-white">
                      What We Build
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Adaptable engineering across products &amp; industries
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                    v1 to Scale
                  </span>
                </div>

                <div className="mt-5 divide-y divide-[#1E293B]">
                  {WHAT_WE_BUILD.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                          {item.index}
                        </span>
                        <h3 className="font-display text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-7 text-sm leading-relaxed text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#1E293B] pt-4">
                <p className="text-xs text-slate-400">
                  Built for SaaS founders, marketplaces, internal ops tools, and AI-native teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
