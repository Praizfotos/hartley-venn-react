import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function BookPage() {
  const { state, update, toast } = useStore();
  const [errors, setErrors] = useState({});
  const [timeError, setTimeError] = useState(false);
  const onSubmit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const get = (k) => String(f.get(k) || '');
    const errs = {};
    if (get('b-name').trim().length <= 1) errs['b-name'] = 'Please add your name.';
    if (!validEmail(get('b-email'))) errs['b-email'] = 'Please add a valid email address.';
    if (!get('b-topic')) errs['b-topic'] = 'Please choose a topic.';
    setErrors(errs);
    setTimeError(!state.book.time);
    if (Object.keys(errs).length || !state.book.time) { toast('A few fields need attention before booking.'); return; }
    const days = bookingDays();
    const ref = 'HV-' + Math.floor(1000 + Math.random() * 9000);
    const booking = { ref, where: state.book.where, when: fmtDate(days[state.book.dayIndex]), time: state.book.time,
      name: get('b-name').trim(), email: get('b-email').trim(), company: get('b-company').trim(), topic: get('b-topic') };
    update(s => ({ book: { ...s.book, done: booking }, bookings: [booking, ...s.bookings],
      user: s.user || { name: booking.name, email: booking.email } }));
    window.scrollTo(0, 0);
    toast('Meeting booked. Reference ' + ref + '.');
  };
if (state.book.done) {
let b = state.book.done;
return (<div className="wrap"><div className="pagehead"><p className="tiny">Book a meeting</p><h1 className="huge" style={{ marginTop: "14px" }}>Booked.<br />See you then.</h1></div><div className="split" style={{ paddingBottom: "80px" }}><div className="notice green"><h3 className="h3">Reference {b.ref}</h3><p style={{ fontSize: "16.5px", margin: "12px 0" }}>{b.where} meeting on <b>{b.when}</b> at <b>{b.time}</b>, about {b.topic.toLowerCase()}.</p><p className="small" style={{ fontSize: "14.5px" }}>A confirmation would go to {b.email} in a live firm. This demo booking now appears in the client portal. Bring your last accounts if you have them. If not, bring questions.</p><p style={{ margin: "20px 0 0" }}><a className="btn" href="#/portal">See it in the portal</a>{' '}<a className="btn ghost" href="#/fees">Estimate your fee first</a></p></div><div className="casefile"><p className="tiny" style={{ margin: "0 0 6px" }}>Meeting file</p><div className="cf-row"><span>Who</span><b>{b.name}</b></div><div className="cf-row"><span>Where</span><b>{b.where}</b></div><div className="cf-row"><span>When</span><b>{b.when}, {b.time}</b></div><div className="cf-row"><span>Topic</span><b>{b.topic}</b></div><div className="cf-row"><span>Reference</span><b>{b.ref}</b></div></div></div></div>);
}
let days = bookingDays();
let wheres = ["Video call", "London", "Manchester"].map((w, i) => {
return (<button key={i} type="button" className={`chip${state.book.where === w ? " on" : ""}`} data-where={w} onClick={() => update({ book: { ...state.book, where: w } })}>{w}</button>);
});
let dayBtns = days.map((d, i) => {
let left = TIMES.filter(function (t) {
  return !timeTaken(i, t);
}).length;
return (<button key={i} type="button" className={`day${state.book.dayIndex === i ? " on" : ""}`} data-day={i} onClick={() => update({ book: { ...state.book, dayIndex: i, time: null } })}><span>{d.toLocaleDateString("en-GB", {
  weekday: "short"
})}</span><b>{d.getDate()}</b><small>{d.toLocaleDateString("en-GB", {
  month: "short"
})} · {left} free</small></button>);
});
const timeBtns = (list) => {
return list.map((t, i) => {
let taken = timeTaken(state.book.dayIndex, t);
return (<button key={i} type="button" className={`time${state.book.time === t ? " on" : ""}`} data-time={t} onClick={() => { update({ book: { ...state.book, time: t } }); setTimeError(false); }} disabled={taken}>{t}{taken ? " taken" : ""}</button>);
});
};
let chosen = days[state.book.dayIndex];
return (<div className="wrap"><div className="pagehead" style={{ paddingBottom: "30px" }}><p className="tiny">Book a meeting</p><h1 className="huge" style={{ marginTop: "14px" }}>Pick a time.<br />Then tell us who.</h1><p className="lede">First meetings are free and last 45 minutes. Video, London or Manchester. Fees are agreed in writing afterwards, never during.</p></div><div className="steps"><div className="on"><b>1</b>Pick a time</div><div className={state.book.time ? "on" : ""}><b>2</b>Request the meeting</div><div><b>3</b>Confirmation</div></div><div className="split" style={{ paddingBottom: "80px" }}><div><p className="tiny" style={{ margin: "0 0 12px" }}>Where</p><div className="chips" style={{ marginBottom: "32px" }}>{wheres}</div><p className="tiny" style={{ margin: "0 0 12px" }}>Day</p><div className="daystrip" style={{ marginBottom: "32px" }}>{dayBtns}</div><p className="tiny" style={{ margin: "0 0 12px" }}>Morning, {fmtDate(chosen)}</p><div className="times" style={{ marginBottom: "22px" }}>{timeBtns(TIMES.slice(0, 4))}</div><p className="tiny" style={{ margin: "0 0 12px" }}>Afternoon</p><div className="times">{timeBtns(TIMES.slice(4))}</div><p className="small" style={{ marginTop: "18px" }}>Taken slots are crossed out. Times are London time.</p></div><div className="formcard"><h3 className="h3" style={{ marginBottom: "6px" }}>Request the meeting</h3><p className="small" id="book-summary" style={{ margin: "0 0 24px", fontSize: "14.5px" }}>{state.book.time ? state.book.where + ', ' + fmtDate(chosen) + ' at ' + state.book.time + '.' : "Choose a time on the left, then add your details."}</p><form id="book-form" noValidate onSubmit={onSubmit}><Field id="b-name" label="Name" type="text" placeholder="Your name" error={errors["b-name"]} /><Field id="b-email" label="Email" type="email" placeholder="you@company.co.uk" error={errors["b-email"]} /><Field id="b-company" label="Company, if any" type="text" placeholder="Company name" error={errors["b-company"]} /><div className={'field' + (errors['b-topic'] ? ' bad' : '')} id="f-b-topic"><label htmlFor="b-topic">What is it about</label><select id="b-topic" name="b-topic"><option value="">Choose one</option>{SERVICES.map((s, i) => {
return (<option key={i}>{s.name}</option>);
})}<option>Switching accountants</option><option>Something else</option></select><div className="err" id="b-topic-err">{errors['b-topic'] || ''}</div></div><div className="err" id="b-time-err" style={{ color: "var(--red)", fontSize: "13.5px", marginBottom: "14px", display: timeError ? "block" : "none" }}>Please pick a time first. Taken slots are crossed out.</div><button className="btn" type="submit" style={{ width: "100%" }}>Request this meeting</button><p className="small" style={{ margin: "14px 0 0" }}>Demo booking. Nothing is sent anywhere, and the meeting appears in the client portal so you can see the flow.</p></form></div></div></div>);
}
