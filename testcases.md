# Loan Calculator — Manual Test Cases

Test cases for the Loan Calculator web app covering Registration, Login, and Loan Calculation flows.

## Legend

- **Priority**: P1 (must-fix) · P2 (should-fix) · P3 (nice-to-have) — derived from Severity × Probability
- **Severity**: Critical (blocks core flow) · High (major impact) · Medium (degraded experience) · Low (cosmetic)
- **Probability**: High (occurs often) · Medium (occurs sometimes) · Low (rare)
- **Type**: A = Automatable · M = Manual (requires human judgment: visual, timing, UX)

---

## 1. Registration

### TC-REG-001 — Successful registration with valid details
**Description**: Verify a new user can register with all valid fields and is redirected to the Loan page.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed with all fields |
| 2. Enter a unique valid email (e.g. `user@example.com`) | Field accepts the input |
| 3. Enter a password between 8 and 12 characters (e.g. `Pass1234`) | Field accepts the input |
| 4. Re-enter the same password in Confirm Password | Field accepts the input |
| 5. Enter First Name and Last Name | Fields accept the input |
| 6. Select a Country from the dropdown | Country is selected |
| 7. Click **Register** | A green success toast appears saying "Registered successfully" and the user is redirected to `loan.html` within 3 seconds |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-REG-002 — Reject registration with an already-registered email
**Description**: Verify duplicate email addresses cannot be used to register a second account.

| Step | Expected Outcome |
|------|------------------|
| 1. Register successfully with `user@example.com` (TC-REG-001) | User is registered and logged in |
| 2. Sign out and return to `register.html` | Registration form is displayed |
| 3. Enter `user@example.com` and complete all other fields with valid data | Fields accept the input |
| 4. Click **Register** | An error message "Email is already registered" is shown under the email field and an error toast is displayed |

- **Priority**: P1
- **Severity**: High
- **Probability**: Medium
- **Type**: A

---

### TC-REG-003 — Reject password shorter than 8 characters
**Description**: Boundary validation for the minimum password length.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter a valid email, a 7-character password (e.g. `Pass123`), matching confirm, and all other valid fields | Fields accept the input |
| 3. Click **Register** | Inline error "Password must be 8–12 characters" is shown under the password field; form is not submitted |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-REG-004 — Accept password at minimum length (8 chars)
**Description**: Boundary validation — the 8-character lower bound should be inclusive.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter a unique email and an exactly 8-character password (e.g. `Password`) with matching confirm | Fields accept the input |
| 3. Click **Register** | Registration succeeds; toast shown; redirected to loan page |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-REG-005 — Accept password at maximum length (12 chars)
**Description**: Boundary validation — the 12-character upper bound should be inclusive.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter a unique email and an exactly 12-character password (e.g. `Password1234`) with matching confirm | Fields accept the input |
| 3. Click **Register** | Registration succeeds; toast shown; redirected to loan page |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-REG-006 — Reject password longer than 12 characters
**Description**: Boundary validation for the maximum password length.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter a unique email, a 13-character password (e.g. `Password12345`), matching confirm, and other valid fields | Fields accept the input |
| 3. Click **Register** | Inline error "Password must be 8–12 characters" is shown; form is not submitted |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-REG-007 — Reject mismatched confirm password
**Description**: Verify the confirm password field enforces a match with the password field.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter a valid email, password `Pass1234`, confirm `Pass9999`, and other valid fields | Fields accept the input |
| 3. Click **Register** | Inline error "Passwords do not match" is shown under the confirm field; form is not submitted |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-REG-008 — Reject invalid email format
**Description**: Email field must reject strings that do not match a basic email pattern.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter `notanemail` in the email field and complete all other fields with valid data | Fields accept the input |
| 3. Click **Register** | Inline error "Enter a valid email" is shown; form is not submitted |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: High
- **Type**: A

---

### TC-REG-009 — Reject empty required fields
**Description**: All required fields must be filled before submission.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Leave all fields empty | All fields are blank |
| 3. Click **Register** | Inline errors are shown for each empty field ("X is required" or "Select a country" for country) |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-REG-010 — Reject whitespace-only names
**Description**: Edge case — first/last name must not accept spaces only.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Enter valid email, valid password/confirm, First Name `"   "`, Last Name `"Doe"`, and a country | Fields accept whitespace |
| 3. Click **Register** | Inline error "First name is required" appears under First Name; form is not submitted |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Low
- **Type**: A

---

### TC-REG-011 — Password field masks input
**Description**: UX — passwords should not be visible while typing.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Type `Pass1234` into the Password field | Characters are obscured (dots or asterisks); plaintext is not visible |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

### TC-REG-012 — Login link is present and navigates correctly
**Description**: UX navigation — "Already have an account?" link should go to the login page.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `register.html` | Registration form is displayed |
| 2. Click the **"Sign in"** link at the bottom of the card | Browser navigates to `login.html` |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

### TC-REG-013 — Toast disappears automatically
**Description**: UX — toasts should auto-dismiss without manual action.

| Step | Expected Outcome |
|------|------------------|
| 1. Trigger a success toast by submitting valid registration data | Toast appears top-right |
| 2. Wait ~3 seconds without interacting | Toast fades out and is removed from the DOM |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

## 2. Login

### TC-LOGIN-001 — Successful login with valid credentials
**Description**: Verify a registered user can sign in with their email and password.

| Step | Expected Outcome |
|------|------------------|
| 1. Register a user (e.g. `user@example.com` / `Pass1234`) via TC-REG-001 | User exists in storage |
| 2. Navigate to `login.html` | Login form is displayed |
| 3. Enter the registered email and password | Fields accept the input |
| 4. Click **Sign in** | Success toast appears and user is redirected to `loan.html` within 3 seconds |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-LOGIN-002 — Reject login with wrong password
**Description**: Invalid credentials must surface a clear error.

| Step | Expected Outcome |
|------|------------------|
| 1. Register `user@example.com` / `Pass1234` | User exists |
| 2. Navigate to `login.html` | Login form is displayed |
| 3. Enter `user@example.com` and password `WrongPass1` | Fields accept the input |
| 4. Click **Sign in** | Inline error "Invalid email or password" and an error toast are shown; user is not redirected |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-LOGIN-003 — Reject login with non-existent email
**Description**: Login should fail when the email is not registered.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `login.html` (no prior registration for this email) | Login form is displayed |
| 2. Enter `unknown@example.com` and any password | Fields accept the input |
| 3. Click **Sign in** | Inline error "Invalid email or password" is shown; user is not redirected |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-LOGIN-004 — Email match is case-insensitive
**Description**: Edge case — login should succeed regardless of email casing.

| Step | Expected Outcome |
|------|------------------|
| 1. Register `User@Example.com` / `Pass1234` | User exists |
| 2. Sign out and return to `login.html` | Login form is displayed |
| 3. Enter `user@example.com` (lowercase) and password `Pass1234` | Fields accept the input |
| 4. Click **Sign in** | Login succeeds; user is redirected to `loan.html` |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOGIN-005 — Reject login with empty fields
**Description**: Submitting an empty form should not authenticate.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `login.html` | Login form is displayed |
| 2. Leave email and password empty | Fields are blank |
| 3. Click **Sign in** | Form is not submitted (HTML `required` and inline validation block); no redirect occurs |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: High
- **Type**: A

---

### TC-LOGIN-006 — Already-authenticated user redirected from login
**Description**: Edge case — visiting `login.html` while logged in should bounce to `loan.html`.

| Step | Expected Outcome |
|------|------------------|
| 1. Register and sign in successfully | Session is set in localStorage |
| 2. While logged in, manually navigate to `login.html` | Browser redirects to `loan.html` automatically |

- **Priority**: P2
- **Severity**: Low
- **Probability**: Low
- **Type**: A

---

### TC-LOGIN-007 — Register link is present and navigates correctly
**Description**: UX — the "Register" link should go to the registration page.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `login.html` | Login form is displayed |
| 2. Click **"Register"** at the bottom of the card | Browser navigates to `register.html` |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

### TC-LOGIN-008 — Password field masks input
**Description**: UX — passwords should be obscured while typing on login.

| Step | Expected Outcome |
|------|------------------|
| 1. Navigate to `login.html` | Login form is displayed |
| 2. Type `Pass1234` into the Password field | Characters are obscured; plaintext is not visible |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

## 3. Loan Calculation

### TC-LOAN-001 — Successful calculation with valid inputs
**Description**: Verify a standard loan produces a correct monthly installment and full 60-month schedule.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `200000` and Interest Rate `5` | Fields accept the input |
| 3. Click **Calculate** | Summary shows monthly payment ≈ $3,774.25, total interest ≈ $26,454.80, total paid ≈ $226,454.80, and a 60-row schedule is rendered within 10 seconds |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-LOAN-002 — Boundary: minimum loan amount (100,000)
**Description**: Lower-bound value should be accepted.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `100000` and Interest Rate `5` | Fields accept the input |
| 3. Click **Calculate** | Calculation succeeds; monthly payment ≈ $1,887.12; 60 rows rendered |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-003 — Boundary: maximum loan amount (1,000,000)
**Description**: Upper-bound value should be accepted.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `1000000` and Interest Rate `5` | Fields accept the input |
| 3. Click **Calculate** | Calculation succeeds; monthly payment ≈ $18,871.24; 60 rows rendered |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-004 — Boundary: minimum interest rate (0.1%)
**Description**: Lower-bound interest should produce a valid schedule.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `200000` and Interest Rate `0.1` | Fields accept the input |
| 3. Click **Calculate** | Calculation succeeds; monthly payment ≈ $3,344.36 (≈ 200000/60 + small interest); 60 rows rendered |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-005 — Boundary: maximum interest rate (30.0%)
**Description**: Upper-bound interest should produce a valid schedule.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `200000` and Interest Rate `30` | Fields accept the input |
| 3. Click **Calculate** | Calculation succeeds; monthly payment ≈ $6,053.79; 60 rows rendered |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-006 — Reject loan amount below minimum
**Description**: Values below 100,000 must be rejected.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `99999` and Interest Rate `5` | Fields accept the input |
| 3. Click **Calculate** | Inline error "Enter an amount between 100,000 and 1,000,000" is shown; results are not rendered |

- **Priority**: P1
- **Severity**: High
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-007 — Reject loan amount above maximum
**Description**: Values above 1,000,000 must be rejected.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `1000001` and Interest Rate `5` | Fields accept the input |
| 3. Click **Calculate** | Inline error "Enter an amount between 100,000 and 1,000,000" is shown; results are not rendered |

- **Priority**: P1
- **Severity**: High
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-008 — Reject interest rate below minimum
**Description**: Values below 0.1 must be rejected.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `200000` and Interest Rate `0.05` | Fields accept the input |
| 3. Click **Calculate** | Inline error "Enter a rate between 0.1 and 30.0" is shown; results are not rendered |

- **Priority**: P1
- **Severity**: High
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-009 — Reject interest rate above maximum
**Description**: Values above 30.0 must be rejected.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `200000` and Interest Rate `30.1` | Fields accept the input |
| 3. Click **Calculate** | Inline error "Enter a rate between 0.1 and 30.0" is shown; results are not rendered |

- **Priority**: P1
- **Severity**: High
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-010 — Reject non-numeric inputs
**Description**: Edge case — letter or symbol input must be rejected.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter `abc` in the loan amount field (browser number validation will typically block; force via paste if needed) | Field rejects non-numeric entry |
| 3. Click **Calculate** | Inline error is shown; no results rendered |

- **Priority**: P3
- **Severity**: Medium
- **Probability**: Low
- **Type**: A

---

### TC-LOAN-011 — Final balance is zero
**Description**: Schedule integrity — the remaining balance on month 60 must be $0.00.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `250000` and Interest Rate `7.5` | Fields accept the input |
| 3. Click **Calculate** | Scroll to the last row; the **Balance** column shows `$0.00` |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-LOAN-012 — Sum of principal column equals loan amount
**Description**: Schedule integrity — total principal amortized across 60 months must equal the original loan amount.

| Step | Expected Outcome |
|------|------------------|
| 1. Run TC-LOAN-001 and capture the schedule | 60 rows are visible |
| 2. Sum the **Principal** column | Sum equals `200000.00` (±$0.01 rounding) |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: High
- **Type**: A

---

### TC-LOAN-013 — Schedule renders within 10 seconds
**Description**: Performance acceptance criterion from the user story.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Enter Loan Amount `1000000` and Interest Rate `30` | Fields accept the input |
| 3. Click **Calculate** and time the appearance of the schedule table | The 60-row schedule is fully rendered within 10 seconds |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: High
- **Type**: M

---

### TC-LOAN-014 — Schedule clears on a new calculation
**Description**: Edge case — submitting a second calculation should not append or mix schedules.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Run TC-LOAN-001 (200000 / 5%) | First schedule is shown |
| 3. Change inputs to `500000` / `10%` and click **Calculate** | Old rows are removed; only the new 60-row schedule is shown |

- **Priority**: P2
- **Severity**: Medium
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-015 — Unauthenticated access to loan page is blocked
**Description**: Auth guard — accessing `loan.html` without a session must redirect to login.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign out (or use a private window with no session) | No session in localStorage |
| 2. Navigate to `loan.html` directly | Browser redirects to `login.html` automatically |

- **Priority**: P1
- **Severity**: Critical
- **Probability**: Medium
- **Type**: A

---

### TC-LOAN-016 — Sign out clears session and redirects
**Description**: Verify the Sign out button clears the session and returns the user to the login page.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in successfully | Loan page is displayed with user name visible |
| 2. Click **Sign out** in the top-right | Browser redirects to `login.html`; visiting `loan.html` again requires re-login |

- **Priority**: P1
- **Severity**: High
- **Probability**: High
- **Type**: A

---

### TC-LOAN-017 — Currency formatting is consistent
**Description**: UX — all currency values must use the same locale-aware format with two decimals.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Run any calculation (e.g. TC-LOAN-001) | All amounts in summary and table use `$X,XXX.XX` format with thousands separators and 2 decimals |

- **Priority**: P3
- **Severity**: Low
- **Probability**: High
- **Type**: M

---

### TC-LOAN-018 — Schedule is scrollable when overflowing
**Description**: UX — the schedule table must be scrollable inside the results card.

| Step | Expected Outcome |
|------|------------------|
| 1. Sign in and navigate to `loan.html` | Loan form is displayed |
| 2. Run any calculation | The schedule container has a vertical scrollbar (max-height set) so the page does not grow unbounded; the user can scroll within the results card |

- **Priority**: P3
- **Severity**: Low
- Probability: Medium
- **Type**: M

---

## Summary

| ID | Area | Priority | Type |
|----|------|----------|------|
| TC-REG-001 | Registration | P1 | A |
| TC-REG-002 | Registration | P1 | A |
| TC-REG-003 | Registration | P1 | A |
| TC-REG-004 | Registration | P2 | A |
| TC-REG-005 | Registration | P2 | A |
| TC-REG-006 | Registration | P1 | A |
| TC-REG-007 | Registration | P1 | A |
| TC-REG-008 | Registration | P2 | A |
| TC-REG-009 | Registration | P1 | A |
| TC-REG-010 | Registration | P2 | A |
| TC-REG-011 | Registration | P3 | M |
| TC-REG-012 | Registration | P3 | M |
| TC-REG-013 | Registration | P3 | M |
| TC-LOGIN-001 | Login | P1 | A |
| TC-LOGIN-002 | Login | P1 | A |
| TC-LOGIN-003 | Login | P1 | A |
| TC-LOGIN-004 | Login | P2 | A |
| TC-LOGIN-005 | Login | P2 | A |
| TC-LOGIN-006 | Login | P2 | A |
| TC-LOGIN-007 | Login | P3 | M |
| TC-LOGIN-008 | Login | P3 | M |
| TC-LOAN-001 | Loan | P1 | A |
| TC-LOAN-002 | Loan | P2 | A |
| TC-LOAN-003 | Loan | P2 | A |
| TC-LOAN-004 | Loan | P2 | A |
| TC-LOAN-005 | Loan | P2 | A |
| TC-LOAN-006 | Loan | P1 | A |
| TC-LOAN-007 | Loan | P1 | A |
| TC-LOAN-008 | Loan | P1 | A |
| TC-LOAN-009 | Loan | P1 | A |
| TC-LOAN-010 | Loan | P3 | A |
| TC-LOAN-011 | Loan | P1 | A |
| TC-LOAN-012 | Loan | P1 | A |
| TC-LOAN-013 | Loan | P2 | M |
| TC-LOAN-014 | Loan | P2 | A |
| TC-LOAN-015 | Loan | P1 | A |
| TC-LOAN-016 | Loan | P1 | A |
| TC-LOAN-017 | Loan | P3 | M |
| TC-LOAN-018 | Loan | P3 | M |