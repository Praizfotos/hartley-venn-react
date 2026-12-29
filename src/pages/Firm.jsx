import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function FirmPage() {
  const { toast } = useStore();
  const [errors, setErrors] = useState({});
  const [applyRole, setApplyRole] = useState('');
  const [applyMsg, setApplyMsg] = useState('');
  const applyRef = useRef(null);
  const onApply = (title) => { setApplyRole(title); setApplyMsg(''); setTimeout(() => { if (applyRef.current) applyRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' }); const n = document.getElementById('apply-name'); if (n) n.focus(); }, 50); };
  const onSubmit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const errs = {};
    if (String(f.get('apply-name') || '').trim().length <= 1) errs['apply-name'] = 'Please add your name.';
    if (!validEmail(String(f.get('apply-email') || ''))) errs['apply-email'] = 'Please add a valid email address.';
    if (String(f.get('apply-note') || '').trim().length < 10) errs['apply-note'] = 'Please add a few lines.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setApplyMsg('Thank you. Application received for ' + applyRole + '. We reply within five working days.');
    toast('Application sent. We reply within five working days.');
    ev.target.reset();
  };
let roles = ROLES.map((r, i) => {
return (<div key={i} className="role-row"><div><h3>{r.title}</h3><p className="small" style={{ fontSize: "14.5px", margin: "0" }}>{r.desc}</p></div><div><b>{r.office}</b><div className="small">{r.type}</div><button type="button" className="btn ghost sm" style={{ marginTop: "12px" }} data-apply={r.title} onClick={() => onApply(r.title)}>Apply</button></div></div>);
});
return (<div className="wrap"><div className="pagehead"><p className="tiny">The firm</p><h1 className="huge" style={{ marginTop: "14px" }}>The firm.</h1><p className="lede">London since 1992, Manchester since 2008. One firm for clients with a foot in each city, and one file so nothing is ever filed twice or not at all.</p></div><img className="heroimg" src={londonOffice} alt="Historic office buildings on a London street near Bloomsbury" /><p className="caption">Bloomsbury, a few minutes from our London office. The Manchester office is on Deansgate, by the tram.</p><div style={{ height: "60px" }}></div><SecHead no="1" title="London and Manchester, one team." note="386 businesses, 4,732 deadlines met last year, 14 qualified advisers, first replies in 2.3 working days on average." /><div className="split" style={{ paddingBottom: "64px" }}><div className="prose"><p>Hartley Venn began in one room in Bloomsbury with a rule that still runs the firm: a client should never be surprised by a tax bill, a deadline or a fee. Everything since has been systems built around that rule.</p><p>Monthly closes instead of year end scrambles. Fees in writing before work starts. A named adviser who signs your accounts and answers your calls. It is not complicated. It is just uncommon.</p></div><div><StatementCard /></div></div><SecHead no="2" title="Open roles." note="Careers at Hartley Venn. Training contracts in both offices, study support paid, exams celebrated properly." /><div style={{ borderTop: "1px solid var(--line2)" }}>{roles}</div><div className="formcard" id="apply-card" ref={applyRef} style={{ margin: "34px 0 64px", display: applyRole ? "block" : "none" }}><h3 className="h3" style={{ marginBottom: "6px" }}>Apply: <span id="apply-role">{applyRole}</span></h3><p className="small" style={{ margin: "0 0 24px" }}>Tell us who you are. A partner reads every application.</p><form id="apply-form" noValidate onSubmit={onSubmit}><div className="formgrid"><Field id="apply-name" label="Name" type="text" placeholder="Your name" error={errors["apply-name"]} /><Field id="apply-email" label="Email" type="email" placeholder="you@example.co.uk" error={errors["apply-email"]} /></div><div className="field"><label htmlFor="apply-note">Why this role, in a few lines</label><textarea id="apply-note" name="apply-note" placeholder="Experience, qualifications, and what you want next."></textarea><div className="err" id="apply-note-err" style={{ display: errors['apply-note'] ? "block" : "none" }}>Please add a few lines.</div></div><button className="btn" type="submit">Send application</button>{' '}<span className="small" id="apply-msg">{applyMsg}</span></form></div><SecHead no="3" title="Regulation and professional bodies." note="Every adviser belongs to a professional body, and the firm is registered in both cities. Details below are illustrative for a concept firm." /><div className="grid2" style={{ paddingBottom: "80px" }}><div className="office"><h3>United Kingdom, accounting</h3><p className="small" style={{ fontSize: "15px" }}>Chartered accountants regulated by the ICAEW. Tax advisers registered with HMRC as agents and members of the Chartered Institute of Taxation. ACCA members in both offices.</p></div><div className="office"><h3>United Kingdom, wealth</h3><p className="small" style={{ fontSize: "15px" }}>Wealth planning is independent advice, authorised and regulated by the Financial Conduct Authority in a real firm. Here it is illustrative: fees in pounds, no exit penalty, whole of market.</p></div></div></div>);
}
