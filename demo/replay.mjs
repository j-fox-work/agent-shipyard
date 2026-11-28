// A pure, synthetic workflow replay; not a production controller or security boundary.
// All identities, approvals, candidate labels, clock values and receipts are fixtures.
const requireThat = (condition, code) => { if (!condition) throw new Error(code); };
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const clone = value => JSON.parse(JSON.stringify(value));
const scopeKeys = ['task', 'target', 'action'];
const phases = new Set(['DRAFT', 'REVIEW', 'CHANGES', 'ACCEPTED', 'RESERVED', 'ISSUED', 'UNKNOWN', 'VERIFIED']);
const fixturePorts = new WeakSet();

export function create(grant, request) {
  requireThat(grant && ['id', ...scopeKeys].every(k => nonempty(grant[k])) &&
    Number.isSafeInteger(grant.notBefore) && Number.isSafeInteger(grant.expires) &&
    grant.notBefore < grant.expires, 'INVALID_GRANT');
  requireThat(request && scopeKeys.every(k => request[k] === grant[k]), 'OUT_OF_SCOPE');
  const approval = Object.fromEntries(['id', ...scopeKeys, 'notBefore', 'expires'].map(k => [k, grant[k]]));
  return { version: 1, revision: 0, status: 'DRAFT', grant: approval,
    authors: [], candidate: null, review: null, intent: null, evidence: null };
}

// A revision comparison against the supplied current checkpoint is not distributed CAS.
// A real store must atomically compare-and-swap the actual durable current revision.
export function advance(state, event) {
  requireThat(state?.version === 1 && phases.has(state.status), 'INVALID_STATE');
  requireThat(event && event.revision === state.revision, 'STALE_REVISION');
  const s = clone(state);
  const phase = (...allowed) => requireThat(allowed.includes(s.status), 'INVALID_PHASE');
  const inWindow = () => requireThat(Number.isSafeInteger(event.now) &&
    event.now >= s.grant.notBefore && event.now < s.grant.expires, 'APPROVAL_WINDOW');
  const matchesReceipt = receipt => receipt?.confirmed === true && s.intent &&
    ['effectId', 'grantId', ...scopeKeys, 'candidate'].every(k => receipt[k] === s.intent[k]);

  switch (event.type) {
    case 'submit':
      phase('DRAFT', 'CHANGES'); inWindow();
      requireThat(nonempty(event.author) && nonempty(event.candidate), 'INVALID_CANDIDATE');
      requireThat(s.status !== 'CHANGES' || event.candidate !== s.candidate, 'UNCHANGED_CANDIDATE');
      if (!s.authors.includes(event.author)) s.authors.push(event.author);
      s.candidate = event.candidate; s.review = null; s.status = 'REVIEW';
      break;
    case 'review':
      phase('REVIEW'); inWindow();
      requireThat(nonempty(event.reviewer) && !s.authors.includes(event.reviewer), 'REVIEW_NOT_INDEPENDENT');
      requireThat(event.candidate === s.candidate, 'WRONG_CANDIDATE');
      requireThat(Array.isArray(event.findings) && event.findings.every(nonempty), 'INVALID_FINDINGS');
      requireThat(['accept', 'changes'].includes(event.decision), 'INVALID_REVIEW');
      requireThat(event.decision !== 'accept' || event.findings.length === 0, 'OPEN_FINDINGS');
      requireThat(event.decision !== 'changes' || event.findings.length > 0, 'INVALID_FINDINGS');
      s.review = { reviewer: event.reviewer, candidate: event.candidate,
        decision: event.decision, findings: [...event.findings] };
      s.status = event.decision === 'accept' ? 'ACCEPTED' : 'CHANGES';
      break;
    case 'reserve':
      phase('ACCEPTED'); inWindow();
      requireThat(s.review?.decision === 'accept' && s.review.candidate === s.candidate &&
        !s.authors.includes(s.review.reviewer) && s.review.findings.length === 0, 'REVIEW_REQUIRED');
      requireThat(nonempty(event.effectId) && s.intent === null, 'INVALID_INTENT');
      s.intent = { effectId: event.effectId, grantId: s.grant.id,
        ...Object.fromEntries(scopeKeys.map(k => [k, s.grant[k]])), candidate: s.candidate };
      s.status = 'RESERVED';
      break;
    case 'issue':
      phase('RESERVED'); inWindow();
      requireThat(s.intent !== null, 'INVALID_INTENT');
      s.status = 'ISSUED';
      break;
    case 'interrupt':
      phase('RESERVED', 'ISSUED');
      s.status = 'UNKNOWN'; // No permission to create a replacement intent.
      break;
    case 'confirm':
    case 'reconcile':
      phase(event.type === 'confirm' ? 'ISSUED' : 'UNKNOWN');
      // Read-only confirmation may settle an already issued effect after expiry.
      // It is never authority for a fresh effect. Only the fixture receipt is modeled.
      requireThat(matchesReceipt(event.receipt), 'RECEIPT_MISMATCH');
      s.evidence = { ...s.intent, confirmed: true }; s.status = 'VERIFIED';
      break;
    default: throw new Error('INVALID_EVENT');
  }
  s.revision += 1;
  return s;
}

export function restore(serialized) {
  const s = JSON.parse(serialized);
  requireThat(s?.version === 1 && phases.has(s.status) && Number.isSafeInteger(s.revision) && s.revision >= 0,
    'INVALID_STATE');
  // Trusted fixture serialization only. No authentication or tamper detection.
  // An interrupted active checkpoint must not be resumed as a fresh issue.
  return ['RESERVED', 'ISSUED'].includes(s.status)
    ? advance(s, { type: 'interrupt', revision: s.revision })
    : s;
}

// The only effect port is a local fake ledger. No external I/O, agents or credentials.
export function makeFixturePort() {
  const ledger = new Map(); const usedTasks = new Set(); let count = 0;
  const port = Object.freeze({
    write(intent) {
      const identity = JSON.stringify([intent.grantId, intent.task, intent.target, intent.action]);
      requireThat(!ledger.has(intent.effectId) && !usedTasks.has(identity), 'DUPLICATE_FIXTURE_EFFECT');
      const receipt = { ...clone(intent), confirmed: true };
      ledger.set(intent.effectId, receipt); usedTasks.add(identity); count += 1;
      return clone(receipt);
    },
    receipt: id => ledger.has(id) ? clone(ledger.get(id)) : null,
    calls: () => count,
  });
  fixturePorts.add(port);
  return port;
}

export function perform(state, { now, revision, port, loseAck = false }) {
  requireThat(fixturePorts.has(port), 'FIXTURE_PORT_REQUIRED');
  // Models a persist-before-effect transition; no actual durable write is performed.
  const issued = advance(state, { type: 'issue', now, revision });
  let receipt;
  try { receipt = port.write(issued.intent); }
  catch { return advance(issued, { type: 'interrupt', revision: issued.revision }); }
  return loseAck
    ? advance(issued, { type: 'interrupt', revision: issued.revision })
    : advance(issued, { type: 'confirm', revision: issued.revision, receipt });
}
