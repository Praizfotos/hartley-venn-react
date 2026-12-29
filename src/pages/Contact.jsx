import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function ContactPage() {
  const { toast } = useStore();
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const onSubmit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const get = (k) => String(f.get(k) || '');
    const errs = {};
    if (get('c-name').trim().length <= 1) errs['c-name'] = 'Please add your name.';
    if (!validEmail(get('c-email'))) errs['c-email'] = 'Please add a valid email address.';
    if (!get('c-who')) errs['c-who'] = 'Please choose one.';
    if (!get('c-office')) errs['c-office'] = 'Please choose an office.';
    if (!get('c-need')) errs['c-need'] = 'Please choose what you need.';
    if (get('c-msg').trim().length < 10) errs['c-msg'] = 'Please add a few lines so we can reply usefully.';
    if (!f.get('c-consent')) errs['c-consent'] = 'Please tick the box so we can reply.';
    setErrors(errs);
    if (Object.keys(errs).length) { toast('A few fields need attention before sending.'); return; }
    const ref = 'HV-MSG-' + Math.floor(1000 + Math.random() * 9000);
    setDone({ ref, first: get('c-name').trim().split(' ')[0], email: get('c-email').trim() });
    toast('Message sent. Reference ' + ref + '.');
    ev.target.reset();
  };
return (<div className="wrap"><div className="pagehead" style={{ paddingBottom: "26px" }}><div className="split" style={{ alignItems: "end" }}><h1 className="mega" style={{ fontSize: "clamp(54px,7vw,96px)" }}>Contact.</h1><p className="lede" style={{ justifySelf: "end" }}>We reply within one working day. Writing to us commits you to nothing.</p></div></div><SecHead no="1" title="Start with a few lines." note="A few lines are enough. A partner reads every message." /><div className="split" style={{ paddingBottom: "64px" }}><div className="formcard"><form id="contact-form" noValidate onSubmit={onSubmit}><div className="formgrid"><Field id="c-name" label="Name" type="text" placeholder="Your name" error={errors["c-name"]} /><Field id="c-email" label="Email" type="email" placeholder="you@company.co.uk" error={errors["c-email"]} /><div className={'field' + (errors['c-who'] ? ' bad' : '')} id="f-c-who"><label htmlFor="c-who">I am</label><select id="c-who" name="c-who"><option value="">Choose one</option><option>a company</option><option>a freelancer</option><option>an individual or family</option><option>a charity</option></select><div className="err" id="c-who-err">{errors['c-who'] || ''}</div></div><div className={'field' + (errors['c-office'] ? ' bad' : '')} id="f-c-office"><label htmlFor="c-office">Office</label><select id="c-office" name="c-office"><option value="">Choose one</option><option>London</option><option>Manchester</option><option>Either, or video</option></select><div className="err" id="c-office-err">{errors['c-office'] || ''}</div></div></div><div className={'field' + (errors['c-need'] ? ' bad' : '')} id="f-c-need"><label htmlFor="c-need">What you need</label><select id="c-need" name="c-need"><option value="">Choose one</option>{SERVICES.map((s, i) => {
return (<option key={i}>{s.name}</option>);
})}<option>Something else</option></select><div className="err" id="c-need-err">{errors['c-need'] || ''}</div></div><div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="c-msg" placeholder="A few lines about your business and what is keeping you up at night."></textarea><div className="err" id="c-msg-err" style={{ display: errors['c-msg'] ? "block" : "none" }}>Please add a few lines so we can reply usefully.</div></div><label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "var(--grey)", padding: "8px 0 20px" }}><input type="checkbox" id="c-consent" name="c-consent" style={{ width: "20px", height: "20px", marginTop: "2px" }} />{' '}<span>I agree that Hartley Venn uses my details to reply. No marketing unless I ask for it.</span></label><div className="err" id="c-consent-err" style={{ color: "var(--red)", fontSize: "13px", margin: "-12px 0 14px", display: errors['c-consent'] ? "block" : "none" }}>Please tick the box so we can reply.</div><button className="btn" type="submit">Send message</button>{done && <div id="contact-done"><div className="notice green" style={{ marginTop: "24px" }}><b>Message sent. Reference {done.ref}.</b><p className="small" style={{ fontSize: "14.5px", margin: "6px 0 0" }}>Thank you, {done.first}. A partner reads every message and we reply within one working day to {done.email}.</p></div></div>}</form></div><div style={{ display: "grid", gap: "44px" }}><OfficeBlock city="London" addr="14 Bloomsbury Square<br>London WC1A 2RJ" phone="+44 20 7946 0772" img={londonOffice} alt="Street of historic buildings near the London office" /><OfficeBlock city="Manchester" addr="88 Deansgate<br>Manchester M3 2ER" phone="+44 161 496 0318" img={manchesterTram} alt="Tram on a street in Manchester city centre" /></div></div></div>);
}
