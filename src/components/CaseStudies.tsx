import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  DISPATCH_BLUEPRINT_LAYERS,
  FEATURED_PORTFOLIO,
  type OpportunityType,
} from '../data/architecture';

interface CaseStudiesProps {
  onScopeSimilar: (opportunityType: OpportunityType) => void;
}

function PortfolioSchematic({ id }: { id: string }) {
  if (id === 'sartor') {
    return (
      <svg
        viewBox="0 0 320 130"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        <rect x="12" y="18" width="88" height="38" rx="6" fill="#090D16" stroke="#1E293B" />
        <text x="22" y="34" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          CLIENT PORTAL
        </text>
        <text x="22" y="47" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Measurements
        </text>

        <rect x="12" y="74" width="88" height="38" rx="6" fill="#090D16" stroke="#1E293B" />
        <text x="22" y="90" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          ATELIER OPS
        </text>
        <text x="22" y="103" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Tailor Queue
        </text>

        <rect x="126" y="38" width="88" height="54" rx="6" fill="#090D16" stroke="#38BDF8" strokeOpacity="0.6" />
        <text x="136" y="59" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          ORDER ENGINE
        </text>
        <text x="136" y="75" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Cut · Fit · QA
        </text>

        <rect x="236" y="38" width="72" height="54" rx="6" fill="#090D16" stroke="#1E293B" />
        <text x="246" y="59" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          DELIVERY
        </text>
        <text x="246" y="75" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Fulfilled
        </text>

        <path d="M100 37L126 56" stroke="#2563EB" strokeWidth="1.4" />
        <path d="M100 93L126 74" stroke="#2563EB" strokeWidth="1.4" />
        <path d="M214 65H236" stroke="#38BDF8" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="14" y="18" width="84" height="94" rx="6" fill="#090D16" stroke="#1E293B" />
      <text x="24" y="38" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        LOCAL VAULT
      </text>
      <line x1="24" y1="52" x2="84" y2="52" stroke="#334155" strokeWidth="2" />
      <line x1="24" y1="65" x2="76" y2="65" stroke="#334155" strokeWidth="2" />
      <line x1="24" y1="78" x2="80" y2="78" stroke="#334155" strokeWidth="2" />
      <text x="24" y="99" fill="#94A3B8" fontSize="8.5" fontFamily="DM Sans, sans-serif">
        Notes &amp; Books
      </text>

      <rect x="120" y="34" width="82" height="62" rx="6" fill="#090D16" stroke="#38BDF8" strokeOpacity="0.6" />
      <text x="130" y="54" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        AI ENGINE
      </text>
      <text x="130" y="70" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Blind Spot
      </text>
      <text x="130" y="83" fill="#E2E8F0" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Synthesis
      </text>

      <rect x="224" y="18" width="82" height="94" rx="6" fill="#090D16" stroke="#1E293B" />
      <text x="234" y="38" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        PLAYBOOK
      </text>
      <rect x="234" y="50" width="60" height="12" rx="3" fill="#161F31" />
      <rect x="234" y="68" width="60" height="12" rx="3" fill="#161F31" />
      <rect x="234" y="86" width="44" height="12" rx="3" fill="#2563EB" fillOpacity="0.5" />

      <path d="M98 65H120" stroke="#38BDF8" strokeWidth="1.4" />
      <path d="M202 65H224" stroke="#38BDF8" strokeWidth="1.4" />
    </svg>
  );
}

export function CaseStudies({ onScopeSimilar }: CaseStudiesProps) {
  const [blueprintExpanded, setBlueprintExpanded] = useState(false);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-b border-[#1E293B] bg-[#090D16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">
            Portfolio &amp; Reference Blueprints
          </p>
          <h2
            id="portfolio-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
          >
            Selected Products &amp; Systems Architecture
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Production platforms across multi-sided commerce, local-first AI
            tools, and high-concurrency real-time infrastructure.
          </p>
        </div>

        {/* Featured Portfolio Grid: Sartor & BookOS */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PORTFOLIO.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#1E293B] bg-[#111827]"
            >
              <div>
                <div className="border-b border-[#1E293B] bg-[#0D1320] px-6 py-5">
                  <div className="mx-auto max-w-[320px]">
                    <PortfolioSchematic id={project.id} />
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-mono text-xs text-[#38BDF8]">
                    {project.category}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#1E293B] pt-4 text-xs leading-relaxed text-slate-400">
                    {project.highlights.map((item) => (
                      <li key={item}>
                        <span className="mr-2 font-mono text-[#38BDF8]" aria-hidden="true">
                          /
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#090D16]/40 px-6 py-4 sm:px-7">
                <p className="font-mono text-xs text-slate-400">
                  {project.stack.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => onScopeSimilar(project.recommendedOpportunity)}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#161F31] px-3.5 py-1.5 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#1E293B] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                >
                  <span>Scope Similar Build</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Optional Reference Blueprint Card: 4-Layer Real-Time Ride-Dispatch Architecture */}
        <article className="mt-6 overflow-hidden rounded-xl border border-[#1E293B] bg-[#111827]">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-slate-400">
                Reference Blueprint <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
                <span className="text-[#38BDF8]">Real-Time &amp; On-Demand Systems</span>
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold text-white">
                Real-Time Dispatch Blueprint
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                An optional 4-layer architectural example for mobility, courier, and
                high-concurrency dispatch products—solving race conditions, map API
                spend, and live tracking lag.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setBlueprintExpanded((prev) => !prev)}
                aria-expanded={blueprintExpanded}
                aria-controls="dispatch-blueprint-layers"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
              >
                <span>
                  {blueprintExpanded ? 'Hide 4-Layer Blueprint' : 'Inspect 4-Layer Blueprint'}
                </span>
                {blueprintExpanded ? (
                  <ChevronUp className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onScopeSimilar('Backend/System Architecture')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#161F31] px-4 py-2 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#1E293B] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Scope Similar Build</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {blueprintExpanded && (
            <div
              id="dispatch-blueprint-layers"
              className="grid grid-cols-1 gap-4 border-t border-[#1E293B] bg-[#090D16]/60 p-6 sm:grid-cols-2 lg:grid-cols-4 sm:p-7"
            >
              {DISPATCH_BLUEPRINT_LAYERS.map((layer) => (
                <div
                  key={layer.index}
                  className="rounded-lg border border-[#1E293B] bg-[#111827] p-4"
                >
                  <p className="font-mono text-xs text-[#38BDF8] tabular-nums">
                    {layer.index} / {layer.title}
                  </p>
                  <h4 className="font-display mt-1.5 text-sm font-semibold text-white">
                    {layer.stack}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {layer.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
