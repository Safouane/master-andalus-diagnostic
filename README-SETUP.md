# Setup & Deployment Guide (5 Minutes)

This folder (`diagnostic-app/`) is a **100% static** web app with **no build step required** and a free **Google Sheets** backend.

## Files Included
- `index.html` — Mobile-first **Arabic (RTL)** diagnostic form for students (auto-saves drafts, validates required items, displays no score after submitting).
- `dashboard.html` — **Instructor analytics dashboard** (KPIs, charts, profile A/B/C breakdown, CSV export, Step 2 Markdown summary copy, and **QR Code generator + Projector fullscreen mode**).
- `config.js` — Shared configuration (paste your Google Apps Script Web App URL here once).
- `apps-script.gs` — Backend code to paste into Google Sheets → Extensions → Apps Script.

---

## Step 1: Preview Locally (Optional)
You can test everything right now before setting up Google Sheets:
1. Open `dashboard.html` in your browser and click **Demo Data** to inspect all charts, tables, and the QR code tab.
2. Open `index.html`, submit a test response (it saves temporarily in `localStorage` until a backend URL is configured), and view it in `dashboard.html`.

---

## Step 2: Set Up the Google Sheets Backend (2 min)
1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet (e.g., `Diagnostic_Master_Andalus_2026`).
2. Click **Extensions → Apps Script**.
3. Delete the placeholder code in `Code.gs` and paste the entire contents of **`apps-script.gs`**.
4. Near the top, change `DASHBOARD_KEY` to your own private password:
   ```js
   const DASHBOARD_KEY = "YOUR-SECRET-KEY-HERE";
   ```
5. Click **Deploy → New deployment** → gear icon → **Web app**:
   - **Description:** `Diagnostic v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Click **Deploy**, authorize the script when prompted (*Advanced → Go to ... (unsafe) → Allow* — this is your own script), and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

> **Note on editing `apps-script.gs` later:** If you ever change the script (e.g., your password), choose **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**, otherwise Google keeps serving the old version.

---

## Step 3: Connect & Host the HTML Files (2 min)
1. Open **`config.js`** and paste your Web App URL into `APPS_SCRIPT_URL`:
   ```js
   APPS_SCRIPT_URL: "https://script.google.com/macros/s/.../exec",
   ```
   *(Do **not** put `DASHBOARD_KEY` in `config.js` so students cannot inspect it.)*
2. Host the `diagnostic-app/` folder on any free static host:
   - **Netlify Drop (fastest):** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the `diagnostic-app` folder.
   - **Vercel:** Run `vercel diagnostic-app` (or connect a GitHub repo with Root Directory `diagnostic-app`).
   - **GitHub Pages:** Push `diagnostic-app/` to a repo and enable Pages in Settings.
3. Open your hosted `dashboard.html`, click **⚙ Settings**, enter:
   - Your **Apps Script Web App URL** (auto-filled from `config.js`)
   - Your private **Dashboard Access Key** (`DASHBOARD_KEY`)
   - Click **Save & Connect**.

---

## Step 4: Run It in Room 22
1. Open `dashboard.html` → **QR Code & Share** tab.
2. Verify the student form URL (`index.html` is auto-detected when hosted).
3. Click **⛶ Projector Fullscreen** on the Data Show (or **↓ Download PNG** / **🖨 Print Poster** to stick on the door/board).
4. Students scan the QR code with their phone camera and complete the form (~15–20 min).
5. Click **↻ Refresh** in the dashboard to watch responses arrive live.

---

## Step 5: Build the Tailored Curriculum (Step 2)
Once all students finish, click **⧉ Copy Step 2 Summary** in the top bar of `dashboard.html` and paste it back into your chat to generate the customized week-by-week syllabus, slides, and worksheets.
