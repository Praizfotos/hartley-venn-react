import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SERVICES, PEOPLE, CASES, INSIGHTS, FAQS, ROLES, DEADLINES, TIMES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, serviceBySlug, bookingDays, timeTaken, validEmail, teamMeeting, londonOffice, manchesterTram } from '../data.js';
import { SecHead, ServiceRow, PersonCard, InsightRow, StatementCard, Estimator, Wealth, CalendarTable, Field, OfficeBlock, DeadlineRows, MeetingRows, DocRows, MsgRow } from '../components/ui.jsx';
import { useStore } from '../store.jsx';

export function CalendarPage() {
  const { state, update } = useStore();
let offices = ["All", "London", "Manchester"];
let types = ["All", "VAT", "Payroll", "Personal tax", "Company tax", "Companies House"];
const chips = (list, group, current) => {
return list.map((v, i) => {
return (<button key={i} type="button" className={`chip${current === v ? " on" : ""}`} data-cal={group} data-val={v} onClick={() => update({ cal: { ...state.cal, [group]: v } })}>{v}{group === "office" && v !== "All" ? " office" : ""}</button>);
});
};
let list = DEADLINES.filter(function (d) {
  return (state.cal.office === "All" || d.office === state.cal.office) && (state.cal.type === "All" || d.type === state.cal.type);
});
return (<div className="wrap"><div className="pagehead"><p className="tiny">Calendar</p><h1 className="huge" style={{ marginTop: "14px" }}>Deadlines,<br />with live status.</h1><p className="lede">Sample client deadlines, computed from today. Statutory dates depend on your year end, VAT stagger and pay day. Clients see their own dates in the portal.</p></div><div style={{ display: "flex", gap: "34px", flexWrap: "wrap", marginBottom: "26px" }}><div><p className="tiny" style={{ margin: "0 0 10px" }}>Office</p><div className="chips">{chips(offices, "office", state.cal.office)}</div></div><div><p className="tiny" style={{ margin: "0 0 10px" }}>Type</p><div className="chips">{chips(types, "type", state.cal.type)}</div></div></div><p className="small" id="cal-count" style={{ margin: "0 0 14px" }}>Showing {list.length} of {DEADLINES.length} deadlines.</p><div id="cal-host"><CalendarTable list={list} /></div><div className="grid3" style={{ padding: "56px 0 80px" }}><div className="notice"><h3 className="h3">We diarise it for you</h3><p className="small" style={{ fontSize: "14.5px" }}>Every client deadline sits in our system with two reminders, one for us and one for you. Late filing penalties are rare here: 4,732 deadlines met last year.</p></div><div className="notice"><h3 className="h3">Dates depend on you</h3><p className="small" style={{ fontSize: "14.5px" }}>Your year end, VAT stagger and payroll date set your calendar. This page shows the pattern. Your portal shows your dates.</p></div><div className="notice"><h3 className="h3">Monthly reminders</h3><p className="small" style={{ fontSize: "14.5px" }}>One email a month with what is due and what changed. Join in the footer. No noise, unsubscribe in one click.</p></div></div></div>);
}
