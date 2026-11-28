import { create, advance, makeFixturePort, perform, restore } from './replay.mjs';
const grant = { id: 'approval-demo', task: 'exception-demo', target: 'mock-ledger', action: 'mark-resolved', notBefore: 10, expires: 100 };
const port = makeFixturePort();
let s = create(grant, grant);
const step = (type, fields = {}) => {
  s = advance(s, { type, revision: s.revision, now: 20, ...fields });
  console.log(`${type.padEnd(12)} ${s.status.padEnd(10)} revision=${s.revision} effects=${port.calls()}`);
};
console.log('Synthetic exception workflow — no real financial effect');
step('submit', { author: 'fixture-developer', candidate: 'candidate-1' });
step('review', { reviewer: 'fixture-reviewer', candidate: 'candidate-1', decision: 'changes', findings: ['missing input validation'] });
step('submit', { author: 'fixture-developer', candidate: 'candidate-2' });
step('review', { reviewer: 'fixture-reviewer', candidate: 'candidate-2', decision: 'accept', findings: [] });
step('reserve', { effectId: 'effect-demo' });
s = perform(s, { revision: s.revision, now: 20, port, loseAck: true });
console.log(`lost ack     ${s.status.padEnd(10)} revision=${s.revision} effects=${port.calls()}`);
s = restore(JSON.stringify(s));
try { perform(s, { revision: s.revision, now: 20, port }); }
catch (err) { console.log(`retry blocked: ${err.message}; effects=${port.calls()}`); }
step('reconcile', { receipt: port.receipt('effect-demo') });
console.log(`Final: ${s.status}; one simulated effect; no resend.`);
