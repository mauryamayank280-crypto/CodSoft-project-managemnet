# AuraPM — Premium Project Management Tool

A high-fidelity, interactive, and beautifully designed project management tool built with **React**, **Node.js/Express**, and **Sequelize with SQLite** (relational database).

## Features
- **Interactive Dashboard**: Track projects, deliverables, team stats, near-deadline warning grids, and inline status allocations using custom SVG charts.
- **Dynamic Kanban Board**: Move task states smoothly across columns (To Do, In Progress, Under Review, Completed) with quick action controls.
- **Spreadsheet List View**: View, sort, edit, and delete action items inside projects in a clean tabular view.
- **Calendar Timeline (Gantt View)**: Visualize deadlines for the next 14 days chronologically with custom status capsules.
- **Team Collaboration Manager**: List team members, audit individual workloads (total, active, and completed tasks), and register new members with custom avatar colors.
- **SQLite Database**: Out-of-the-box local data persistence with zero configuration using SQLite and Sequelize ORM. Includes fresh, dynamic relative mock data seeded on first run.
- **Responsive Theme**: Modern dark space design with glassmorphic cards, custom scrollbars, collapsible navigation menus, and fluid layout scaling.

---

## Technical Stack
- **Frontend**: React, Vite, Vanilla CSS with CSS custom variables, Lucide React (for icons).
- **Backend**: Node.js, Express, CORS, Dotenv, Sequelize ORM.
- **Database**: SQLite3 (embedded relational database; behaves exactly like PostgreSQL and can be easily toggled to PostgreSQL by modifying the Sequelize connection dialect).

---

## Local Setup & Run Instructions

### 1. Prerequisites
Ensure you have **Node.js** (v18+ recommended) installed.

### 2. Auto-Install Dependencies
From the project root directory, run the automated setup command to install dependencies for the root, backend server, and frontend client:
```bash
npm run setup
```

### 3. Run the Application
Start both the Express backend server (on port 5000) and the React development server (on port 5173 with proxy configuration) concurrently:
```bash
npm run dev
```

Open your browser and navigate to:
**`http://localhost:5173`**

---

## Git Integration (Pushing to GitLab)
Since git is not in the default system PATH, you can run these commands from your Git-enabled terminal to push the codebase to GitLab:

1. **Initialize Git repository**:
   ```bash
   git init
   ```
2. **Create a `.gitignore`** at the project root to exclude dependencies and database logs:
   Create a file named `.gitignore` containing:
   ```text
   node_modules/
   client/node_modules/
   server/node_modules/
   server/database.sqlite
   .env
   dist/
   ```
3. **Commit code**:
   ```bash
   git add .
   git commit -m "feat: initial commit of AuraPM project tool"
   ```
4. **Push to GitLab**:
   ```bash
   git branch -M main
   git remote add origin <your-gitlab-repository-url>
   git push -u origin main
   ```

---

## Hosting & Deployment Guidelines

### 1. Deploying the React Frontend (Netlify or Vercel)
Vite produces static frontend assets that can be hosted on Netlify/Vercel for free:

- **Netlify/Vercel Configuration**:
  - Connect your GitLab repository.
  - Set the root directory of the site project as: `client`
  - Build command: `npm run build`
  - Output/Publish Directory: `dist`
  - Under environment settings, define variables or set up a redirects/rewrite rule to route API requests `/api/*` to your hosted backend URL. For Netlify, you can add a `netlify.toml` in the `client/` folder:
    ```toml
    [[redirects]]
      from = "/api/*"
      to = "https://your-backend-api-url.onrender.com/api/:splat"
      status = 200
    ```

### 2. Deploying the Node.js/Express Backend (Render or Railway)
Host the server backend on Render or Railway for free database syncing:

- **Render Configuration**:
  - Create a "Web Service" linked to your GitLab repository.
  - Set the Root Directory as: `server`
  - Build command: `npm install`
  - Start command: `node server.js`
  - Set the environment variable `PORT` to `5000` or let Render set it automatically.
  - Render provides a persistent disk mount if you wish to persist the SQLite file between server restarts. Alternatively, you can provision Render's free PostgreSQL database service, change the connection dialect in `server/config/database.js` to `postgres`, install the `pg` package, and supply the Database URL environment variable.
