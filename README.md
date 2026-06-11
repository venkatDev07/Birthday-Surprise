# 🎂 Happy Birthday Madhu — Interactive Surprise Website

A 6-phase romantic, funny, and emotional birthday surprise built with React 19, TypeScript, Redux Toolkit, Tailwind CSS, and Framer Motion.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Unzip the project folder
cd madhu-birthday

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```
madhu-birthday/
├── public/
├── src/
│   ├── components/
│   │   ├── FloatingHearts.tsx    # Animated background hearts
│   │   ├── PhaseBar.tsx          # Top progress tracker (Phase 1→6)
│   │   ├── GlassCard.tsx         # Reusable glassmorphism card
│   │   ├── SoundToggle.tsx       # 🔊/🔇 toggle button
│   │   ├── LoadingScreen.tsx     # Animated intro loader
│   │   ├── Phase1.tsx            # Love Confirmation (NO button runs away!)
│   │   ├── Phase2.tsx            # Pregnancy Surprise reveal
│   │   ├── Phase3.tsx            # QA Bug Hunt + Test Report
│   │   ├── Phase4.tsx            # Strong Woman Quote Gallery
│   │   ├── Phase5.tsx            # Puzzles: Unscramble, Riddle, Memory Match
│   │   └── Phase6.tsx            # Grand Finale + Gift Box
│   ├── hooks/
│   │   ├── redux.ts              # Typed useDispatch / useSelector
│   │   └── useConfetti.ts        # Canvas confetti helper
│   ├── store/
│   │   ├── store.ts              # Redux store config
│   │   └── surpriseSlice.ts      # All phase/puzzle/gift state
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── App.tsx                   # Phase router + AnimatePresence
│   ├── main.tsx                  # React root + Redux Provider
│   └── index.css                 # Tailwind + global styles
├── .env                          # Wife name, birthday date, theme color
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## ⚙️ Environment Variables

Edit `.env` to customize:

```env
VITE_WIFE_NAME=Madhu
VITE_BIRTHDAY_DATE=2026-06-13
VITE_THEME_COLOR=#003153
```

---

## 🎮 Phase Guide

| Phase | Name | Highlight |
|-------|------|-----------|
| Loading | Intro | Animated progress loader |
| 1 | Love Confirmation | NO button runs away! |
| 2 | Pregnancy Surprise | 6 Weeks reveal + mini quiz |
| 3 | QA Challenge | Bug hunt game + 5 QA test cases |
| 4 | Strong Woman | Quote gallery with tap-to-reveal |
| 5 | Crazy Puzzles | Unscramble, riddle, memory match |
| 6 | Grand Finale | Timeline, achievements, love letter, gift box |

---

## 💕 Tech Stack

- **React 18** + TypeScript
- **Redux Toolkit** — global phase/puzzle state
- **Framer Motion** — all animations & transitions
- **Tailwind CSS** — utility-first styling
- **canvas-confetti** — celebration explosions
- **Vite** — lightning-fast build tool

---

Made with ❤️ for Madhu's Birthday — June 13

---

## 🎵 Background Music

Music plays **automatically per phase** using Howler.js. The 🎵 button (bottom-right) toggles it on/off.

### How it works
- Each phase loads its own ambient track (CDN → Web Audio fallback if offline)
- Music fades in/out between phases (2s crossfade)
- No API key or setup needed — works out of the box

### Want to use YOUR OWN music? (Recommended for best experience)

1. Put your `.mp3` files inside `public/music/`:
   ```
   public/
   └── music/
       ├── phase1.mp3   ← soft romantic piano (Phases 1–2)
       ├── phase3.mp3   ← playful/fun (Phase 3)
       ├── phase4.mp3   ← inspiring/gentle (Phases 4–5)
       └── phase6.mp3   ← grand emotional (Phase 6)
   ```

2. Edit `src/hooks/useMusicManager.ts`, update the `TRACKS` object:
   ```ts
   const TRACKS: Record<number, string> = {
     1: '/music/phase1.mp3',
     3: '/music/phase3.mp3',
     4: '/music/phase4.mp3',
     6: '/music/phase6.mp3',
   };
   ```

### Free music to download
- **Pixabay Music** → https://pixabay.com/music/ (100% free, no attribution)
- **Bensound** → https://www.bensound.com/ (free with attribution)
- **Free Music Archive** → https://freemusicarchive.org/

**Suggested search terms:** "romantic piano", "soft ambient love", "emotional cinematic", "gentle lullaby"

