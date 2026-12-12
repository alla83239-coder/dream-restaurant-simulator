"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = { window: {}, console, Date, JSON, isFinite };
vm.createContext(context);
vm.runInContext(fs.readFileSync("simulator/js/domain-v2.js", "utf8"), context);
const D = context.window.GSQDomainV2;

function mixedOrder() {
  const result = D.submitOrder(D.emptyState("cmp_test"), {
    idempotencyKey: "submit-001",
    eventId: "evt-order-001",
    orderId: "ord-001",
    ticketIds: { kitchen: "ticket-k-001", bar: "ticket-b-001" },
    guestDisplayName: "Alex Morgan",
    tableId: "table-04",
    serverPersonId: "person-theo",
    occurredAt: "2026-12-12T08:00:00.000Z",
    lines: [
      { id: "line-food-01", name: "Roast chicken", category: "food", quantity: 1, allergenSnapshot: ["mustard"] },
      { id: "line-drink-01", name: "Apple spritz", category: "beverage", quantity: 2 }
    ]
  });
  assert.equal(result.ok, true);
  return result.state;
}

assert.equal(D.ticketStates.includes("quality_check"), true);

// One guest order becomes one kitchen ticket and one bar ticket, both linked to it.
let state = mixedOrder();
assert.equal(Object.keys(state.orders).length, 1);
assert.equal(Object.keys(state.stationTickets).length, 2);
assert.equal(D.getOrderTickets(state, "ord-001").map(t => t.stationType).sort().join(","), "bar,kitchen");
assert.equal(state.stationTickets["ticket-k-001"].orderId, "ord-001");
assert.equal(state.stationTickets["ticket-b-001"].orderId, "ord-001");
assert.equal(state.stationTickets["ticket-k-001"].safetyFlags.join(","), "mustard");

// A retry with the same idempotency key cannot create a duplicate order.
const duplicate = D.submitOrder(state, {
  idempotencyKey: "submit-001", eventId: "evt-retry", orderId: "ord-duplicate",
  ticketIds: { kitchen: "ticket-k-duplicate" },
  lines: [{ id: "line-duplicate", name: "Duplicate", category: "food", quantity: 1 }]
});
assert.equal(duplicate.ok, true);
assert.equal(duplicate.result.duplicate, true);
assert.equal(Object.keys(duplicate.state.orders).length, 1);

// The domain layer rejects a pass transition without a passed quality check.
let rejected = D.transitionTicket(state, {
  ticketId: "ticket-k-001", eventId: "evt-invalid-pass", nextStatus: "at_pass"
});
assert.equal(rejected.ok, false);
assert.equal(rejected.code, "INVALID_TRANSITION");

// A failed quality check preserves the failed attempt and creates a linked remake ticket.
let failedState = mixedOrder();
[["acknowledged", {}], ["assigned", { assignedPersonId: "person-elena" }], ["mise_en_place", {}], ["in_preparation", {}], ["quality_check", {}]].forEach((step, index) => {
  const result = D.transitionTicket(failedState, {
    ticketId: "ticket-k-001", eventId: "evt-fail-step-" + index,
    nextStatus: step[0], ...step[1]
  });
  assert.equal(result.ok, true);
  failedState = result.state;
});
const failedQc = D.recordQualityCheck(failedState, {
  ticketId: "ticket-k-001", eventId: "evt-qc-fail", result: "fail",
  remakeTicketId: "ticket-k-remake-001", notes: "Plating did not meet specification."
});
assert.equal(failedQc.ok, true);
assert.equal(failedQc.state.stationTickets["ticket-k-001"].status, "remake_required");
assert.equal(failedQc.state.stationTickets["ticket-k-remake-001"].status, "received");
assert.equal(failedQc.state.stationTickets["ticket-k-remake-001"].remakeOf, "ticket-k-001");
assert.equal(new Set(failedQc.state.eventLog.map(evt => evt.id)).size, failedQc.state.eventLog.length);
assert.equal(failedQc.state.orders["ord-001"].lines[0].ticketId, "ticket-k-remake-001");
const failedPass = D.transitionTicket(failedQc.state, {
  ticketId: "ticket-k-001", eventId: "evt-fail-pass", nextStatus: "at_pass"
});
assert.equal(failedPass.ok, false);

// Valid kitchen lifecycle.
const steps = [
  ["acknowledged", {}],
  ["assigned", { assignedPersonId: "person-elena" }],
  ["mise_en_place", {}],
  ["in_preparation", {}],
  ["quality_check", {}]
];
steps.forEach((step, index) => {
  const result = D.transitionTicket(state, {
    ticketId: "ticket-k-001", eventId: "evt-step-" + index,
    nextStatus: step[0], ...step[1]
  });
  assert.equal(result.ok, true, result.message);
  state = result.state;
});
let qc = D.recordQualityCheck(state, {
  ticketId: "ticket-k-001", eventId: "evt-qc-pass", result: "pass",
  criteria: ["presentation", "recipe match"]
});
assert.equal(qc.ok, true);
state = qc.state;
let pass = D.transitionTicket(state, {
  ticketId: "ticket-k-001", eventId: "evt-at-pass", nextStatus: "at_pass"
});
assert.equal(pass.ok, true);
state = pass.state;
let collected = D.transitionTicket(state, {
  ticketId: "ticket-k-001", eventId: "evt-collected", nextStatus: "collected",
  actorPersonId: "person-theo"
});
assert.equal(collected.ok, true);
state = collected.state;
let served = D.transitionTicket(state, {
  ticketId: "ticket-k-001", eventId: "evt-served", nextStatus: "served"
});
assert.equal(served.ok, true);
assert.equal(served.state.orders["ord-001"].status, "partially_served");
assert.equal(served.state.orders["ord-001"].lines[0].status, "served");

// Invalid order payloads fail without mutating the caller's original state.
const before = JSON.stringify(state);
const invalid = D.submitOrder(state, {
  idempotencyKey: "bad-order", eventId: "evt-bad", orderId: "ord-bad",
  ticketIds: { kitchen: "ticket-bad" },
  lines: [{ id: "line-bad", name: "No category", quantity: 1 }]
});
assert.equal(invalid.ok, false);
assert.equal(JSON.stringify(state), before);

console.log("domain-v2 tests passed: order routing, idempotency, quality gate, ticket lifecycle, immutable failure.");
