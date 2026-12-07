import { ArrowUpRight, Globe, Mail, MessageCircle } from 'lucide-react';
import {
  ARCHITECTURAL_CASE_STUDIES,
  CONTACT_EMAIL,
  SITE_URL,
  WHATSAPP_URL,
  type OpportunityType,
} from '../data/architecture';

interface ArchitecturalCaseStudiesProps {
  onScopeSimilar: (opportunityType?: OpportunityType) => void;
}

export function ArchitecturalCaseStudies({
  onScopeSimilar,
}: ArchitecturalCaseStudiesProps) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[#1E293B] bg-[#090D16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">
              Architectural Case Studies
            </p>
            <h2
              id="case-studies-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
            >
              Evergreen Engineering Breakdowns
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Timeless technical reference architectures showing how AG Labs eliminates
              concurrency race conditions, structures bespoke operations, and ships
              local-first AI reasoning systems.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400">
            /case-studies · Reference Systems
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {ARCHITECTURAL_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              id={study.id}
              className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#111827]"
            >
              {/* Case Study Header */}
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-[#38BDF8]">
                  <span>{study.index}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    /
                  </span>
                  <span className="text-slate-400">{study.domain}</span>
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white">
                  {study.title}
                </h3>
                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {study.subtitle}
                </p>
              </div>

              {/* Problem, Outcomes & Architecture Flow */}
              <div className="grid grid-cols-1 border-t border-[#1E293B] lg:grid-cols-12">
                <div className="space-y-6 border-b border-[#1E293B] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div>
                    <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
                      Problem &amp; Failure Modes
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {study.problem}
                    </p>
                  </div>

                  <div className="border-t border-[#1E293B] pt-5">
                    <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
                      Key Engineering Outcomes
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                      {study.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span
                            className="mt-0.5 font-mono text-xs text-[#38BDF8]"
                            aria-hidden="true"
                          >
                            /
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#090D16]/45 p-6 sm:p-8 lg:col-span-7">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
                    Architecture &amp; Data Flow
                  </h4>
                  <div
                    className={`mt-4 grid gap-3.5 ${
                      study.architectureFlow.length === 4
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {study.architectureFlow.map((step, idx) => (
                      <div
                        key={step.label}
                        className="rounded-lg border border-[#1E293B] bg-[#111827] p-4"
                      >
                        <p className="font-mono text-xs text-[#38BDF8] tabular-nums">
                          0{idx + 1} · {step.label}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#090D16]/60 px-6 py-4 sm:px-8">
                <p className="font-mono text-xs text-slate-400">
                  {study.stack.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => onScopeSimilar(study.recommendedOpportunity)}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#161F31] px-3.5 py-1.5 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#1E293B] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                >
                  <span>Scope Similar Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Section Closing CTA */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#38BDF8]">
              Architecture &amp; Engineering Consultation
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold text-white sm:text-2xl">
              Need a production architecture built under your own cloud and IP?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Start a direct technical conversation or explore the full studio overview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onScopeSimilar()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <span>Scope a Build</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#090D16] px-4 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:bg-[#161F31] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>

            <a
              href={SITE_URL}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <Globe className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>aglabspk.vercel.app</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
