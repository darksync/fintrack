# FinTrack 💰

> Personal finance tracker with smart AI analysis — built as a freelance portfolio project.

**Live demo:** https://fintrack-333b8.web.app

![FinTrack Dashboard](docs/screenshot.jpg)

---

## Features

- **Google Authentication** — secure login with Firebase Auth
- **Multi-currency support** — BRL, USD, EUR and ARS, each transaction stores its own currency
- **Monthly dashboard** — income, expenses and balance cards with month navigation
- **Smart AI analysis** — rule-based insights comparing current vs previous month spending
- **Custom categories** — create, edit and delete categories with custom colors
- **Monthly goals** — set spending limits per category with progress bars
- **Donut chart** — expenses breakdown by category using Recharts
- **Evolution chart** — 6-month income vs expenses area chart
- **Edit & delete** transactions
- **Deals panel** — curated Brazilian store deals
- **Real-time updates** — Firestore `onSnapshot` listeners

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite 8 |
| Styling | Inline styles (dark theme) |
| Charts | Recharts |
| Auth | Firebase Authentication (Google) |
| Database | Cloud Firestore (real-time) |
| Hosting | Firebase Hosting |
| Language | JavaScript (ES2024) |

## Project Structure

```
src/
├── components/
│   ├── AIInsights.jsx       # Collapsible AI analysis panel
│   ├── CategoryManager.jsx  # Edit/delete categories modal
│   ├── DealsPanel.jsx       # Brazilian deals drawer
│   ├── DonutChart.jsx       # Recharts pie chart by category
│   ├── GoalManager.jsx      # Monthly budget goals modal
│   ├── GoalsProgress.jsx    # Progress bars per category
│   ├── InsightPhrase.jsx    # Quick summary phrase
│   ├── Layout.jsx           # Header with currency pill selector
│   ├── MonthlyChart.jsx     # 6-month evolution area chart
│   ├── MonthNav.jsx         # Month navigation arrows
│   ├── SummaryCards.jsx     # Income / expenses / balance cards
│   ├── TransactionForm.jsx  # Add / edit transaction modal
│   └── TransactionList.jsx  # List with edit & delete
├── hooks/
│   ├── useAuth.js           # Firebase Auth state
│   ├── useCategories.js     # Firestore categories CRUD
│   ├── useGoals.js          # Monthly goals Firestore sync
│   ├── useMonthlyHistory.js # Last 6 months data
│   ├── useTransactions.js   # Firestore transactions CRUD
│   └── useCurrency.js       # Global currency preference
├── pages/
│   └── Dashboard.jsx
└── utils/
    ├── currency.js          # Intl.NumberFormat formatting
    ├── dates.js             # Timezone-safe monthKey helper
    ├── financialInsights.js # Rules-based AI insights engine
    └── summary.js           # Income/expenses/balance calc
```

## Running Locally

```bash
git clone https://github.com/darksync/fintrack.git
cd fintrack
npm install
```

Create a `.env` file based on `.env.example` with your Firebase project credentials, then:

```bash
npm run dev
```

## Security

Firestore rules ensure each authenticated user can only read and write their own data (`users/{uid}/*`). No cross-user data access is possible.

---

Built with React + Firebase · Deployed on Firebase Hosting
