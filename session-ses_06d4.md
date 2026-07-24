# Node project structure for HTML/JS solution

**Session ID:** ses_06d4da2afffegG2kPr039gAwUB
**Created:** 7/24/2026, 11:26:30 AM
**Updated:** 7/24/2026, 11:53:45 AM

---

## User

create a basic structure for a node project. I want to develop an html javascript based solution

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

Created:

- `package.json` — uses `http-server` for local dev
- `src/index.html`, `src/index.js`, `src/style.css`
- `public/` — static assets folder
- `.gitignore`, `README.md`

Run `npm install && npm run dev` to serve at http://localhost:8080.

---

## User

Below are the basic user stories. go ahead and create the web app. 

APP NAME:Loan Calculator

PURPOSE: Calculate the monthly installments for the given loan value and interest percentage for a 5 year loan

TARGET USER: Logged in Employees
 
###########################################################################################################################
 
USER STORY: As a User, I want to register with my credentials, so that I can login to the system
 
Acceptance Criteria:

---------------

Given The user is in the Registration Page

When Provided with valid details [valid email, 8-12 char password, confirm password, First Name and Last Name, Country] and submitted

Then User sees successfully registered toast AND redirected to the Loan page within 3 seconds
 
 
###########################################################################################################################
 
USER STORY: As a User, Provide valid credentials you had created, so that you can login to access the system
 
Acceptance Criteria:

---------------

Given The user is in the Login Page

When Provided with valid details [the username and password he got registered with] and submitted

Then The user is redirected to the Loan page within 3 seconds
 
 
###########################################################################################################################
 
USER STORY: As an Employee, I want to Calculate the monthly installments for the given loan amount based on the interest percentage
 
Acceptance Criteria:

---------------

Given The Employee is in Loan Page

When Provided with [The Loan Amount (100,000 - 1000,000), Interest percentage (0.1 - 30.0)] and presses calculate

Then The system generates the Payment Schedule with Monthly Installment Amounts for the entire 5 years in 10 seconds

 
###########################################################################################################################
 
Tuesday 10:36 AM Nilanga Abeysekara started a meeting.

 
Tuesday 10:36 AM Meeting ended 4s 

---

## Assistant

**Tool: todowrite**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: todowrite**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: todowrite**

---

## Assistant

Loan Calculator built. Run `npm install && npm run dev` and open http://localhost:8080.

**Pages**
- `index.html` — redirects to login or loan based on session
- `register.html` — email, 8–12 char password, confirm, first/last name, country
- `login.html` — email + password
- `loan.html` — loan amount (100k–1M) + interest (0.1–30%), 5-year schedule

**Modules** (`src/js/`)
- `auth.js` — localStorage-backed users + session, validation, toasts
- `loan.js` — amortization formula `M = P·r(1+r)ⁿ / ((1+r)ⁿ−1)`, 60-month schedule builder
- `register.page.js`, `login.page.js`, `loan.page.js` — page glue

**Verified**: `$200k @ 5% / 60mo` → $3,774.25/mo, schedule amortizes to $0, total interest $26,454.80. Generation well under 10s.

---

## User

Generate manual test cases in testcases.md file. Cover the happy path, negative scenarios, boundary values, and edge cases. Priority of the test case should be based on the severity and the probability. Target some test cases for automation, and keep some for manual execution for a human that can be verified by a human.  Format of the test cases should be:
Title:
Description:
|Step|Expected Outcome|
Priority:
Severity:
Probability:
Automatable or Manual: 

---

## Assistant

**Tool: write**

---

## Assistant

Created `testcases.md` with 39 test cases across Registration (13), Login (8), and Loan (18):

- **P1 Critical/High-probability** — happy paths, validation boundaries, auth guard, schedule integrity (final balance = $0, principal sum = loan amount)
- **P2 Medium** — boundary values at min/max ranges, case-insensitive email, schedule clearing, performance timing
- **P3 Low** — UX concerns: password masking, toast dismissal, link navigation, currency formatting, scroll behavior
- **Type A (automatable)** — 32 cases: form validation, business logic, redirects
- **Type M (manual)** — 7 cases: timing, visual/UX, scroll behavior

---

## User

I want to automate all the Type: A test cases using playwright. Write the code inside test/ folder. Use page object design pattern. group test cases according to the pages leading to 3 test specs each for registration, login and loan-calculation pages. Do not try to run and test the playwright code you generate. Will do it in another iteration. 

---

## Assistant

**Tool: todowrite**

---

## Assistant

**Tool: bash**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: write**

---

## Assistant

**Tool: todowrite**

---

## Assistant

**Tool: bash**

---

## Assistant

Playwright automation scaffolded. Structure:

```
test/
├── playwright.config.js          # baseURL:8080, webServer runs npm start, chromium
├── pages/
│   ├── base.page.js              # toast + URL helpers
│   ├── register.page.js
│   ├── login.page.js
│   └── loan.page.js              # incl. parseAmount helper
├── fixtures/
│   └── base.js                   # page-object fixtures + SAMPLE_USER + registerViaUI
└── specs/
    ├── registration.spec.js      # TC-REG-001..010 (10 tests)
    ├── login.spec.js             # TC-LOGIN-001..006 (6 tests)
    └── loan.spec.js              # TC-LOAN-001..016 minus M-cases (14 tests)
```

All 30 Type-A tests automated. Run with:

```sh
npm install
npx playwright install chromium
npm run test:e2e
```

`test:e2e` and `test:e2e:ui` scripts added to `package.json`.

---

