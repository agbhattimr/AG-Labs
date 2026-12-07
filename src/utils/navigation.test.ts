import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTargetSectionId } from './navigation';
import { ARCHITECTURAL_CASE_STUDIES } from '../data/architecture';

test('resolveTargetSectionId maps /case-studies and hash routes correctly', () => {
  assert.equal(resolveTargetSectionId('/case-studies', ''), 'case-studies');
  assert.equal(resolveTargetSectionId('/case-studies/', ''), 'case-studies');
  assert.equal(resolveTargetSectionId('/', '#case-studies'), 'case-studies');
  assert.equal(resolveTargetSectionId('/', '#scope'), 'scope');
  assert.equal(resolveTargetSectionId('/', ''), null);
});

test('ARCHITECTURAL_CASE_STUDIES defines 3 evergreen technical breakdowns without dates', () => {
  assert.equal(ARCHITECTURAL_CASE_STUDIES.length, 3);
  assert.equal(ARCHITECTURAL_CASE_STUDIES[0].id, 'ride-dispatch-engine');
  assert.equal(ARCHITECTURAL_CASE_STUDIES[1].id, 'sartor-operations');
  assert.equal(ARCHITECTURAL_CASE_STUDIES[2].id, 'bookos-decision-vault');

  for (const study of ARCHITECTURAL_CASE_STUDIES) {
    assert.ok(study.problem.length > 20);
    assert.ok(study.architectureFlow.length >= 3);
    assert.ok(study.outcomes.length >= 3);
  }
});
