# AUXRA — Digital Agency Website

Official production web application for **AUXRA** — Digital Growth & Intelligent Automation.

---

## ⚡ Tech Stack

- **Frontend:** React 18, TypeScript 5.6, Vite 5.4
- **Styling:** Tailwind CSS 3.4, PostCSS, Custom Neo-Brutalist & Acid Design System
- **Motion & Interaction:** Framer Motion 14, GSAP 3.12, ScrollTrigger, Lucide Icons
- **Backend & APIs:**
  - **Vercel Serverless Functions:** `/api/contact.js`, `/api/health.js` (for zero-config cloud deployment)
  - **Standalone Node/Express Server:** `/server/index.js` (for self-hosted / Docker / VPS deployments)
- **Email Delivery:** Direct server-side SMTP using Google Gmail SMTP (`smtp.gmail.com:587` with strict TLS)
- **Validation & Security:** Zod schema validation, HTML entity sanitization, anti-CRLF header injection prevention, IP rate limiting, and honeypot spam protection

---

## 📁 Project Structure

```
├── api/                    # Vercel Serverless Functions
│   ├── contact.js          # Contact & inquiry form handler (rate-limited, sanitized)
│   └── health.js           # Serverless health-check endpoint
├── public/                 # Static assets, favicon, SVGs
├── server/                 # Standalone Express backend (alternative to serverless)
│   ├── index.js            # Express application with security middleware
│   ├── package.json        # Server dependencies
│   └── .env.example        # Server environment template
├── src/                    # Frontend source code
│   ├── animations/         # GSAP & ScrollTrigger animation controllers
│   ├── components/         # React components (Header, Hero, Sections, Nav, Cursor)
│   ├── styles/             # Global CSS, typography, animation keyframes
│   ├── utils/              # Smooth scroll, intersection reveals, helper utilities
│   ├── App.tsx             # Root application orchestrator
│   └── main.tsx            # React application entry point
├── .env.example            # Root environment variable documentation template
├── index.html              # HTML entry point with security metadata
├── package.json            # Frontend package manifest & scripts
├── package-lock.json       # Exact locked dependency tree
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── vercel.json             # Vercel routing, rewrites & security headers
└── vite.config.ts          # Vite build config with Rollup chunk splitting
```

---

## 🚀 Getting Started Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `server/.env` if running the local Express server:
```bash
cp .env.example server/.env
```
Populate `server/.env` with your Gmail credentials (using a Google App Password) and designated notification email.

### 3. Start Development Server
```bash
npm run dev
```
The website will be available at `http://localhost:5173`.

---

## 🏗️ Production Build

To test and compile the production bundle:
```bash
npm run build
```
The optimized assets will be generated in `dist/`.

---

## 🌐 Deploying on Vercel

1. Import this repository into **Vercel**.
2. Vercel automatically detects the **Vite** framework and utilizes `vercel.json` for routing.
3. In **Project Settings** -> **Environment Variables**, add the following production variables:
   - `SMTP_HOST`: `smtp.gmail.com`
   - `SMTP_PORT`: `587`
   - `SMTP_SECURE`: `false`
   - `SMTP_USER`: `your-gmail@gmail.com`
   - `SMTP_PASS`: `your-16-character-google-app-password`
   - `CONTACT_EMAIL`: `aryanraikwar312005@gmail.com`
   - `SMTP_FROM`: `auxra <noreply@auxra.agency>`
4. Deploy! Inquiries submitted through the contact form will automatically dispatch to your notification inbox.

---

## 🛡️ Security Audit
A full-scale DevSecOps and application security audit was performed. Review [`AUXRA_PRODUCTION_SECURITY_AUDIT.md`](./AUXRA_PRODUCTION_SECURITY_AUDIT.md) for full compliance details.

---

## 📄 License
© 2026 AUXRA. All rights reserved.
