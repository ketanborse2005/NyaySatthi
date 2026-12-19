# space.md — NyaySaathi (न्यायसाथी)
### "Your Rights, Your Guide" — A multilingual legal-rights and complaint-guidance web app for India

> **Document type:** Single source of truth (product spec + design spec + technical spec + content spec)
> **Audience:** Any LLM/AI coding assistant (Lovable, Cursor, Claude, GPT, etc.) and any human developer
> **Rule for the builder:** Build the product using ONLY this file. Where this file is silent, choose the simplest option that matches the principles in Section 1.4. **Never invent legal facts.** Use only the content in Section 10–12 or content marked `TODO_LEGAL_REVIEW`.
> **Version:** 1.0 · **Date:** 29 Oct 2026 · **Status:** MVP specification

---

## 0. HOW TO USE THIS FILE (instructions for the LLM builder)

1. Read the whole file once before writing any code.
2. Build in the order given in **Section 20 (Build Order)**. After each step, run the matching checks in **Section 19 (Acceptance Criteria)**.
3. Keep all user-facing text in the translation files (Section 14). **No hardcoded strings in components.** No `language === 'hi' ? ... : ...` ternaries inside components.
4. Keep all legal content in data files (Section 9–11), never inside components.
5. Every legal statement shown to a user must carry: a `source` (law/section/official page), a `lastVerified` date, and appear under the disclaimer (Section 15).
6. Do not add features that are not in this file unless asked. Do not remove safety features (disclaimer, emergency numbers, quick exit).
7. If a legal section number is marked `(verify)`, show the right in plain language and show the law name, but hide or soften the section number until a reviewer confirms it (`verified: false` flag in data).
8. When finished, output a short checklist stating which acceptance criteria pass.

---

## 1. PROJECT OVERVIEW

### 1.1 One-line summary
NyaySaathi is a mobile-first, three-language (English, Hindi, Marathi) web app that tells ordinary Indians **what their rights are in everyday situations**, **how to complain step by step**, and **who to call**, and helps them **draft the complaint letter**.

### 1.2 The real-world problem
- Most people in India do not know their basic rights at a police station, hospital, bank, petrol pump, government office, workplace or rented home.
- Legal information online is in difficult English, scattered across many sites, often outdated, and not written as "what do I do now?".
- People do not know **which authority** to approach, **which portal/helpline** to use, **which documents** to keep, or **what the time limit** is. Many give up or lose money to fraud.
- Free legal aid and online complaint portals exist but are poorly known.

### 1.3 Vision and goals
**Vision:** Anyone, in their own language, can in under 2 minutes find (a) their right, (b) the exact next step, (c) the right helpline or portal, and (d) a ready-to-use complaint letter.

**Product goals**
| # | Goal | Measure |
|---|------|---------|
| G1 | Explain rights in simple language | Reading level ≈ class 6–8; no unexplained legal jargon |
| G2 | Turn knowledge into action | ≥ 60% of complaint-wizard users reach the result screen; ≥ 30% tap a call/portal/letter action |
| G3 | Be trustworthy | 100% of rights show law + source + last verified date |
| G4 | Reach low-literacy and low-bandwidth users | Works on a ₹8,000 Android phone on 3G; voice read-aloud; icons-first UI |
| G5 | Be safe | Emergency numbers 1 tap away from every screen; quick exit; no sensitive data stored on server by default |

### 1.4 Design principles
1. **Action over information.** Every page answers "what should I do now?".
2. **Plain language, small steps.** One idea per card. Short sentences.
3. **Icons + local language first.** Do not depend on reading English.
4. **Trust through sources.** Always show the law and an official link.
5. **Safe by default.** Disclaimers, emergency help, privacy, no guessing.
6. **Fast and light.** Small bundle, works on poor networks, offline for core guides.

### 1.5 Non-goals (v1)
- Not a lawyer, not legal advice, not a case-management or court-filing system.
- No payments, no lawyer marketplace (Phase 3 idea only).
- No social features, no user-generated legal content.
- No scraping or copying of copyrighted legal sites; all content is original paraphrase of public law/official guidance.

### 1.6 Target users and personas
| Persona | Profile | Main need | Device/language |
|---------|---------|-----------|-----------------|
| **Ketan, 20, student** | College student, Pune | Ragging, fees, exam issues, cyber fraud, rent | Android, English/Marathi |
| **Sunita, 38, daily-wage worker** | Construction labour | Unpaid wages, e-Shram, safety | Low-end Android, Marathi/Hindi, low literacy |
| **Ramesh, 52, farmer** | Small farmer, rural | Crop insurance, land records, MSP, loans | Android, Marathi, prefers voice |
| **Priya, 29, private employee** | IT/office job | Salary not paid, notice period, harassment | Android/Laptop, English |
| **Imran, 34, tenant** | Rents a flat | Deposit not returned, illegal eviction | Android, Hindi/English |
| **Meena, 45, homemaker** | Household | Domestic violence, property, maintenance | Android, Hindi/Marathi |

---

## 2. SCOPE AND PHASES

### 2.1 MVP (build now)
1. Language selection → onboarding (name, optional phone, profession) → Home
2. **Everyday Rights** (rights by place): Police Station, Hospital, Bank, Petrol Pump, Government Office, Bus/Railway
3. **My Work Rights** (rights by profession): 12 professions (Section 10.2)
4. **How to Complain** wizard: 9 categories, 3 steps, result with authority/portal/helpline/documents/time limit/escalation + **downloadable letter**
5. **Money & Safety Smarts** (replaces vague "Self-Awareness & Growth"): scam awareness, money basics, plus a small "wellbeing" sub-section (stress, exam pressure) with Tele-MANAS helpline
6. **Emergency Help** page + persistent emergency button + Quick Exit
7. **AI Assistant** (floating chat) grounded in the app's own content, with guardrails
8. Search with synonyms across all content
9. Profile: edit profile, change language, clear my data
10. About / Sources / Privacy / Disclaimer pages
11. PWA (installable, offline for guides), accessibility, SEO basics

### 2.2 Phase 2
Voice input (speech-to-text), nearest-help finder (police station, legal-aid clinic, consumer commission), more languages (Tamil, Bengali, Gujarati, Kannada, Telugu), "Right of the Day" notifications, saved checklists/case notes (local only), feedback analytics dashboard.

### 2.3 Phase 3
WhatsApp bot using the same content API, partnerships with law-college legal aid clinics/NGOs/CSC centres, lawyer referral directory (verified), case-status deep links (eCourts), accounts with optional cloud sync.

---

## 3. TECH STACK AND ARCHITECTURE

### 3.1 Stack (matches the existing prototype)
| Layer | Choice |
|-------|--------|
| Framework | React 18 + TypeScript + Vite |
| Routing | `react-router-dom` v6 |
| Styling | Tailwind CSS + shadcn/ui components, CSS variables (HSL) |
| Icons | `lucide-react` |
| State | React Context (`LanguageContext`, `UserContext`), `useState/useMemo`; optional TanStack Query for AI calls |
| Persistence (MVP) | `localStorage` (language, profile, saved items) — wrapped in try/catch |
| PDF letters | `jspdf` (client-side) with a Devanagari-capable font embedded (Noto Sans Devanagari) |
| Search | In-memory index (Fuse.js or custom synonym matching) |
| PWA | `vite-plugin-pwa` (service worker, manifest, offline cache of content JSON) |
| Backend (only for AI chat + feedback) | Serverless function (Supabase Edge Function / Lovable Cloud). LLM API key lives **only** on the server |
| Hosting | Lovable / Vercel / Netlify (static) |
| Testing | Vitest + React Testing Library; Playwright for 3 critical flows; Lighthouse CI |

### 3.2 Architecture (text diagram)
```
[Browser / PWA]
  ├─ React UI (pages, components)
  ├─ Content layer  ← static JSON/TS data (rights, professions, complaints, articles, emergency)
  ├─ i18n layer     ← translations.ts (en/hi/mr)
  ├─ Search index   ← built from content at startup
  ├─ localStorage   ← language, profile, saved items, consent flag
  └─ AI client ──HTTPS──► [Serverless /chat function]
                              ├─ retrieves top-k content entries (keyword/embedding)
                              ├─ builds prompt with SYSTEM PROMPT (Section 12)
                              ├─ calls LLM provider (key kept server-side)
                              └─ returns answer + cited content ids
```

### 3.3 Folder structure
```
src/
  main.tsx, App.tsx, index.css
  contexts/        LanguageContext.tsx, UserContext.tsx
  data/
    translations.ts        # all UI strings (Section 14)
    rights.ts              # places + rights (Section 10.1)
    professions.ts         # professions + rights (Section 10.2)
    complaints.ts          # wizard decision tree (Section 11)
    letters.ts             # letter templates (Section 11.4)
    articles.ts            # money & safety + wellbeing (Section 10.3)
    emergency.ts           # helplines + portals (Section 17)
    synonyms.ts            # search synonyms (Section 13)
  components/
    BottomNav.tsx, PageHeader.tsx, TileCard.tsx, ListRow.tsx,
    RightCard.tsx, StepWizard.tsx, ResultCard.tsx, CallButton.tsx,
    EmergencySheet.tsx, QuickExitButton.tsx, DisclaimerBanner.tsx,
    SourceBadge.tsx, ChatFab.tsx, ChatSheet.tsx, LanguageSwitcher.tsx,
    ReadAloudButton.tsx, FeedbackWidget.tsx, EmptyState.tsx
  pages/
    LanguageSelect.tsx, Onboarding.tsx, Index.tsx (Home),
    EverydayRights.tsx, PlaceDetail.tsx,
    WorkRights.tsx, ProfessionDetail.tsx,
    Complain.tsx, ComplaintResult.tsx,
    Learn.tsx, ArticleDetail.tsx,
    Emergency.tsx, Profile.tsx, EditProfile.tsx,
    About.tsx, Sources.tsx, Privacy.tsx, NotFound.tsx
  lib/
    search.ts, pdf.ts, storage.ts, speech.ts, analytics.ts
supabase/functions/chat/index.ts     # AI endpoint
public/manifest.webmanifest, icons/, fonts/
```

---

## 4. DESIGN SYSTEM (UI)

The prototype uses a warm orange identity with a rounded, card-based, icon-led layout. **Keep that identity**, but improve clarity, accessibility and communication as specified below.

### 4.1 Layout rules
- **Mobile-first**, design at 360×800. On screens wider than 640px, center the app in a container `max-w-md` (≈448px) with a soft background, so it never stretches full-width on desktop (a defect in the prototype).
- Page structure: **Top bar** (title/back) → **content** → **bottom nav** (fixed). Floating buttons sit above the bottom nav.
- Spacing scale 4/8/12/16/24. Page padding 16px. Card radius 16–20px. Tap targets **≥ 48×48px**.
- Reserve safe-area padding for notched phones.

### 4.2 Colour tokens (CSS variables, HSL)
```css
:root {
  --background: 30 33% 97%;        /* warm off-white  #FAF8F5 */
  --foreground: 222 47% 11%;       /* near-black navy */
  --card: 0 0% 100%;
  --muted: 30 15% 92%;
  --muted-foreground: 220 10% 40%; /* must keep contrast >= 4.5:1 */
  --primary: 24 82% 51%;           /* NyaySaathi orange ~#E8711F */
  --primary-foreground: 0 0% 100%;
  --secondary: 24 90% 94%;         /* light orange tint */
  --border: 30 15% 88%;

  /* Section colours (keep consistent everywhere) */
  --rights: 215 75% 48%;     --rights-bg: 215 75% 95%;   /* Everyday Rights – blue   */
  --work: 160 55% 36%;       --work-bg: 160 55% 94%;     /* Work Rights – teal green */
  --complain: 32 92% 48%;    --complain-bg: 35 92% 94%;  /* Complain – amber         */
  --learn: 145 55% 38%;      --learn-bg: 145 55% 93%;    /* Money & Safety – green   */
  --emergency: 0 72% 48%;    --emergency-bg: 0 80% 96%;  /* Emergency – red          */
  --success: 142 60% 35%;
  --warning: 38 92% 50%;
}
```
Dark mode is optional (Phase 2). Do not rely on colour alone: always pair colour with an icon and a text label.

### 4.3 Typography
- Fonts: **Noto Sans** (Latin) and **Noto Sans Devanagari** (Hindi/Marathi), self-hosted or via Google Fonts with fallback `system-ui, sans-serif`.
- Sizes: body **16px** (never below 14px for any readable text; the prototype used 11px descriptions — fix this), card title 17–18px bold, page title 20px bold, small label 13px.
- Line height 1.5 for Devanagari (taller glyphs). Keep Hindi/Marathi strings ≤ 40 characters in tiles when possible.
- A **"A+ / A−" text size toggle** in Profile (3 sizes: normal, large, extra large) stored in localStorage.

### 4.4 Components (behaviour)
| Component | Spec |
|-----------|------|
| **TileCard** (home) | 2-column grid, 1 per row on width < 340px. Icon in 56px rounded square (section colour tint), bold title, one-line description ≥ 13px. Active press scale 0.97. |
| **ListRow** | Icon square 48px, title, subtitle (e.g., "6 rights"), chevron. Entire row tappable. |
| **RightCard** | Collapsible card. Collapsed: right title in one line + icon. Expanded: "What it means", "If it is violated → what to do", "Law", "Official link", `SourceBadge`, "Verified: date", Read-aloud button, Copy/Share button. |
| **SourceBadge** | Small pill: ⚖ law name (e.g., "BNSS 2023") + "Official source" link. |
| **CallButton** | Large pill with phone icon and number, uses `tel:` link. Colour red for emergency, orange for others. |
| **StepWizard** | Progress dots 1–2–3 with labels (Issue → Details → Your plan). Back button on every step. One question per screen. |
| **ResultCard** | Sections in fixed order (Section 11.3), each with an icon and heading; sticky bottom bar with "Download letter" and "Call helpline". |
| **EmergencySheet** | Bottom sheet listing numbers (Section 17), each a `CallButton`. Opened by the red **SOS** button on every page header. |
| **QuickExitButton** | Small "✕ Exit" on every page header, visible in "Safety mode". Tapping navigates to a neutral site (e.g., `https://www.google.com`) using `location.replace()` and clears in-memory chat. Optionally triple-Esc shortcut. |
| **ChatFab / ChatSheet** | Orange floating button bottom-right above nav. Opens full-height sheet with disclaimer line, suggested questions, language-matched replies, "Call helpline" chips, and clear-chat button. |
| **DisclaimerBanner** | One line under page headers of legal content: "General information, not legal advice." Tap → full disclaimer. |
| **FeedbackWidget** | "Was this helpful? 👍 👎" at end of every right/result; stores anonymous count (Section 18). |
| **EmptyState** | Friendly icon, text, and two CTAs: "Ask the assistant" and "Start a complaint". Used for "no search results". |

### 4.5 Improved communication rules (what changes vs the prototype)
1. **Label with verbs and situations**, not abstract nouns. E.g., "Common Man Rights" → **"Everyday Rights"**; tile subtitle "At police station, hospital, bank…".
2. Replace "6 your rights / 4 basic rights" with a single pattern: **"6 rights you have"**.
3. On every list screen, show a one-line helper: "Tap a place to see what you can ask for."
4. Home screen gets a red **Emergency Help** strip and a **"Right of the Day"** card (Section 7.3).
5. Use short checklists with ✔ and ✖ icons: "You CAN…", "They CANNOT…".
6. Always end a content screen with a **next action**: Call, Open portal, Start complaint, or Ask the assistant.
7. Use real-life examples ("Petrol pump gave less fuel?") as card titles.
8. Make the language switcher available from the header on every page (globe icon), not only Profile.

### 4.6 Motion
Subtle only: 150–200ms fade/slide; respect `prefers-reduced-motion`.

### 4.7 Screen wireframes (text)
**Home**
```
┌──────────────────────────────┐
│ Hello, Ketan!        🌐 SOS K│  orange header
│ Your Rights, Your Guide      │
│ [🔍 Search: petrol pump, …]  │
├──────────────────────────────┤
│ 🔴 Emergency? Call 112 · 1930 │  strip (tap → EmergencySheet)
│ ⭐ Right of the Day           │
│ "Police must give you a FREE  │
│  copy of your FIR."           │
├──────────────────────────────┤
│ [Everyday Rights] [Work Rights]│
│ [How to Complain] [Money&Safety]│
├──────────────────────────────┤
│ Quick Access: Police·Hospital·Bank·Cyber fraud│
└──────────────────────────────┘
 Home  Rights  Complain  Learn  Profile      (💬 FAB)
```
**Complaint result**
```
< Result: Cyber / UPI Fraud
 ✅ Do this now (3 steps)
 📞 Call 1930  [Call]
 🌐 File at cybercrime.gov.in [Open]
 📄 Keep these documents ✔ list
 ⏱ Time limit
 ⬆ If no action → escalate
 [Download letter (PDF)]  [Ask assistant]
```

---

## 5. INFORMATION ARCHITECTURE AND ROUTES

| Route | Page | Notes |
|-------|------|-------|
| `/` | Redirect: if no language → `/language`; if no profile → `/onboarding`; else Home | Gate in `App.tsx` |
| `/language` | LanguageSelect | English / हिंदी / मराठी, shows illustration |
| `/onboarding` | Onboarding | Name (required), phone (optional), profession (required) |
| `/home` | Home (Index) | Tiles, search, tip, emergency strip |
| `/everyday-rights` | EverydayRights | List of places |
| `/everyday-rights/:placeId` | PlaceDetail | Rights list for the place |
| `/work-rights` | WorkRights | Shows **user's own profession first**, then "Other professions" |
| `/work-rights/:professionId` | ProfessionDetail | |
| `/complain` | Complain | Wizard step 1–3 (state in URL query `?cat=&sub=`) |
| `/complain/result/:resultId` | ComplaintResult | |
| `/learn` | Learn | Money & Safety + Wellbeing |
| `/learn/:articleId` | ArticleDetail | |
| `/emergency` | Emergency | Full helpline and portal directory |
| `/profile` | Profile | |
| `/profile/edit` | EditProfile | |
| `/about`, `/sources`, `/privacy` | Static pages | Linked in Profile |
| `*` | NotFound | With link home |

Bottom nav (5 tabs): **Home · Rights · Complain · Learn · Profile**. "Rights" tab opens a small switch at top: *Everyday | Work*.
Legacy routes from the prototype (`/common-rights`, `/professional-rights`, `/your-professional-rights`, `/know-your-rights`, `/how-to-complain`, `/self-growth`) must redirect to the new routes.

---

## 6. USER FLOWS

### 6.1 First-time user
`Open app → choose language → fill name/(phone)/profession → consent notice → Home`. Language and profile saved in localStorage. "Skip" is allowed: profession defaults to "Common Citizen".

### 6.2 "I want to know my rights at a place"
`Home → Everyday Rights (or search "police") → Police Station → expand "Police refused to write my FIR" → read "What to do", law, official link → [Start complaint] or [Call]`.

### 6.3 "I want to complain"
`Complain → Step 1: pick issue category → Step 2: pick specific problem (and a yes/no question where needed) → Step 3: result (plan, authority, portal, helpline, documents, time limit, escalation) → Download letter (fill 3–6 fields) → PDF`.

### 6.4 Emergency
`Any page → red SOS → sheet with numbers → tap to call`. If the user types distress words in chat (Section 12.4), the assistant immediately shows the sheet.

### 6.5 Search
`Type → debounce 200ms → results grouped (Rights, Work rights, Complaints, Learn) → tap → page`. No result → EmptyState with assistant + complaint CTAs.

---

## 7. SCREEN SPECIFICATIONS

### 7.1 LanguageSelect
Illustration (diverse Indian citizens + scales of justice), title "न्यायसाथी / NyaySaathi", tagline in English and Hindi, text "Choose your language / भाषा चुनें / भाषा निवडा", three large buttons (**English**, **हिंदी**, **मराठी**). Selecting saves language and goes to onboarding (or home if profile exists).

### 7.2 Onboarding
Fields: **Name** (required, 2–40 chars), **Phone** (optional, 10-digit Indian mobile, label: "Optional — only if you want reminders. We do not share it."), **Profession** (select with the 12 options; show icon list rather than native dropdown if possible). Button "Get Started" disabled until name + profession are valid. Link "← Change language". Consent line: "We store your details only on this phone." (MVP uses localStorage only.)

### 7.3 Home
- Header: greeting (`Hello, {name}!` / `नमस्ते, {name}!` / `नमस्कार, {name}!`), tagline, globe (language), SOS, avatar.
- Search bar (sticky on scroll).
- **Right of the Day**: deterministic by `Math.floor(Date.now()/86400000) % tips.length`, with its source badge; tap opens the related right.
- Tiles (4 for MVP): Everyday Rights, My Work Rights, How to Complain, Money & Safety Smarts.
- Quick Access chips: Police, Hospital, Bank, **Cyber fraud** (opens complaint result directly).
- Emergency strip.
- ChatFab.

### 7.4 EverydayRights / PlaceDetail
List rows with count ("6 rights"). Detail page: place title, helper line, `RightCard` list, bottom bar [Start complaint] [Call helpline].

### 7.5 WorkRights / ProfessionDetail
Top card: **"For you: {user profession}"** (fixes the prototype mismatch). Below: "Other professions" list (all 12). Detail: rights list as `RightCard` plus "Schemes you can use" and "Where to complain".

### 7.6 Complain (wizard)
See Section 11. Step indicator labels: **1 Issue · 2 Problem · 3 Plan**.

### 7.7 Learn
Two sections: **Money & Safety** (UPI/OTP scams, fake job offers, loan-app traps, cheque bounce basics, rent agreement basics, insurance claim basics) and **Wellbeing** (stress, exam pressure, confidence) with Tele-MANAS 14416. Each article: ≤ 300 words, 3–5 bullet takeaways, "Do this today" action.

### 7.8 Emergency
Grouped list: Immediate danger, Women & children, Cyber & money, Consumer, Legal aid, Mental health, Elders (Section 17). Each is a `CallButton` plus portals as external links.

### 7.9 Profile
Avatar, name, profession, Edit Profile, Language buttons, Text size, **Safety mode** toggle (shows Quick Exit and hides history), About, Sources, Privacy, Disclaimer, **"Delete my data"** (replaces "Log out / Reset"; confirm dialog), app version.

### 7.10 Chat
See Section 12.

---

## 8. STATES, ERRORS, OFFLINE
- **Loading:** skeleton cards (never blank screens).
- **Empty:** `EmptyState` component.
- **Error:** friendly message + retry; AI failure → "The assistant is unavailable. You can still use guides or call 112/15100."
- **Offline:** show an "Offline — guides available" banner; AI and external portals disabled with explanation.
- **Storage failure:** if localStorage is blocked, run in memory and show no error.
- **Unknown route:** NotFound.

---

## 9. DATA MODELS (TypeScript)

```ts
export type Lang = 'en' | 'hi' | 'mr';
export type L10n = Record<Lang, string>;          // every user-facing string
export type L10nList = Record<Lang, string[]>;

export interface SourceRef {
  law: string;                // e.g., "Bharatiya Nagarik Suraksha Sanhita, 2023"
  section?: string;           // e.g., "Section 173"
  url?: string;               // official URL (india.gov.in, indiacode.nic.in, rbi.org.in, etc.)
}

export interface Right {
  id: string;
  title: L10n;                // situation-style: "Police refused to write my FIR"
  youCan: L10n;               // what the person is entitled to
  ifViolated: L10nList;       // numbered steps
  source: SourceRef;
  helplineIds?: string[];     // keys into emergency.ts
  complaintResultId?: string; // deep link to wizard result
  verified: boolean;          // true only after legal review
  lastVerified: string;       // ISO date
  tags: L10n;                 // search keywords, comma separated
}

export interface Place { id: string; name: L10n; icon: string; tags: L10n; rights: Right[]; }
export interface Profession { id: string; name: L10n; icon: string; rights: Right[]; schemes?: Scheme[]; }
export interface Scheme { id: string; name: L10n; what: L10n; how: L10n; url?: string; }

export interface Article { id: string; title: L10n; summary: L10n; body: L10nList; doThisToday: L10n; icon: string; category: 'money'|'safety'|'wellbeing'; helplineIds?: string[]; }

export interface Helpline { id: string; name: L10n; number: string; group: string; note?: L10n; }
export interface Portal { id: string; name: L10n; url: string; for: L10n; }

export interface ComplaintCategory { id: string; label: L10n; icon: string; problems: ComplaintProblem[]; }
export interface ComplaintProblem { id: string; label: L10n; question?: { text: L10n; yes: string; no: string }; resultId: string; }
export interface ComplaintResult {
  id: string; title: L10n;
  doNow: L10nList;              // 3–5 numbered steps
  whoToApproach: L10nList;      // authorities in order
  helplineIds: string[]; portalIds: string[];
  documents: L10nList;          // checklist
  timeLimit: L10n;              // limitation/ deadline info
  escalation: L10nList;         // what if no action
  letterTemplateId?: string;
  source: SourceRef[]; verified: boolean; lastVerified: string;
}

export interface LetterTemplate {
  id: string; title: L10n;
  fields: { key: string; label: L10n; type: 'text'|'date'|'number'|'textarea'; required: boolean; hint?: L10n }[];
  body: L10n;                   // uses {{placeholders}} matching field keys
}

export interface UserProfile { name: string; phone?: string; professionId: string; language: Lang; textSize: 'normal'|'large'|'xl'; safetyMode: boolean; consentAt?: string; }
```
`localStorage` keys: `ns.profile`, `ns.lang`, `ns.consent`, `ns.chat` (cleared on Quick Exit/Delete data).

---

## 10. CONTENT SPECIFICATION (SEED CONTENT)

**Content rules:** plain language (class 6–8), sentences ≤ 20 words, no jargon without a one-line explanation, always give a next step, mark `verified:false` until reviewed by a lawyer/law student, store `lastVerified`. Hindi and Marathi must be written/reviewed by a native speaker (do not machine-translate blindly). Law names: use **BNS/BNSS/BSA (2023)** — they replaced the IPC/CrPC/Evidence Act from 1 July 2024; mention the old name once in brackets where people still use it (e.g., "FIR (earlier CrPC 154)").

### 10.1 Everyday Rights (places) — seed entries (English; translate to hi/mr)

**A. Police Station** (4–6 rights)
1. *Police refused to write my FIR* — For a serious (cognizable) offence the police must register an FIR. You can give information orally or in writing, and they must record it and read it back. Zero FIR: you can file at any police station, even if the incident happened elsewhere; they must transfer it. If refused → (1) ask the station in writing, (2) send the complaint by post/email to the Superintendent of Police, (3) approach the Magistrate. Source: BNSS 2023, s.173 (verify) and s.175(3) (verify).
2. *Free copy of FIR* — You have the right to a free copy of the FIR. Source: BNSS s.173 (verify).
3. *If you are arrested* — You must be told the grounds of arrest, you can tell a relative/friend, you can meet a lawyer, and you must be produced before a Magistrate within 24 hours (excluding travel time). Source: Constitution Art. 22; BNSS (verify sections). Free legal aid if you cannot afford a lawyer: call 15100.
4. *Women and police* — Women should be questioned with a woman police officer present; arrest of women after sunset and before sunrise needs a Magistrate's prior permission except in specific cases. Source: BNSS (verify section).
5. *Police asking for money or misbehaving* — Note name/badge number; complain to the Superintendent of Police, State Human Rights Commission, or the Magistrate. Source: Protection of Human Rights Act, 1993.
6. *No physical torture or abuse in custody* — Torture in custody is illegal; ask for a medical examination and tell the Magistrate. Source: Constitution Art. 21; D.K. Basu guidelines (Supreme Court, 1997).

**B. Hospital** (5 rights)
1. *Emergency treatment cannot be denied* — Hospitals must give first aid/stabilising emergency care without asking for advance payment. Source: Constitution Art. 21; Supreme Court, *Parmanand Katara v. Union of India* (1989).
2. *Information about your treatment and cost* — Ask for diagnosis, treatment options and estimated cost in simple language. Source: NHRC Charter of Patients' Rights.
3. *Copy of medical records and bills* — Ask in writing; hospitals must provide them within a reasonable time (commonly 72 hours for indoor records under NMC/ MCI rules — verify).
4. *Consent and second opinion* — No major procedure without your informed consent; you may seek a second opinion.
5. *Privacy and dignity* — Your records are confidential. Complain to the hospital grievance officer → State Medical Council → Consumer Commission (for deficiency in service).

**C. Bank** (5 rights)
1. *Unauthorised transaction* — Report immediately. If reported within 3 working days, your liability can be zero (when the fraud is not your fault); later reporting may limit liability. Source: RBI circular on customer protection (2017).
2. *Failed ATM transaction* — Account must be re-credited within 5 working days; delay attracts ₹100 per day compensation. Source: RBI harmonisation of TAT (verify).
3. *Basic account* — Every person can open a Basic Savings Bank Deposit Account with no minimum balance. Source: RBI BSBD guidelines.
4. *Complaint ladder* — Bank branch → bank's nodal/principal officer → if no reply in 30 days or unhappy → **RBI Integrated Ombudsman** (free, online at cms.rbi.org.in). Source: RBI Integrated Ombudsman Scheme, 2021.
5. *Right to fair treatment* — No hidden charges; get a receipt/statement; KYC documents are valid as listed by RBI.

**D. Petrol Pump** (6 rights)
1. *Check quantity* — Ask for the 5-litre measure to check fuel quantity.
2. *Check quality* — Ask for the filter-paper/density test.
3. *Free air and drinking water* — Must be available; clean toilets available to customers.
4. *First-aid box and fire safety* — Must be present.
5. *Bill and no refusal* — You can demand a bill; the pump cannot refuse fuel to you when stock is available or insist on buying other items.
6. *Where to complain* — Complaint number/board at the pump; oil-company helpline; Legal Metrology Department (for quantity cheating); Consumer Commission. Source: Oil marketing company dealer guidelines; Legal Metrology Act, 2009 (verify details).

**E. Government Office** (3–4 rights)
1. *Right to Information* — Ask any public office for information with an application and ₹10 fee (BPL free); reply due in 30 days (48 hours if life/liberty). Source: RTI Act, 2005; online at rtionline.gov.in.
2. *Time-bound services* — In Maharashtra, notified services must be delivered in fixed time; if delayed you can appeal. Source: Maharashtra Right to Public Services Act, 2015 (verify); portal: Aaple Sarkar.
3. *Acknowledgement and grievance* — Get a receipt/diary number; file grievances on CPGRAMS (pgportal.gov.in).
4. *Corruption* — Asked for a bribe? Anti-Corruption Bureau (Maharashtra) helpline 1064 (verify); central: CVC.

**F. Bus Stand / Railway** (3–4 rights)
1. *Ticket refund* — Cancelled train: refund rules apply; TDR for failed/ delayed trains. Complaint: Rail Madad (call 139 or app/web).
2. *Concessions and safety* — Senior citizen/ student/ disability concessions as notified; emergency help number 139 / 112.
3. *Overcharging or no ticket* — Ask for a ticket and keep it; complain to depot manager / transport authority.
4. *Lost property and harassment* — Report to RPF/GRP; women helpline 181 / 139.

### 10.2 Work Rights (professions) — seed entries (3–5 each; same schema)
| Profession | Key rights (plain language) | Common source |
|------------|-----------------------------|----------------|
| **Student** | Free & compulsory education age 6–14; 25% seats for weaker sections in private schools; no corporal punishment/ mental harassment; anti-ragging protection (helpline 1800-180-5522, verify); fee refund as per UGC/ institute rules | Art. 21A; RTE Act 2009; UGC Anti-Ragging Regulations |
| **Private Employee** | Written appointment letter; wages on time and at least minimum wage; PF/ESI where applicable; notice period/final settlement as per contract; maternity benefit; safe, harassment-free workplace (Internal Committee for 10+ employees) | Labour Codes/ older labour laws (verify current status); POSH Act 2013 |
| **Govt Employee** | Fair hearing before punishment; pension/ leave as per rules; protection against arbitrary dismissal; grievance through department/ Tribunal | Constitution Art. 311; service rules |
| **Shop Owner** | Registration under Shops & Establishments; Udyam (MSME) registration benefits; payment to MSMEs within 45 days by buyers; fair-trade protection; GST rules | MSMED Act 2006; State Shops Act |
| **Farmer** | Crop-insurance claim (report local loss within 72 hours, verify); land records access (7/12 extract in Maharashtra); MSP/ procurement information; Kisan Call Centre 1800-180-1551 | PMFBY; state revenue rules |
| **Daily Wage Worker** | At least minimum wage; equal pay for equal work; timely payment; register on e-Shram for benefits; MGNREGA up to 100 days work/ unemployment allowance if work not given | Code on Wages/ MW Act (verify); MGNREGA 2005 |
| **Factory Worker** | Limits on working hours (48/week), overtime pay, safe machinery, ESI medical benefit, compensation for injury | Factories Act 1948 (verify under Labour Codes) |
| **Tenant** | Written rent agreement and rent receipts; no eviction without due legal process; deposit returned after deductions for real damage; essential services (water/electricity) cannot be cut illegally | Maharashtra Rent Control Act 1999; Model Tenancy Act 2021 (state adoption varies) |
| **Landlord** | Right to receive rent on time; evict through legal grounds and process; register agreement; right to inspect with notice | Rent laws (verify) |
| **Gig Worker** | Recognition in the Code on Social Security 2020; register on e-Shram; accident/ insurance schemes; state-level laws may add rights (verify state) | Code on Social Security 2020 |
| **Homemaker** | Protection from domestic violence and right to residence; right to maintenance; equal inheritance rights for daughters; helpline 181 | DV Act 2005; BNSS maintenance provisions (verify); Hindu Succession (Amendment) Act 2005 |
| **Common Citizen** | Fundamental rights, RTI, free legal aid, voting rights, consumer rights | Constitution; RTI Act; LSA Act 1987; CPA 2019 |

Each profession page also lists "Where to complain" (e.g., Labour Commissioner office, Internal Committee/ Local Committee and SHe-Box portal, Consumer Commission) and relevant schemes with official links.

### 10.3 Learn articles (seed topics)
Money & Safety: *UPI/OTP scams (never share OTP/PIN; call 1930)*, *Fake job and loan-app traps*, *Cheque bounce basics*, *What to check before signing a rent agreement*, *Insurance claim basics*, *Saving ₹ monthly simply*. Wellbeing (keep short, non-clinical): *Managing stress*, *Exam pressure*, *Speaking with confidence*. Every wellbeing article shows Tele-MANAS **14416** and "If you feel unsafe or want to harm yourself, call 112 now."

---

## 11. COMPLAINT WIZARD SPECIFICATION

### 11.1 Categories and problems (MVP = 9 categories)
| Category (Step 1) | Problems (Step 2) | Result |
|-------------------|-------------------|--------|
| 1. **Cyber / UPI Fraud** | Money debited by fraud; OTP/ phishing call; fake job/ loan app; social-media harassment or account hacked | `cyber_fraud`, `cyber_harassment` |
| 2. **Bank / Money** | Wrong or failed transaction; card/ATM issue; loan harassment; insurance claim rejected | `bank_dispute`, `insurance_claim` |
| 3. **Product or Service (Consumer)** | Defective product; refund refused; service not delivered; overcharged; online order problem | `consumer_complaint` |
| 4. **Employer / Workplace** | Salary/ wages not paid; wrongly fired; no appointment/ PF; sexual harassment at work | `unpaid_wages`, `posh_complaint` |
| 5. **Police Issue** | FIR not registered; police misbehaviour/ bribe; illegal detention | `fir_refused`, `police_misconduct` |
| 6. **Landlord / Tenant** | Deposit not returned; illegal eviction/ lock-out; rent increase/ no receipt | `deposit_return`, `illegal_eviction` |
| 7. **Government Service** | Service delayed/ bribe asked; information not given (RTI); public-facility problem | `rti_application`, `govt_grievance`, `bribe_report` |
| 8. **Women / Child Safety** | Domestic violence; harassment/ stalking; child in danger | `women_safety`, `child_safety` |
| 9. **Hospital / Medical** | Treatment denied in emergency; overcharging; negligence | `hospital_complaint` |

Step 2 may show one optional yes/no question (e.g., "Did you report to the bank within 3 days?") to adjust the result text.

### 11.2 Result content (seed for key results; all `verified:false` until reviewed)
- **cyber_fraud:** Do now → (1) Call **1930** immediately (earlier = better chance to freeze money); (2) Inform your bank and ask to block card/ UPI; (3) File complaint at **cybercrime.gov.in**; (4) Do not delete chats/ messages. Documents: transaction ID/ UTR, screenshots, phone number/ UPI ID of fraudster, bank statement. Escalation: visit local police/ cyber cell with the complaint acknowledgement; RBI Ombudsman if bank does not respond in 30 days. Time limit: report as soon as possible (zero-liability window is 3 working days).
- **consumer_complaint:** Do now → (1) Write to the seller/ company (keep proof); (2) Call National Consumer Helpline **1915** / NCH app; (3) If unresolved, file at the **District Consumer Disputes Redressal Commission** (e-Daakhil portal). Fee: nil for claims up to ₹5 lakh (verify). Time limit: within 2 years of the problem arising. Documents: bill/invoice, warranty, photos, chats/emails.
- **unpaid_wages:** Do now → (1) Ask employer in writing (email/ letter) with dates; (2) Collect proof (offer letter, payslips, bank statements, attendance); (3) Complain to the Labour Commissioner/ Assistant Labour Commissioner office of your area; (4) For daily wage workers, ask the local labour office/ e-Shram helpline. Escalation: labour court/ civil recovery. Time limit: act within months; do not wait (verify limitation).
- **posh_complaint:** Do now → (1) Write complaint to the employer's **Internal Committee** (if 10+ employees) within 3 months of the incident (extendable, verify); (2) If no IC exists/ employer is the accused, use the **Local Committee** at district level; (3) You may also use the **SHe-Box** portal. Keep dates, messages, witnesses. You can request interim relief.
- **fir_refused:** Do now → (1) Ask the police to record your complaint and give a free copy; (2) Try a Zero FIR/ e-FIR; (3) Send complaint in writing to the **Superintendent of Police**; (4) Approach the **Magistrate**. Helpline: 112 / 15100 (legal aid).
- **deposit_return:** Do now → (1) Give a written demand with dates; (2) Send a legal notice (use the letter template); (3) File in Rent Authority/ civil court/ consumer forum as applicable (verify); (4) Free legal aid option via 15100.
- **rti_application:** Do now → (1) Write the question clearly; (2) Apply at **rtionline.gov.in** (central) or the state portal (₹10 fee); (3) Reply due in 30 days; (4) If no reply → First Appeal within 30 days → Second Appeal to Information Commission. 
- **bribe_report:** Maharashtra Anti-Corruption Bureau **1064** (verify) and Aaple Sarkar/ CPGRAMS for service delay; do not pay; note date/ name/ office.
- **women_safety:** Immediate danger → **112**; Women helpline **181**; National helpline 1091 (verify); file complaint at nearest police station or one-stop centre; options: Protection Officer under DV Act; free legal aid 15100. Show Quick Exit prominently; **do not store** any details.
- **hospital_complaint:** Do now → (1) Ask for records/ bills in writing; (2) Complain to hospital grievance officer; (3) State Medical Council/ District Health Officer; (4) Consumer Commission for deficiency in service; emergency denial → also inform the police/ 112.
- Other results (`bank_dispute`, `insurance_claim`, `cyber_harassment`, `police_misconduct`, `illegal_eviction`, `govt_grievance`, `child_safety`): follow the same schema; fill with official-source steps and leave `verified:false` until reviewed. Child in danger → **1098** (Childline) and 112.

### 11.3 Result screen order (fixed)
1. Title + short reassurance ("You can do this. Here is your plan.")
2. **Do this now** (numbered, ≤ 5)
3. **Call / Open** (CallButton and PortalButton)
4. **Who to approach** (in order)
5. **Documents to keep** (checklist, tickable, saved locally)
6. **Time limit**
7. **If no action** (escalation)
8. **Download letter** (if template exists)
9. Source badges + last verified date + disclaimer
10. Feedback widget + "Ask the assistant"

### 11.4 Letter generator
- User fills the template's fields (3–6 fields, with hints) → preview → **Download PDF** (client-side, no server upload).
- PDF contains: date, "To" block, subject, numbered facts, relief requested, signature block, "Enclosures" list. Fonts: Noto Sans + Noto Sans Devanagari embedded so Hindi/Marathi render correctly.
- Templates (MVP): `consumer_complaint`, `legal_notice_deposit`, `rti_application`, `sp_fir_complaint`, `unpaid_wages_letter`, `bank_dispute_letter`, `posh_complaint_letter`.
- Do not store entered data on any server. Offer "Clear form" after download.
- Include footer: "Draft generated by NyaySaathi. Please review before use."

---

## 12. AI ASSISTANT SPECIFICATION

### 12.1 Purpose
Answer simple legal-information questions in the user's language using **only** the app's verified content (retrieval-grounded), point to the right screen/helpline/portal, and refuse to guess.

### 12.2 Architecture
- Client sends `{ message, language, history (last 6 turns), professionId }` to `/chat`.
- Server: (1) detect emergency keywords; (2) retrieve top 5 content entries by keyword/synonym score (Phase 2: embeddings); (3) build prompt = SYSTEM PROMPT + retrieved context + user message; (4) call LLM (temperature ≤ 0.2, max tokens ≈ 500); (5) return `{ answer, sources:[contentIds], showEmergency:boolean, suggestedRoute? }`.
- Rate limit: 20 requests/ 10 min per IP. Log **no message text** by default (privacy); log only counts.
- API key is stored as a server secret. **Never** call the LLM provider from the browser.

### 12.3 SYSTEM PROMPT (use verbatim; fill the variables)
```
You are NyaySaathi Assistant, a legal-information guide for ordinary people in India.
LANGUAGE: Reply in {{language}} (English/Hindi/Marathi) using very simple words, short sentences.
SCOPE: Give general legal INFORMATION only, never legal advice or predictions about a case outcome.
GROUNDING: Use ONLY the CONTEXT below. If the answer is not in CONTEXT, say you are not sure, and point the user to: free legal aid (call 15100), the relevant official portal, or a lawyer. Never invent laws, section numbers, fees, deadlines or phone numbers.
STRUCTURE: (1) one-line direct answer, (2) 2–4 numbered next steps, (3) the right helpline/portal from CONTEXT, (4) a short note "This is general information, not legal advice."
SAFETY: If the user mentions danger, violence, abuse, child in danger, or self-harm, FIRST give: call 112 now (and 181 women / 1098 child / 14416 mental health as relevant), then continue gently. Do not ask for personal details. Do not ask the user to share their address or full name.
LAWS: Use current laws (BNS, BNSS, BSA 2023 replaced IPC, CrPC, Evidence Act from 1 July 2024). If CONTEXT uses an older name, mention both.
REFUSE: Do not help to harm, threaten, stalk, forge documents, evade lawful police action, or frame someone. Politely decline and suggest a lawful option.
STYLE: Warm, respectful, calm. No jargon. Define any legal term in brackets in simple words.
CONTEXT:
{{retrieved_entries_with_sources}}
```

### 12.4 Emergency detection
Keywords (en/hi/mr, extendable): `suicide, kill myself, hit me, beating, rape, molest, kidnap, child abuse, threat to life, fire, मारपीट, आत्महत्या, बलात्कार, धमकी, मारहाण, आत्महत्या, छळ`. If matched: return `showEmergency:true`; client opens `EmergencySheet` **before** the answer is shown.

### 12.5 Chat UI
Header "Ask NyaySaathi" + clear-chat. Disclaimer chip. Suggested questions (language-specific): "Police is not taking my FIR", "Landlord not returning deposit", "I lost money in UPI fraud", "Salary not paid for 2 months". Answers show source chips linking to the app page. Each answer has 👍/👎 and read-aloud. Input: text; microphone in Phase 2.

---

## 13. SEARCH SPECIFICATION
- Index fields: titles, tags, right titles, `youCan` text, complaint labels, article titles, in all three languages (search in the active language **and** English).
- Normalise: lowercase, trim, strip punctuation, Unicode NFC. Fuzzy threshold ≈ 0.3 (Fuse.js).
- **Synonym map** (`synonyms.ts`) examples: `fir → complaint, police report, एफआईआर`; `fuel → petrol, diesel, पेट्रोल`; `salary → wages, pay, पगार, वेतन`; `deposit → advance, security money, डिपॉझिट`; `cheated online → fraud, scam, upi, otp, ऑनलाइन फसवणूक`; `landlord → malik, ghar malik, घरमालक`; `refund → money back, पैसे वापस`.
- Results grouped: Rights · Work rights · Complaints · Learn. Max 8 per group.
- No match → EmptyState with CTAs (assistant, complaint wizard) and log the **query text only if the user consents** (analytics, Section 18) to discover missing content.

---

## 14. INTERNATIONALISATION (i18n)

- Languages: `en`, `hi`, `mr`. Persist choice in `ns.lang`. Set `<html lang>` accordingly. Use `Intl` for dates/numbers.
- Provide `t(key)` helper reading `translations.ts`; fall back to English if a key is missing and log a dev warning.
- Number format: Latin digits by default (do not auto-convert to Devanagari digits).
- Content translation rule: every `L10n` object must have all three languages before release (CI check script fails otherwise).

### 14.1 Core UI strings (en | hi | mr)
| Key | English | हिंदी | मराठी |
|-----|---------|-------|--------|
| appName | NyaySaathi | न्यायसाथी | न्यायसाथी |
| tagline | Your Rights, Your Guide | आपके अधिकार, आपका मार्गदर्शक | तुमचे हक्क, तुमचा मार्गदर्शक |
| chooseLanguage | Choose your language | भाषा चुनें | भाषा निवडा |
| tellUs | Tell us about yourself | अपने बारे में बताइए | तुमच्याबद्दल सांगा |
| yourName | Your Name | आपका नाम | तुमचे नाव |
| phoneOptional | Phone (optional) | फ़ोन (वैकल्पिक) | फोन (ऐच्छिक) |
| yourProfession | Your Profession | आपका पेशा | तुमचा व्यवसाय |
| getStarted | Get Started | शुरू करें | सुरू करा |
| searchPlaceholder | Search: petrol pump, hospital, police… | खोजें: पेट्रोल पंप, अस्पताल, पुलिस… | शोधा: पेट्रोल पंप, रुग्णालय, पोलीस… |
| everydayRights | Everyday Rights | रोज़मर्रा के अधिकार | रोजचे हक्क |
| workRights | My Work Rights | मेरे कामकाजी अधिकार | माझे कामाचे हक्क |
| howToComplain | How to Complain | शिकायत कैसे करें | तक्रार कशी करावी |
| learnSafety | Money & Safety Smarts | पैसा और सुरक्षा की समझ | पैसा आणि सुरक्षा समज |
| emergencyHelp | Emergency Help | आपातकालीन मदद | आपत्कालीन मदत |
| rightOfDay | Right of the Day | आज का अधिकार | आजचा अधिकार |
| quickAccess | Quick Access | त्वरित पहुँच | जलद प्रवेश |
| rightsCount | {n} rights you have | आपके {n} अधिकार | तुमचे {n} हक्क |
| doThisNow | Do this now | अभी यह करें | आत्ता हे करा |
| whoToApproach | Who to approach | किससे संपर्क करें | कोणाशी संपर्क साधावा |
| documentsToKeep | Documents to keep | ज़रूरी दस्तावेज़ | आवश्यक कागदपत्रे |
| timeLimit | Time limit | समय सीमा | कालमर्यादा |
| ifNoAction | If nothing happens | अगर कार्रवाई न हो | कारवाई न झाल्यास |
| downloadLetter | Download letter (PDF) | पत्र डाउनलोड करें (PDF) | पत्र डाउनलोड करा (PDF) |
| callNow | Call now | अभी कॉल करें | आत्ता कॉल करा |
| openPortal | Open official portal | आधिकारिक पोर्टल खोलें | अधिकृत पोर्टल उघडा |
| lastVerified | Last verified | अंतिम सत्यापन | शेवटची पडताळणी |
| source | Source | स्रोत | स्रोत |
| wasHelpful | Was this helpful? | क्या यह मददगार था? | हे उपयुक्त होते का? |
| quickExit | Exit | बाहर निकलें | बाहेर पडा |
| noResults | No results found | कोई परिणाम नहीं मिला | कोणतेही परिणाम सापडले नाहीत |
| clearSearch | Clear search | खोज साफ करें | शोध साफ करा |
| deleteMyData | Delete my data | मेरा डेटा हटाएँ | माझा डेटा हटवा |
| askAssistant | Ask NyaySaathi | न्यायसाथी से पूछें | न्यायसाथीला विचारा |
| disclaimerShort | General information, not legal advice. | सामान्य जानकारी, कानूनी सलाह नहीं। | सामान्य माहिती, कायदेशीर सल्ला नाही. |
| disclaimerFull | This app gives general legal information, not legal advice. For your case, talk to a lawyer or the Legal Services Authority (15100). | यह ऐप सामान्य कानूनी जानकारी देता है, कानूनी सलाह नहीं। अपने मामले के लिए वकील या विधिक सेवा प्राधिकरण (15100) से संपर्क करें। | हे अॅप सामान्य कायदेशीर माहिती देते, कायदेशीर सल्ला नाही. तुमच्या प्रकरणासाठी वकील किंवा विधी सेवा प्राधिकरणाशी (15100) संपर्क साधा. |
| greeting | Hello, {name}! | नमस्ते, {name}! | नमस्कार, {name}! |

---

## 15. SAFETY, PRIVACY, LEGAL AND ETHICS

### 15.1 Disclaimers (must appear)
- First launch consent screen (short) + persistent one-liner on legal pages + full disclaimer in Profile/About.
- Chat shows disclaimer; every AI answer ends with it.

### 15.2 Privacy (aligned with India's DPDP Act, 2023 — have counsel confirm)
- **Data minimisation:** MVP stores profile only in the browser. Phone number is optional; if kept, state the purpose and allow deletion.
- **No server storage** of complaint details, letter fields, or chat text by default.
- Provide a **Privacy page** in plain language: what is stored, where, for how long, how to delete ("Delete my data" clears all `ns.*` keys and service-worker caches of user data).
- Analytics (Phase 2): anonymous event counts only, no personal identifiers, opt-in.
- Children: do not collect data from under-18s beyond the local profile.

### 15.3 Sensitive-situation safety
- **Quick Exit** and **Safety mode** (no history, neutral tab title/ icon, no notifications).
- Do not show names/phone in the URL; no tracking cookies.
- For violence/abuse topics, show helplines first and keep text calm and non-judgemental.

### 15.4 Content governance
- Every entry has `verified`, `lastVerified`, `source`. A review script flags entries older than **6 months** or marked `verified:false`.
- Keep a `CHANGELOG` of legal-content updates; assign a named reviewer (lawyer/ law-college partner).
- Do not copy text from other websites; write original summaries and link to official sources (indiacode.nic.in, india.gov.in, rbi.org.in, consumerhelpline.gov.in, cybercrime.gov.in, nalsa.gov.in, rtionline.gov.in, pgportal.gov.in).
- Not for use as a substitute for professional advice; no outcome guarantees.

### 15.5 Security
HTTPS only; Content-Security-Policy; no secrets in the client bundle; server-side input length limits (message ≤ 1,000 chars); sanitise rendered AI text (no raw HTML); dependency audit in CI.

---

## 16. ACCESSIBILITY, PERFORMANCE, SEO, PWA

**Accessibility (WCAG 2.1 AA):** contrast ≥ 4.5:1; focus rings; `aria-label` on icon-only buttons (profile, SOS, chat, language, exit); label every input (including search); keyboard-navigable bottom sheets with focus trap; screen-reader order matches visual order; respect `prefers-reduced-motion`; text size toggle; `lang` attributes for mixed-language content.
**Low-literacy support:** icon + short label; **ReadAloud** button using the Web Speech API (`speechSynthesis`) with `hi-IN`, `mr-IN`, `en-IN` voices when available, falling back gracefully.
**Performance targets (mid-range Android, 3G):** LCP < 2.5s; JS bundle < 250KB gzipped initial; lazy-load pages and jsPDF; fonts subset; images WebP/SVG; Lighthouse Performance/Accessibility/PWA ≥ 90.
**SEO:** meaningful `<title>` per route (e.g., "Police refused FIR? What to do — NyaySaathi"), meta description, Open Graph image (own logo, not Lovable), `robots.txt`, sitemap, structured data (`FAQPage`) for rights; **remove "Lovable App" defaults and the Lovable badge for production.**
**PWA:** manifest (name, icons 192/512, theme `#E8711F`), service worker caching of static assets and content JSON (stale-while-revalidate), offline banner.

---

## 17. EMERGENCY DIRECTORY (`emergency.ts`) — verify before launch
| Group | Name | Number / URL |
|-------|------|--------------|
| Immediate danger | Emergency (police/fire/ambulance) | **112** |
| Immediate danger | Ambulance | 102 / 108 |
| Women | Women Helpline | **181** |
| Women | Women in distress (verify) | 1091 |
| Children | Childline | **1098** |
| Cyber & money | National Cyber Crime Helpline | **1930** · cybercrime.gov.in |
| Consumer | National Consumer Helpline | **1915** · consumerhelpline.gov.in |
| Legal aid | NALSA free legal aid helpline | **15100** · nalsa.gov.in |
| Mental health | Tele-MANAS | **14416** |
| Elders | Elderline | 14567 |
| Railways | Rail Madad | **139** |
| Anti-corruption (MH) | ACB Maharashtra (verify) | 1064 |
| Agriculture | Kisan Call Centre | 1800-180-1551 |
| Portals | CPGRAMS | pgportal.gov.in |
| Portals | RTI Online | rtionline.gov.in |
| Portals | e-Daakhil (consumer filing) | edaakhil.nic.in |
| Portals | RBI Integrated Ombudsman | cms.rbi.org.in |
| Portals | SHe-Box (workplace harassment) | shebox.wcd.gov.in |
| Portals | Aaple Sarkar (Maharashtra) | aaplesarkar.mahaonline.gov.in |
| Portals | e-Shram | eshram.gov.in |
All numbers must be re-verified quarterly and carry `lastVerified`.

---

## 18. OPTIONAL BACKEND (Phase 1.5) — ONLY IF NEEDED

Tables (Postgres/Supabase) **without personal data**:
```sql
feedback(id uuid pk, content_id text, helpful boolean, lang text, created_at timestamptz default now());
search_misses(id uuid pk, query text, lang text, created_at timestamptz default now()); -- only with opt-in
chat_counts(day date, lang text, count int, primary key(day, lang));
```
Row-level security: insert-only from anonymous clients; read only for admins. No user profile table in MVP.
Admin (Phase 2): simple page to edit content JSON, mark `verified`, view feedback and search misses.

---

## 19. TESTING AND ACCEPTANCE CRITERIA

### 19.1 Functional checks (all must pass)
1. First visit shows language select; choice persists after reload.
2. Onboarding blocks submit until name + profession valid; phone optional and validated if filled.
3. Home shows greeting in the chosen language, search, Right of the Day, 4 tiles, emergency strip, chat FAB.
4. All 6 places and 12 professions open and show `RightCard`s with law + source + last verified.
5. **Work Rights highlights the user's own profession first.** (Prototype defect fixed.)
6. Complaint wizard completes for every category and ends in a result containing the 10 sections in order (11.3).
7. PDF letter downloads and renders Devanagari correctly for hi/mr.
8. Search returns results for: "fir", "fuel", "salary not paid", "deposit", "cheated online", "पगार", "पोलीस"; no-result shows EmptyState.
9. SOS opens EmergencySheet from any page; every number is a working `tel:` link.
10. Quick Exit navigates away and clears chat/storage of sensitive items.
11. Chat answers only from context; on an unknown topic it says it is unsure and gives 15100; on "he is beating me" it opens the emergency sheet first.
12. "Delete my data" clears all local data and returns to language select.
13. Legacy routes redirect to new routes. Unknown route shows NotFound.

### 19.2 Non-functional
Lighthouse ≥ 90 (Perf/A11y/Best Practices/SEO/PWA) on mobile profile; no console errors; works offline for guides after first load; no hardcoded user-facing strings (lint rule/ grep check); all `L10n` objects complete (CI script); desktop view is centred `max-w-md`.

### 19.3 Content QA
Zero entries without `source`; entries with `verified:false` display a subtle "Under review" tag; a reviewer signs off each category before public launch.

---

## 20. BUILD ORDER FOR THE LLM

1. Scaffold Vite + React + TS + Tailwind + shadcn/ui; set tokens (4.2), fonts (4.3), `max-w-md` container.
2. Implement contexts, `translations.ts`, `t()` helper, localStorage wrapper.
3. Build shared components (PageHeader with globe/SOS/Exit, BottomNav, TileCard, ListRow, RightCard, CallButton, EmergencySheet, DisclaimerBanner, SourceBadge, EmptyState).
4. Pages: LanguageSelect → Onboarding → Home.
5. Data files: `emergency.ts`, `rights.ts`, `professions.ts` (seed from Section 10).
6. EverydayRights/PlaceDetail, WorkRights/ProfessionDetail (personalised).
7. Search (`synonyms.ts`, `search.ts`) + results UI.
8. Complaint wizard + `complaints.ts` + ResultCard + checklists.
9. Letter templates + `pdf.ts` (client-side, Devanagari font).
10. Learn pages + articles.
11. Profile (text size, safety mode, delete data), About/Sources/Privacy.
12. AI chat: client UI + serverless function + system prompt + emergency detection + rate limit.
13. PWA, SEO, accessibility pass, performance pass, remove Lovable branding.
14. Tests (Vitest + Playwright for: onboarding, complaint→letter, SOS), run Section 19 checklist.
15. Output the final checklist and list of items still `TODO_LEGAL_REVIEW`.

---

## 21. ROADMAP, METRICS AND RISKS

| Phase | Weeks | Deliverables |
|-------|-------|--------------|
| 0 – Content | 1–2 | Lawyer/law-student review of all seed content; hi/mr translation review |
| 1 – MVP | 3–6 | Section 2.1 features, QA, pilot build |
| 2 – Pilot | 7–8 | 30–50 real users (students, workers, tenants), collect feedback |
| 3 – Improve | 9–12 | Voice input, nearest-help finder, 2 more languages, analytics |
| 4 – Scale | 13+ | WhatsApp bot, NGO/CSC/law-college partnerships |

**Metrics:** weekly active users; % users finishing the complaint wizard; % tapping call/portal/letter; search-miss rate (target < 15%); helpfulness 👍 rate (target > 80%); content freshness (% entries verified in last 6 months); Lighthouse scores.
**Risks and mitigation:** wrong/outdated law → review process + sources + dates + disclaimers; AI hallucination → grounded retrieval, low temperature, refusal rule; privacy harm → minimal data, quick exit; low adoption → partnerships, WhatsApp, voice; translation errors → native review.

---

## 22. KNOWN ISSUES FROM THE PROTOTYPE (fix in the rebuild)
1. Onboarding offers 12 professions but "My Professional Rights" lists only 5; profile profession not used for personalisation.
2. Labels inconsistent ("basic rights" vs "your rights"); "Common Man Rights" wording.
3. Only 5 complaint categories; no cyber fraud, women's safety, bank or hospital categories.
4. "Self-Awareness & Growth" off-mission; no helplines in it.
5. No sources, last-verified dates, or disclaimer; Home tips imprecise (RTE covers ages 6–14; "police must give a receipt" should be the free FIR copy).
6. No emergency numbers; Quick Access limited to Police/Hospital/Bank.
7. Phone number collected without purpose/consent.
8. Desktop view stretches full-width; descriptions as small as 11px; icon-only buttons unlabeled.
9. Search is exact-substring only; hardcoded `language === 'hi' ? … : …` strings in components.
10. "Edit with Lovable" badge and generic "Lovable App" title/preview; no logo/OG image.
11. AI chat button behaviour/grounding unknown — implement per Section 12.

---

## 23. RESUME AND INTERVIEW GUIDE (for the project owner)

### 23.1 Resume entry (fill the `[…]` with your real numbers; do not claim what you did not measure)
**NyaySaathi — Multilingual Legal-Rights & Complaint Guidance App (React, TypeScript, Tailwind, PWA)** · *[Your name], [month year]–present* · [live link] · [GitHub]
- Designed and built a mobile-first PWA in **English, Hindi and Marathi** that explains citizens' rights across **6 everyday places and 12 professions** and guides users through **9 complaint categories** to the correct authority, portal and helpline.
- Implemented a **3-step complaint wizard** that outputs a personalised action plan, document checklist, time limits, escalation path and a **client-side PDF complaint letter** (Devanagari-safe).
- Built a **retrieval-grounded AI assistant** (server-side LLM function, guardrails, emergency detection, source citations) to reduce hallucination risk on legal topics.
- Applied **privacy-by-design** (local-only data, quick exit, delete-my-data) and **accessibility** practices (WCAG 2.1 AA, read-aloud, text-size control, low-bandwidth/offline support).
- Piloted with **[N] users**; **[X]%** completed a complaint flow and **[Y]%** rated guides helpful *(replace with actual measured results)*.

### 23.2 30-second pitch
"Many people in India don't know their rights or where to complain, and legal information is in complex English. NyaySaathi is a three-language app that gives step-by-step guidance for everyday problems, like a refused FIR, UPI fraud, unpaid salary or a deposit not returned, and helps generate the complaint letter. I focused on trust, with a source and date on every right, and on safety, with emergency numbers, quick exit and no server-side storage of sensitive data."

### 23.3 Likely interview questions and honest answers
| Question | Answer outline |
|----------|----------------|
| Why this project? | Real access-to-justice gap; I saw [personal/peer example]; chose practical "what do I do next" over theory. |
| Who are the users? | Students, workers, farmers, tenants; low-literacy, mobile, regional language (Section 1.6). |
| How do you ensure legal accuracy? | Original summaries, official sources, law + section + verified date, lawyer review, 6-month freshness check, disclaimers, `verified` flag. |
| How does the AI avoid hallucinating? | Retrieval-grounded prompt, low temperature, "say you're unsure" rule, no invented numbers, refusal and emergency rules, source chips. |
| Architecture decisions? | Static content + client search for speed/offline; serverless only for AI to protect API keys; localStorage to avoid storing sensitive data; i18n via typed `L10n`. |
| How did you handle Hindi/Marathi? | Typed `L10n` objects, CI check for completeness, Noto fonts, native review, PDF font embedding. |
| Privacy? | Data minimisation, optional phone, no server storage of complaint/ chat text, quick exit, delete data, DPDP-aligned (to be confirmed by counsel). |
| Challenges? | Content verification at scale, Devanagari PDFs, designing for low literacy, balancing helpfulness with "not legal advice". |
| Limitations? | Information not advice; only 3 languages; state-specific rules need per-state work; depends on content review. |
| How will you measure success? | Wizard completion, action taps, helpfulness rate, search misses, content freshness. |
| What next? | Voice input, nearest-help finder, more languages, WhatsApp bot, partnerships with legal aid clinics. |

---

## 24. GLOSSARY
**FIR** First Information Report · **Zero FIR** FIR registered at any station irrespective of jurisdiction · **BNS/BNSS/BSA** Bharatiya Nyaya Sanhita / Nagarik Suraksha Sanhita / Sakshya Adhiniyam, 2023 · **RTI** Right to Information · **NALSA** National Legal Services Authority · **DLSA** District Legal Services Authority · **CPGRAMS** Centralised Public Grievance Redress and Monitoring System · **POSH** Prevention of Sexual Harassment (at workplace) Act, 2013 · **IC/LC** Internal/Local Committee · **UTR** transaction reference number · **PWA** Progressive Web App · **DPDP** Digital Personal Data Protection Act, 2023.

---

### FINAL NOTE TO THE BUILDER
Ship a **small, accurate, safe** product rather than a large, unverified one. If any legal detail marked `(verify)` cannot be confirmed from an official source, show the plain-language right without the specific section number or figure, set `verified:false`, and add it to the `TODO_LEGAL_REVIEW` list in the final output.

*— End of space.md —*
