# Build CIN checker project

Share link: [Open this chat](agent-host-session://ahp-session/8b092d19-e3eb-48cc-b4a7-64564027e514)

## 1. User

# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, then check all identifiers together.

## 2. Assistant

I’ll inspect the workspace and available project structure, then implement the smallest complete app that matches the brief.

The workspace is empty, so I’m setting this up as a dependency-free static app: easy to host, fast, and straightforward to verify.

I’ve finished the core implementation; I’m now validating the parser and browser behavior, then I’ll correct any format edge cases found.

## 3. User

prepare a proper fontend and backend folder in it and create a project to submit it professionally

## 4. Assistant

I’m separating the deliverable into a conventional `frontend/` and `backend/` structure, with the browser app and API both consuming the same validation rules.

The folder split is complete and the parser tests pass. I’m starting the app once to verify the frontend and `/api/health` endpoint over HTTP.

Built a complete, professional CIN/LLPIN checker with:

- `frontend/` - responsive web interface
- `backend/` - Node.js API and static server
- `backend/tests/` - parser unit tests
- `ai-chats/` - directory ready for required chat exports
- `README.md` - setup and deployment instructions

Verified:

- 8 parser tests pass
- Frontend loads at `http://localhost:3000`
- API health endpoint returns successfully
- Valid, invalid, CIN, and LLPIN results work correctly

## 5. User

give me the attractive and interactive web page i need login signup page it should have multiple interactive pages

## 6. Assistant

I’m expanding this from a single tool page into an authenticated dashboard experience with Login, Sign Up, Checker, Activity, and Profile views.

The multi-page UI is now in place. I’m checking the Login, dashboard, checker, and mobile states for routing and layout issues.

I upgraded the project into a complete multi-page application.

### Pages included

- Login
- Sign Up
- Dashboard overview
- CIN / LLPIN checker
- Activity history
- Profile and settings

### Features

- Responsive desktop and mobile layouts
- Interactive navigation and result expansion
- Demo authentication with local session storage
- Persistent activity history
- Editable profile information
- Mobile bottom navigation
- Empty, valid, invalid, and long-input states

The app is running at:

**http://localhost:3000**

Validation status:

- Server healthy
- 8 parser tests passing
