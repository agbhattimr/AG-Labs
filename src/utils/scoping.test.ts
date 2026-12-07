import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGmailBriefUrl,
  buildMailtoBriefUrl,
  buildWhatsAppBriefUrl,
  formatScopeSummaryText,
  getEstimatedBlueprintPhases,
  hasScopeErrors,
  validateScopeForm,
} from './scoping';

test('validateScopeForm rejects empty fields with clear messages', () => {
  const errors = validateScopeForm({
    name: ' ',
    email: 'not-an-email',
    opportunityType: 'Web/Mobile MVP',
    timeline: '8–12 Weeks (Full v1)',
    brief: 'Too short',
  });

  assert.equal(hasScopeErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.brief);
});

test('validateScopeForm passes with valid founder scope inputs', () => {
  const errors = validateScopeForm({
    name: 'Maya Lin',
    email: 'maya@company.io',
    opportunityType: 'Backend/System Architecture',
    timeline: '8–12 Weeks (Full v1)',
    brief: 'Building a multi-tenant B2B operations platform with real-time order updates and Stripe billing.',
  });

  assert.equal(hasScopeErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('getEstimatedBlueprintPhases maps Backend/System Architecture correctly', () => {
  const estimate = getEstimatedBlueprintPhases(
    'Backend/System Architecture',
    '8–12 Weeks (Full v1)'
  );
  assert.equal(estimate.recommendedTrack, 'Scalable API & Real-Time Core');
  assert.equal(estimate.coreModules.length, 3);
  assert.match(estimate.coreModules[2], /Redis/);
  assert.match(estimate.deliveryCadence, /Full production release/);
});

test('formatScopeSummaryText produces clean copyable summary', () => {
  const summary = formatScopeSummaryText({
    name: 'Jordan Vance',
    email: 'jordan@bookos.app',
    opportunityType: 'AI Tool/Workflow',
    timeline: '4–6 Weeks (Sprint)',
    brief: 'Need a local-first AI synthesis workspace for executive decision memos.',
  });

  assert.match(summary, /AG Labs — Project Scope Brief/);
  assert.match(summary, /Name: Jordan Vance/);
  assert.match(summary, /Email: jordan@bookos\.app/);
  assert.match(summary, /AI Workflow & Automation Stack/);
});

test('buildWhatsAppBriefUrl and buildMailtoBriefUrl target configured contacts', () => {
  const sample = {
    name: 'Alex Mercer',
    email: 'alex@founder.io',
    opportunityType: 'Web/Mobile MVP' as const,
    timeline: '8–12 Weeks (Full v1)' as const,
    brief: 'Launching a cross-platform marketplace MVP with Flutter mobile apps.',
  };

  const waUrl = buildWhatsAppBriefUrl(sample);
  assert.ok(waUrl.startsWith('https://wa.me/923333231119?text='));
  assert.match(decodeURIComponent(waUrl), /Alex Mercer/);

  const mailUrl = buildMailtoBriefUrl(sample);
  assert.ok(mailUrl.startsWith('mailto:brandagagency@gmail.com?subject='));
  assert.match(decodeURIComponent(mailUrl), /Web\/Mobile MVP/);

  const gmailUrl = buildGmailBriefUrl(sample);
  assert.ok(gmailUrl.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to=brandagagency%40gmail.com'));
  assert.match(decodeURIComponent(gmailUrl), /Alex Mercer/);
});
