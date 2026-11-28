
(function(){
'use strict';
const SAVE_KEY='GSQ_RESTAURANT_ACADEMY_V4_ECONOMY_2026';
const recipeVisualPaths=window.GSQ_RECIPE_VISUALS||[];
const originalAssetCount=window.GSQ_ASSETS.length;
recipeVisualPaths.forEach(path=>window.GSQ_ASSETS.push(path));
MENU.forEach((dish,index)=>{dish.photo=originalAssetCount+index+1;});

const CASE_RECIPE_UNLOCKS={
 1:['bruschetta-burrata','arancini-truffle','calamari-lemon','beet-carpaccio','chicken-kofta-bites','baked-camembert','caesar-chicken','greek-salad','burrata-peach','quinoa-avocado'],
 2:['nicoise-tuna','beet-goat-salad','steak-frites','braised-short-rib','pork-tenderloin','lamb-shank','chicken-piccata','duck-breast','cod-herb-crust','seabass-fennel'],
 3:['fish-chips','tuna-sesame','prawn-linguine','trout-almondine','eggplant-parmigiana','pumpkin-gnocchi','shakshuka','cauliflower-steak','lentil-shepherd-pie','tofu-stir-fry'],
 4:['creme-brulee','chocolate-fondant','baked-cheesecake','panna-cotta','lemon-tart','sticky-toffee-pudding','classic-mojito','espresso-martini','margarita','virgin-mojito'],
 5:['berry-iced-tea','passionfruit-cooler','wine-pinot-noir','wine-cabernet','wine-sauvignon','wine-chardonnay','wine-rose','wine-riesling','coffee-cappuccino','coffee-flat-white'],
 6:['coffee-americano','coffee-mocha','coffee-iced-latte','coffee-matcha-latte','combo-brunch','combo-steak-dinner','combo-vegan-lunch','combo-kids','combo-afternoon-tea','combo-tasting']
};
const CASE_REWARDS={
 1:{cash:1200,xp:100,ingredients:{'Burrata':2,'Fresh basil':2,'Wild mushrooms':2,'Calamari':1}},
 2:{cash:1400,xp:120,ingredients:{'Sea bass':2,'Cod fillet':2,'Lamb stock':1,'Fresh dill':2}},
 3:{cash:1600,xp:140,ingredients:{'Pumpkin purée':2,'Aubergine':2,'Puy lentils':2,'Tofu':2}},
 4:{cash:1800,xp:160,ingredients:{'Vanilla bean':2,'Dark chocolate':2,'Fresh mint':2,'Coffee beans':2}},
 5:{cash:2200,xp:180,ingredients:{'Passion fruit':2,'Hibiscus':2,'Pinot Noir':1,'Oat milk':2}},
 6:{cash:4000,xp:300,ingredients:{'Black truffle':1,'Saffron':1,'Microgreens':3,'Cedar nuts':2}}
};
const UPGRADES=[
 {id:'smart-prep',name:'Precision Prep System',group:'Kitchen technology',cost:4800,case:1,desc:'Standardised prep sheets and portion control reduce recipe waste and lower cost of goods sold by 4%.',effect:'−4% COGS',metric:{quality:2,finance:3}},
 {id:'cold-chain',name:'Cold-chain Monitoring',group:'Food safety',cost:3600,case:2,desc:'Digital temperature checks, alerts and stock rotation strengthen receiving and storage control.',effect:'+6 safety',metric:{safety:6,quality:1}},
 {id:'guest-experience',name:'Guest Experience Training',group:'Service development',cost:2400,case:3,desc:'Role-play and service-recovery coaching improve guest confidence and add 3% to sales.',effect:'+3% sales',metric:{service:4,reputation:3,teamwork:2}},
 {id:'coffee-lab',name:'Coffee Bar Upgrade',group:'Beverage station',cost:2800,case:4,desc:'Grinder calibration, water control and milk-texture practice improve coffee quality and sales.',effect:'+6% coffee sales',metric:{quality:3,service:2}},
 {id:'event-kit',name:'Banquet & Event Kit',group:'Event operations',cost:4200,case:5,desc:'Modular service equipment and a revised event checklist increase catering capacity and revenue.',effect:'+5% event sales',metric:{teamwork:3,service:2,finance:2}},
 {id:'menu-engineering',name:'Menu Engineering Suite',group:'Business development',cost:3200,case:6,desc:'Contribution-margin reviews, menu mix analysis and pricing tests improve overall sales by 3%.',effect:'+3% sales',metric:{finance:5,reputation:2}}
];
const ENGLISH_REFERENCE={
 1:{terms:['target market — the guest group a business wants to attract','concept statement — a concise description of the restaurant idea','fit-out — equipment and interior work required before opening','fixed costs — regular costs that do not depend on sales'],grammar:'There is / there are · Present Simple · job responsibilities',phrases:['Our target guests are…','We aim to serve…','The concept is designed around…','The monthly fixed costs include…']},
 2:{terms:['purchase order — a formal request to a supplier for goods','delivery note — a document listing items delivered','shortage — an amount delivered below the amount ordered','rejection — a decision not to accept a product or delivery','traceability — the ability to follow a product through the supply chain'],grammar:'Comparatives · quantities · imperatives · polite requests',phrases:['Could you confirm the replacement quantity?','The delivered amount does not match the order.','We cannot accept this lot because…','Please send the updated specification.']},
 3:{terms:['reservation — an arrangement to use a table at a set time','dietary requirement — a food preference, restriction or medical need','cross-contact — accidental transfer of an allergen to another food','service recovery — actions taken to resolve a guest complaint'],grammar:'Polite questions · conditionals · apology and corrective action',phrases:['May I confirm your preferred time?','I’ll check the ingredients with the kitchen.','I’m sorry about that. I’ll arrange…','Would you prefer…?']},
 4:{terms:['mise en place — ingredients and tools prepared before service','duxelles — a finely chopped mushroom preparation','probe thermometer — a tool for checking internal food temperature','pass — the kitchen area where finished dishes are checked and sent out'],grammar:'Imperatives · sequencing · passive voice · warnings',phrases:['Prepare the station before service.','Sear the protein, then rest it.','The sauce is strained before service.','Call the pass if the pickup time changes.']},
 5:{terms:['event brief — the client’s requirements for an event','covers — the number of guests or portions to be served','portion yield — the number of portions made from a recipe','run sheet — a timed plan for the event'],grammar:'Future forms · quantities · proposals · first conditional',phrases:['We would be pleased to prepare…','The revised plan covers… guests.','If the guest count changes, we will…','Please approve the updated quotation by…']},
 6:{terms:['signature dish — a dish that represents the restaurant','critic — a professional who evaluates restaurants','review — a written assessment of a guest experience','continuous improvement — using feedback to make work better over time'],grammar:'Recommendations · persuasive language · reflective statements',phrases:['Our concept combines…','I would recommend… because…','We responded to feedback by…','The team has improved…']},
};
const INGREDIENT_REWARDS={
 snack:['Fresh basil','Lemon zest','Burrata','Wild mushrooms','Smoked paprika'],
 salad:['Microgreens','Citrus segments','Toasted seeds','Fresh dill','Pomegranate'],
 meat:['Rosemary','Juniper berries','Black garlic','Shallots','Dijon mustard'],
 fish:['Lemon zest','Dill oil','Sea buckthorn','Capers','White miso'],
 vegetarian:['Porcini powder','Sage','Pumpkin seeds','Aubergine','Fresh thyme'],
 dessert:['Vanilla bean','Freeze-dried berries','Dark chocolate','Pistachios','Tonka bean'],
 drink:['Fresh mint','Ginger syrup','Hibiscus','Passion fruit','Rosemary syrup'],
 wine:['Cranberry garnish','Citrus peel','Wine service tags','Glass polish cloth'],
 coffee:['Coffee beans','Oat milk','Cocoa powder','Vanilla syrup'],
 combo:['Seasonal greens','Mini brioche','Berry compote','Herb dressing']
};
function ensureEconomy(){
 const defaults={revenue:0,cogs:0,payroll:0,operatingCosts:0,discounts:0,rewards:0,netProfit:0,ingredients:{},ingredientsUsed:0,lastOrderBonusUse:{},unlockedRecipes:MENU.filter(x=>x.chef!=='Golden Service Quest kitchen').map(x=>x.id),upgrades:[],claimedCaseRewards:[],claimedLanguageRewards:[],sales:[],shiftRevenueStart:0,shiftDiscountStart:0,shiftCount:0};
 S.economy=Object.assign({},defaults,S.economy||{});
 S.economy.ingredients=Object.assign({},defaults.ingredients,S.economy.ingredients||{});
 S.economy.unlockedRecipes=Array.from(new Set([...(S.economy.unlockedRecipes||[]),...defaults.unlockedRecipes]));
 S.economy.upgrades=Array.isArray(S.economy.upgrades)?S.economy.upgrades:[];
 S.economy.claimedCaseRewards=Array.isArray(S.economy.claimedCaseRewards)?S.economy.claimedCaseRewards:[];
 S.economy.claimedLanguageRewards=Array.isArray(S.economy.claimedLanguageRewards)?S.economy.claimedLanguageRewards:[];
 S.economy.sales=Array.isArray(S.economy.sales)?S.economy.sales:[];
}
function recalcProfit(){ensureEconomy();S.economy.netProfit=Math.round(S.economy.revenue-S.economy.cogs-S.economy.payroll-S.economy.operatingCosts-S.economy.discounts);return S.economy.netProfit}
function addIngredient(name,qty=1){ensureEconomy();S.economy.ingredients[name]=(S.economy.ingredients[name]||0)+qty}
function totalIngredients(){ensureEconomy();return Object.values(S.economy.ingredients).reduce((a,b)=>a+(Number(b)||0),0)}
function unlockRecipes(ids){ensureEconomy();const newly=[];for(const id of ids||[]){if(MENU.some(x=>x.id===id)&&!S.economy.unlockedRecipes.includes(id)){S.economy.unlockedRecipes.push(id);newly.push(id)}}return newly}
function grantCash(amount,label,kind='reward'){amount=Math.max(0,Math.round(amount));if(!amount)return;S.funds+=amount;S.ledger.push({label,amount:-amount,kind,at:new Date().toISOString()});}
function grantCaseReward(id){
 ensureEconomy();if(S.economy.claimedCaseRewards.includes(id))return;
 const r=CASE_REWARDS[id];if(!r)return;
 const unlocked=unlockRecipes(CASE_RECIPE_UNLOCKS[id]||[]);
 Object.entries(r.ingredients).forEach(([name,qty])=>addIngredient(name,qty));
 grantCash(r.cash,'CASE '+String(id).padStart(2,'0')+' completion reward','case-reward');
 S.economy.rewards+=r.cash;S.economy.claimedCaseRewards.push(id);award(r.xp);
 S.actionNotes.unshift('Case '+id+' reward: '+money(r.cash)+', '+Object.keys(r.ingredients).length+' ingredient types, '+unlocked.length+' new recipes.');
 recalcProfit();save();toast('Case reward: '+money(r.cash)+' · '+unlocked.length+' recipes unlocked · bonus ingredients added.','good');
}
function grantLanguageReward(id){
 ensureEconomy();if(S.economy.claimedLanguageRewards.includes(id))return;
 S.economy.claimedLanguageRewards.push(id);grantCash(150,'Professional English Lab · Case '+id,'learning-reward');
 S.economy.rewards+=150;addIngredient('Fresh herbs',1);addIngredient('Lemon',1);award(10);save();toast('English checkpoint reward: $150 and two bonus ingredients added.','good');
}
function grantCookReward(id){
 ensureEconomy();const d=MENU.find(x=>x.id===id);if(!d)return;
 const rewardNames=(d.ingredients||[]).slice(0,3).map(x=>x[0]);
 rewardNames.forEach(n=>addIngredient(n,1));
 const price=Number(S.prices?.[id]??d.price)||0,cost=Number(d.cost)||0;
 const cash=Math.max(25,Math.round((price-cost)*0.35+20));
 grantCash(cash,'Recipe mastery reward · '+d.name,'recipe-reward');S.economy.rewards+=cash;
 award(10);recalcProfit();save();
 toast('Recipe mastered: +'+money(cash)+' bonus · '+rewardNames.length+' ingredient rewards.','good');
}
function postSale(ticket){
 ensureEconomy();if(!ticket||ticket.economyPosted)return;
 let grossRevenue=0,cogs=0;
 for(const item of ticket.items||[]){
  const d=MENU.find(x=>x.id===item.id);if(!d)continue;
  const qty=Math.max(0,Number(item.qty)||0);
  let line=Number(S.prices?.[d.id]??d.price)*qty;
  const cost=Number(d.cost)||0;
  if(S.economy.upgrades.includes('guest-experience'))line*=1.03;
  if(S.economy.upgrades.includes('menu-engineering'))line*=1.03;
  if(d.category==='coffee'&&S.economy.upgrades.includes('coffee-lab'))line*=1.06;
  if(ticket.catering&&S.economy.upgrades.includes('event-kit'))line*=1.05;
  grossRevenue+=line;cogs+=cost*qty;
 }
 grossRevenue=Math.round(grossRevenue);cogs=Math.round(cogs);
 const discount=ticket.feedback?.resolution==='bill'?Math.round(grossRevenue*.2):0;
 const netRevenue=grossRevenue-discount;
 if(S.economy.upgrades.includes('smart-prep'))cogs=Math.round(cogs*.96);
 S.economy.revenue+=grossRevenue;S.economy.cogs+=cogs;S.economy.discounts+=discount;
 S.funds+=netRevenue;
 S.ledger.push({label:'Guest sales · '+ticket.id,amount:-netRevenue,kind:'revenue',at:new Date().toISOString()});
 if(discount)S.ledger.push({label:'Service recovery discount · '+ticket.id,amount:discount,kind:'discount',at:new Date().toISOString()});
 ticket.economyPosted=true;ticket.economyRevenue=netRevenue;ticket.economyCogs=cogs;
 S.economy.sales.unshift({id:ticket.id,revenue:grossRevenue,discount,netRevenue,cogs,profit:netRevenue-cogs,at:new Date().toISOString()});
 S.economy.sales=S.economy.sales.slice(0,20);recalcProfit();save();
}
function closeShiftFinance(){
 ensureEconomy();
 const monthly=Object.values(S.staff||{}).reduce((sum,c)=>sum+(Number(c?.monthly)||0),0);
 const payroll=Math.round(monthly/30);
 const shiftRevenue=Math.max(0,(S.economy.revenue-S.economy.discounts)-((S.economy.shiftRevenueStart||0)-(S.economy.shiftDiscountStart||0)));
 const overhead=shiftRevenue?Math.max(25,Math.round(shiftRevenue*.02)):0;
 if(payroll){S.spent+=payroll;S.economy.payroll+=payroll;S.ledger.push({label:'Shift payroll accrual',amount:payroll,kind:'payroll',at:new Date().toISOString()});}
 if(overhead){S.spent+=overhead;S.economy.operatingCosts+=overhead;S.ledger.push({label:'Shift operating overhead',amount:overhead,kind:'overhead',at:new Date().toISOString()});}
 S.economy.shiftCount=(S.economy.shiftCount||0)+1;S.economy.shiftRevenueStart=S.economy.revenue;S.economy.shiftDiscountStart=S.economy.discounts;recalcProfit();save();
}
function economyPanel(){
 ensureEconomy();recalcProfit();
 const cash=S.funds-S.spent,profit=S.economy.netProfit;
 const kpis=[['Sales revenue',money(S.economy.revenue)],['Food cost / COGS',money(S.economy.cogs)],['Payroll',money(S.economy.payroll)],['Operating costs',money(S.economy.operatingCosts)],['Net operating profit',money(profit)],['Available cash',money(cash)]];
 const stock=Object.entries(S.economy.ingredients).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,14);
 return `<section class="gsq-economy-panel"><div class="gsq-panel-head"><div><span class="eyebrow">RESTAURANT FINANCE · LIVE P&L</span><h2>Profit & resource control</h2><p>Sales are posted when an order is closed; COGS, payroll and shift overhead are tracked separately.</p></div><span class="tag gold">${S.economy.shiftCount||0} shifts closed</span></div><div class="gsq-kpi-grid">${kpis.map(([k,v])=>`<div class="gsq-kpi"><span>${k}</span><b>${v}</b></div>`).join('')}</div><div class="scoreline"><span>Service-recovery discounts</span><strong>${money(S.economy.discounts)}</strong></div><div class="scoreline"><span>Unlocked recipes</span><strong>${S.economy.unlockedRecipes.length} / ${RECIPES.length}</strong></div><div class="scoreline"><span>Bonus ingredient stock</span><strong>${totalIngredients()} units · ${stock.length} types shown</strong></div><div class="scoreline"><span>Bonus stock used in purchasing</span><strong>${S.economy.ingredientsUsed||0} units</strong></div><div class="gsq-stock-row">${stock.map(([n,q])=>`<span class="gsq-stock-chip">${esc(n)} × ${q}</span>`).join('')||'<span class="muted">Complete a recipe or English task to earn bonus ingredients.</span>'}</div></section>`;
}
function developmentPanel(){
 ensureEconomy();
 return `<section class="gsq-development-panel"><div class="gsq-panel-head"><div><span class="eyebrow">DEVELOPMENT PHASE</span><h2>Invest in the next level of your restaurant</h2><p>Each case unlocks a permanent upgrade. Purchases use restaurant cash and affect later results.</p></div><span class="tag gold">${S.economy.upgrades.length} / ${UPGRADES.length} upgrades</span></div><div class="gsq-upgrade-grid">${UPGRADES.map(x=>{const bought=S.economy.upgrades.includes(x.id),unlocked=(S.academy?.caseDone||[]).includes(x.case),canPay=S.funds-S.spent>=x.cost;return `<article class="gsq-upgrade-card ${unlocked?'':'locked'}"><span class="tag">${x.group} · after Case ${x.case}</span><h3>${x.name}</h3><p>${x.desc}</p><div class="gsq-cost">${money(x.cost)} · ${x.effect}</div><button class="btn ${bought?'success':'primary'} small" data-action="gsq-buy-upgrade" data-id="${x.id}" ${bought||!unlocked||!canPay?'disabled':''}>${bought?'Purchased':!unlocked?'Complete Case '+x.case:'Purchase upgrade'}</button></article>`}).join('')}</div></section>`;
}
function financeRibbon(){
 ensureEconomy();recalcProfit();
 return `<div class="gsq-finance-ribbon"><div class="gsq-finance-cell"><span>Available cash</span><strong>${money(S.funds-S.spent)}</strong></div><div class="gsq-finance-cell"><span>Net profit</span><strong>${money(S.economy.netProfit)}</strong></div><div class="gsq-finance-cell"><span>Sales</span><strong>${money(S.economy.revenue)}</strong></div><div class="gsq-finance-cell"><span>Ingredients</span><strong>${totalIngredients()} units</strong></div><div class="gsq-finance-cell"><span>Recipes</span><strong>${S.economy.unlockedRecipes.length}/${RECIPES.length}</strong></div><div class="gsq-finance-cell"><span>Upgrades</span><strong>${S.economy.upgrades.length}/${UPGRADES.length}</strong></div></div>`;
}
function englishReference(id){
 const x=ENGLISH_REFERENCE[id];if(!x)return '';
 return `<section class="gsq-english-reference"><div class="gsq-panel-head"><div><span class="eyebrow">LANGUAGE TOOLKIT · CASE ${id}</span><h2>English you will use in this mission</h2><p>Use these terms and sentence frames during the practical task, not only in the final quiz.</p></div></div><div class="gsq-english-columns"><div><h3>Professional vocabulary</h3>${x.terms.map(t=>`<div class="gsq-phrase">${esc(t)}</div>`).join('')}</div><div><h3>Grammar focus</h3><p>${esc(x.grammar)}</p><h3>Useful workplace phrases</h3>${x.phrases.map(t=>`<div class="gsq-phrase">${esc(t)}</div>`).join('')}</div></div></section>`;
}
function buyUpgrade(id){
 ensureEconomy();const x=UPGRADES.find(y=>y.id===id);if(!x||S.economy.upgrades.includes(id))return;
 if(!(S.academy?.caseDone||[]).includes(x.case)){toast('Complete Case '+x.case+' before buying this development upgrade.','error');return;}
 if(!buy(x.cost,'Development upgrade · '+x.name))return;
 S.economy.upgrades.push(id);deltaMetrics(x.metric,'Development upgrade purchased: '+x.name);award(15);save();toast(x.name+' purchased. Its effect is now active.','good');render();
}
function shuffle(arr){return gsqShuffle?gsqShuffle(arr):arr.slice().sort(()=>Math.random()-.5)}
function methodFor(category,group,name,idx,dish){
 const n=name.toLowerCase();
 if(category==='wine')return [
  'Check the label, vintage and bottle condition against the guest order',
  'Select polished glassware suited to the wine style',
  'Serve within the correct temperature range for the wine style',
  'Measure the correct pour and present the bottle label to the guest'
 ][idx%4];
 if(category==='coffee')return [
  'Grind fresh and dose consistently for the selected brew recipe',
  'Tamp evenly and extract to the target yield and time',
  'Steam milk to a glossy microfoam without overheating',
  'Pre-warm the cup and finish with a clean, controlled presentation'
 ][idx%4];
 if(category==='drink')return [
  'Measure the base spirit or cordial accurately before mixing',
  'Muddle gently to release aroma without shredding the herbs',
  'Shake or stir according to the drink style and dilution target',
  'Add sparkling components last and serve over the specified ice'
 ][idx%4];
 if(category==='combo')return [
  'Prepare each component to its own specification before assembly',
  'Portion every component consistently for the stated number of guests',
  'Keep allergen-sensitive components separate and clearly labelled',
  'Arrange the set in service order so hot and cold items hold correctly'
 ][idx%4];
 if(group==='seafood')return 'Keep chilled, pat dry and cook briefly using the species-appropriate method';
 if(group==='protein')return n.includes('egg')?'Cook gently and remove before the eggs become dry':'Sear or roast to the target doneness, then rest before portioning';
 if(group==='dairy')return 'Fold or emulsify gently; keep chilled when the ingredient is used as a finish';
 if(group==='coffee')return 'Grind fresh and dose to the recipe specification immediately before brewing';
 if(group==='wine'||group==='alcohol')return 'Measure accurately and serve at the specified temperature in suitable glassware';
 if(group==='bar')return 'Measure precisely, build over the correct ice and finish immediately before service';
 if(group==='pantry')return n.includes('rice')?'Toast briefly, then add warm liquid gradually and control absorption':'Weigh accurately; toast, hydrate or sift as the recipe requires';
 if(group==='produce')return 'Wash, trim and cut evenly; cook or serve according to the recipe specification';
 return dish.method||'Prepare separately, control time and temperature, and combine at the final stage';
}
function dynamicProfile(dish){
 const cat=dish.category,ings=dish.ingredients||[];
 let methods=[];
 if(cat==='wine')methods=[['Wine selection','wine',methodFor(cat,'wine','wine',0,dish)],['Glassware','service',methodFor(cat,'wine','glass',1,dish)],['Serving temperature','temperature',methodFor(cat,'wine','temperature',2,dish)],['Pour measure','service',methodFor(cat,'wine','pour',3,dish)]];
 else if(cat==='coffee')methods=[['Coffee beans','coffee',methodFor(cat,'coffee','beans',0,dish)],['Espresso dose','coffee',methodFor(cat,'coffee','dose',1,dish)],['Milk texture','dairy',methodFor(cat,'coffee','milk',2,dish)],['Cup presentation','service',methodFor(cat,'coffee','cup',3,dish)]];
 else if(cat==='drink')methods=[['Base ingredient','bar',methodFor(cat,'bar','base',0,dish)],['Fresh herbs / fruit','produce',methodFor(cat,'produce','herbs',1,dish)],['Mixing technique','bar',methodFor(cat,'bar','mix',2,dish)],['Final dilution','bar',methodFor(cat,'bar','finish',3,dish)]];
 else if(cat==='combo')methods=[['Main component','protein',methodFor(cat,'protein','main',0,dish)],['Side component','produce',methodFor(cat,'produce','side',1,dish)],['Dietary control','service',methodFor(cat,'service','allergen',2,dish)],['Service sequence','service',methodFor(cat,'service','sequence',3,dish)]];
 else methods=ings.slice(0,4).map((x,i)=>[x[0],x[4]||'produce',methodFor(cat,x[4]||'produce',x[0],i,dish)]);
 while(methods.length<3)methods.push(['Final quality check','service','Verify portion, presentation and guest specification before release']);
 const methodsTrim=methods.slice(0,4);
 const secretPools={
  snack:['Lemon zest','Truffle oil','Smoked paprika','Caper brine'],
  salad:['Sumac','Citrus zest','Toasted seed oil','Pickled shallot'],
  meat:['Juniper berries','Black garlic','Dijon mustard','Rosemary','Lemon thyme','Apple cider glaze'],
  fish:['Dill oil','Yuzu zest','White miso','Sea-buckthorn glaze'],
  vegetarian:['Porcini powder','Sage butter','Smoked paprika','Toasted hazelnut'],
  dessert:['Vanilla bean','Tonka bean','Espresso powder','Freeze-dried berry'],
  drink:['Ginger shrub','Hibiscus cordial','Rosemary syrup','Yuzu','Fresh lime'],
  wine:['Correct serving temperature','Polished Burgundy glass','Bottle presentation','Measured tasting pour'],
  coffee:['18 g dose / 36 g yield','Precise grind setting','Water temperature control','Glossy microfoam'],
  combo:['Seasonal herb oil','Citrus salt','House dressing','Separate allergen-safe garnish']
 };
 const catSecrets=secretPools[cat]||secretPools.snack;
 const keyText=(dish.name+' '+dish.desc).toLowerCase();
 let secret=catSecrets[0];
 if(cat==='meat'&&keyText.includes('chicken'))secret='Lemon thyme';
 if(cat==='meat'&&keyText.includes('pork'))secret='Apple cider glaze';
 if(cat==='fish'&&keyText.includes('salmon'))secret='Dill oil';
 if(cat==='dessert'&&keyText.includes('coffee'))secret='Espresso powder';
 if(cat==='dessert'&&keyText.includes('lemon'))secret='Vanilla bean';
 if(cat==='vegetarian'&&keyText.includes('mushroom'))secret='Porcini powder';
 if(cat==='drink'&&keyText.includes('mojito'))secret='Fresh lime';
 if(cat==='coffee'&&keyText.includes('matcha'))secret='Ceremonial matcha';
 if(!catSecrets.includes(secret))secret=catSecrets[0];
 const decoys=catSecrets.filter(x=>x!==secret).slice(0,3);
 const visual={
  snack:['Herb oil, crisp shallot and citrus zest','Small warm plate; bite-sized portions aligned'],
  salad:['Fresh herbs and toasted seeds','Wide chilled plate; keep leaves crisp and dressing controlled'],
  meat:['Roasted shallot and concentrated jus','Warm plate; protein as the focal point, sauce controlled'],
  fish:['Dill fronds and fine citrus zest','Warm plate; fish centred with a light sauce line'],
  vegetarian:['Toasted seeds and fresh herbs','Shallow plate; colour and texture arranged in layers'],
  dessert:['Fresh berry and a fine sugar veil','Chilled dessert plate; clean edges and negative space'],
  drink:['Citrus wheel and a fresh herb sprig','Chilled glass with measured ice and a clean rim'],
  wine:['No garnish; polished stemware and a clean bottle presentation','Correct wine glass; label visible and pour measured'],
  coffee:['Latte art or a light cocoa finish','Pre-warmed cup and saucer; clean handle and rim'],
  combo:['Small garnish matched to each component','Service board with clear separation and balanced spacing']
 }[cat]||['Fresh herbs and a restrained finish','Warm plate with balanced composition'];
 const garnishes=[visual[0],...(cat==='dessert'?['Chilli oil and spring onion','Heavy savoury herb crust']:['Unrelated sweet sauce and raw onion','Oversized garnish that hides the main component'])];
 const plates=[visual[1],...(cat==='dessert'?['Hot soup bowl with the dessert submerged','Crowded platter with warm sauce over cream']:['Crowded plate with components mixed together','Cold plate for a hot main course'])];
 return {methods:methodsTrim,secret,secretDecoys:decoys,garnish:visual[0],garnishDecoys:garnishes.slice(1),plate:visual[1],plateDecoys:plates.slice(1),
  matchTitle:cat==='wine'?'Match service components with the correct wine procedure':cat==='coffee'?'Match coffee components with barista techniques':cat==='drink'?'Match drink components with mixing techniques':cat==='combo'?'Match set components with service procedures':'Match ingredients with cooking methods',
  matchPrompt:cat==='wine'?'Select the correct service procedure for each wine component.':cat==='coffee'?'Choose the correct extraction or milk-texturing method.':cat==='drink'?'Choose the correct preparation method for each component.':cat==='combo'?'Choose the correct preparation and handoff for each part of the set.':'Choose the method that best protects the ingredient’s texture and flavour.',
  secretTitle:cat==='wine'?'Choose the key service detail':cat==='coffee'?'Choose the extraction detail':cat==='drink'?'Choose the signature flavour accent':cat==='combo'?'Choose the signature component':'Choose the secret ingredient',
  secretPrompt:cat==='wine'?'Select the service detail that best suits this wine style.':cat==='coffee'?'Select the variable that will produce the intended cup profile.':cat==='drink'?'Choose the flavour accent that best supports the drink.':cat==='combo'?'Choose the component that ties the set together.':'One subtle addition should give this recipe its signature character.',
  garnishTitle:'Select the finishing detail',garnishPrompt:'Choose a finish that supports the recipe and the guest experience.',
  plateTitle:cat==='wine'?'Choose the wine presentation':cat==='coffee'?'Choose the cup presentation':'Choose the serving style',
  platePrompt:'Make the service look intentional, clear and ready for the guest.'
 };
}
const originalCookInit=window.gsqInitCookChallenge;
window.gsqInitCookChallenge=function(recipe){
 const existing=(typeof GSQ_COOK_PROFILES!=='undefined')?GSQ_COOK_PROFILES[recipe.id]:null;
 if(!originalCookInit)throw new Error('Chef challenge engine is not available.');
 if(existing)return originalCookInit(recipe,existing);
 const dish=MENU.find(x=>x.id===recipe.id);
 if(!dish)throw new Error('Missing menu data for recipe: '+recipe.id);
 return originalCookInit(recipe,dynamicProfile(dish));
};
function isUnlocked(id){ensureEconomy();return S.economy.unlockedRecipes.includes(id)}
function renderEnhancements(){
 ensureEconomy();const app=document.getElementById('app');if(!app)return;
 const progress=app.querySelector('.academy-progress');
 if(progress&&!app.querySelector('.gsq-finance-ribbon'))progress.insertAdjacentHTML('afterend',financeRibbon());
 if(S.view===18){
  const cases=app.querySelector('.cases-section');
  if(cases&&!app.querySelector('.gsq-economy-panel'))cases.insertAdjacentHTML('afterend',economyPanel()+developmentPanel());
 }
 if(S.view===19){
  const detail=app.querySelector('.case-detail-grid');
  if(detail&&!app.querySelector('.gsq-english-reference'))detail.insertAdjacentHTML('afterend',englishReference(S.academy?.activeCase||1));
 }
 if(S.view===21){
  const page=app.querySelector('.language-page');
  if(page&&!app.querySelector('.gsq-language-hint'))page.insertAdjacentHTML('beforeend','<div class="notice gsq-language-hint">Use the Listen button for the spoken workplace phrase. Read the brief carefully, then choose or write a professional response.</div>');
 }
}
const previousRender=window.render;
window.render=function(){
 if(typeof previousRender==='function')previousRender();
 try{
  ensureEconomy();
  const activeCase=Number(S.academy?.activeCase)||0;
  if(activeCase&&S.academy?.languagePassed?.[activeCase])grantLanguageReward(activeCase);
  renderEnhancements();
 }catch(e){console.warn('GSQ progression render:',e)}
};
function handleNewAction(b){
 const action=b?.dataset?.action,id=b?.dataset?.id;
 ensureEconomy();
 if(action==='gsq-buy-upgrade'){buyUpgrade(id);return true;}
 if(action==='gsq-resume-cook'){S.cook.resumeRecipeId=null;const modal=b?.dataset?.modal==='1';startCook(id,modal);return true;}
 if(action==='language-listen'){if(typeof playPhrase==='function')playPhrase(b.dataset.text||'');return true;}
 if(action==='menu-toggle'&&!isUnlocked(id)){toast('This recipe is locked. Complete the relevant case to earn it.','error');return true;}
 if(action==='recipe-select'&&!isUnlocked(id)){toast('Recipe locked. Complete a case and claim its recipe reward first.','error');return true;}
 return false;
}
const priorHandle=window.handleAction;
window.handleAction=function(b){
 if(handleNewAction(b))return;
 const action=b?.dataset?.action;
 const before=action==='case-complete'?(S.academy?.caseDone||[]).length:0;
 if(typeof priorHandle==='function')priorHandle(b);
 if(action==='case-complete'&&(S.academy?.caseDone||[]).length>before){
  grantCaseReward(Number(b.dataset.id)||S.academy.activeCase);
  render();
 }
};
const priorFinishCook=window.finishCook;
window.finishCook=function(id){
 const already=(S.cook?.done||[]).includes(id);
 if(typeof priorFinishCook==='function')priorFinishCook(id);
 if(!already&&(S.cook?.done||[]).includes(id))grantCookReward(id);
};
const priorPlaceSupplierOrder=window.placeSupplierOrder;
if(typeof priorPlaceSupplierOrder==='function')window.placeSupplierOrder=function(){
 ensureEconomy();const wasPlaced=!!S.supplier.placed;
 priorPlaceSupplierOrder();
 if(!wasPlaced&&S.supplier.placed){
  let used=0;S.economy.lastOrderBonusUse={};
  for(const item of S.supplier.orderItems||[]){
   const take=Math.max(0,Number(item.bonusQty)||0);
   if(take){S.economy.ingredients[item.name]=Math.max(0,(Number(S.economy.ingredients[item.name])||0)-take);S.economy.lastOrderBonusUse[item.name]=(S.economy.lastOrderBonusUse[item.name]||0)+take;used+=take;}
  }
  if(used){S.economy.ingredientsUsed=(S.economy.ingredientsUsed||0)+used;S.actionNotes.unshift('Bonus ingredient reserve applied to the opening order: '+used+' units.');save();render();}
 }
};
const priorCancelIngredientOrder=window.cancelIngredientOrder;
if(typeof priorCancelIngredientOrder==='function')window.cancelIngredientOrder=function(){
 ensureEconomy();
 const received=S.operations?.received?.status;
 if(received==='inspection'||received==='stored'||(S.operations?.pendingTopup||[]).length){toast('A delivery or replacement order is already in progress. Complete its receiving workflow before changing the opening order.','error');return;}
 const bonus={...(S.economy.lastOrderBonusUse||{})};
 priorCancelIngredientOrder();
 if(!S.supplier.placed&&Object.keys(bonus).length){
  let returned=0;
  for(const [name,qty] of Object.entries(bonus)){S.economy.ingredients[name]=(Number(S.economy.ingredients[name])||0)+qty;returned+=qty;}
  S.economy.ingredientsUsed=Math.max(0,(S.economy.ingredientsUsed||0)-returned);
  S.economy.lastOrderBonusUse={};save();render();
 }
};
const priorOpsTopup=window.opsPlaceTopup;
if(typeof priorOpsTopup==='function')window.opsPlaceTopup=function(){
 ensureEconomy();const o=S.operations||{},list=(o.topupList||[]).map(x=>({...x}));
 if(!list.length){priorOpsTopup();return;}
 const used=[],remaining=[];
 for(const item of list){
  const available=Math.max(0,Number(S.economy.ingredients[item.name])||0);
  const take=Math.min(available,Math.max(0,Number(item.qty)||0));
  if(take)used.push({name:item.name,qty:take});
  const left=Math.max(0,(Number(item.qty)||0)-take);
  if(left>0)remaining.push({...item,qty:left});
 }
 if(!remaining.length){
  used.forEach(x=>{S.economy.ingredients[x.name]=Math.max(0,(Number(S.economy.ingredients[x.name])||0)-x.qty);});
  S.economy.ingredientsUsed=(S.economy.ingredientsUsed||0)+used.reduce((a,x)=>a+x.qty,0);
  o.topupList=[];o.pendingTopup=[];
  if(o.received){o.received.status='stored';o.received.stored=true;o.received.topupCoveredByBonusStock=true;}
  save();toast('Rejected quantities were covered by your earned ingredient reserve. No replacement purchase was needed.','good');openManager('shift');return;
 }
 const before=o.topupPlacedAt;
 o.topupList=remaining;
 priorOpsTopup();
 if(o.topupPlacedAt!==before&&used.length){
  used.forEach(x=>{S.economy.ingredients[x.name]=Math.max(0,(Number(S.economy.ingredients[x.name])||0)-x.qty);});
  S.economy.ingredientsUsed=(S.economy.ingredientsUsed||0)+used.reduce((a,x)=>a+x.qty,0);
  S.actionNotes.unshift('Replacement delivery partially covered by bonus stock: '+used.reduce((a,x)=>a+x.qty,0)+' units.');
  save();render();
 }
};
const priorOpsSave=window.opsSaveFeedback;
if(typeof priorOpsSave==='function')window.opsSaveFeedback=function(id){
 const ticket=S.orders.find(x=>x.id===id),wasClosed=ticket?.status==='closed';
 priorOpsSave(id);
 if(ticket&&ticket.status==='closed'&&!ticket.economyPosted)postSale(ticket);
};
const priorOpsOpen=window.opsOpenShift;
if(typeof priorOpsOpen==='function')window.opsOpenShift=function(){
 ensureEconomy();S.economy.shiftRevenueStart=S.economy.revenue;S.economy.shiftDiscountStart=S.economy.discounts;
 return priorOpsOpen();
};
const priorOpsClose=window.opsCloseShift;
if(typeof priorOpsClose==='function')window.opsCloseShift=function(){
 const wasOpen=!!S.operations?.shiftOpen;
 const result=priorOpsClose();
 if(wasOpen&&!S.operations?.shiftOpen)closeShiftFinance();
 return result;
};
const priorOpsChallenge=window.opsChallengeAnswer;
if(typeof priorOpsChallenge==='function')window.opsChallengeAnswer=function(index){
 const task=S.operations?.activeChallenge,option=task?.options?.[index];
 priorOpsChallenge(index);
 if(option&&option[1]){addIngredient('Fresh herbs',1);addIngredient('Lemon',1);save();}
};
const priorAward=window.award;
if(typeof priorAward==='function')window.award=function(points=5){priorAward(points);};
ensureEconomy();
window.GSQ_ECONOMY_API={ensureEconomy,recalcProfit,grantCaseReward,grantLanguageReward,grantCookReward,postSale,isUnlocked,UPGRADES};
render();
})();
