# MediSync 🏥✨
> **Intelligent Personal Healthcare & Post-Discharge Recovery Companion**

MediSync is a full-stack, bilingual (**English & తెలుగు**), privacy-focused digital healthcare platform built to help patients and families manage post-hospital discharge recovery, generic medicine affordability, condition-specific Indian nutrition, medication alarms, and medical records from one unified workspace.

---

## 🌟 Core Modules & Portals

| Module | File | Highlights |
| :--- | :--- | :--- |
| **Authentication & Per-User Isolation** | `index.html`, `api-config.js` | Login & registration with credential validation, demo access, and strict per-user `localStorage` + backend data isolation. |
| **Portal Hub** | `dashboard.html` | Clean 6-portal healthcare dashboard with user profile header and quick access to all recovery tools. |
| **Discharge Summary Assistant** | `discharge.html`, `discharge-data.js`, `clinical-drug-master.js` | OCR/text parsing for discharge summaries, 7 recovery modules, drug-timing staggering, conflict alerts, 1-click printable Care Sheet, and direct sync to Medicine Reminders. |
| **Generic Medicine Finder** | `medicine-finder.html`, `medicines-data.js` | Bioequivalent generic search by brand or active salt, Jan Aushadhi cost-savings calculator, and simulated strip scanner. |
| **Disease-Based Food Advice** | `food-advice.html` | Diet guidance across 8 chronic conditions with Recommended / Limit / Avoid tiers and side-by-side dual-condition consensus rules. |
| **Personalized Daily Diet Planner** | `diet-planner.html` | BMI/calorie/hydration calculator, 5 daily Indian meal slots, equal-nutrient dish swapper, deficiency tracking, and printable diet sheet. |
| **Medicine Reminders & Voice Alarms** | `reminders.html`, `carenest-alarm.js`, `telegram-service.js` | Real-time browser alarm modal, bilingual English & Telugu voice alerts (`SpeechSynthesis`), duplicate prevention, and optional Telegram bot reminders. |
| **Medical Document Vault** | `document-vault.html` | Upload, preview, filter, export CSV, and manage clinical documents with real-time storage quota tracking. |
| **Seasonal Prevention & Profile** | `seasonal.html`, `profile.html` | Weather-triggered illness checklists, health profile preferences, and JSON data export. |
| **Multilingual Engine** | `carenest-language.js` | Offline English (`EN`) and Telugu (`తెలుగు`) translation engine across pages, print sheets, and voice alerts. |

---

## 📁 Repository Structure

```text
MediSync/
├── index.html                 # Sign In / Create Account entry page
├── dashboard.html             # Main 6-portal healthcare dashboard
├── discharge.html             # Discharge Summary Assistant & Care Sheet generator
├── medicine-finder.html       # Generic Medicine & Bioequivalence Finder
├── food-advice.html           # Disease-Based Food Advice & Dual-Condition Consensus
├── diet-planner.html          # Personalized Indian Daily Diet & Hydration Planner
├── reminders.html             # Medicine Reminders, Voice Timetable & Alarm Hub
├── document-vault.html        # Medical Document Vault (upload, preview, CSV export)
├── seasonal.html              # Seasonal Disease Prevention & Checklists
├── profile.html               # User Profile, Language & Health Preferences
├── styles.css                 # Shared design system & responsive portal styling
├── api-config.js              # API base URL helper & per-user session isolation
├── carenest-language.js       # Offline English / Telugu translation engine
├── carenest-alarm.js          # Cross-portal medicine alarm & TTS voice scheduler
├── discharge-data.js          # Sample clinical cases & discharge parser
├── clinical-drug-master.js    # Clinical drug dictionary & fuzzy OCR matcher
├── medicines-data.js          # Generic medicine & Jan Aushadhi reference catalog
├── server.js                  # Express REST API, static server & persistence layer
├── telegram-service.js        # Optional Telegram medicine reminder bot & scheduler
├── data/                      # Local JSON persistence (auto-created on first run)
├── uploads/                   # Uploaded documents & tablet photos
├── .env.example               # Environment variable template
├── render.yaml                # Render deployment blueprint
└── package.json               # Node.js dependencies & scripts
```

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Web Audio API, Web Speech API (`te-IN` / `en-IN`), Tesseract.js
- **Backend**: Node.js (`>=18`), Express.js, Multer (file uploads), CORS
- **Persistence**: Local JSON (`data/db.json`, auto-initialized) with optional MongoDB Atlas (`Mongoose`) cloud sync
- **Alerts**: Real-time cross-portal browser alarms + optional Telegram Bot API scheduler

---

## 🚀 Quick Start (Local)

1. **Clone the repository**
   ```bash
   git clone https://github.com/satyaprabhas/medisync.git
   cd medisync
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment (optional)**
   ```bash
   cp .env.example .env
   ```
   *(Works out-of-the-box without `.env`: defaults to port `8080` and local JSON persistence in `data/db.json`.)*

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   - Visit `http://localhost:8080`
   - **Demo Login**: `demo@medisync.com` / `demo123` (or click **One-Click Login**)
   - **New Accounts**: Click **Create Account** to register a fresh account with completely isolated data.
