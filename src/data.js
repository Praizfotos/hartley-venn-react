import eleanorHartley from './assets/eleanor-hartley.webp';
import tomVenn from './assets/tom-venn.webp';
import amaraOsei from './assets/amara-osei.webp';
import priyaShah from './assets/priya-shah.webp';
import sofiaLindqvist from './assets/sofia-lindqvist.webp';
import jamesWhitfield from './assets/james-whitfield.webp';
import caseSoftware from './assets/case-software.webp';
import caseRestaurant from './assets/case-restaurant.webp';
import caseEcommerce from './assets/case-ecommerce.webp';
import caseArchitecture from './assets/case-architecture.webp';
import caseManufacturer from './assets/case-manufacturer.webp';
import caseCharity from './assets/case-charity.webp';
import caseClinic from './assets/case-clinic.webp';
import teamMeeting from './assets/team-meeting.webp';
import londonOffice from './assets/london-office.webp';
import manchesterTram from './assets/manchester-tram.webp';

export { teamMeeting, londonOffice, manchesterTram };

export const SERVICES = [
 {slug:"bookkeeping", no:"01", name:"Bookkeeping and management accounts", short:"Books closed monthly, not at year end. A one page report you will actually read.",
  price:"from £135 a month", lead:"Your books, closed every month, with a report that fits on one page.",
  body:["Most owners meet their numbers once a year, in a meeting about a year that has already gone. We close your books monthly instead, reconcile every account, and send a one page report: cash, margin, who owes you, who you owe, and the three things worth your attention.",
        "We work in Xero, QuickBooks or Sage, and we tidy the chart of accounts first so the reports mean something. Receipts come in by photo or email. Queries come to you in one short list each month, not a drip of messages."],
  includes:["Monthly close by working day 10","Bank, card and loan reconciliations","One page management report","Aged debtors and creditors, chased politely","Quarterly call with your named adviser"],
  who:"Companies and freelancers who want to know where they stand before the year end, not after it.", person:"amara-osei"},
 {slug:"vat", no:"02", name:"VAT returns", short:"Returns prepared, checked and filed. Schemes reviewed every year, not set and forgotten.",
  price:"from £45 a month", lead:"VAT handled end to end, with the scheme checked against your numbers every year.",
  body:["We prepare, check and file your VAT returns under Making Tax Digital, and we review your scheme annually. Flat rate, cash accounting and annual accounting each suit different businesses, and the right answer changes as you grow.",
        "If HMRC writes to you, we draft the reply. If you trade with the EU or sell through marketplaces, we keep the evidence trail clean so a routine check stays routine."],
  includes:["Quarterly returns, filed on time","Annual scheme review with a written recommendation","Partial exemption and margin scheme support","HMRC letters drafted for you","Registration and deregistration advice"],
  who:"VAT registered businesses, importers, exporters and marketplace sellers.", person:"priya-shah"},
 {slug:"annual-accounts", no:"03", name:"Annual accounts and corporation tax", short:"Statutory accounts and the company tax return, explained in plain English before anything is filed.",
  price:"from £115 a month", lead:"Accounts and corporation tax, prepared early and explained before we file.",
  body:["We prepare your statutory accounts and corporation tax return, then walk you through both in plain English before anything is submitted. No surprises in the tax bill: we tell you the number months ahead, with the payment date in your calendar.",
        "Along the way we claim what you are entitled to. Capital allowances, research and development relief where it genuinely applies, and director remuneration set at a level that is tax efficient and defensible."],
  includes:["Statutory accounts for Companies House","Corporation tax return and computation","Tax bill forecast six months ahead","Capital allowances review","Director salary and dividend planning"],
  who:"Limited companies from first filing to groups with two entities.", person:"eleanor-hartley"},
 {slug:"payroll", no:"04", name:"Payroll", short:"Payroll, pensions and P11Ds for teams of 1 to 200, from one file, on the day you choose.",
  price:"from £95 a month", lead:"Payroll run accurately, on your chosen day, with pensions and benefits included.",
  body:["Send us changes in one file, or let us pull them from your HR system. We calculate pay, file Real Time Information, handle auto enrolment, and produce payslips your team can open on their phones.",
        "Directors, bonuses, student loans, attachments of earnings and benefits in kind are all routine. P11Ds and payrolling of benefits are included, so July holds no surprises."],
  includes:["Monthly or weekly payroll for 1 to 200 staff","Auto enrolment and pension uploads","Payslips and P60s in a staff portal","P11Ds and benefits reporting","HMRC payroll queries handled for you"],
  who:"Employers who would rather pay people than administer paying people.", person:"tom-venn"},
 {slug:"self-assessment", no:"05", name:"Self Assessment", short:"Personal tax returns for directors, landlords and freelancers. Filed early, priced in writing.",
  price:"from £50 a month", lead:"Your personal return, prepared early, with the bill explained line by line.",
  body:["We gather your records once, prepare your return, and show you exactly how the bill is built before we file. Payments on account are explained in January, not discovered in July.",
        "Landlords, directors with dividends, freelancers with several income streams and families with trusts all sit in the same careful process. If a claim or election could save you money, we raise it before the deadline, not after."],
  includes:["Personal tax return, filed well before 31 January","Payments on account explained and diarised","Rental income and capital gains reporting","Pension and Gift Aid relief checked","HMRC account reviewed for coding errors"],
  who:"Directors, landlords, freelancers and higher rate taxpayers.", person:"james-whitfield"},
 {slug:"wealth", no:"06", name:"Wealth planning", short:"Independent advice on pensions, investments and passing money on. Charged as a percentage, shown in pounds.",
  price:"0.8% falling to 0.3%", lead:"Independent financial advice, with the fee shown in pounds before you commit.",
  body:["Our wealth team advises on pensions, investments, protection and inheritance. Advice is independent, which means we can recommend from the whole market, and the fee is a percentage of what we look after, falling as the amount grows.",
        "You see the fee in pounds every year, next to what your portfolio did. If we are not earning it, you can leave without penalty. That keeps us honest and, we think, keeps you with us."],
  includes:["Pension consolidation and drawdown planning","Investment portfolios matched to your risk","Inheritance tax and estate planning","Protection review for families and directors","Annual review with fees shown in pounds"],
  who:"Families and business owners with £50,000 or more to plan with.", person:"sofia-lindqvist"}
];

export const PEOPLE = [
 {slug:"eleanor-hartley", name:"Eleanor Hartley", role:"Managing partner", office:"London", img:eleanorHartley,
  quals:"FCA, Chartered Tax Adviser", focus:"Company tax and groups",
  bio:["Eleanor founded the London practice in 1992 after a decade with a national firm. She still signs off every set of group accounts the firm files, and she still believes a tax bill should never be a surprise.",
       "She leads our work for companies with two entities, second offices and first audits, and she reads every message that comes through the contact page."]},
 {slug:"tom-venn", name:"Tom Venn", role:"Partner, payroll and people", office:"Manchester", img:tomVenn,
  quals:"FCCA, CIPP diploma", focus:"Payroll and employer services",
  bio:["Tom opened the Manchester office in 2008 and built the payroll bureau from four clients to teams of two hundred. He is the person employers call when a pension file bounces at 4pm on pay day.",
       "He writes our employer briefings and keeps a standing rule: payroll queries answered the same working day."]},
 {slug:"amara-osei", name:"Amara Osei", role:"Director, bookkeeping", office:"London", img:amaraOsei,
  quals:"ACA, Xero certified", focus:"Monthly close and reporting",
  bio:["Amara runs the monthly close for 241 London businesses. Her one page report format is now the firm standard: cash, margin, debtors, creditors, three actions.",
       "Before Hartley Venn she led finance for a hospitality group, which is why her reports always start with cash."]},
 {slug:"priya-shah", name:"Priya Shah", role:"Director, VAT and indirect tax", office:"Manchester", img:priyaShah,
  quals:"CTA, ATT", focus:"VAT, imports and marketplaces",
  bio:["Priya advises importers, exporters and marketplace sellers on VAT that crosses borders. She has talked more than one client out of a scheme that looked clever and cost more.",
       "Her annual scheme review has saved clients a combined six figures in the last three years."]},
 {slug:"sofia-lindqvist", name:"Sofia Lindqvist", role:"Director, wealth planning", office:"London", img:sofiaLindqvist,
  quals:"Chartered Financial Planner", focus:"Pensions and estates",
  bio:["Sofia leads the wealth team and insists on one rule: every client sees their fee in pounds, every year, next to performance. No percentages without pounds beside them.",
       "She specialises in directors approaching a sale and families planning across generations."]},
 {slug:"james-whitfield", name:"James Whitfield", role:"Senior manager, personal tax", office:"Manchester", img:jamesWhitfield,
  quals:"CTA, STEP affiliate", focus:"Self Assessment and landlords",
  bio:["James looks after 900 personal tax clients and files the median return in October, three months early. Landlords and directors with several income streams are his home ground.",
       "He runs the January clinic for clients who arrive with a shoebox and leave with a system."]}
];

export const CASES = [
 {slug:"software-two-entities", title:"A software company with two entities, one monthly close", sector:"Software", client:"Company, London and Manchester", countries:"United Kingdom", year:"2025", img:caseSoftware,
  summary:"Two sets of books and two VAT registrations. Now one monthly close for both entities, filed on time six quarters in a row.",
  challenge:"A 40 person software company had grown by acquisition. Finance meant two ledgers, two VAT returns and a spreadsheet that only one person understood. The board saw numbers six weeks late.",
  did:"We merged the chart of accounts, moved both entities to one monthly close, and put intercompany charges on a written policy. The board pack became one page, sent on working day 10.",
  outcome:"Six quarters filed on time. The finance manager who held the spreadsheet together now spends her time on pricing, which is what she was hired for.",
  metrics:[["2","entities, one close"],["10","working day reporting"],["0","late filings since"]], services:["bookkeeping","vat","annual-accounts"]},
 {slug:"restaurant-group", title:"Three restaurants, one payroll, no pay day panic", sector:"Hospitality", client:"Restaurant group, Manchester", countries:"United Kingdom", year:"2025", img:caseRestaurant,
  summary:"Tips, tronc and three rotas used to mean a payroll rebuilt every month. Now it runs from one file.",
  challenge:"A group of three restaurants paid 86 staff monthly, with tips handled three different ways and a tronc nobody could explain to HMRC with a straight face.",
  did:"We rebuilt the payroll, formalised the tronc with a written policy, and trained managers to send one changes file. P11Ds for the two directors came into the same process.",
  outcome:"Pay day is now boring, which is the point. Staff queries fell by two thirds in the first quarter.",
  metrics:[["86","staff on one payroll"],["3","sites, one process"],["0","pay day corrections"]], services:["payroll","bookkeeping"]},
 {slug:"ecommerce-vat", title:"A marketplace seller whose VAT scheme cost more than it saved", sector:"E-commerce", client:"Online retailer, London", countries:"UK and EU sales", year:"2024", img:caseEcommerce,
  summary:"The flat rate scheme suited year one. By year four it was quietly costing £18,000 a year.",
  challenge:"An online retailer joined the flat rate scheme as a one person business, then grew into warehousing, EU sales and a team of twelve. Nobody had revisited the scheme.",
  did:"Our annual scheme review modelled flat rate against standard accounting with their actual purchase mix. We moved them across, cleaned the EU evidence trail and registered where they needed to.",
  outcome:"£18,000 a year back, and a VAT check that closed with no adjustment.",
  metrics:[["£18k","saved each year"],["4","countries registered"],["0","HMRC adjustments"]], services:["vat","annual-accounts"]},
 {slug:"architecture-studio", title:"An architecture studio that stopped chasing its own invoices", sector:"Architecture", client:"Studio, London", countries:"United Kingdom", year:"2025", img:caseArchitecture,
  summary:"Beautiful work, chaotic billing. Work in progress was a guess and debtors ran to 90 days.",
  challenge:"A 22 person studio billed in arrears, recognised income when cash arrived, and could not say which projects made money until the year end.",
  did:"We introduced project based reporting, monthly work in progress reviews and a polite, persistent debtor process run by us, so architects could stay architects.",
  outcome:"Debtor days fell from 90 to 41. Two loss making project types were repriced within a quarter.",
  metrics:[["41","debtor days, from 90"],["22","staff, project reporting"],["2","services repriced"]], services:["bookkeeping","annual-accounts"]},
 {slug:"manufacturer-allowances", title:"A manufacturer that had not claimed capital allowances in six years", sector:"Manufacturing", client:"Manufacturer, Manchester", countries:"United Kingdom", year:"2024", img:caseManufacturer,
  summary:"New machinery every year, allowances claimed on almost none of it. We went back and fixed it.",
  challenge:"A precision engineering firm invested steadily in machinery but claimed allowances only on what the invoice called plant. Fixtures in the building had never been reviewed.",
  did:"We commissioned a capital allowances review, separated fixtures from the building cost, and amended the open years. Future purchases now go through a checklist before the order is placed.",
  outcome:"£96,000 of tax relief identified, and a process that stops it happening again.",
  metrics:[["£96k","relief identified"],["6","years reviewed"],["1","checklist, every order"]], services:["annual-accounts"]},
 {slug:"charity-accounts", title:"A charity whose trustees finally read the accounts", sector:"Charity", client:"Community charity, Manchester", countries:"United Kingdom", year:"2025", img:caseCharity,
  summary:"Restricted funds, three grants and accounts the board nodded through. Now they ask questions.",
  challenge:"A community charity with three restricted grants produced accounts that were correct and unreadable. Trustees signed what they did not understand, which worried the chair.",
  did:"We rebuilt fund reporting so each grant shows income, spend and balance on one page, and we attend two board meetings a year to walk through the numbers.",
  outcome:"The last board meeting ran twenty minutes longer, because trustees had questions. The chair counts that as the win.",
  metrics:[["3","grants, one page each"],["2","board meetings a year"],["100%","funds tracked monthly"]], services:["bookkeeping","payroll"]},
 {slug:"clinic-directors", title:"Two clinic directors, one retirement plan", sector:"Healthcare", client:"Private clinic, London", countries:"United Kingdom", year:"2026", img:caseClinic,
  summary:"A profitable clinic, two directors in their fifties, and pensions scattered across five providers.",
  challenge:"The directors of a private clinic had built a good business and a drawer of pension statements. Neither could say what retirement would look like, or what the clinic was worth.",
  did:"We consolidated pensions, modelled a sale in seven years against a management buyout, and set director remuneration to fund the plan tax efficiently.",
  outcome:"One plan, reviewed annually, with fees shown in pounds. Both directors know their number and their date.",
  metrics:[["5","pensions consolidated"],["7","year plan, agreed"],["1","annual review, in pounds"]], services:["wealth","self-assessment"]}
];

export const INSIGHTS = [
 {slug:"making-tax-digital-2026", title:"Making Tax Digital for income tax: who is in, and from when", cat:"Tax", date:"12 December 2026", read:"5 min", author:"james-whitfield",
  stand:"Sole traders and landlords above the income thresholds join in stages. Here is the timetable in plain English, and what to do this quarter.",
  body:["Making Tax Digital for income tax starts for sole traders and landlords with qualifying income over £50,000, then extends to lower thresholds in later years. Qualifying income means gross income from self employment and property, before expenses.",
        "In practice it means keeping digital records and sending quarterly updates through compatible software. The quarterly updates are not tax returns and carry no payment. The final declaration replaces the Self Assessment return you know.",
        "Our advice is boring and effective: move your records into software now, while it is a choice, and let one quarter run in parallel. Clients who did this for VAT found the switch painless. Clients who waited did not."]},
 {slug:"director-pay-2026", title:"Director pay in 2026: salary, dividends and the order that matters", cat:"Companies", date:"28 November 2026", read:"4 min", author:"eleanor-hartley",
  stand:"The right mix depends on your other income, your pension plans and whether you employ anyone. The wrong mix is simply the one nobody reviewed.",
  body:["For most director shareholders, a salary at the level that protects your state pension record, topped up with dividends, remains the starting point. The exact salary depends on whether the company can claim the employment allowance.",
        "Dividends are taxed in bands and interact with child benefit, student loans and pension annual allowance. A dividend that looks cheap in isolation can be expensive in context.",
        "We set director pay in April, review it in October, and never let it drift. If your mix has not been reviewed since you incorporated, it is due."]},
 {slug:"vat-scheme-review", title:"Your VAT scheme was right once. Is it still?", cat:"VAT", date:"14 November 2026", read:"4 min", author:"priya-shah",
  stand:"Flat rate, cash accounting and annual accounting each suit a stage of business. Growth changes the answer.",
  body:["The flat rate scheme suits businesses with few purchases. Add stock, subcontractors or a warehouse and it can quietly turn expensive. We see this every year, usually in businesses that grew exactly as hoped.",
        "Cash accounting helps when customers pay slowly. It hurts when you are usually in a repayment position, because you wait longer for your money.",
        "The review takes an hour with real numbers. In the last three years it has saved our clients a combined six figures. Ask us to run yours."]},
 {slug:"monthly-close", title:"The monthly close: why day 10 beats year end", cat:"Bookkeeping", date:"31 October 2026", read:"3 min", author:"amara-osei",
  stand:"Numbers you see monthly change decisions. Numbers you see annually only explain them.",
  body:["A monthly close means every account reconciled, every invoice raised, and a one page report by working day 10. It is not more work than a year end scramble. It is the same work, spread out and made useful.",
        "The report answers four questions: how much cash, what margin, who owes us, who do we owe. Then three actions. Owners read one page. They do not read forty.",
        "If your last management accounts described a quarter you have already forgotten, the close is the fix."]},
 {slug:"payroll-benefits", title:"Payrolling benefits: the July deadline you can delete", cat:"Payroll", date:"17 October 2026", read:"4 min", author:"tom-venn",
  stand:"Reporting benefits through payroll removes most P11Ds and spreads the tax evenly. Here is what changes for staff.",
  body:["When benefits are payrolled, the tax is collected monthly through PAYE instead of through a changed tax code the following year. Staff see small, predictable amounts instead of a surprise.",
        "Employers still report Class 1A National Insurance, and some benefits cannot be payrolled yet, but the annual P11D mountain becomes a molehill.",
        "We move employers across at the start of a tax year with a letter to staff that explains the change in one page. Queries are rare and short."]},
 {slug:"wealth-fees-pounds", title:"Wealth fees in pounds, not just percentages", cat:"Wealth", date:"3 October 2026", read:"3 min", author:"sofia-lindqvist",
  stand:"A percentage sounds small. The pounds are the fee. You should see both, every year.",
  body:["0.8% of £250,000 is £2,000 a year. That may be excellent value or poor value, but you cannot judge it as a percentage. You judge it in pounds, next to what was done and what your portfolio returned.",
        "Our fee falls as assets grow: 0.8% on the first £250,000, 0.5% on the next £750,000 and 0.3% above £1 million. The estimator on our fees page shows the maths line by line.",
        "If your current adviser has never shown you the fee in pounds, ask. The answer tells you a lot."]}
];

export const FAQS = [
 ["How do your fees work?","Most clients pay a fixed monthly fee, agreed in writing before we start and reviewed once a year. The estimator on the fees page shows how a fee is built, line by line. If your circumstances change, we agree the new fee before the work, not after."],
 ["Can you work with our existing software?","Yes. We work in Xero, QuickBooks and Sage, and we connect to most payroll and HR systems. If your current setup is holding you back, we will say so and show you why before suggesting a move."],
 ["What happens if HMRC writes to us?","Send us the letter. We draft the reply, keep the evidence trail tidy and deal with HMRC directly where you authorise us. Routine checks usually close quickly when records are clean, which is most of the point of clean records."],
 ["Do you work with clients outside London and Manchester?","Yes. Around a third of our clients never visit an office. Meetings are by video, records are digital, and your named adviser is still a person you can call. The two offices matter most for clients who like to sit across a table."],
 ["When should we switch accountants?","Any time. The cleanest moments are just after a year end or a VAT quarter, but we handle mid year moves routinely. We write to your current accountant, collect the records and tell you exactly what we need."],
 ["Is the wealth advice independent?","Yes. Our planners can recommend from the whole market. Fees are a percentage of assets we look after, falling from 0.8% to 0.3%, and shown to you in pounds every year. You can leave without penalty."],
 ["What do you need from us each month?","Receipts by photo or email, answers to one short query list, and payroll changes in one file if we run your payroll. Everything else, we chase, reconcile and report."],
 ["Are the people and figures on this site real?","Hartley Venn is a concept firm created to show what a modern accounting practice website can do. People, cases and figures are sample data, labelled as such. The services, deadlines and fee structures reflect how real UK firms work."]
];

export const ROLES = [
 {title:"Tax adviser", office:"London", type:"Full time", desc:"Corporate and personal tax for companies and families. Three years of experience and a professional qualification, or working towards one."},
 {title:"Payroll specialist", office:"Manchester", type:"Full time", desc:"Payroll for teams of 1 to 200, from one file. Experience with pension uploads and benefits reporting."},
 {title:"Wealth planner", office:"London", type:"Full time", desc:"Independent advice for directors and families. Chartered, or working towards chartered status."},
 {title:"Bookkeeper, monthly close team", office:"Manchester", type:"Full time", desc:"Reconciliations, query lists and one page reports for a portfolio of small companies. Xero experience preferred."}
];

export const DEADLINES = [
 {offset:0, filing:"VAT return and payment", detail:"Quarterly return, Making Tax Digital", office:"London", type:"VAT", affects:"VAT registered companies"},
 {offset:6, filing:"Payroll Real Time Information", detail:"Full Payment Submission for this month", office:"Manchester", type:"Payroll", affects:"Employers"},
 {offset:11, filing:"Monthly payroll close", detail:"Sample client payroll, internal close date", office:"London", type:"Personal tax", affects:"Employers"},
 {offset:19, filing:"Corporation tax payment", detail:"Nine months and one day after the year end", office:"Manchester", type:"Company tax", affects:"Limited companies"},
 {offset:32, filing:"Confirmation statement", detail:"Annual statement for Companies House", office:"London", type:"Companies House", affects:"Limited companies"},
 {offset:47, filing:"P11D and Class 1A payment", detail:"Benefits reporting for the tax year", office:"Manchester", type:"Payroll", affects:"Employers with benefits"},
 {offset:63, filing:"Annual accounts filing", detail:"Statutory accounts for Companies House", office:"London", type:"Companies House", affects:"Limited companies"},
 {offset:88, filing:"VAT return and payment", detail:"Next quarterly return", office:"Manchester", type:"VAT", affects:"VAT registered companies"}
];

export const CUR = {GBP:{sym:"£",rate:1}, EUR:{sym:"€",rate:1.17}, USD:{sym:"$",rate:1.27}};

export const TIMES = ["09:00","09:45","10:30","11:15","13:30","14:15","15:00","15:45","16:30"];

export const TITLES = {"":"Hartley Venn. Chartered accountants in London and Manchester", services:"Services. Hartley Venn", fees:"Fees. Hartley Venn", people:"People. Hartley Venn", insights:"Insights. Hartley Venn", calendar:"Filing calendar. Hartley Venn", cases:"Cases. Hartley Venn", firm:"The firm. Hartley Venn", contact:"Contact. Hartley Venn", book:"Book a meeting. Hartley Venn", login:"Client log in. Hartley Venn", portal:"Client portal. Hartley Venn", faq:"Questions. Hartley Venn"};

export const initialState = {
  est:{who:"company", office:"london", revenue:"100-500", employees:"1-10"},
  wealth:{amount:450000, currency:"GBP"},
  cal:{office:"All", type:"All"},
  book:{where:"Video call", dayIndex:1, time:null, done:null},
  cookie:null, /* null undecided, true accepted, false rejected */
  user:null,
  portalTab:"overview",
  docs:[
    {name:"Bank statements, November.pdf", cat:"Bookkeeping", size:"412 KB", status:"Received"},
    {name:"Sales invoices, November.zip", cat:"Bookkeeping", size:"1.8 MB", status:"Received"},
    {name:"Director loan agreement.pdf", cat:"Company tax", size:"96 KB", status:"With your adviser"}
  ],
  messages:[
    {who:"Amara Osei", when:"Yesterday, 16:20", text:"November close is done. Cash is up, margin held at 34%, and two debtors need a nudge. The one page report is in Documents."},
    {who:"You", when:"Yesterday, 17:02", text:"Thanks Amara. Please chase the two debtors and add the new van to the asset register."}
  ],
  invoices:[
    {ref:"HV-2026-1184", desc:"Monthly fee, December", amount:500, status:"Due"},
    {ref:"HV-2026-1091", desc:"Monthly fee, November", amount:500, status:"Paid"},
    {ref:"HV-2026-0998", desc:"Monthly fee, October", amount:500, status:"Paid"}
  ],
  bookings:[]
};

export function gbp(n){ return "£" + Math.round(n).toLocaleString("en-GB"); }
export function fmtDate(d){ return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}); }
export function fmtShort(d){ return d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}); }
export function addDays(n){ var d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return d; }
export function dueLabel(offset){
  if(offset===0) return "Due today";
  if(offset===1) return "Due tomorrow";
  return "Due in " + offset + " days";
}
export function personBySlug(s){ return PEOPLE.filter(function(p){return p.slug===s;})[0]; }
export function serviceBySlug(s){ return SERVICES.filter(function(p){return p.slug===s;})[0]; }
export function bookingDays(){
  var days = [], d = new Date(); d.setHours(12,0,0,0);
  while(days.length<7){
    d.setDate(d.getDate()+1);
    if(d.getDay()!==0 && d.getDay()!==6) days.push(new Date(d));
  }
  return days;
}
export function timeTaken(dayIndex, t){
  var seed = (dayIndex+3)*7 + TIMES.indexOf(t)*3;
  return seed % 4 === 0;
}
export function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
export function estCalc(state){
  var e = state.est;
  var revBook = {"under-100":135,"100-500":245,"500-2m":395,"over-2m":640};
  var revVat  = {"under-100":45,"100-500":45,"500-2m":70,"over-2m":105};
  var revAnn  = {"under-100":115,"100-500":115,"500-2m":175,"over-2m":255};
  var empPay  = {"none":0,"1-10":95,"11-50":225,"over-50":450};
  var mult = e.office==="both" ? 1.35 : 1;
  var book = revBook[e.revenue] * (e.who==="freelancer" ? 0.7 : 1) * mult;
  var vat = revVat[e.revenue] * (e.who==="freelancer" ? 0.65 : 1) * mult;
  var annual = e.who==="freelancer" ? 50*mult : revAnn[e.revenue]*mult;
  var payroll = empPay[e.employees];
  var lines = [
    ["Bookkeeping and accounts", book],
    ["VAT returns", vat],
    [e.who==="freelancer" ? "Self Assessment return" : "Annual accounts and corporation tax", annual],
    ["Payroll", payroll]
  ];
  var total = lines.reduce(function(a,l){return a+l[1];},0);
  var lo = Math.round(total*0.9/10)*10, hi = Math.round(total*1.1/10)*10;
  return {lines:lines, total:total, lo:lo, hi:hi};
}
export function wealthCalc(state){
  var a = state.wealth.amount;
  var b1 = Math.min(a,250000), b2 = Math.max(0,Math.min(a,1000000)-250000), b3 = Math.max(0,a-1000000);
  var fee = b1*0.008 + b2*0.005 + b3*0.003;
  return {b1:b1,b2:b2,b3:b3,fee:fee,eff:a?fee/a*100:0};
}
export function money(state, n){ var c=CUR[state.wealth.currency]; return c.sym + Math.round(n*c.rate).toLocaleString("en-GB"); }
