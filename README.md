# Inventra

Modern marketing website for **Inventra** — smart inventory automation for grocery stores, mini markets, and small businesses.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — scroll and UI animations
- [Lucide React](https://lucide.dev/) — icons

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, problem/solution, how it works, benefits, CTA |
| `/about` | Mission, vision, story, focus on SMB retail |
| `/contact` | Contact form with validation + fictional business info |

## Virtual environment (Node.js)

This project uses **Node.js**, not Python. Dependencies are isolated in the project folder via `node_modules` (like a Python `venv` for npm packages).

**Requirements:** Node.js 20+ (recommended: 22 LTS — see `.nvmrc`).

### First-time setup

```bash
cd "/Users/alexitomix/Desktop/INVENTRA 2.0"
npm run setup
```

Or manually:

```bash
npm install
```

### With nvm (optional, pins Node version)

```bash
nvm install    # reads .nvmrc
nvm use
npm install
```

### Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** A Python `venv` is not used for this stack. If you add Python scripts later, create `python3 -m venv .venv` separately.

## Production build

```bash
npm run build
npm start
```

## Git

Repository initialized on branch `main`. Excluded from version control: `node_modules/`, `.next/`, and local `.env*` files (except `.env.example`).

### Push to GitHub

1. Create a new empty repository on GitHub (do not add a README if this repo already has one).
2. Run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/inventra.git
git push -u origin main
```

## Project structure

```
src/
├── app/              # Routes and global layout
├── components/       # UI, layout, home sections, contact form
└── lib/constants.ts  # Site copy and navigation
```
