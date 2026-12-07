import { OPERATING_PRINCIPLES } from '../data/architecture';

export function OperatingPrinciples() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#1E293B] bg-[#090D16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">Process &amp; Principles</p>
          <h2
            id="process-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
          >
            Built for Founder Velocity &amp; Full Autonomy
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Clear milestones, complete ownership of your codebase and cloud
            accounts, and direct collaboration with senior engineers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OPERATING_PRINCIPLES.map((principle) => (
            <article
              key={principle.index}
              className="rounded-xl border border-[#1E293B] bg-[#111827] p-6"
            >
              <p className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                {principle.index}
              </p>
              <h3 className="font-display mt-2.5 text-lg font-semibold text-white">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {principle.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
