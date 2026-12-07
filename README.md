# Smart Park — Intelligent Parking Management Platform

A modern, standalone Next.js web application for parking facility operations—featuring an executive landing experience and a full interactive **Operations Console** with zero database or backend setup required.

## Features

- **Operations Overview** — Live KPI summary cards, 7-day revenue trend chart, global facility/plate search, and interactive alert notifications.
- **Parking Facilities** — Add new parking garages/lots (`Add Facility`) and adjust live bay occupancy (`+` / `-`).
- **Vehicle Entry & Exit Log** — Filter by license plate or facility, simulate ANPR gate entries (`Log Entry`), and mark vehicles as exited (`Mark Exited`).
- **Payment Orders** — Transaction ledger with one-click **Export CSV** download.
- **Billing Rules** — Create custom hourly, subscription, discount, and flat-rate tariff rules (`Add Rule`) and toggle `Active` / `Paused` status.
- **Device Control** — Register gate controllers, LPR cameras, ground sensors, and EV chargers (`Register Device`), send `Open Gate` / `Close Gate` commands, and toggle `Online` / `Offline` state.
- **Users & Roles** — Invite team members (`Admin`, `Operations`, `Finance`) and manage active/suspended status.
- **Reports & Analytics** — Period selector (`This Month`, `Last Month`, `Last Quarter`) with dynamic KPI metrics, trend bars, and CSV report export.
- **Light & Dark Theme** — Crisp Cobalt Blue & Slate UI with instant theme switching.

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons

## Getting Started

```bash
git clone https://github.com/Parthibanmuthukumar/Parking-System.git
cd Parking-System
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server at `http://localhost:3000` |
| `npm run build` | Build production bundle |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint checks |
