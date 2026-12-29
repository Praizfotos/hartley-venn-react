# Hartley Venn

A premium accounting and tax firm website for a London and Manchester practice, built as a true React and Vite project. It was converted from the exact live version of the site, with the same stylesheet, copy, images and behaviour.

## Run it

```bash
npm install
npm run dev
```

## Build it

```bash
npm run build
npm run preview
```

The production build lands in `dist/`. Routing uses hash URLs (for example `#/fees` and `#/cases/restaurant-group`), so the built site works on any static host with no rewrite rules.

## Deploy it

Zero config on both hosts:

- **Vercel:** import the repository. `vercel.json` sets the build command and output directory.
- **Netlify:** import the repository. `netlify.toml` sets the build command and publish directory.

## What is inside

- Home with a firm in figures statement card, services index, fee estimator, filing calendar preview, client stories, people and insights
- Six services, each with its own detail page: bookkeeping and management accounts, VAT returns, annual accounts and corporation tax, payroll, Self Assessment, wealth planning
- Fees page with a line by line monthly fee estimator (underlined option selectors) and a wealth fee slider with currency toggle, band table and effective rate
- Six people with profile pages, six insight articles, seven client cases with case file cards and metrics
- Filing calendar with office and type filters and live due status worked out from the current date
- The firm page with open roles, a working apply form and regulation notes
- Contact page with validated underline form and cookie gated office photos (Reject keeps them gated, Accept loads them)
- Book a meeting flow: where, day and time pickers with taken slots, validated request form, confirmation reference, and the booking appears in the client portal
- Demo client portal: deadlines, document upload with type and size validation and progress, adviser messages with a reply, invoices with demo payment, meetings
- Client log in with prefilled demo details, questions page, cookie card, newsletter signup, mobile Book and Call bar, 404 page

## Honest labels

Hartley Venn is a concept firm created for portfolio purposes. People, cases, figures and deadlines are sample data. Fees shown are estimates, not offers. Regulatory details are illustrative. This is a front end only build: forms, booking, portal, uploads and payments are simulated in the browser with in memory state, and nothing is sent to a server. A production version would add a backend with authentication, a database, document storage and real payment processing.

## Portfolio case study

**Hartley Venn, accounting and tax flagship.** A UK accountancy and tax practice site designed to pitch high paying UK professional services brands. The design borrows the grammar of an annual report: warm paper background, huge tight headlines, numbered sections with hairline rules, a statement of the firm table, dark green fee panels and a black filing calendar. The working system inside is what sells it: a fee estimator that rebuilds line by line as you answer, a wealth fee slider with band maths and an effective rate, a filing calendar whose due status is computed from today, a meeting booking flow with taken slots that lands in a client portal, and a portal with document upload validation, messages and invoices. Built with React, React Router and Vite. Converted from the approved live version and screenshot matched against it on desktop and mobile.
