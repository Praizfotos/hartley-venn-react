import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function HomePage() {
let cases = CASES.slice(0, 3).map((c, i) => {
return (<a key={c.slug} className="case-card" href={`#/cases/${c.slug}`}><span className="tiny">{c.sector} · {c.year}</span><div className="ph"><img src={c.img} alt={`${c.sector} client workplace`} loading="lazy" /></div><h3>{c.title}</h3><p className="small" style={{ fontSize: "14.5px" }}>{c.summary}</p></a>);
});
let people = PEOPLE.slice(0, 3).map((p, i) => <PersonCard key={p.slug} p={p} />);
let insights = INSIGHTS.slice(0, 3).map((a, i) => <InsightRow key={a.slug} a={a} />);
return (<><div className="wrap"><div className="hero"><div className="hero-grid"><div><h1 className="mega">Know the<br />numbers.<br />Plan<br />the year.</h1><p className="lede">Hartley Venn looks after the books, tax and payroll of growing companies and the people who own them. You get one adviser who knows your file, and a fixed fee agreed before any work begins.</p><div className="hero-ctas"><a className="btn" href="#/book">Book a first meeting</a><a className="btn ghost" href="#/fees">Estimate your fee</a></div><div className="hero-proof"><div><b>386</b><span>businesses on monthly close</span></div><div><b>4,732</b><span>filings on time last year</span></div><div><b>2.3 days</b><span>average reply time</span></div></div></div><div><StatementCard /></div></div></div></div><section className="block" style={{ paddingTop: "10px" }}><div className="wrap"><SecHead no="1" title="What we do." note="Six services, one file. The same team sees your books, your payroll and your personal return, so nothing falls between firms." /><div className="rows">{SERVICES.map((s, i) => <ServiceRow key={s.slug} s={s} />)}</div></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><SecHead no="2" title="Your fee, before the first call." note="Four short questions. The fee builds line by line as you answer." /><Estimator /></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><SecHead no="3" title="What is due next." note="The filing calendar our clients see in their portal, with status computed from today." /><CalendarTable list={DEADLINES.slice(0, 4)} /><p style={{ marginTop: "20px" }}><a href="#/calendar" style={{ fontWeight: "700" }}>See the full calendar, filterable by office and type →</a></p></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><SecHead no="4" title="Client stories, told briefly." note="The challenge, what we did, the outcome, and the numbers that changed." /><div className="grid3">{cases}</div><p style={{ marginTop: "26px" }}><a href="#/cases" style={{ fontWeight: "700" }}>All seven cases →</a></p></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><div className="split"><div><p className="tiny">The firm</p><h2 className="h2" style={{ margin: "12px 0 18px" }}>London and<br />Manchester,<br />one team.</h2><p className="lede" style={{ fontSize: "16.5px" }}>London since 1992, Manchester since 2008. One firm for clients with a foot in each city, and one file so the left hand always knows what the right hand filed.</p><p style={{ marginTop: "26px" }}><a className="btn ghost" href="#/firm">About the firm</a></p></div><div><img className="heroimg" src={teamMeeting} alt="Hartley Venn team meeting around a table in the London office" style={{ aspectRatio: "16/10" }} /><p className="caption">The London office, Bloomsbury Square. Manchester clients get the same team, the same file and the same day 10 report.</p></div></div></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><SecHead no="5" title="People you will actually meet." note="Fourteen qualified advisers. Your named adviser signs your work and answers your calls." /><div className="grid3">{people}</div><p style={{ marginTop: "26px" }}><a href="#/people" style={{ fontWeight: "700" }}>Meet all six leads →</a></p></div></section><section className="block" style={{ paddingTop: "0" }}><div className="wrap"><SecHead no="6" title="Insights, in plain English." note="Short briefings on tax, payroll and fees. No jargon without a translation." /><div className="rows">{insights}</div></div></section></>);
}
export function ServicesPage() {
return (<div className="wrap"><div className="pagehead"><p className="tiny">Services</p><h1 className="huge" style={{ marginTop: "14px" }}>Six services.<br />One file.</h1><p className="lede">Bookkeeping, VAT, annual accounts, payroll, personal tax and wealth planning, run by one team so nothing falls between firms. Fees agreed in writing before we start.</p></div><div className="rows" style={{ marginBottom: "80px" }}>{SERVICES.map((s, i) => <ServiceRow key={s.slug} s={s} />)}</div></div>);
}
export function ServicePage() {
  const { slug } = useParams();
let s = serviceBySlug(slug);
if (!s) {
return (<NotFoundPage />);
}
let p = personBySlug(s.person);
let others = SERVICES.filter(function (x) {
  return x.slug !== slug;
}).slice(0, 3).map((s, i) => <ServiceRow key={s.slug} s={s} />);
return (<div className="wrap"><p className="breadcrumb"><a href="#/services">Services</a> / {s.name}</p><div className="pagehead" style={{ paddingTop: "20px" }}><p className="tiny">Service {s.no} · {s.price}</p><h1 className="huge" style={{ marginTop: "14px", maxWidth: "900px" }}>{s.lead}</h1></div><div className="split" style={{ paddingBottom: "70px" }}><div className="prose">{s.body.map((t, i) => {
return (<p key={i}>{t}</p>);
})}<h3>Who it suits</h3><p>{s.who}</p><p style={{ marginTop: "30px" }}><a className="btn" href="#/book">Book a first meeting</a>{' '}<a className="btn ghost" href="#/fees">Estimate your fee</a></p></div><div><div className="casefile"><p className="tiny" style={{ margin: "0 0 8px" }}>Included as standard</p><ul className="ticklist">{s.includes.map((i, idx) => {
return (<li key={idx}>{i}</li>);
})}</ul></div><a className="person" href={`#/people/${p.slug}`} style={{ display: "block", marginTop: "28px" }}><div className="ph" style={{ aspectRatio: "16/9" }}><img src={p.img} alt={`Portrait of ${p.name}`} loading="lazy" /></div><h3>Led by {p.name}</h3><div className="role">{p.role}, {p.office} · {p.quals}</div></a></div></div><SecHead no="2" title="Related services." note="Most clients take two or three. The fee estimator prices the bundle line by line." /><div className="rows" style={{ marginBottom: "80px" }}>{others}</div></div>);
}
export function FeesPage() {
return (<div className="wrap"><div className="pagehead"><p className="tiny">Fees</p><h1 className="huge" style={{ marginTop: "14px" }}>Your fee, before<br />you ask.</h1><p className="lede">Four questions and the monthly fee, line by line. An estimate, not an offer. We confirm the fee in writing after a first meeting, and it only changes by agreement.</p></div><SecHead no="1" title="Estimate your monthly fee." note="Change any answer and the lines rebuild. Payroll only appears when you have employees." /><Estimator /><div style={{ height: "70px" }}></div><SecHead no="2" title="Wealth planning fees." note="A percentage that falls as assets grow, always shown in pounds. Move the slider to your number." /><Wealth /><div style={{ height: "70px" }}></div><SecHead no="3" title="How charging works." note="The small print, printed large enough to read." /><div className="grid3" style={{ paddingBottom: "80px" }}><div className="notice"><h3 className="h3">Fixed monthly, agreed first</h3><p className="small" style={{ fontSize: "14.5px" }}>Your fee is set in an engagement letter before work starts. It covers the lines you chose, including routine calls and HMRC letters.</p></div><div className="notice"><h3 className="h3">Reviewed once a year</h3><p className="small" style={{ fontSize: "14.5px" }}>If revenue, headcount or complexity changes, we propose a new fee with the maths shown. Nothing changes until you agree.</p></div><div className="notice"><h3 className="h3">No exit penalty</h3><p className="small" style={{ fontSize: "14.5px" }}>Leave at any month end. We hand over records promptly and write to your new accountant without drama. Sample pricing for a concept firm.</p></div></div></div>);
}
export function PeoplePage() {
return (<div className="wrap"><div className="pagehead"><p className="tiny">People</p><h1 className="huge" style={{ marginTop: "14px" }}>Named advisers,<br />not a call centre.</h1><p className="lede">Fourteen qualified advisers across two offices. These six lead the services. Your named adviser signs your work and answers your calls within 2.3 working days on average.</p></div><div className="grid3" style={{ paddingBottom: "80px" }}>{PEOPLE.map((p, i) => <PersonCard key={p.slug} p={p} />)}</div></div>);
}
export function PersonPage() {
  const { slug } = useParams();
let p = personBySlug(slug);
if (!p) {
return (<NotFoundPage />);
}
let leads = SERVICES.filter(function (s) {
  return s.person === slug;
});
let wrote = INSIGHTS.filter(function (a) {
  return a.author === slug;
});
return (<div className="wrap"><p className="breadcrumb"><a href="#/people">People</a> / {p.name}</p><div className="split" style={{ padding: "36px 0 70px" }}><div><p className="tiny">{p.role}, {p.office}</p><h1 className="huge" style={{ margin: "14px 0 20px" }}>{p.name}</h1><div className="prose">{p.bio.map((t, i) => {
return (<p key={i}>{t}</p>);
})}</div><div className="casefile" style={{ marginTop: "10px" }}><div className="cf-row"><span>Qualifications</span><b>{p.quals}</b></div><div className="cf-row"><span>Focus</span><b>{p.focus}</b></div><div className="cf-row"><span>Office</span><b>{p.office}</b></div><div className="cf-row"><span>Reply time</span><b>Within 2.3 working days on average</b></div></div><p style={{ marginTop: "28px" }}><a className="btn" href="#/book">Book a meeting with {p.name.split(" ")[0]}</a></p></div><div><img src={p.img} alt={`Portrait of ${p.name}`} style={{ width: "100%", aspectRatio: "4/4.2", objectFit: "cover", objectPosition: "top center" }} loading="lazy" /><p className="caption">{p.name}, {p.role.toLowerCase()} in our {p.office} office. Sample profile for a concept firm.</p></div></div>{(leads.length ? (<><SecHead no="2" title={"Services led by " + p.name.split(" ")[0] + "."} note="Priced line by line in the fee estimator." /><div className="rows">{leads.map((s, i) => <ServiceRow key={s.slug} s={s} />)}</div><div style={{ height: "50px" }}></div></>) : null)}{(wrote.length ? (<><SecHead no="3" title="Writing." note="Briefings in plain English." /><div className="rows" style={{ marginBottom: "80px" }}>{wrote.map((a, i) => <InsightRow key={a.slug} a={a} />)}</div></>) : (<div style={{ height: "30px" }}></div>))}</div>);
}
export function InsightsPage() {
return (<div className="wrap"><div className="pagehead"><p className="tiny">Insights</p><h1 className="huge" style={{ marginTop: "14px" }}>Plain English,<br />on the record.</h1><p className="lede">Short briefings on tax, payroll, VAT and fees, written by the people who do the work. Filing reminders go out monthly to subscribers.</p></div><div className="rows" style={{ marginBottom: "80px" }}>{INSIGHTS.map((a, i) => <InsightRow key={a.slug} a={a} />)}</div></div>);
}
export function InsightPage() {
  const { slug } = useParams();
let a = INSIGHTS.filter(function (x) {
  return x.slug === slug;
})[0];
if (!a) {
return (<NotFoundPage />);
}
let p = personBySlug(a.author);
let more = INSIGHTS.filter(function (x) {
  return x.slug !== slug;
}).slice(0, 2).map((a, i) => <InsightRow key={a.slug} a={a} />);
return (<div className="wrap"><p className="breadcrumb"><a href="#/insights">Insights</a> / {a.cat}</p><div className="pagehead" style={{ paddingTop: "24px" }}><p className="tiny">{a.cat} · {a.date} · {a.read} read</p><h1 className="huge" style={{ marginTop: "16px", maxWidth: "960px", fontSize: "clamp(38px,5vw,68px)" }}>{a.title}</h1><p className="lede" style={{ marginTop: "24px" }}>{a.stand}</p></div><div className="split" style={{ paddingBottom: "60px" }}><div className="prose">{a.body.map((t, i) => {
return (<p key={i}>{t}</p>);
})}<div className="notice" style={{ marginTop: "30px" }}><b>General information, not advice.</b><p className="small" style={{ fontSize: "14.5px", margin: "6px 0 0" }}>Tax rules depend on your circumstances. Book a meeting and we will apply them to yours.</p></div></div><div><a className="person" href={`#/people/${p.slug}`} style={{ display: "block" }}><div className="ph" style={{ aspectRatio: "16/9" }}><img src={p.img} alt={`Portrait of ${p.name}`} loading="lazy" /></div><h3>{p.name}</h3><div className="role">{p.role}, {p.office}</div></a><p style={{ marginTop: "22px" }}><a className="btn ghost" href="#/book">Ask {p.name.split(" ")[0]} about this</a></p></div></div><SecHead no="2" title="Keep reading." note="Two more briefings, same plain English." /><div className="rows" style={{ marginBottom: "80px" }}>{more}</div></div>);
}
export function CasesPage() {
let cards = CASES.map((c, i) => {
return (<a key={c.slug} className="case-card" href={`#/cases/${c.slug}`}><span className="tiny">Case {i + 1} of 7 · {c.sector}</span><div className="ph"><img src={c.img} alt={`${c.sector} client workplace`} loading="lazy" /></div><h3>{c.title}</h3><p className="small" style={{ fontSize: "14.5px" }}>{c.summary}</p><p style={{ fontWeight: "700", margin: "12px 0 0" }}>Read the case →</p></a>);
});
return (<div className="wrap"><div className="pagehead"><p className="tiny">Cases</p><h1 className="huge" style={{ marginTop: "14px" }}>Seven client<br />stories.</h1><p className="lede">The challenge, what we did, the outcome, who worked on it and the services used. Client names are withheld, sectors and numbers are sample data for a concept firm.</p></div><div className="grid3" style={{ paddingBottom: "80px" }}>{cards}</div></div>);
}
export function CasePage() {
  const { slug } = useParams();
let c = CASES.filter(function (x) {
  return x.slug === slug;
})[0];
if (!c) {
return (<NotFoundPage />);
}
let idx = CASES.indexOf(c);
let next = CASES[(idx + 1) % CASES.length];
let svcs = c.services.map(serviceBySlug).filter(Boolean).map((s, i) => <ServiceRow key={s.slug} s={s} />);
return (<div className="wrap"><p className="breadcrumb"><a href="#/cases">Cases</a> / {c.sector}</p><div className="split" style={{ padding: "30px 0 40px", alignItems: "end" }}><div><p className="tiny">Case {idx + 1} of 7 · {c.sector}</p><h1 className="huge" style={{ marginTop: "14px", fontSize: "clamp(38px,5vw,66px)" }}>{c.title}</h1><p className="lede" style={{ marginTop: "20px" }}>{c.summary}</p></div><div className="casefile"><p className="tiny" style={{ margin: "0 0 6px" }}>Case file</p><div className="cf-row"><span>Client</span><b>{c.client}</b></div><div className="cf-row"><span>Sector</span><b>{c.sector}</b></div><div className="cf-row"><span>Countries</span><b>{c.countries}</b></div><div className="cf-row"><span>Year</span><b>{c.year}</b></div></div></div><img className="heroimg" src={c.img} alt={`${c.sector} client workplace`} /><p className="caption">Sample case for a concept firm. Client identity withheld.</p><div className="metrics" style={{ margin: "44px 0 56px" }}>{c.metrics.map((m, i) => {
return (<div key={i} className="metric"><b>{m[0]}</b><span>{m[1]}</span></div>);
})}</div><div className="split" style={{ paddingBottom: "60px" }}><div className="prose"><h3 style={{ marginTop: "0" }}>The challenge</h3><p>{c.challenge}</p><h3>What we did</h3><p>{c.did}</p><h3>The outcome</h3><p>{c.outcome}</p></div><div className="notice green"><h3 className="h3">Sound familiar?</h3><p className="small" style={{ fontSize: "14.5px" }}>Book a first meeting and bring the messy version. We have seen it before, and the fee to fix it is agreed in writing first.</p><p style={{ margin: "16px 0 0" }}><a className="btn" href="#/book">Book a first meeting</a></p></div></div><SecHead no="2" title="Services used." note="Priced line by line in the estimator." /><div className="rows">{svcs}</div><p style={{ margin: "34px 0 80px" }}><a href={`#/cases/${next.slug}`} style={{ fontWeight: "700", fontSize: "18px" }}>Next case: {next.title} →</a></p></div>);
}
export function FaqPage() {
return (<div className="wrap"><div className="pagehead"><p className="tiny">Questions</p><h1 className="huge" style={{ marginTop: "14px" }}>Asked often,<br />answered plainly.</h1><p className="lede">Fees, switching, HMRC letters and whether any of this is real. Anything else, write to us and a partner replies within one working day.</p></div><div className="faq" style={{ marginBottom: "60px" }}>{FAQS.map((f, i) => {
return (<details key={i}><summary>{f[0]}</summary><div className="a">{f[1]}</div></details>);
})}</div><p style={{ paddingBottom: "80px" }}><a className="btn" href="#/contact">Ask something else</a>{' '}<a className="btn ghost" href="#/book">Book a meeting</a></p></div>);
}
export function NotFoundPage() {
return (<div className="wrap"><div className="pagehead" style={{ padding: "90px 0 100px" }}><p className="tiny">Page not found</p><h1 className="mega" style={{ marginTop: "16px" }}>Not in<br />the file.</h1><p className="lede" style={{ marginTop: "26px" }}>That page does not exist, or it moved when we tidied the chart of accounts. The services, fees and calendar are all where you left them.</p><p style={{ marginTop: "30px" }}><a className="btn" href="#/">Back to the front page</a>{' '}<a className="btn ghost" href="#/contact">Ask us instead</a></p></div></div>);
}
