import { CORE_STACK } from '../data/architecture';

export function EngineeringStack() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#1E293B] bg-[#090D16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">
              Capabilities &amp; Core Stack
            </p>
            <h2
              id="capabilities-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
            >
              Adaptable Architecture Tailored to Your Product
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              We match proven, hireable technologies to your exact stage—whether
              you need a SaaS dashboard, an AI workflow tool, a multi-sided
              marketplace, or a high-concurrency backend.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400">
            SaaS · AI Workflows · Marketplaces · Real-Time Systems
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_STACK.map((tech) => (
            <article
              key={tech.id}
              className="flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] p-6 transition-colors hover:border-slate-700"
            >
              <div>
                <p className="font-mono text-xs text-[#38BDF8]">
                  {tech.domain}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-white">
                  {tech.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tech.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
