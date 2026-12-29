import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function PortalNav() {
  const { state, update, toast } = useStore();
  const navigate = useNavigate();
let tabs = [["overview", "Overview"], ["deadlines", "Deadlines"], ["documents", "Documents"], ["messages", "Messages"], ["invoices", "Invoices"], ["meetings", "Meetings"]];
return (<div className="portal-nav">{tabs.map((t, i) => {
let badge = (t[0] === "meetings" && state.bookings.length ? (<span className="badge">{state.bookings.length}</span>) : null);
return (<button key={i} type="button" data-tab={t[0]} onClick={() => update({ portalTab: t[0] })} className={state.portalTab === t[0] ? "on" : ""}>{t[1]}{badge}</button>);
})}<button type="button" id="portal-logout" onClick={() => { update({ user: null }); navigate('/login'); toast('Logged out of the demo portal.'); }}>Log out</button></div>);
}
export function PortalPage() {
  const { state, update, toast } = useStore();
  const [dragOver, setDragOver] = useState(false);
  const [docCat, setDocCat] = useState('Bookkeeping');
  const addFiles = (files) => {
    const allowed = /\.(pdf|png|jpe?g|webp|xlsx?|csv|docx?)$/i;
    Array.from(files).forEach((file) => {
      if (!allowed.test(file.name)) { toast(file.name + ' is not a supported type. Use PDF, image or spreadsheet.'); return; }
      if (file.size > 20 * 1024 * 1024) { toast(file.name + ' is over 20 MB.'); return; }
      const id = Date.now() + Math.random();
      const doc = { id, name: file.name, cat: docCat, size: (file.size / 1024).toFixed(0) + ' KB', status: 'Uploading', progress: 0 };
      update(s => ({ docs: [doc, ...s.docs] }));
      const tick = setInterval(() => {
        update(s => {
          const docs = s.docs.map(d => d.id === id ? { ...d, progress: Math.min(100, d.progress + 25), status: d.progress + 25 >= 100 ? 'Received' : 'Uploading' } : d);
          const mine = docs.find(d => d.id === id);
          if (mine && mine.progress >= 100) { clearInterval(tick); setTimeout(() => toast(file.name + ' received in ' + docCat + '.'), 0); }
          return { docs };
        });
      }, 260);
    });
  };
  const onMessage = (ev) => {
    ev.preventDefault();
    const text = String(new FormData(ev.target).get('msg-text') || '').trim();
    if (text.length < 2) { toast('Write a few words first.'); return; }
    update(s => ({ messages: [...s.messages, { who: 'You', when: 'Just now', text }] }));
    ev.target.reset();
    toast('Message sent to Amara. Replies within 2.3 working days on average.');
    setTimeout(() => {
      update(s => ({ messages: [...s.messages, { who: 'Amara Osei', when: 'Just now', text: 'Received, thank you. I will come back to you properly within two working days. Anything urgent, call the London office.' }] }));
    }, 1600);
  };
const user = state.user || { name: 'Alex Morgan', email: 'alex@northwindstudio.co.uk' };
let tab = state.portalTab;
let body = null;
let next = DEADLINES[0];
if (tab === "overview") {
let dueInv = state.invoices.filter(function (i) {
  return i.status === "Due";
})[0];
body = (<><div className="panel"><h3>Good day, {user.name.split(" ")[0]}.</h3><p className="small" style={{ fontSize: "14.5px", margin: "0" }}>Northwind Studio Ltd, London office. Your named adviser is Amara Osei. Sample data for a concept firm.</p><div className="metrics" style={{ marginTop: "28px" }}><div className="metric"><b>{fmtShort(addDays(next.offset))}</b><span>next deadline: {next.filing.toLowerCase()}</span></div><div className="metric"><b>{state.docs.length}</b><span>documents on file</span></div><div className="metric"><b>{dueInv ? gbp(dueInv.amount) : "£0"}</b><span>{dueInv ? "invoice " + dueInv.ref + " due" : "nothing due"}</span></div></div></div><div className="panel"><h3>Next three deadlines</h3><DeadlineRows list={DEADLINES.slice(0, 3)} /></div>{(state.bookings.length ? (<div className="panel"><h3>Your meeting</h3><MeetingRows /></div>) : (<div className="panel"><h3>No meeting booked</h3><p className="small" style={{ fontSize: "14.5px" }}>Book 45 minutes with your adviser whenever it suits.</p><p><a className="btn ghost sm" href="#/book">Book a meeting</a></p></div>))}</>);
}
if (tab === "deadlines") {
body = (<div className="panel"><h3>Your deadlines</h3><p className="small" style={{ fontSize: "14.5px", margin: "0 0 10px" }}>Computed from today, {fmtDate(new Date())}. We remind you twice before each one.</p><DeadlineRows list={DEADLINES} /></div>);
}
if (tab === "documents") {
body = (<div className="panel"><h3>Documents</h3><p className="small" style={{ fontSize: "14.5px", margin: "0 0 20px" }}>Drop files here or choose them. PDFs, images and spreadsheets up to 20 MB. Demo only: files stay on this page.</p><div className={'drop' + (dragOver ? ' over' : '')} id="drop" onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragEnter={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={e => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}><b>Drag and drop files</b><p className="small" style={{ margin: "6px 0 16px" }}>or</p><label className="btn ghost sm" style={{ cursor: "pointer" }}>Choose files<input type="file" id="file-input" multiple style={{ display: "none" }} onChange={e => { addFiles(e.target.files); e.target.value = ""; }} /></label><div style={{ marginTop: "18px" }}><label className="small" htmlFor="doc-cat">Category </label><select id="doc-cat" value={docCat} onChange={e => setDocCat(e.target.value)} style={{ padding: "9px", border: "1px solid var(--line2)", background: "var(--white)", minHeight: "42px" }}><option>Bookkeeping</option><option>VAT</option><option>Company tax</option><option>Payroll</option><option>Personal tax</option></select></div></div><div id="doc-list" style={{ marginTop: "10px" }}><DocRows /></div></div>);
}
if (tab === "messages") {
body = (<div className="panel"><h3>Messages</h3><p className="small" style={{ fontSize: "14.5px", margin: "0" }}>With Amara Osei, your named adviser. Replies within 2.3 working days on average.</p><div id="msg-list">{state.messages.map((m, i) => <MsgRow key={i} m={m} />)}</div><form id="msg-form" style={{ marginTop: "22px" }} onSubmit={onMessage}><div className="field"><label htmlFor="msg-text">Write to Amara</label><textarea id="msg-text" name="msg-text" placeholder="Ask anything. A few lines are enough."></textarea></div><button className="btn" type="submit">Send message</button></form></div>);
}
if (tab === "invoices") {
body = (<div className="panel"><h3>Invoices</h3><p className="small" style={{ fontSize: "14.5px", margin: "0 0 10px" }}>Fixed monthly fee, agreed in writing. Demo payment, no card needed.</p>{state.invoices.map((inv, i) => {
return (<div key={i} className="dl-row"><div><b>{inv.ref}</b><div className="small">{inv.desc}</div></div><div style={{ display: "flex", gap: "14px", alignItems: "center" }}><b className="num">{gbp(inv.amount)}</b>{(inv.status === "Due" ? (<button type="button" className="btn sm" data-pay={i} onClick={() => { update(s => ({ invoices: s.invoices.map((x, y) => y === i ? { ...x, status: 'Paid' } : x) })); toast('Invoice ' + inv.ref + ' paid. Demo payment, no card charged.'); }}>Pay now</button>) : (<span className="pill green">Paid</span>))}</div></div>);
})}</div>);
}
if (tab === "meetings") {
body = (<div className="panel"><h3>Meetings</h3>{(state.bookings.length ? (<MeetingRows />) : (<><p className="small" style={{ fontSize: "14.5px" }}>No meetings booked yet. Book one and it appears here with its reference.</p><p><a className="btn" href="#/book">Book a meeting</a></p></>))}</div>);
}
return (<div className="wrap"><div className="pagehead" style={{ paddingBottom: "30px" }}><p className="tiny">Client portal, demo</p><h1 className="huge" style={{ marginTop: "12px", fontSize: "clamp(38px,5vw,64px)" }}>Your file.</h1></div><div className="portal-grid" style={{ paddingBottom: "80px" }}><div><PortalNav /></div><div>{body}</div></div></div>);
}
