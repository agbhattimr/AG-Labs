import {
  CONTACT_EMAIL,
  WHATSAPP_URL,
  type OpportunityType,
  type TargetTimeline,
} from '../data/architecture';

export interface ScopeFormInput {
  name: string;
  email: string;
  opportunityType: OpportunityType;
  timeline: TargetTimeline;
  brief: string;
}

export interface ScopeFormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

export interface ScopeEstimate {
  recommendedTrack: string;
  coreModules: string[];
  deliveryCadence: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateScopeForm(input: ScopeFormInput): ScopeFormErrors {
  const errors: ScopeFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedBrief = input.brief.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter a work or founder email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. founder@company.com).';
  }

  if (trimmedBrief.length < 20) {
    errors.brief = 'Please share at least 20 characters describing your product goals or technical needs.';
  }

  return errors;
}

export function hasScopeErrors(errors: ScopeFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getEstimatedBlueprintPhases(
  opportunityType: OpportunityType,
  timeline: TargetTimeline
): ScopeEstimate {
  const cadenceMap: Record<TargetTimeline, string> = {
    '4–6 Weeks (Sprint)': 'Weekly staging drops · Rapid v1 launch',
    '8–12 Weeks (Full v1)': 'Milestone sign-offs · Full production release',
    'Ongoing Partnership': 'Continuous sprint cadence · Embedded engineering',
    'Architecture Audit': '5-day deep dive · Written system blueprint',
  };

  switch (opportunityType) {
    case 'AI Tool/Workflow':
      return {
        recommendedTrack: 'AI Workflow & Automation Stack',
        coreModules: [
          'Structured LLM Extraction & Evaluation',
          'Next.js Workspace or Internal Console',
          'Client-Owned Keys & Data Privacy Guardrails',
        ],
        deliveryCadence: cadenceMap[timeline],
      };
    case 'Backend/System Architecture':
      return {
        recommendedTrack: 'Scalable API & Real-Time Core',
        coreModules: [
          'Node.js + TypeScript Service & Event Gateway',
          'PostgreSQL / PostGIS Ledger & Data Model',
          'Redis Caching, Queues & Concurrency Locks',
        ],
        deliveryCadence: cadenceMap[timeline],
      };
    case 'Other':
      return {
        recommendedTrack: 'Custom Software & Systems Engagement',
        coreModules: [
          'Technical Discovery & Scope Blueprint',
          'Clean Modular Codebase & Staging CI/CD',
          'Full Repository & Cloud Hand-Off',
        ],
        deliveryCadence: cadenceMap[timeline],
      };
    case 'Web/Mobile MVP':
    default:
      return {
        recommendedTrack: 'Cross-Platform Web & Mobile MVP',
        coreModules: [
          'Flutter Mobile or Next.js Web Interface',
          'Typed Node.js API & Auth Boundary',
          'PostgreSQL Persistence + Staging Demos',
        ],
        deliveryCadence: cadenceMap[timeline],
      };
  }
}

export function formatScopeSummaryText(input: ScopeFormInput): string {
  const estimate = getEstimatedBlueprintPhases(input.opportunityType, input.timeline);
  return [
    'AG Labs — Project Scope Brief',
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Opportunity Type: ${input.opportunityType}`,
    `Timeline: ${input.timeline}`,
    `Recommended Track: ${estimate.recommendedTrack}`,
    `Brief: ${input.brief.trim()}`,
  ].join('\n');
}

export function buildWhatsAppBriefUrl(input: ScopeFormInput): string {
  const summary = formatScopeSummaryText(input);
  return `${WHATSAPP_URL}?text=${encodeURIComponent(summary)}`;
}

export function buildMailtoBriefUrl(input: ScopeFormInput): string {
  const subject = `AG Labs Scope Inquiry — ${input.opportunityType} (${input.name.trim()})`;
  const body = formatScopeSummaryText(input);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGmailBriefUrl(input: ScopeFormInput): string {
  const subject = `AG Labs Scope Inquiry — ${input.opportunityType} (${input.name.trim()})`;
  const body = formatScopeSummaryText(input);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
