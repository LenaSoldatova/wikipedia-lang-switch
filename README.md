# Wikipedia UI Language Switch (Playwright + TypeScript + Docker)

Test automation project for the AQA test task.

## Test case (manual)

**Title:** Authorized user can switch Wikipedia UI language via Preferences

**Preconditions:**
- User has a valid Wikipedia account.
- User is authorized (logged in).

**Steps:**
1. Open Wikipedia.
2. Go to **Preferences** (`Special:Preferences`).
3. Open the **User profile** tab.
4. In **Internationalisation**, change the interface language to another one.
5. Click **Save**.

**Expected result:**
- Wikipedia interface is displayed in the selected language (HTML `lang` attribute changes accordingly).

---

## Project overview

- Framework: Playwright + TypeScript
- Auth: credentials are read from `.env` via `process.env`
- For stable runs (especially in Docker/CI), authentication is handled using `storageState.json`:
  - First, you run the setup test locally to generate `storageState.json`
  - Then E2E test runs using that stored authenticated state

> Note: Wikipedia login may be blocked in headless/Docker runs due to anti-bot protection.  
> Using `storageState.json` makes E2E execution stable.

---

## Requirements

- Node.js 18+ (recommended)
- Docker + Docker Compose (for container execution)

---

## Setup

1) Install dependencies:
```bash
npm install