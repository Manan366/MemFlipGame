# MemFlip — Memory Card Game

A browser-based Memory Card Flip game built with vanilla HTML, CSS, and JavaScript.

---

## 👥 Team Members

| Name | Student ID |
|------|-----------|
| Manan Rajoria | 590012746 |
| Akshat Sharma | 590011605 |
| Yukti Bhadani | — |

---

## 🎮 About the Game

MemFlip is a classic memory card game where players flip cards to find matching emoji pairs. The game tracks your moves, time, and score — and saves your best results in a leaderboard.

### Features
- **3 Difficulty Levels** — Easy (6 pairs), Medium (10 pairs), Hard (18 pairs)
- **Move Counter** — tracks every flip attempt
- **Live Timer** — starts on your first card flip
- **Scoring System** — rewards speed and fewer moves
- **Leaderboard** — top 8 scores saved in browser localStorage
- **3D Card Flip Animation** — smooth CSS perspective flip
- **Win Screen** — shows final stats when all pairs are matched
- **Responsive Design** — works on mobile and desktop

### Score Formula
```
score = max(0, floor(10000 / (moves + 1) - seconds × 2))
```
A faster game with fewer moves yields a higher score.

---

## 📁 Project Structure

```
MemoryFlipGame/
├── index.html              ← Main game page
├── css/
│   └── style.css           ← All styling, animations, CSS variables
├── js/
│   └── script.js           ← Game logic (shuffle, flip, score, leaderboard)
├── tests/
│   ├── test.js             ← 35 test cases
│   ├── test-runner.html    ← Open in browser to run tests visually
│   └── coverage-report.md ← Test coverage breakdown (~92%)
├── .gitignore
└── README.md
```

---

## 🚀 How to Run

**No installation or build step needed.**

1. Download or clone the repository
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. The game loads instantly

```bash
git clone https://github.com/<your-username>/MemoryFlipGame.git
cd MemoryFlipGame
# Then open index.html in your browser
```

---

## 🧪 Running Tests

1. Open `tests/test-runner.html` in your browser
2. Test results render on the page (green = pass, red = fail)
3. Full output also available in browser DevTools console (`F12`)

**35 test cases** covering:
- `shuffle()` — array integrity and randomness
- `startGame()` — reset logic and card rendering per difficulty
- `flipCard()` — flip rules, move counting, match detection
- `setDifficulty()` — correct card count per level
- Score formula — correctness and edge cases
- Leaderboard — localStorage save/sort/cap
- DOM structure — all required elements present

See `tests/coverage-report.md` for the full breakdown.

---

## 🛠 Tech Stack

- **HTML5** — structure
- **CSS3** — styling, 3D flip animation, CSS custom properties
- **Vanilla JavaScript** — game logic, DOM manipulation, localStorage
- No frameworks, no build tools, no dependencies

---

## 📌 Notes

- Leaderboard data is stored in the browser's `localStorage` under the key `memflip_lb`
- Clearing browser data will reset the leaderboard
- Game is fully client-side — no server or internet connection required after initial font load
