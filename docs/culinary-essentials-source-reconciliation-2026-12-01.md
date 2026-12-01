# Culinary Essentials source reconciliation & simulation audit
**Audit date:** 2026-12-01  
**Source of truth:** user-supplied archive `Golden_Service_Quest_LanguageLab_INTEGRATED_FIXED_2026-11-08.zip`, especially `reference/PCD_SOURCE_INDEX.md` and the PDFs under `reference/pcd/`.

## 1. Curriculum coverage — source-index mapping

The archive index groups the Culinary Essentials library into six modules. The case mapping below reproduces that index; it is not an inferred chapter-by-chapter mapping.

| Culinary Essentials module | Relevant cases in the source index | Main application in the restaurant project |
|---|---|---|
| Module 1. Culinary Safety | 02, 05 | Receiving, food flow, hygiene, HACCP and corrective action |
| Module 2. The Foodservice Industry | 01, 04, 06, 07 | Concept, professional roles, service environment and guest experience |
| Module 3. Quality Foodservice Practices | 01, 04, 05, 07 | Management, people/facilities, marketing and foodservice standards |
| Module 4. Professional Kitchen | 01, 02, 03, 06 | Kitchen equipment, menu planning, standardized recipes, measurement and food cost |
| Module 5. Culinary Applications | 03, 04, 06, 07 | Ingredient groups, preparation, cooking methods, seasonings and dishes |
| Module 6. Baking and Pastry Applications | 03, 06, 07 | Baking formulas, ingredients, yeast dough, quick breads and desserts |

## 2. Exact chapter families listed in the supplied index

### Module 1 — Culinary Safety
M6W1; M6W4; Module 1 Career Spot: Research and Development; Module 1 Culinary Project; Chapter 1.1 Review and Applications; Chapters 1.1.1 Sanitation Principles and 1.1.2 Sanitation Challenges; Clothes and Personal Hygiene; Sanitation Challenges; Chapter 2 Reviews and Applications; Chapters 2.1 The Safe Foodhandler, 2.2 HACCP System and 2.3 The Flow of Food.

### Module 2 — The Foodservice Industry
Module 2 Culinary Career Spotlight; Module 2 Culinary Project; Module 2 Reviews and Applications; Chapter 2.1 Career options; Chapter 2.2 Foodservice Trends; Chapter 2.3 Entrepreneurship Opportunities; Chapters 2.1–2.3 Reviews and Applications; 2.2 Reviews and Applications; 2.2.1/2.2.2 employability and seeking employment; 2.3 On the Job; 2.3.1 Service Basics; 2.3.2 Serving Customers; Unit 2.3 Reviews and Applications; 3.1 Dining today; 3.2 The Dining Room Environment.

### Module 3 — Quality Foodservice Practices
3.1.1 Management Basics; 3.1.2 Managing People and Facilities; 3.1.3 Foodservice Marketing; Chapter 3.1 Reviews and Applications; 3.2.1 Foodservice Standards; 3.2.2 Employment Laws; Chapter 3.2 Review and Applications; Module 3 Career Spotlight; Module 3 Culinary Project.

### Module 4 — Professional Kitchen
4.1.1 The Commercial Kitchen; 4.1.2 Preparation and Cooking; 4.1.3 Holding and Service Equipment; Chapter 4.1 Review and Applications; 4.2.1 Knives; 4.2.2 Smallwares; 4.3.1 Nutrition Basics; 4.3.2 Meal Planning Guideline; 4.3.3 Keep food nutritious; Chapter 4.3 Review and Applications; 4.4.1 The Menu; 4.4.2 Menu Planning and Design; 4.4.3 Menu Pricing Items; Unit 4.4 Reviews and Applications; 4.5.1 Standardized Recipe Basics; 4.5.2 Recipe Measurement and Conversion; Unit 4.5 Reviews and Applications; 4.6.1 Calculate Food Costs; 4.6.2 Manage Food Cost Factors; Unit 4.6 Review and Applications; Module 4 Career Spotlight: Banquets and Catering; Module 4 Culinary Project: Standardized Recipes.

### Module 5 — Culinary Applications
5.1 cooking methods; 5.2 enhancing food, herbs/spices, condiments/nuts/seeds and sensory perception; 5.3 meat/egg preparation and breakfast breads/cereals; 5.4 garde manger, salads, cheese and cold platters; 5.5 sandwich-making and hot appetizers; 5.6 stocks, sauces and soups; 5.7 fish and shellfish; 5.8 poultry; 5.9 meat; 5.10 pasta, rice and grains; 5.11 fruits, vegetables and legumes; associated unit reviews, Career Spot: Chefs and Cooks, and the Local and Seasonal Foods Culinary Project.

### Module 6 — Baking and Pastry Applications
Career Spot: Baking and Pastry; Creative Desserts Culinary Project; 6.1 Bakeshop Formulas and Equipment / Bakeshop Ingredients; 6.2 Yeast Dough Basics / Yeast Dough Production; 6.3 Making Biscuits / Making Muffins; 6.4 Cookies, Cakes, Specialty Desserts and Pies; associated unit reviews.

## 3. Verified Case 01 source discrepancy

The supplied PDFs for the first case's source set are:
- `Chapter 2.1. Career options.pdf` — **14 pages**
- `Chapter 2.2. Foodservice Trends.pdf` — **6 pages**
- `Chapter 2.3. Entrepreneurship Opportunities.pdf` — **6 pages**
- `Chapters 2.1-2.3 Reviews and Applications.pdf` — **3 pages**

**Total: 29 source pages.** The archived embedded Case 01 reader contained only 11 pages for Career Options, while the original PDF contains 14. Therefore that embedded reader was short by three pages (26 embedded pages versus 29 PDF pages). The corrected source reader must be rebuilt from the 14-page original PDF and retain all three Review & Applications pages. The original task set includes 20 Reviews & Applications activities; these should remain source-aligned and should not reveal answer keys before learner submission.

## 4. Simulation mechanics — implemented increment in this commit

A persistent restaurant performance model is now added to the legacy simulator:
- Six tracked dimensions: financial health, guest service, product quality, food safety, team performance and reputation.
- Completing an ordered case task records one deterministic, non-repeatable consequence against the relevant dimension(s).
- A Manager's Decision Log records the operational rationale for each consequence.
- The same KPI model and ledger continue across all seven cases.
- State is written through the existing `save()` / SCORM persistence path; the new module does not use localStorage or sessionStorage.

The consequences are deliberately deterministic: they represent the operational rationale of completing a task, not a random grade or a claim that one action guarantees a real-world business outcome.

## 5. Remaining source integration work — do not mark as complete

This audit is a coverage baseline, not a claim that all 122 PDFs have been fully taught in the game. The following must still be verified and integrated against the original PDFs:
1. Chapter-level allocation for every case, with exact chapter titles and page ranges.
2. Full reading text, including diagrams/tables that need accessible descriptions, split into sequential screens with a visible progress indicator.
3. All Reviews & Applications questions and practical projects, with source references and feedback that explains reasoning without exposing answers in advance.
4. Recipe, kitchen, menu, food-cost, safety, service, catering and baking activities that use the actual source knowledge in operational decisions.
5. A cross-case consistency pass so that one restaurant's staffing, menu, stock, safety record, finances and guest reputation remain connected.

## 6. QA status

- Repository integration: performance engine and dashboard stylesheet are committed.
- Browser interaction QA: not yet performed in this audit.
- SCORM 1.2 / Moodle runtime QA: not yet performed in this audit.
- Full PDF-to-screen parity: not yet complete; Case 01's 29-page source discrepancy is explicitly recorded above.
