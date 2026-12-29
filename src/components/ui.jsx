import React from 'react';
import { DEADLINES, addDays, fmtDate, fmtShort, dueLabel, gbp, personBySlug, estCalc, wealthCalc, money } from '../data.js';
import { useStore } from '../store.jsx';

export function Field({ id, label, type, placeholder, error }) {
  return (
    <div className={'field' + (error ? ' bad' : '')} id={'f-' + id}>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} placeholder={placeholder} autoComplete="off" />
      <div className="err" id={id + '-err'}>{error || ''}</div>
    </div>
  );
}

export function OfficeBlock({ city, addr, phone, img, alt }) {
  const { state } = useStore();
  const lines = addr.split('<br>');
  return (
    <div className="office"><h3>{city}</h3>
      <p style={{ margin: 0 }}>{lines[0]}<br />{lines[1]}<br />Mon-Fri, 9:00-18:00</p>
      <p style={{ margin: '10px 0 0' }}><a href={'tel:' + phone.replace(/\s/g, '')} style={{ fontWeight: 800, fontSize: 18, textDecoration: 'none' }}>{phone}</a></p>
      <div className="ph">{state.cookie === true
        ? <img src={img} alt={alt} loading="lazy" />
        : <div className="mapgate"><span className="pin" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg></span><b>{city} office</b><span className="small" style={{ maxWidth: 300 }}>The photo and map load once you accept cookies. Address and phone are below either way.</span></div>}
      </div>
    </div>
  );
}

export function StatementCard() {
  const rows = [
    ['Businesses on a monthly close', '1', '241', '145', '386', true],
    ['Deadlines met in the past year', '3', '2,914', '1,818', '4,732', true],
    ['Qualified advisers on the team', '4', '9', '5', '14', false],
    ['Average days to a first reply', '10', '2.1', '2.7', '2.3', false],
  ];
  return (
    <div className="statement"><div className="pad">
      <div className="st-top"><span>Hartley Venn</span><span>Report and accounts, 2026</span></div>
      <div className="st-title"><h2>The firm in figures</h2><span>as at {fmtDate(new Date())}</span></div>
      <table className="st-table"><thead><tr><th></th><th>Note</th><th>London</th><th>Manchester</th><th>Total</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r[0]}><td>{r[0]}</td><td className="note-c">{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
              <td className="total">{r[4]}{r[5] ? <span className="tick">✓</span> : null}</td></tr>
          ))}
          <tr className="strong"><td>Years serving clients</td><td className="note-c"></td><td>34</td><td>18</td><td className="total">34</td></tr>
        </tbody></table></div>
      <div className="st-foot"><span>Firm figures only. Past filing performance is not a promise.</span><a href="#/fees">Fee notes: see page 5</a></div>
      <div className="nextdue"><span className="lbl">Next due</span><b>{DEADLINES[0].filing}</b><span className="city">{DEADLINES[0].office}</span><span className="due">{fmtShort(addDays(0))} · ✓ Due today</span></div>
    </div>
  );
}

export function SecHead({ no, title, note }) {
return (<div className="sechead"><div className="no">{no}</div><h2 className="h2">{title}</h2><div className="note">{note}</div></div>);
}
export function ServiceRow({ s }) {
let p = personBySlug(s.person);
return (<a className="row" href={`#/services/${s.slug}`}><span className="no">{s.no}</span><span><h3>{s.name}</h3><p>{s.short}</p></span><span className="meta">Led by<b>{p.name}, {p.office}</b></span><span className="price">{s.price}</span><span className="arr">→</span></a>);
}
export function PersonCard({ p }) {
return (<a className="person" href={`#/people/${p.slug}`}><div className="ph"><img src={p.img} alt={`Portrait of ${p.name}`} loading="lazy" /></div><h3>{p.name}</h3><div className="role">{p.role}, {p.office}</div><div className="tags">{p.quals} · {p.focus}</div></a>);
}
export function InsightRow({ a }) {
let p = personBySlug(a.author);
return (<a className="row" href={`#/insights/${a.slug}`}><span className="no">{a.cat}</span><span><h3>{a.title}</h3><p>{a.stand}</p></span><span className="meta">{a.date}<b>{p.name}</b></span><span className="price">{a.read}<span>reading time</span></span><span className="arr">→</span></a>);
}
export function OptBtn({ group, value, label }) {
  const { state, update } = useStore();
return (<button type="button" className={`opt${state.est[group] === value ? " on" : ""}`} data-est={group} data-val={value} onClick={() => update({ est: { ...state.est, [group]: value } })} aria-pressed={state.est[group] === value}>{label}</button>);
}
export function Estimator() {
  const { state } = useStore();
let c = estCalc(state);
let officeLabel = state.est.office === "both" ? "Both offices" : state.est.office === "london" ? "London" : "Manchester";
let lines = c.lines.map((l, i) => {
return (<div key={i} className="fl"><span>{l[0]}</span><b>{l[1] === 0 ? "Not included" : gbp(l[1])}</b></div>);
});
return (<div className="est" id="estimator"><div className="est-left"><p className="tiny" style={{ margin: "0 0 6px" }}>About your business</p><div className="est-q"><div className="q">I am</div><div className="opts"><OptBtn group="who" value="freelancer" label="a freelancer" /><OptBtn group="who" value="company" label="a company" /></div></div><div className="est-q"><div className="q">Offices</div><div className="opts"><OptBtn group="office" value="london" label="London" /><OptBtn group="office" value="manchester" label="Manchester" /><OptBtn group="office" value="both" label="Both" /></div></div><div className="est-q"><div className="q">Annual revenue</div><div className="opts"><OptBtn group="revenue" value="under-100" label="under £100k" /><OptBtn group="revenue" value="100-500" label="£100k-500k" /><OptBtn group="revenue" value="500-2m" label="£500k-2m" /><OptBtn group="revenue" value="over-2m" label="over £2m" /></div></div><div className="est-q" style={{ borderBottom: "0" }}><div className="q">Employees</div><div className="opts"><OptBtn group="employees" value="none" label="none" /><OptBtn group="employees" value="1-10" label="1-10" /><OptBtn group="employees" value="11-50" label="11-50" /><OptBtn group="employees" value="over-50" label="over 50" /></div></div></div><div className="est-right"><div style={{ display: "flex", justifyContent: "space-between", gap: "14px" }}><span className="tiny">Estimated fee each month</span><span className="tiny">excl. VAT</span></div><div className="fee-lines"><div className="fl" style={{ color: "#9fc3ae", fontSize: "12.5px" }}><span>Line</span><b>{officeLabel}</b></div>{lines}</div><div className="fee-total"><span>Total a month</span><span className="num" id="est-total">{gbp(c.total)}</span></div><div className="bigfee" id="est-range">£{c.lo.toLocaleString("en-GB")}-{c.hi.toLocaleString("en-GB")}</div><p className="fine" style={{ margin: "0 0 8px" }}>each month, subject to transaction volume</p><p className="fine">Indicative only. Your fixed fee is set out in writing after we meet.</p><a className="btn white" href="#/book" style={{ marginTop: "26px" }}>Book a first meeting</a></div></div>);
}
export function Wealth() {
  const { state, update } = useStore();
let w = wealthCalc(state);
let a = state.wealth.amount;
let curBtns = ["GBP", "EUR", "USD"].map((c, i) => {
return (<button key={i} type="button" data-cur={c} onClick={() => update({ wealth: { ...state.wealth, currency: c } })} className={state.wealth.currency === c ? "on" : ""}>{c}</button>);
});
return (<div className="wealth" id="wealth"><div className="wealth-grid"><div><p className="tiny" style={{ color: "#9fc3ae", margin: "0 0 10px" }}>Assets under advice</p><div className="bigfee" id="wealth-amount" style={{ margin: "0 0 6px" }}>{money(state, a)}</div><input type="range" id="wealth-slider" onChange={e => update({ wealth: { ...state.wealth, amount: parseInt(e.target.value, 10) } })} min="50000" max="5000000" step="10000" defaultValue={a} aria-label="Assets under advice" /><div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", color: "#9fc3ae" }}><span>{money(state, 50000)}</span><span>{money(state, 5000000)}</span></div><div style={{ marginTop: "24px", display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap" }}><span className="cur-toggle">{curBtns}</span><span style={{ fontSize: "13px", color: "#b9d2c2" }}>Currency for illustration. Fees are charged in pounds.</span></div><div style={{ marginTop: "34px", borderTop: "1px solid rgba(255,255,255,.25)", paddingTop: "22px" }}><span className="tiny" style={{ color: "#9fc3ae" }}>Effective rate</span><div className="bigfee" id="wealth-eff" style={{ margin: "8px 0 4px" }}>{w.eff.toFixed(2)}%</div><p style={{ margin: "0", color: "#b9d2c2", fontSize: "14.5px" }}><span id="wealth-fee">{money(state, w.fee)}</span> a year, shown in pounds on every statement.</p></div></div><div><p className="tiny" style={{ color: "#9fc3ae", margin: "0 0 6px" }}>How the fee is built</p><table className="band-table"><thead><tr><th>Band</th><th>Rate</th><th>Amount</th><th>Fee a year</th></tr></thead><tbody><tr><td>First £250,000</td><td>0.8%</td><td id="wb1">{money(state, w.b1)}</td><td id="wf1">{money(state, w.b1 * 0.008)}</td></tr><tr><td>Next £750,000</td><td>0.5%</td><td id="wb2">{money(state, w.b2)}</td><td id="wf2">{money(state, w.b2 * 0.005)}</td></tr><tr><td>Above £1 million</td><td>0.3%</td><td id="wb3">{money(state, w.b3)}</td><td id="wf3">{money(state, w.b3 * 0.003)}</td></tr><tr><td><b>Total</b></td><td></td><td><b id="wbT">{money(state, a)}</b></td><td><b id="wfT">{money(state, w.fee)}</b></td></tr></tbody></table><p style={{ color: "#b9d2c2", fontSize: "14px", margin: "20px 0 26px" }}>No exit penalty. If we are not earning the fee, you can leave, and we will help you move.</p><a className="btn white" href="#/book">Talk to Sofia Lindqvist</a></div></div></div>);
}
export function CalendarTable({ list }) {
let rows = list.map((d, i) => {
let cls = d.offset === 0 ? "status" : d.offset <= 14 ? "status soon" : "status";
return (<tr key={i}><td className="due-date">{fmtShort(addDays(d.offset))}</td><td className="filing"><b>{d.filing}</b><span>{d.detail}</span></td><td className="hide-m">{d.office}</td><td className="hide-m">{d.affects}</td><td className={cls}>✓ {dueLabel(d.offset)}</td></tr>);
});
if (!list.length) {
rows = (<tr><td colSpan="5" style={{ color: "#a9a79b" }}>Nothing matches those filters. Try All offices or All types.</td></tr>);
}
return (<div className="calblack"><table><thead><tr><th>Due</th><th>Filing</th><th className="hide-m">Office</th><th className="hide-m">Affects</th><th>Status</th></tr></thead><tbody>{rows}</tbody></table><p className="cap">Sample client deadlines by office, with status worked out from today. Statutory dates vary by client. Sample as at {fmtDate(new Date())}.</p></div>);
}
export function DeadlineRows({ list }) {
return list.map((d, i) => {
return (<div key={i} className="dl-row"><div><b>{d.filing}</b><div className="small">{d.detail} · {d.office}</div></div><div style={{ textAlign: "right" }}><b>{fmtShort(addDays(d.offset))}</b><div><span className={`pill ${d.offset === 0 ? "dark" : d.offset <= 14 ? "amber" : "green"}`}>{dueLabel(d.offset)}</span></div></div></div>);
});
}
export function MeetingRows() {
  const { state } = useStore();
return state.bookings.map((b, i) => {
return (<div key={i} className="dl-row"><div><b>{b.where} meeting, {b.when} at {b.time}</b><div className="small">{b.topic} · reference {b.ref}</div></div><span className="pill green">Confirmed</span></div>);
});
}
export function DocRows() {
  const { state, update, toast } = useStore();
return state.docs.map((d, i) => {
return (<div key={i} className="dl-row"><div><b>{d.name}</b><div className="small">{d.cat} · {d.size}</div>{(d.progress !== undefined && d.progress < 100 ? (<div className="progress"><i style={{ width: `${d.progress}%` }}></i></div>) : null)}</div><div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className={`pill ${d.status === "Received" ? "green" : "amber"}`}>{d.status}</span><button type="button" className="chip" onClick={() => { const removed = state.docs[i]; update({ docs: state.docs.filter((_, x) => x !== i) }); toast("Removed " + removed.name + "."); }} data-doc-del={i} style={{ minHeight: "38px", padding: "7px 13px" }}>Remove</button></div></div>);
});
}
export function MsgRow({ m }) {
return (<div className="msg"><div className="who"><b>{m.who}</b> · {m.when}</div><div>{m.text}</div></div>);
}
