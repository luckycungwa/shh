# SASSA Help Hub 🇿🇦

A comprehensive, production-ready Next.js web application providing SASSA (South African Social Security Agency) beneficiaries with accurate information, guidance, and tools. This is an **Independent Resource** with prominent disclaimers throughout.

![SASSA Help Hub](https://img.shields.io/badge/Status-Production%20Ready-green)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue)

## 🌟 Features

### Core Functionality

- **📱 Mobile-First Design** - Optimized for South African mobile users
- **🌍 Multilingual Support** - English, isiZulu, and isiXhosa support in guides
- **🔍 Smart Search** - FAQ and guide search functionality
- **📅 Payment Schedule** - Current 2026 payment dates and countdowns
- **🛡️ Scam Protection Hub** - Education and detection tools
- **🗺️ Office Locator** - Find local SASSA offices
- **👥 Community Support** - Curated help and eligibility tools

### Accessibility & Performance

- **♿ WCAG 2.1 AA Compliant** - Screen reader compatible, keyboard navigation
- **⚡ Next.js SSR/SSG** - Optimized for SEO and fast indexing
- **📱 PWA Ready** - Installable progressive web app
- **⚡ Optimized Assets** - WebP images and efficient code splitting

### Compliance & Legal

- **📋 Legal Pages** - Privacy policy, terms of service, and official disclaimers
- **💰 AdSense Integration** - Compliant monetization with account verification

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone and Install**

```bash
git clone https://github.com/yourusername/sassa-help-hub.git
cd sassa-help-hub
npm install
```

2. **Start Development**

```bash
npm run dev
```

Visit `http://localhost:3000` to see your application running.

## 📁 Project Structure

```
src/
├── app/                  # Next.js App Router (Pages and API)
├── components/           # Reusable UI components
│   ├── Common/          # Shared components (AdSense, AdUnit, etc.)
│   ├── Layout/          # Layout components (Navbar, Footer, AlertBanner)
│   └── ScamAlert/       # Fraud prevention components
├── public/               # Static assets
└── data/                 # JSON data files (Updates, Guides, Payments)
```

## 🚀 Deployment

The site is a standard Next.js app hosted on **HostAfrica hCode**. Netlify and Vercel are no longer used.

- **Build command:** `npm run build`
- **Start command:** `npm start` (Next.js listens on `PORT`, default 3000)
- **Node:** 22
- **Public URL:** the platform hostname, e.g. `https://sassa-help-hub.hcode.site` — **not** `www.` and **not** `:3000`
- **Environment variables:** set `NEXT_PUBLIC_GA_ID` (and any AdSense IDs) in the hCode dashboard.

The app binds to `0.0.0.0`, so hCode's reverse proxy can reach it; HTTPS is terminated by the platform/CDN. The only redirect the app performs is the real custom-domain apex (`sassahelphub.co.za` → `www.sassahelphub.co.za`). Platform hosts and `:3000` are served as-is — see `src/middleware.ts`.

The homepage, payment calendar, and status-check page revalidate every 15 minutes.

## 📄 Legal & Compliance

### Disclaimer

This is an **independent resource** not affiliated with SASSA or the South African Government. Users must verify all information through official SASSA channels:

- **Official Website**: https://www.sassa.gov.za
- **Helpline**: 0800 60 10 11

---

**Built with ❤️ for South African SASSA beneficiaries**
