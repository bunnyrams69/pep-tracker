# Prep Tracker

**Prep Tracker** is a premium, single-page web dashboard designed specifically for Computer Science & Engineering students (graduating April 2028) dual-tracking their preparation for MAANG DSA roles and AI/automation engineering positions.

The application operates entirely on the client-side, requiring no login or backend database. All user data, checkboxes, notes, and log histories are persisted locally in the browser's `localStorage` so they survive refreshes and browser restarts. Backup and data mobility are supported through instant JSON exports and imports.

## 🚀 Key Features

1. **Dashboard Overview**:
   - Dynamic countdown to graduation (April 2028) and phase deadlines.
   - Weighted overall completion calculation: `(DSA LeetCode % × 0.3) + (CS Topics % × 0.3) + (Roadmap Phases % × 0.4)`.
   - Daily study streak tracker with check-in validation.
   - Current week hour tracking (DSA, Project, Freelance) compared against targets.

2. **Phase Tracker**:
   - 4 sequential roadmap phases mapping out python foundation, core DSA, LLMs/transformers, system design, portfolio projects, and off-campus applications.
   - Fully editable checklists (add, edit, delete tasks).
   - Milestone phases automatically mark as complete once all checkable tasks are cleared.

3. **Core CS & AI Topics**:
   - 10 structured CS, SQL, Git, React, LLM/AI, and System Design domains.
   - Individual subtopics checklists with per-topic progress bars and overall completion tracking.
   - Reference resources list where you can click, add, edit, or delete external tutorials and learning portals.

4. **LeetCode Solver Log**:
   - Logger form capturing problem title, difficulty (Easy, Medium, Hard), topic tags, dates, and solutions links.
   - Running solved totals by difficulty comparing against an adjustable target goal (300-500).
   - Custom SVG line chart plotting cumulative solved history and SVG bar stats showing domain breakdown.
   - Full support to edit and delete logged problem entries.

5. **Weekly Time Logger**:
   - Weekly time manager logging hours across DSA (8-10h target), AI coding depth (5-6h target), and professional freelance projects.
   - Beautiful custom stacked bar chart plotting logged progress over the last 6 weeks.
   - Full support to edit and delete logged weekly entries.

6. **Resume Optimizer**:
   - Checklist covering repository links, quantitative metric inclusions, and objective statements.
   - Expandable implementation notebook fields for brainstorming and details.
   - Portfolio tracker pre-seeded with custom client projects (Personalized outreach pipelines, Kannada TTS system, local business RAG bots) allowing user management.

7. **Internship & Application Funnel**:
   - Status tracking table filterable by status (Wishlist, Applied, OA, Interview, Offer, Rejected) and industry category.
   - Pre-seeded with 17 top tech targets in India (Google DeepMind, Microsoft, AWS, EinNel, EinNel Technologies, Datamatics, etc.).
   - Full CRUD support (Add, Edit inline, Delete).

---

## 🛠️ Technical Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Persistence**: Browser `localStorage` (Offline-First)

---

## 💻 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your system.

### Steps to Run
1. Open your terminal in the project root directory.
2. Install the node packages:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173/`.

### Building for Production
To build a highly optimized production bundle:
```bash
npm run build
```
The static build assets will be generated in the `dist/` directory, ready to be deployed to static hosting solutions (GitHub Pages, Vercel, Netlify, etc.).
