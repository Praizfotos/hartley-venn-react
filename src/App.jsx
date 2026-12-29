import React, { useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { TITLES, validEmail } from './data.js';
import { StoreProvider, useStore } from './store.jsx';
import {
  HomePage, ServicesPage, ServicePage, FeesPage, PeoplePage, PersonPage,
  InsightsPage, InsightPage, CasesPage, CasePage, FaqPage, NotFoundPage,
} from './pages/Pages.jsx';
import { CalendarPage } from './pages/Calendar.jsx';
import { FirmPage } from './pages/Firm.jsx';
import { ContactPage } from './pages/Contact.jsx';
import { BookPage } from './pages/Book.jsx';
import { LoginPage } from './pages/Login.jsx';
import { PortalPage } from './pages/Portal.jsx';

const NAV = [
  ['/services', 'Services'],
  ['/fees', 'Fees'],
  ['/people', 'People'],
  ['/insights', 'Insights'],
  ['/calendar', 'Calendar'],
  ['/cases', 'Cases'],
  ['/firm', 'The firm'],
];

function Header() {
  const location = useLocation();
  useEffect(() => { document.body.classList.remove('menuopen'); }, [location.pathname]);
  return (
    <header>
      <div className="wrap">
        <div className="nav">
          <a className="brand" href="#/"><b>Hartley Venn</b><span>London and Manchester</span></a>
          <nav className="navlinks" id="navlinks" aria-label="Main">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'on' : undefined)}>{label}</NavLink>
            ))}
          </nav>
          <NavLink className={({ isActive }) => 'loginlink' + (isActive ? ' on' : '')} to="/login">Log in ↗</NavLink>
          <a className="btn sm" href="#/book">Book a meeting</a>
          <button className="burger" id="burger" aria-label="Open menu"
            onClick={() => document.body.classList.toggle('menuopen')}>
            Menu <span aria-hidden="true">☰</span>
          </button>
        </div>
        <nav className="mobilemenu" id="mobilemenu" aria-label="Mobile">
          {NAV.map(([to, label]) => <a key={to} href={'#' + to}>{label}</a>)}
          <a href="#/contact">Contact</a>
          <a href="#/login">Client log in</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const { toast } = useStore();
  const [msg, setMsg] = useState('');
  const [email, setEmail] = useState('');
  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validEmail(email)) { setMsg('Please add a valid email address.'); return; }
    setMsg('Joined. One filing reminder a month to ' + email.trim() + '.');
    setEmail('');
    toast('Subscribed to monthly filing reminders.');
  };
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <b>Hartley Venn</b>
            <p>Chartered accountants and tax advisers. London since 1992, Manchester since 2008. One firm, one file, one named adviser.</p>
            <h4 style={{ marginTop: 26 }}>Filing reminders, monthly</h4>
            <form className="news" id="newsform" onSubmit={onSubmit}>
              <input type="email" id="newsemail" placeholder="you@company.co.uk" aria-label="Email for filing reminders"
                value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit">Join</button>
            </form>
            <p className="small" id="newsmsg" style={{ color: '#a9a79b' }}>{msg}</p>
          </div>
          <div><h4>Services</h4>
            <a href="#/services/bookkeeping">Bookkeeping and accounts</a>
            <a href="#/services/vat">VAT returns</a>
            <a href="#/services/annual-accounts">Annual accounts and tax</a>
            <a href="#/services/payroll">Payroll</a>
            <a href="#/services/self-assessment">Self Assessment</a>
            <a href="#/services/wealth">Wealth planning</a>
          </div>
          <div><h4>Firm</h4>
            <a href="#/firm">The firm</a><a href="#/people">People</a><a href="#/cases">Cases</a>
            <a href="#/insights">Insights</a><a href="#/calendar">Filing calendar</a>
            <a href="#/fees">Fees</a><a href="#/faq">Questions</a>
          </div>
          <div><h4>Offices</h4>
            <a href="#/contact">14 Bloomsbury Square, London WC1A 2RJ</a>
            <a href="tel:+442079460772">+44 20 7946 0772</a>
            <a href="#/contact" style={{ marginTop: 14 }}>88 Deansgate, Manchester M3 2ER</a>
            <a href="tel:+441614960318">+44 161 496 0318</a>
            <a href="#/book" style={{ marginTop: 14 }}><b>Book a meeting</b></a>
            <a href="#/login">Client log in</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 Hartley Venn LLP. A concept firm created for portfolio purposes. People, cases and figures are sample data.</span>
          <span>Fees shown are estimates, not offers. Regulatory details are illustrative.</span>
          <a href="#/firm" style={{ display: 'inline', padding: 0 }}>Regulatory information</a>
          <a href="#/faq" style={{ display: 'inline', padding: 0 }}>Privacy and cookies</a>
        </div>
      </div>
    </footer>
  );
}

function CookieCard() {
  const { state, update, toast } = useStore();
  if (state.cookie !== null) return <div id="cookie-slot"></div>;
  return (
    <div id="cookie-slot">
      <div className="cookie" role="dialog" aria-label="Cookie choices"><h4>Cookies</h4>
        <p>We use the cookies the site needs to work and, only if you accept, analytics cookies to see how it is used. The office maps on the contact page load after you accept. <a href="#/faq">Cookie policy</a></p>
        <div className="btns">
          <button type="button" className="btn ghost sm" id="cookie-reject"
            onClick={() => { update({ cookie: false }); toast('Cookies rejected. The site works without them.'); }}>Reject</button>
          <button type="button" className="btn sm" id="cookie-accept"
            onClick={() => { update({ cookie: true }); toast('Cookies accepted. Contact page maps can load.'); }}>Accept</button>
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const { toastMsg } = useStore();
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const page = location.pathname.split('/').filter(Boolean)[0] || '';
    document.title = TITLES[page] || 'Hartley Venn';
  }, [location.pathname]);
  return (
    <>
      <Header />
      <main id="app" aria-live="polite">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/people/:slug" element={<PersonPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/:slug" element={<CasePage />} />
          <Route path="/firm" element={<FirmPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <div className="mobilebar">
        <a href="#/book">Book a meeting</a>
        <a href="tel:+442079460772">☎ Call</a>
      </div>
      <CookieCard />
      <div className={'toast' + (toastMsg ? ' show' : '')} id="toast" role="status">{toastMsg}</div>
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </StoreProvider>
  );
}
