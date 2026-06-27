# 🏃 AQWA — Frontend

> React 19 + TypeScript SPA for managing your gym like a pro. Arabic-first, RTL-ready, and fast.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Internationalization (i18n)](#-internationalization-i18n)
- [Theming](#-theming)
- [Scripts](#-scripts)

---

## 🔍 Overview

This is the frontend for the Gym Management System, AQWA — a single-page application that gives gym admins and staff everything they need to run day-to-day operations. From onboarding new members to tracking body measurements and monitoring expiring subscriptions, it's all here in a clean, responsive interface.

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| **React** | 19 | UI library |
| **TypeScript** | ~6.0 | Type safety |
| **Vite** | ^8.1 | Build tool & dev server |
| **Tailwind CSS** | v4 | Utility-first styling |
| **TanStack Query** | v5 | Server state, caching, refetching |
| **Zustand** | v5 | Client-side state management |
| **React Router** | v7 | Client-side routing |
| **react-i18next** | v17 | Bilingual Arabic/English support |
| **Axios** | ^1.18 | HTTP client |
| **Oxlint** | ^1.69 | Fast linter |

---

## 🏆 Features

### 👥 Member Management
- Add new members (with phone-number-based identification)
- View full member profiles and subscription history
- Browse and search the full member list

### 📋 Subscriptions
- Assign members to subscription plans
- Track active, expiring, and expired subscriptions

### 💰 Plans & Offers
- Manage subscription plan catalog
- Create and manage promotional offers

### 📏 Body Measurements
- Log and track member measurements over time
- History view per member

### 📊 Dashboard
- Snapshot of memberships expiring this week
- Quick "Add Member" action front and center
- At-a-glance gym health indicators

### 👔 Staff Management
- Add and manage gym staff
- Staff phone number tracking

### 🔐 Authentication
- Login flow with JWT-based auth
- Protected routes

---

## 📁 Project Structure

```
src/
├── features/               # Feature-first organization
│   ├── auth/               # Login page
│   ├── dashboard/          # Dashboard page
│   ├── members/            # Members list, member detail, add modal
│   ├── subscriptions/      # Add subscription modal
│   ├── plans/              # Plans management page
│   ├── offers/             # Offers management page
│   ├── measurements/       # Add measurement modal
│   └── staff/              # Staff management page
│
├── shared/                 # Reusable components, hooks, utilities
├── assets/                 # Static assets (images, SVGs)
├── App.tsx                 # Root component + routing
├── main.tsx                # App entry point
└── index.css               # Global styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm or compatible package manager
- Backend API running (see [backend README](../gym-management-backend/README.md))

### Setup

```bash
# 1. Navigate to the frontend directory
cd gym-management-frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

App will be available at `http://localhost:5173`.

Make sure the backend is running and the API base URL is configured (check `src/shared/` for the axios instance setup).

---

## 🌍 Internationalization (i18n)

The app is **Arabic-first** with full English support:

- Default language: **Arabic (ar)**
- RTL layout out of the box — the `dir` attribute on the root element flips automatically
- Switching to English switches the layout to LTR seamlessly
- Powered by `react-i18next` + `i18next-browser-languagedetector`

Translation files live under `src/shared/` (or the relevant locale folder). Add a key, add its translation in both `ar` and `en`, done.

---

## 🎨 Theming

Light and dark mode are supported via **Tailwind CSS `darkMode: 'class'`**:

- Toggle the `dark` class on `<html>` to switch themes
- All components use Tailwind's `dark:` variants
- No extra CSS-in-JS needed

---

## 📜 Scripts

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Type-check + production build
npm run preview   # Preview production build locally
npm run lint      # Run Oxlint
```

---

## 🧩 State Management Strategy

| Concern | Tool |
|---|---|
| Server data (fetch, cache, sync) | TanStack Query |
| Global client state (auth, theme, language) | Zustand |
| Local/ephemeral UI state | React `useState` |

No over-engineering. Each tool does exactly one job. 💪

---

*Clean code, clean UI, clean reps. Let's go. 🏋️*
