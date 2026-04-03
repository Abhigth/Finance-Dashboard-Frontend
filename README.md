# Finance Dashboard SPA

A stunning, production-ready Finance Dashboard single-page application built with React, Vite, and Tailwind CSS.
This dashboard features a refined visual aesthetics showcasing dark mode components, dynamic charts, and detailed data grids.

## Features

- **Pristine Design Aesthetics**: Dark mode optimized, with deep grays (`#1C1C1E`) and neon green accents (`#4ADE80`).
- **Interactive Data Visualizations**: Real-time animated charts using `Recharts` and numbers animating on mount.
- **Transactions Management**: Includes filtering, pagination, and multi-select.
- **Export to CSV**: Easily export filtered transaction views.
- **Role-Based Views**: Toggle between Admin (full CRUD interface) and Viewer (read-only mode) directly from the Topbar.
- **Smooth Page Transitions**: Handled natively utilizing `Framer Motion`.

## Tech Stack

- **React 18 & Vite**: Fast modular build architecture.
- **Tailwind CSS v4**: CSS utility variables for semantic color routing.
- **Zustand**: Fast state persistence layer handling mocked APIs and role data.
- **Recharts & Lucide React**: Visually stunning dashboard assets.
- **Framer Motion**: Graceful transitions mimicking an iOS-like experience.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Design System

The application relies heavily on `src/index.css` to route Tailwind's theme capabilities to explicit CSS tokens. You can easily toggle out `--bg-root` or `--accent-green` directly within `:root` if white-labeling is needed.
