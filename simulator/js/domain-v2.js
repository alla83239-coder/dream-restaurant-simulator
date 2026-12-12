/* Golden Service Quest v2 — pure domain primitives.
   This module is deliberately isolated from legacy S and the UI until the
   compatibility adapter and version-7 save migration are validated. */
(function (root) {
  "use strict";

  var TICKET_STATES = [
    "received", "acknowledged", "assigned", "mise_en_place",
    "in_preparation", "quality_check", "at_pass", "collected", "served"
  ];
  var NEXT = {
    received: ["acknowledged", "cancelled", "blocked"],
    acknowledged: ["assigned", "on_hold", "cancelled", "blocked"],
    assigned: ["mise_en_place", "on_hold", "cancelled", "blocked"],
    mise_en_place: ["in_preparation", "on_hold", "cancelled", "blocked"],
    in_preparation: ["quality_check", "on_hold", "cancelled", "blocked"],
    quality_check: ["at_pass", "remake_required", "on_hold", "blocked", "cancelled"],
    at_pass: ["collected", "on_hold", "cancelled"],
    collected: ["served"],
    served: [],
    on_hold: ["acknowledged", "assigned", "mise_en_place", "in_preparation", "quality_check", "at_pass", "blocked", "cancelled"],
    remake_required: ["assigned", "cancelled", "blocked"],
    blocked: ["acknowledged", "assigned", "cancelled"],
    cancelled: []
  };

  function copy(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }
  function fail(code, message) {
    return { ok: false, code: code, message: message };
  }
  function ok(state, result) {
    return { ok: true, state: state, result: result || null };
  }
  function now(command) {
    return command.occurredAt || new Date().toISOString();
  }
  function event(state, command, type, aggregateType, aggregateId, payload) {
    var evt = {
      id: command.eventId,
      type: type,
      campaignId: state.campaignId,
      aggregateType: aggregateType,
      aggregateId: aggregateId,
      occurredAt: now(command),
      actorPersonId: command.actorPersonId || null,
      caseId: command.caseId || state.activeCaseId || null,
      correlationId: command.correlationId || aggregateId,
      causationId: command.causationId || null,
      payload: copy(payload || {}),
      schemaVersion: 1
    };
    state.eventLog.push(evt);
    return evt;
  }
  function emptyState(campaignId) {
    return {
      schemaVersion: 1,
      campaignId: campaignId,
      revision: 0,
      activeCaseId: "case_01",
      unlockedCaseIds: ["case_01"],
      orders: {},
      stationTickets: {},
      incidents: {},
      idempotency: {},
      eventLog: []
    };
  }
  function normalizeLine(line) {
    return {
      id: line.id,
      itemId: line.itemId || null,
      itemNameSnapshot: String(line.itemNameSnapshot || line.name || ""),
      category: line.category,
      quantity: Number(line.quantity),
      modifiers: copy(line.modifiers || []),
      allergenSnapshot: copy(line.allergenSnapshot || []),
      dietarySnapshot: copy(line.dietarySnapshot || []),
      guestNote: line.guestNote || "",
      status: "submitted",
      ticketId: null
    };
  }
  function submitOrder(inputState, command) {
    var state = copy(inputState);
    if (!command || !command.idempotencyKey || !command.orderId || !command.eventId) {
      return fail("MISSING_COMMAND_ID", "Order submission requires idempotencyKey, orderId and eventId.");
    }
    if (state.idempotency[command.idempotencyKey]) {
      return ok(state, { duplicate: true, orderId: state.idempotency[command.idempotencyKey].orderId, ticketIds: state.idempotency[command.idempotencyKey].ticketIds });
    }
    if (state.orders[command.orderId]) return fail("ORDER_ID_EXISTS", "This order ID already exists.");
    if (state.eventLog.some(function (item) { return item.id === command.eventId; })) return fail("DUPLICATE_EVENT_ID", "This event ID has already been recorded.");
    if (!Array.isArray(command.lines) || !command.lines.length) return fail("EMPTY_ORDER", "An order must contain at least one line.");
    var lines = command.lines.map(normalizeLine);
    var seen = {};
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.id || seen[line.id]) return fail("INVALID_LINE_ID", "Every order line requires a unique ID.");
      seen[line.id] = true;
      if (!line.itemNameSnapshot || !isFinite(line.quantity) || line.quantity <= 0) return fail("INVALID_LINE", "Each line requires an item name and a positive quantity.");
      if (line.category !== "food" && line.category !== "beverage") return fail("INVALID_CATEGORY", "Order line category must be food or beverage.");
    }
    var order = {
      id: command.orderId,
      campaignId: state.campaignId,
      reservationId: command.reservationId || null,
      tableId: command.tableId || null,
      guestId: command.guestId || null,
      guestDisplayName: command.guestDisplayName || "Guest",
      guestAvatarKey: command.guestAvatarKey || null,
      partySize: Number(command.partySize || 1),
      createdAt: now(command),
      priority: command.priority || "normal",
      status: "submitted",
      lines: lines,
      notes: command.notes || "",
      allergyAlerts: copy(command.allergyAlerts || []),
      dietaryRequirements: copy(command.dietaryRequirements || []),
      serverPersonId: command.serverPersonId || null,
      paymentStatus: "unpaid",
      feedbackIds: []
    };
    var groups = { kitchen: [], bar: [] };
    lines.forEach(function (line) {
      groups[line.category === "food" ? "kitchen" : "bar"].push(line);
    });
    var ticketIds = [];
    ["kitchen", "bar"].forEach(function (stationType) {
      if (!groups[stationType].length) return;
      var ticketId = command.ticketIds && command.ticketIds[stationType];
      if (!ticketId || state.stationTickets[ticketId]) return fail("TICKET_ID_REQUIRED", "A unique ticket ID is required for " + stationType + ".");
      var ticket = {
        id: ticketId,
        orderId: order.id,
        lineIds: groups[stationType].map(function (line) { return line.id; }),
        stationType: stationType,
        stationId: command.stationIds && command.stationIds[stationType] || stationType,
        assignedPersonId: null,
        receivedAt: now(command),
        dueAt: command.dueAt || null,
        priority: order.priority,
        status: "received",
        statusHistory: [{ status: "received", at: now(command), actorPersonId: command.actorPersonId || null }],
        safetyFlags: groups[stationType].reduce(function (all, line) { return all.concat(line.allergenSnapshot, line.dietarySnapshot); }, []),
        qualityCheck: null,
        handoff: null,
        incidentIds: []
      };
      groups[stationType].forEach(function (line) { line.ticketId = ticketId; });
      state.stationTickets[ticketId] = ticket;
      ticketIds.push(ticketId);
    });
    state.orders[order.id] = order;
    state.idempotency[command.idempotencyKey] = { orderId: order.id, ticketIds: ticketIds.slice() };
    event(state, command, "order.submitted", "order", order.id, { lineIds: lines.map(function (line) { return line.id; }), ticketIds: ticketIds });
    state.revision += 1;
    return ok(state, { orderId: order.id, ticketIds: ticketIds });
  }
  function transitionTicket(inputState, command) {
    var state = copy(inputState);
    var ticket = state.stationTickets[command.ticketId];
    if (!ticket) return fail("TICKET_NOT_FOUND", "Ticket does not exist.");
    if (!command.eventId) return fail("MISSING_EVENT_ID", "A transition requires a unique eventId.");
    if (state.eventLog.some(function (item) { return item.id === command.eventId; })) return fail("DUPLICATE_EVENT_ID", "This event ID has already been recorded.");
    if (command.idempotencyKey && state.idempotency[command.idempotencyKey]) return ok(state, { duplicate: true, ticketId: ticket.id, status: ticket.status });
    var next = command.nextStatus;
    if (!NEXT[ticket.status] || NEXT[ticket.status].indexOf(next) < 0) return fail("INVALID_TRANSITION", "Transition " + ticket.status + " → " + next + " is not permitted.");
    if (next === "at_pass" && (!ticket.qualityCheck || ticket.qualityCheck.result !== "pass")) return fail("QUALITY_GATE", "A ticket cannot reach the pass until a quality check has passed.");
    if (next === "collected" && ticket.status !== "at_pass") return fail("HANDOFF_GATE", "A ticket can be collected only from the pass.");
    if (next === "served" && (!ticket.handoff || !ticket.handoff.collectedAt)) return fail("SERVICE_GATE", "A ticket cannot be served before collection.");
    if (next === "assigned" && !command.assignedPersonId) return fail("ASSIGNEE_REQUIRED", "Assign a responsible team member before starting work.");
    if (next === "blocked" && !command.reason) return fail("BLOCK_REASON_REQUIRED", "A blocked ticket requires a reason.");
    if (next === "cancelled" && !command.reason) return fail("CANCEL_REASON_REQUIRED", "A cancelled ticket requires a reason.");
    var prior = ticket.status;
    ticket.status = next;
    if (next === "assigned") ticket.assignedPersonId = command.assignedPersonId;
    if (next === "collected") ticket.handoff = { collectedAt: now(command), collectedBy: command.actorPersonId || null };
    if (next === "served" || next === "cancelled") {
      var parentOrder = state.orders[ticket.orderId];
      if (parentOrder) {
        parentOrder.lines.forEach(function (line) { if (ticket.lineIds.indexOf(line.id) >= 0) line.status = next; });
        var activeLines = parentOrder.lines.filter(function (line) { return line.status !== "cancelled"; });
        var servedLines = activeLines.filter(function (line) { return line.status === "served"; });
        if (activeLines.length && servedLines.length === activeLines.length) parentOrder.status = "served";
        else if (servedLines.length) parentOrder.status = "partially_served";
        else if (parentOrder.lines.every(function (line) { return line.status === "cancelled"; })) parentOrder.status = "cancelled";
        else if (next === "served") parentOrder.status = "in_progress";
      }
    }
    if (next === "blocked" || next === "cancelled" || next === "on_hold") ticket.blockReason = command.reason || null;
    ticket.statusHistory.push({ status: next, at: now(command), actorPersonId: command.actorPersonId || null, reason: command.reason || null });
    event(state, command, "ticket.status_changed", "ticket", ticket.id, { from: prior, to: next, reason: command.reason || null });
    if (command.idempotencyKey) state.idempotency[command.idempotencyKey] = { ticketId: ticket.id, status: next };
    state.revision += 1;
    return ok(state, { ticketId: ticket.id, status: next });
  }
  function recordQualityCheck(inputState, command) {
    var state = copy(inputState);
    var ticket = state.stationTickets[command.ticketId];
    if (!ticket) return fail("TICKET_NOT_FOUND", "Ticket does not exist.");
    if (ticket.status !== "quality_check") return fail("QUALITY_STAGE_REQUIRED", "Quality checks are accepted only at the quality_check stage.");
    if (!command.eventId || (command.result !== "pass" && command.result !== "fail")) return fail("INVALID_QUALITY_CHECK", "A quality check requires an eventId and pass/fail result.");
    if (state.eventLog.some(function (item) { return item.id === command.eventId; })) return fail("DUPLICATE_EVENT_ID", "This event ID has already been recorded.");
    if (command.idempotencyKey && state.idempotency[command.idempotencyKey]) return ok(state, { duplicate: true, ticketId: ticket.id, status: ticket.status });
    if (command.result === "fail" && (!command.remakeTicketId || state.stationTickets[command.remakeTicketId])) return fail("REMAKE_ID_REQUIRED", "A failed quality check requires a new, unique remake ticket ID.");
    ticket.qualityCheck = { result: command.result, criteria: copy(command.criteria || []), notes: command.notes || "", checkedAt: now(command), checkedBy: command.actorPersonId || null };
    if (command.result === "fail") {
      ticket.status = "remake_required";
      ticket.remakeTicketId = command.remakeTicketId;
      ticket.statusHistory.push({ status: ticket.status, at: now(command), actorPersonId: command.actorPersonId || null, reason: command.notes || null });
      var order = state.orders[ticket.orderId];
      var remake = { id: command.remakeTicketId, orderId: ticket.orderId, lineIds: ticket.lineIds.slice(), stationType: ticket.stationType, stationId: ticket.stationId, assignedPersonId: null, receivedAt: now(command), dueAt: ticket.dueAt, priority: ticket.priority, status: "received", statusHistory: [{ status: "received", at: now(command), actorPersonId: command.actorPersonId || null, reason: "Remake of " + ticket.id }], safetyFlags: ticket.safetyFlags.slice(), qualityCheck: null, handoff: null, incidentIds: [], remakeOf: ticket.id };
      state.stationTickets[remake.id] = remake;
      if (order) order.lines.forEach(function (line) { if (ticket.lineIds.indexOf(line.id) >= 0) line.ticketId = remake.id; });
      var remakeEventCommand = { eventId: command.eventId + ":remake", occurredAt: command.occurredAt, actorPersonId: command.actorPersonId, caseId: command.caseId, correlationId: ticket.orderId, causationId: command.eventId };
      event(state, remakeEventCommand, "ticket.remake_created", "ticket", remake.id, { remakeOf: ticket.id, lineIds: ticket.lineIds });
    } else {
      ticket.statusHistory.push({ status: ticket.status, at: now(command), actorPersonId: command.actorPersonId || null, reason: command.notes || null });
    }
    event(state, command, command.result === "pass" ? "ticket.quality_passed" : "ticket.quality_failed", "ticket", ticket.id, { criteria: ticket.qualityCheck.criteria, notes: ticket.qualityCheck.notes });
    if (command.idempotencyKey) state.idempotency[command.idempotencyKey] = { ticketId: ticket.id, result: command.result };
    state.revision += 1;
    return ok(state, { ticketId: ticket.id, result: command.result, status: ticket.status, remakeTicketId: ticket.remakeTicketId || null });
  }
  function getOrderTickets(state, orderId) {
    return Object.keys(state.stationTickets).map(function (id) { return state.stationTickets[id]; }).filter(function (ticket) { return ticket.orderId === orderId; });
  }

  root.GSQDomainV2 = {
    emptyState: emptyState,
    submitOrder: submitOrder,
    transitionTicket: transitionTicket,
    recordQualityCheck: recordQualityCheck,
    getOrderTickets: getOrderTickets,
    ticketStates: TICKET_STATES.slice()
  };
}(typeof window !== "undefined" ? window : this));
