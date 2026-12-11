# Case 02 — The Supply Chain
**Implementation brief and red-team acceptance criteria**  
Updated: 2026-12-11

## Story and role
Luca leads procurement. The restaurant's menu and opening plan create demand; the purchasing team must convert projected needs and stock on hand into an order, then prove that the delivery matches what was ordered and that accepted goods enter controlled storage.

## Source boundary — Culinary Essentials
The currently accessible source file is **CulinaryStudyGuides.pdf**, not the complete chapter PDFs. The following points are directly supported by its study-guide content and answer-key pages:

### Module 4 — Managing Food Cost Factors (Study Guide 14-2, printed pp. 51–52)
- Menu factors: space and equipment; ingredient availability; food costs; employee skills.
- Purchasing goods: develop written specifications for all items; determine product quantities needed; assess inventory stock levels; establish how much to buy based on inventory and projected needs.
- Product groups: perishables, semiperishables, nonperishables and nonedibles.
- A food specification ("spec") is a written, detailed product description. The guide lists supplier name, package size/quantity/item count, form of item, and cost and quality limitations.
- Open-market buying: obtain price quotes from several vendors and choose a vendor.
- Single-source buying: purchase from one vendor; a discount may be negotiable.
- Receiving: use proper tools/equipment; compare purchase order and invoice; inspect products.
- Inventory control: physical inventory, perpetual inventory, parstock, and periodic ordering. Periodic ordering uses parstock plus production need minus stock on hand.
- Storeroom controls: label/date/store in designated areas; rotate stock using FIFO; pest management; use requisitions.
- Waste reduction and a daily production report are also included in this unit.

### Module 1 — The Flow of Food (Study Guide 8-3, printed pp. 29–30)
The answer key states that food should be inspected upon delivery and stored in the proper location. It gives these source-era storage references:
- Dry storage: 50°F–70°F; six inches off the floor and six inches from the wall.
- Refrigerated storage: at or below 41°F; clearly labelled and dated.
- Frozen storage: at 0°F or below; clearly labelled and dated.
- FIFO means First-In, First-Out.

**Safety editorial boundary:** these are values reproduced from the supplied study guide, not a substitute for current local food code, current regulator guidance, product-specific requirements or the restaurant's approved food-safety plan. The learner interface must label them as source references and must not silently present them as universally current law.

### Module 4 — Receiving & Storage Equipment (Study Guide 9-2 answer key, printed p. 121)
- Receiving is checking that ordered foods were received in the correct quantities and at the right price.
- Equipment listed: scales, thermometers, dollies, work table and box cutter.
- Receiving sequence: compare purchase order with actual shipment and note missing items; verify invoice accuracy and note incorrect entries; inspect food quality and reject items that do not meet quality standards.

### What the accessible source does NOT establish
The accessible study guide extract does not provide complete supplier-rating formulas, delivery-temperature acceptance limits by food type, a universal rejection temperature table, a complete receiving checklist, or jurisdiction-specific legal thresholds. Do not invent these as textbook facts. Any extra thresholds or rules must be separately sourced, identified as current local guidance and reviewed before release.

## Learning route
The route must be delivered as two existing workspaces without pretending that eight separate screens already exist:

1. **Purchasing workspace (view 7)**
   - Read menu-driven projected demand and current stock.
   - Develop/select written specifications.
   - Classify products into the four source categories.
   - Compare supplier offers using price, pack size, availability, delivery window and product information. Make clear which comparison criteria are simulation data rather than verbatim textbook criteria.
   - Select open-market or single-source purchasing.
   - Calculate order quantities from projected needs and stock on hand; show the arithmetic.
   - Confirm delivery window and place order.
2. **Receiving workspace**
   - Equip the receiving station with scales, thermometer, dolly, work table and box cutter as listed in the source.
   - Reconcile purchase order, invoice and actual shipment.
   - Inspect product condition and quality; identify missing, incorrect or unacceptable items.
   - Record discrepancies and separate rejected items from accepted goods.
   - Update physical/perpetual stock and the replacement requirement.
   - Label, date, put products into designated storage areas and perform FIFO placement.
   - Close only when all required records and storage actions are complete.

## Narrative incident
The delivery contains a short shipment, a damaged package and an item with incomplete product information. These are authored simulation events, not claims quoted from the textbook. Learner must identify each discrepancy, decide whether to accept or reject the affected line, record the reason, contact the supplier and calculate the replacement requirement. No unsafe food may be added to usable stock.

## Cross-case data contract
- Case 1 restaurant identity, concept, venue, floor plan and budget remain the same.
- The purchase order and accepted inventory become the source of ingredient availability and cost for Case 3.
- Rejected or missing items must not appear as available stock.
- Stock movement and FIFO decisions must persist in the existing save/SCORM model.
- A case reset must not erase unrelated restaurant state or learner progress.

## Red-team acceptance criteria
- [ ] No recruitment, reservations, menu-building or kitchen-pass controls appear as Case 2 objectives.
- [ ] The player can inspect each supplier quote and the complete item specification before ordering.
- [ ] Quantity calculation visibly uses projected need and stock on hand; no hard-coded "magic" quantities.
- [ ] Purchase order, invoice and shipment are three distinguishable records.
- [ ] The learner can accept compliant lines and reject/hold discrepant lines individually.
- [ ] Rejected stock is excluded from usable inventory and from Case 3 recipe availability.
- [ ] Receiving equipment and checks are visible and actionable, not decorative labels.
- [ ] Inventory updates distinguish physical inventory from perpetual inventory.
- [ ] Parstock and periodic-ordering calculation are taught and applied.
- [ ] Storage placement visibly applies designated zones, labels, dates and FIFO.
- [ ] Every action has feedback, saved state, a working Back/Continue path and a measurable completion condition.
- [ ] No source-era temperature reference is presented as current universal law.
- [ ] Case 2 report shows quantities ordered/received/rejected, discrepancies, cost impact, stock update and supplier follow-up.
- [ ] Case 3 can consume only accepted stock from Case 2.
- [ ] Browser end-to-end and SCORM/Moodle tests are recorded separately; static build success is not a functional pass.

## Current implementation reality
The legacy app already has a purchasing screen (view 7), supplier selection and order placement, plus a receiving workspace. The ordered route currently exposes two macro-tasks: purchasing and receiving/storage. This brief defines the detailed activity and acceptance standard for expanding those existing workspaces. Do not split them into multiple route steps until each sub-step has its own persistent completion state; otherwise the progress display would be misleading.
