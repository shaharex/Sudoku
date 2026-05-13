# Sudoku

An editorial-style Sudoku experience — clean, typographic, and a little mean.

Live at **[sudoku-flax-sigma.vercel.app](https://sudoku-flax-sigma.vercel.app)**

---

## About
<img width="2220" height="1428" alt="image" src="https://github.com/user-attachments/assets/eb904a2f-00a1-4878-8e3b-f57a94392a30" />

This project started as a UI/UX design exercise using **Google Stitch**, an AI-powered design tool. The mockups defined the editorial aesthetic — think newspaper, not neon — before a single line of code was written. From there, the design was implemented in Next.js and progressively extended with real game logic, authentication, and AI features.

The result is a Sudoku app that takes the puzzle seriously but not the player.

---

## Features
<img width="2042" height="1430" alt="image" src="https://github.com/user-attachments/assets/25af0a88-d918-40ed-8cce-ed0ad5734509" />

### Sudoku Game
- Three difficulty levels: Easy, Medium, Hard
- Mistakes Mode — only accepts correct fills, silently blocks wrong ones
- Fast Mode — click a number then tap cells to fill rapidly
- Undo, Erase, and Hint actions
- Completion overlay with your solve time


### AI Coach *(account required)*
<img width="1960" height="1410" alt="image" src="https://github.com/user-attachments/assets/8acc55a5-c5fe-4646-a686-772709dcec39" />

An in-game AI assistant powered by **Google Gemini** that watches you play and has opinions about it.

- **Auto-roasts** fire at 3, 5, 8, and 12 minutes elapsed — escalating in cruelty
- **Mistake commentary** triggers on every wrong fill ("Bold move. Wrong, but bold.")
- **Free-form chat** — ask it anything about the puzzle, get sarcastic but genuinely helpful guidance
- The coach never gives direct answers, only nudges. It knows your board state.

> *"My 3-year-old cousin solved this in 4 minutes. Just saying."*

### Daily Challenge *(account required)*
<img width="1796" height="1444" alt="image" src="https://github.com/user-attachments/assets/015cced1-7ff3-47be-8af5-502bc1fb5af9" />

- One Hard puzzle, the same for every player worldwide each day — generated from a date-seeded deterministic algorithm, no database storage needed
- Global leaderboard ranked by completion time
- Personal record tracking across all daily completions

### Auth & Profiles

- Email/password sign-up and sign-in via Supabase Auth
- Profile page with games played and best times per difficulty
- Settings page with theme toggle and sign-out
- Guests can play the main game freely; Daily Challenge and AI Coach require an account

### Design
<img width="1788" height="1452" alt="image" src="https://github.com/user-attachments/assets/04e2bc57-d6e1-42d5-a901-ce065bfdc386" />

- Editorial typographic theme: **Libre Caslon Text** for display, **Hanken Grotesk** for UI
- Light and dark mode with persistent preference
- Fully responsive down to 300px
- Design tokens via CSS custom properties throughout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | CSS custom properties + Tailwind |
| Auth & Database | Supabase |
| AI | Google Gemini (`gemini-2.5-flash`) via `@google/generative-ai` |
| Fonts | Google Fonts via `next/font` |
| Deployment | Vercel |

---

## Local Development

```bash
# Install dependencies
npm install

# Add environment variables
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, GEMINI_API_KEY

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `GEMINI_API_KEY` | Google AI Studio API key (for AI Coach) |

---

## Design Process

The visual design was created in **Google Stitch** before implementation. Stitch generated an editorial, newspaper-inspired UI concept — muted tones, serif display type, high contrast — which was then translated into a CSS design token system and implemented component by component.

AI tools were used throughout:
- **Google Stitch** — initial UI/UX design and component mockups
- **Claude (Anthropic)** — implementation, architecture decisions, and iterative development
- **Google Gemini** — powers the in-game AI Coach feature at runtime

---

## Project Structure

```
src/
├── app/
│   ├── api/coach/       # Gemini proxy route
│   ├── daily/           # Daily Challenge page
│   ├── login/           # Auth pages
│   ├── register/
│   ├── profile/
│   ├── settings/
│   ├── game.css         # Design tokens + all game styles
│   └── globals.css      # Auth/profile/settings styles
├── components/
│   ├── Game.tsx          # All game logic lives here
│   ├── CoachPanel.tsx    # AI Coach chat UI
│   ├── PersistentHeader.tsx
│   └── layout/           # Pure rendering components (no logic)
├── context/              # ThemeContext, AuthContext, SudokuContext, NewGameContext
└── solver/               # Sudoku generation (robatron/sudoku.js wrapper)
```

---

## Puzzle Generation

Puzzles are generated using [sudoku.js](https://github.com/robatron/sudoku.js) for a valid solved grid, then a custom algorithm reveals cells according to difficulty constraints (Easy: 45 given cells, Medium: 40, Hard: 30), distributed evenly across all nine 3×3 boxes.

Daily puzzles use a **date-seeded Mulberry32 PRNG** to deterministically produce the same puzzle for all players on a given day without storing anything in the database.
