import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function LoginPage() {
  const { update, toast } = useStore();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const onSubmit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const email = String(f.get('l-email') || ''), pass = String(f.get('l-pass') || '');
    const errs = {};
    if (!validEmail(email)) errs['l-email'] = 'Please add a valid email address.';
    if (pass.length < 6) errs['l-pass'] = 'Password needs at least 6 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    update({ user: { name: 'Alex Morgan', email: email.trim() } });
    navigate('/portal');
    toast('Welcome back, Alex. Sample data loaded.');
  };
return (<div className="wrap"><div className="split" style={{ padding: "64px 0 80px" }}><div><p className="tiny">Client log in</p><h1 className="huge" style={{ margin: "14px 0 20px" }}>Your file,<br />whenever.</h1><p className="lede">Deadlines with your dates, documents in one place, messages from your named adviser, and invoices you can settle in two clicks.</p><div className="notice" style={{ marginTop: "30px" }}><b>Demo portal.</b><p className="small" style={{ fontSize: "14.5px", margin: "6px 0 0" }}>Sign in with the prefilled details to see sample data. Nothing leaves this page.</p></div></div><div className="formcard"><h3 className="h3" style={{ marginBottom: "24px" }}>Log in</h3><form id="login-form" noValidate onSubmit={onSubmit}><div className={'field' + (errors['l-email'] ? ' bad' : '')} id="f-l-email"><label htmlFor="l-email">Email</label><input id="l-email" name="l-email" type="email" defaultValue="alex@northwindstudio.co.uk" /><div className="err" id="l-email-err">{errors['l-email'] || ''}</div></div><div className={'field' + (errors['l-pass'] ? ' bad' : '')} id="f-l-pass"><label htmlFor="l-pass">Password</label><input id="l-pass" name="l-pass" type="password" defaultValue="demo-password" /><div className="err" id="l-pass-err">{errors['l-pass'] || ''}</div></div><button className="btn" type="submit" style={{ width: "100%" }}>Log in to the demo portal</button><p className="small" style={{ margin: "16px 0 0" }}>New client? <a href="#/book" style={{ fontWeight: "700" }}>Book a first meeting</a> and we set your file up.</p></form></div></div></div>);
}
