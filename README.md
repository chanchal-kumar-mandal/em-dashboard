# EM Pulse — Engineering Manager Dashboard

A clean, modern, executive-focused **Engineering Manager Dashboard** built to visualize sprint delivery, DORA metrics, blockers, roadmap progress, team health, security posture, cloud cost, and AI weekly summaries—all in one dark-slate interface.

Built as a fast, zero-database frontend using **mock data** so it runs locally in seconds and deploys seamlessly to **GitHub Pages**.

---

## Demo

https://github.com/user-attachments/assets/3374767c-61fa-4775-b8f2-493184254ca8

## Features & Pages

The dashboard is organized into **6 modular pages** accessible via the sidebar, with global **Team** and **Repository** filters:

1. **Overview**
   - AI Weekly Executive Summary banner
   - Tier-1 KPI cards: Sprint Progress & Spillover, Active Blockers, Production Health (CFR & MTTR), PRs Waiting for Review
   - Planned vs. Completed bar chart (last 6 sprints)
   - Quarterly Roadmap progress bars

2. **Delivery & DORA**
   - Lead Time for Changes, Release Frequency, Change Failure Rate (CFR), and MTTR cards
   - Lead Time trend chart (weekly) & Sprint Spillover area chart
   - Pull Request Review Queue table with status badges and age tracking

3. **Blockers & Roadmap**
   - Filterable Active Blockers & Escalations list with severity badges and days open
   - Quarterly Roadmap initiative cards with progress tracking and target dates

4. **Team & Health**
   - Average Capacity Utilization, Team Health Score, and Tech Debt Ratio
   - Team-by-team breakdown table (headcount, allocation, health, tech debt)

5. **Security & Cost**
   - Open Security Vulnerabilities summary (Critical / High)
   - Monthly Cloud Spend total and visual cost breakdown by team

6. **AI Weekly Report**
   - Structured executive brief highlighting sprint performance, what went well, and prioritized action items for next week

---

## Tech Stack

- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Data Layer:** Typed local mock fixtures (`src/data/mockMetrics.ts`) — easily swappable with GitHub/Jira APIs or a backend later

---

## Project Structure

```text
em-dashboard/
├── public/
├── src/
│   ├── components/
│   │   └── Sidebar.tsx          # Navigation sidebar & tab config
│   ├── data/
│   │   └── mockMetrics.ts       # Typed mock data for all 23 EM metrics
│   ├── pages/
│   │   ├── OverviewPage.tsx
│   │   ├── DeliveryPage.tsx
│   │   ├── BlockersPage.tsx
│   │   ├── HealthPage.tsx
│   │   ├── SecurityCostPage.tsx
│   │   └── AiSummaryPage.tsx
│   ├── App.tsx                  # Layout, global filters & page switcher
│   ├── index.css                # Tailwind v4 entry & base theme
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts               # Configured with base: './' for static hosting