import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_URL,
  type OpportunityType,
  type TargetTimeline,
} from '../data/architecture';
import {
  buildGmailBriefUrl,
  buildMailtoBriefUrl,
  buildWhatsAppBriefUrl,
  formatScopeSummaryText,
  getEstimatedBlueprintPhases,
  hasScopeErrors,
  validateScopeForm,
  type ScopeFormErrors,
  type ScopeFormInput,
} from '../utils/scoping';

interface ScopingSectionProps {
  selectedOpportunity: OpportunityType;
  onOpportunityChange: (opportunityType: OpportunityType) => void;
  focusTrigger: number;
}

const OPPORTUNITY_TYPES: OpportunityType[] = [
  'Web/Mobile MVP',
  'AI Tool/Workflow',
  'Backend/System Architecture',
  'Other',
];

const TARGET_TIMELINES: TargetTimeline[] = [
  '4–6 Weeks (Sprint)',
  '8–12 Weeks (Full v1)',
  'Ongoing Partnership',
  'Architecture Audit',
];

export function ScopingSection({
  selectedOpportunity,
  onOpportunityChange,
  focusTrigger,
}: ScopingSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [timeline, setTimeline] = useState<TargetTimeline>('8–12 Weeks (Full v1)');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<ScopeFormErrors>({});
  const [submittedScope, setSubmittedScope] = useState<ScopeFormInput | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [emailDispatched, setEmailDispatched] = useState(false);

  useEffect(() => {
    if (focusTrigger > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const estimate = getEstimatedBlueprintPhases(selectedOpportunity, timeline);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const handleCopyBrief = async () => {
    if (!submittedScope) return;
    const text = formatScopeSummaryText(submittedScope);
    try {
      await navigator.clipboard.writeText(text);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2000);
    } catch {
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2000);
    }
  };

  const handleEmailBriefClick = async () => {
    if (!submittedScope) return;
    setEmailDispatched(true);
    const text = formatScopeSummaryText(submittedScope);
    try {
      await navigator.clipboard.writeText(text);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable; mailto and Gmail fallback remain active
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: ScopeFormInput = {
      name,
      email,
      opportunityType: selectedOpportunity,
      timeline,
      brief,
    };

    const validationErrors = validateScopeForm(payload);
    setErrors(validationErrors);

    if (hasScopeErrors(validationErrors)) {
      return;
    }

    setSubmittedScope(payload);
  };

  const handleReset = () => {
    setSubmittedScope(null);
    setName('');
    setEmail('');
    setBrief('');
    setErrors({});
    setEmailDispatched(false);
  };

  return (
    <section
      id="scope"
      aria-labelledby="scope-heading"
      className="bg-[#090D16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Engineering Desk (Email + WhatsApp) & Track Preview */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#38BDF8]">
                Scope a Build
              </p>
              <h2
                id="scope-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
              >
                Let&apos;s Scope Your Next Product
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Share what you are building and your target launch window. We respond
                directly with a technical scope and milestone plan.
              </p>

              <div className="mt-7 space-y-4 rounded-xl border border-[#1E293B] bg-[#111827] p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Direct Engineering Desk</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-mono text-sm font-medium text-white underline-offset-4 hover:text-[#38BDF8] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy contact address"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#090D16] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-[#1E293B] pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#090D16] px-4 py-2 text-sm font-medium text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:bg-[#161F31] hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5">
              <p className="font-mono text-xs text-[#38BDF8]">
                {selectedOpportunity}
              </p>
              <h3 className="font-display mt-1.5 text-base font-semibold text-white">
                {estimate.recommendedTrack}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                {estimate.deliveryCadence}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[#1E293B] pt-4">
                {estimate.coreModules.map((moduleName) => (
                  <li
                    key={moduleName}
                    className="flex items-center gap-2 text-xs text-slate-300"
                  >
                    <span className="font-mono text-[#38BDF8]" aria-hidden="true">
                      /
                    </span>
                    <span>{moduleName}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Compact Scoping Form & WhatsApp / Email Dispatch */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8">
              {submittedScope ? (
                <div data-testid="scope-confirmation" className="space-y-6">
                  <div className="border-b border-[#1E293B] pb-5">
                    <p className="font-mono text-xs font-medium text-[#38BDF8]">
                      Scope Summary Ready
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                      Thank you, {submittedScope.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      Send your formatted project brief directly on WhatsApp or via email
                      to <span className="text-white">{CONTACT_EMAIL}</span>.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-lg border border-[#1E293B] bg-[#090D16] p-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-xs text-slate-400">Name</dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {submittedScope.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-slate-400">Email</dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {submittedScope.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-slate-400">Opportunity Type</dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {submittedScope.opportunityType}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-slate-400">Timeline</dt>
                      <dd className="mt-1 text-sm font-medium text-white">
                        {submittedScope.timeline}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-xs text-slate-400">Brief</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-300">
                        {submittedScope.brief}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppBriefUrl(submittedScope)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Brief on WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoBriefUrl(submittedScope)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleEmailBriefClick}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                    >
                      <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>Email Brief</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                    >
                      {briefCopied ? (
                        <>
                          <Check className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-2 py-2 text-xs font-medium text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                    >
                      Edit or Submit Another
                    </button>
                  </div>

                  {emailDispatched && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1E293B] bg-[#090D16] px-4 py-3 text-xs text-slate-300"
                    >
                      <span>
                        Brief copied for <span className="font-mono text-white">{CONTACT_EMAIL}</span>. No local mail app configured?
                      </span>
                      <a
                        href={buildGmailBriefUrl(submittedScope)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#38BDF8] underline underline-offset-4 hover:text-white"
                      >
                        Open in Gmail
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="scope-name"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="scope-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'scope-name-error' : undefined}
                        placeholder="Alex Mercer"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1E293B] bg-[#090D16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="scope-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="scope-email"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="scope-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'scope-email-error' : undefined}
                        placeholder="founder@company.com"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1E293B] bg-[#090D16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="scope-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="scope-opportunity-type"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Opportunity Type
                      </label>
                      <select
                        id="scope-opportunity-type"
                        name="opportunityType"
                        value={selectedOpportunity}
                        onChange={(e) => onOpportunityChange(e.target.value as OpportunityType)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1E293B] bg-[#090D16] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                      >
                        {OPPORTUNITY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="scope-timeline"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Timeline
                      </label>
                      <select
                        id="scope-timeline"
                        name="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value as TargetTimeline)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1E293B] bg-[#090D16] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
                      >
                        {TARGET_TIMELINES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="scope-brief"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Brief
                      </label>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {brief.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="scope-brief"
                      name="brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                      }}
                      aria-invalid={Boolean(errors.brief)}
                      aria-describedby={errors.brief ? 'scope-brief-error' : undefined}
                      placeholder="Describe your product idea, core users, and any web, mobile, or AI goals..."
                      className="mt-1.5 block w-full rounded-lg border border-[#1E293B] bg-[#090D16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.brief && (
                      <p id="scope-brief-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-400">
                      100% confidential. Direct response from senior engineers.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                    >
                      <span>Send Build Scope</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
