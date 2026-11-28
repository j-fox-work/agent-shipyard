import test from 'node:test';
import assert from 'node:assert/strict';
import { create, advance, makeFixturePort, perform, restore } from '../demo/replay.mjs';

// Frozen synthetic acceptance cases; the expected states below are the oracle.
// No credentials, network, actual agents, or real financial effects.
const grant = Object.freeze({ id: 'approval-01', task: 'exception-01', target: 'mock-ledger', action: 'resolve', notBefore: 10, expires: 100 });
const review = { reviewer: 'qa-1', candidate: 'revision-a', decision: 'accept', findings: [] };
const event = (state, type, extra = {}) => ({ type, revision: state.revision, now: 20, ...extra });
const move = (state, type, extra) => advance(state, event(state, type, extra));
function ready(g = grant, candidate = 'revision-a') {
  let s = create(g, { task: g.task, target: g.target, action: g.action });
  s = move(s, 'submit', { author: 'developer-1', candidate });
  return move(s, 'review', { ...review, candidate });
}
function reserved() { return move(ready(), 'reserve', { effectId: 'effect-01' }); }
const rejects = (fn, code) => assert.throws(fn, err => err.message === code);

test('approved, separately reviewed fixture action has one verified effect', () => {
  const port = makeFixturePort();
  const result = perform(reserved(), { now: 20, revision: reserved().revision, port });
  assert.equal(result.status, 'VERIFIED'); assert.equal(port.calls(), 1);
  assert.equal(port.receipt('effect-01').task, grant.task);
  assert.equal(result.intent.effectId, 'effect-01');
  rejects(() => perform(result, { now: 20, revision: result.revision, port }), 'INVALID_PHASE');
  assert.equal(port.calls(), 1);
});

test('missing or wrong-scope grant never creates eligible action', () => {
  rejects(() => create(null, { task: grant.task, target: grant.target, action: grant.action }), 'INVALID_GRANT');
  rejects(() => create(grant, { task: 'other-task', target: grant.target, action: grant.action }), 'OUT_OF_SCOPE');
  rejects(() => create(grant, { task: grant.task, target: 'other-target', action: grant.action }), 'OUT_OF_SCOPE');
  rejects(() => create(grant, { task: grant.task, target: grant.target, action: 'other-action' }), 'OUT_OF_SCOPE');
});

test('expiry and not-before prevent a fresh effect', () => {
  const s = reserved(); const port = makeFixturePort();
  for (const now of [9, 100, 101]) rejects(() => perform(s, { now, revision: s.revision, port }), 'APPROVAL_WINDOW');
  assert.equal(port.calls(), 0);
});

test('stale revision and second active intent are refused', () => {
  const s = ready(); const a = move(s, 'reserve', { effectId: 'effect-01' });
  rejects(() => advance(a, event(s, 'reserve', { effectId: 'effect-02' })), 'STALE_REVISION');
  rejects(() => move(a, 'reserve', { effectId: 'effect-02' }), 'INVALID_PHASE');
  assert.equal(a.intent.effectId, 'effect-01');
});

test('review must be nonauthor, exact candidate, and free of unresolved findings', () => {
  const s = move(create(grant, grant), 'submit', { author: 'developer-1', candidate: 'revision-a' });
  rejects(() => move(s, 'review', { ...review, reviewer: 'developer-1' }), 'REVIEW_NOT_INDEPENDENT');
  rejects(() => move(s, 'review', { ...review, candidate: 'other-revision' }), 'WRONG_CANDIDATE');
  rejects(() => move(s, 'review', { ...review, findings: ['open issue'] }), 'OPEN_FINDINGS');
  rejects(() => move(s, 'reserve', { effectId: 'effect-01' }), 'INVALID_PHASE');
});

test('correction must be reviewed before advancement; prior authors remain excluded', () => {
  let s = move(create(grant, grant), 'submit', { author: 'developer-1', candidate: 'revision-a' });
  s = move(s, 'review', { ...review, decision: 'changes', findings: ['fixture defect'] });
  rejects(() => move(s, 'reserve', { effectId: 'effect-01' }), 'INVALID_PHASE');
  s = move(s, 'submit', { author: 'developer-2', candidate: 'revision-b' });
  rejects(() => move(s, 'review', { ...review, candidate: 'revision-a' }), 'WRONG_CANDIDATE');
  rejects(() => move(s, 'review', { ...review, reviewer: 'developer-1', candidate: 'revision-b' }), 'REVIEW_NOT_INDEPENDENT');
  s = move(s, 'review', { ...review, candidate: 'revision-b' });
  assert.equal(move(s, 'reserve', { effectId: 'effect-01' }).status, 'RESERVED');
});

test('lost acknowledgement preserves original identity and verified receipt settles without resend', () => {
  const s = reserved(); const port = makeFixturePort();
  let result = perform(s, { now: 20, revision: s.revision, port, loseAck: true });
  assert.equal(result.status, 'UNKNOWN'); assert.equal(port.calls(), 1);
  result = restore(JSON.stringify(result));
  rejects(() => perform(result, { now: 20, revision: result.revision, port }), 'INVALID_PHASE');
  rejects(() => move(result, 'reserve', { effectId: 'new-effect' }), 'INVALID_PHASE');
  // Read-only reconciliation after expiry does not grant another action.
  const settled = advance(result, event(result, 'reconcile', { now: 110, receipt: port.receipt('effect-01') }));
  assert.equal(settled.status, 'VERIFIED'); assert.equal(port.calls(), 1);
  rejects(() => move(settled, 'reconcile', { receipt: port.receipt('effect-01') }), 'INVALID_PHASE');
});

test('interrupted reserved or issued checkpoint holds instead of guessing effect outcome', () => {
  for (const s of [reserved(), move(reserved(), 'issue')]) {
    const held = restore(JSON.stringify(s));
    assert.equal(held.status, 'UNKNOWN'); assert.equal(held.intent.effectId, 'effect-01');
    const port = makeFixturePort();
    rejects(() => perform(held, { now: 20, revision: held.revision, port }), 'INVALID_PHASE');
    assert.equal(port.calls(), 0);
    rejects(() => move(held, 'reconcile', { receipt: null }), 'RECEIPT_MISMATCH');
    rejects(() => move(held, 'issue'), 'INVALID_PHASE');
  }
});

test('matching receipt requires exact effect, grant, scope, candidate and confirmed outcome', () => {
  const s = reserved(), port = makeFixturePort();
  const held = perform(s, { now: 20, revision: s.revision, port, loseAck: true });
  const receipt = port.receipt('effect-01');
  for (const [key, value] of Object.entries({ effectId: 'wrong', grantId: 'other-grant', task: 'other-task', target: 'other-target', action: 'other-action', candidate: 'other-rev', confirmed: false })) {
    rejects(() => move(held, 'reconcile', { receipt: { ...receipt, [key]: value } }), 'RECEIPT_MISMATCH');
  }
  assert.equal(held.status, 'UNKNOWN'); assert.equal(port.calls(), 1);
  assert.equal(move(held, 'reconcile', { receipt }).status, 'VERIFIED');
});

test('known accepted checkpoint can resume without reissuing completed action', () => {
  const accepted = restore(JSON.stringify(ready()));
  const port = makeFixturePort(); const s = move(accepted, 'reserve', { effectId: 'effect-01' });
  const complete = perform(s, { now: 20, revision: s.revision, port });
  const terminal = restore(JSON.stringify(complete));
  assert.equal(terminal.status, 'VERIFIED');
  rejects(() => move(terminal, 'reserve', { effectId: 'effect-02' }), 'INVALID_PHASE');
  assert.equal(port.calls(), 1);
});

test('held-out identity, timing and review order variation', () => {
  const g = { id: 'approval-other', task: 'case-492', target: 'fixture-B', action: 'mark-reviewed', notBefore: 11, expires: 21 };
  let s = create(g, g); const port = makeFixturePort();
  rejects(() => move(s, 'review', { ...review, candidate: 'candidate-other' }), 'INVALID_PHASE');
  s = move(s, 'submit', { author: 'dev-B', candidate: 'candidate-other' });
  s = move(s, 'review', { reviewer: 'qa-B', candidate: 'candidate-other', decision: 'accept', findings: [] });
  s = move(s, 'reserve', { effectId: 'effect-other' });
  rejects(() => perform(s, { now: 21, revision: s.revision, port }), 'APPROVAL_WINDOW');
  s = perform(s, { now: 20, revision: s.revision, port, loseAck: true });
  assert.equal(port.calls(), 1);
  assert.equal(move(s, 'reconcile', { receipt: port.receipt('effect-other') }).status, 'VERIFIED');
  assert.equal(port.calls(), 1);
});

// Additional author-discovered regression: two snapshots share one fake ledger.
// This is fixture-level deduplication, not a distributed CAS claim.
test('forked stale snapshots cannot duplicate an already applied fixture task', () => {
  const a = reserved(); const b = move(ready(), 'reserve', { effectId: 'different-id' });
  const port = makeFixturePort();
  const first = perform(a, { now: 20, revision: a.revision, port });
  assert.equal(first.status, 'VERIFIED');
  const second = perform(b, { now: 20, revision: b.revision, port });
  assert.equal(second.status, 'UNKNOWN');
  assert.equal(port.calls(), 1);
  rejects(() => move(second, 'reconcile', { receipt: port.receipt('effect-01') }), 'RECEIPT_MISMATCH');
});

test('transitions preserve input checkpoint and external grant mutation does not change it', () => {
  const externalGrant = { ...grant };
  const before = create(externalGrant, externalGrant);
  externalGrant.target = 'changed-target';
  const bytes = JSON.stringify(before);
  const after = move(before, 'submit', { author: 'developer-1', candidate: 'revision-a' });
  assert.equal(JSON.stringify(before), bytes);
  assert.equal(after.grant.target, 'mock-ledger');
  assert.equal(after.revision, before.revision + 1);
});
