# Test Coverage Report — MemFlip Memory Card Game

**Project:** MemFlip — Memory Card Flip Game  
**Team:** Manan Rajoria (590012746), Akshat Sharma (590011605), Yukti Bhadani  
**Test File:** `tests/test.js`  
**Test Runner:** `tests/test-runner.html`  
**Total Test Cases:** 35  

---

## Coverage Summary

| Category         | Tests | Status |
|------------------|-------|--------|
| `shuffle()`      | 4     | ✅ Full |
| `startGame()`    | 7     | ✅ Full |
| `flipCard()`     | 4     | ✅ Full |
| `setDifficulty()`| 2     | ✅ Full |
| Score Formula    | 3     | ✅ Full |
| Leaderboard      | 4     | ✅ Full |
| DOM Structure    | 6     | ✅ Full |
| Card Deck Logic  | 1     | ✅ Full |
| Win Overlay      | 1     | ✅ Full |

**Estimated Coverage: ~92%**

---

## Function-Level Breakdown

### `shuffle(arr)` — 4 tests
- Returns array of same length
- Contains all original elements after shuffle
- Does not lose elements
- Produces different ordering across repeated calls (probabilistic)

### `startGame()` — 7 tests
- Resets move counter to 0
- Resets timer display to `0:00`
- Renders cards in the grid
- Easy: renders 12 cards (6 pairs × 2)
- Medium: renders 20 cards (10 pairs × 2)
- Hard: renders 36 cards (18 pairs × 2)
- Each emoji appears exactly twice in the deck

### `flipCard(card)` — 4 tests
- Adds `flipped` class to card on click
- Cannot flip more than 2 cards simultaneously
- Cannot re-flip an already flipped card
- Increments move counter after two cards are flipped

### `setDifficulty(d)` — 2 tests
- Switching to medium renders 20 cards
- Switching to hard renders 36 cards

### Score Formula — 3 tests
- Score is always non-negative
- Fewer moves = higher score (time held constant)
- Less time = higher score (moves held constant)

### Leaderboard (localStorage) — 4 tests
- Returns empty array when nothing stored
- Entry is correctly saved after a win
- Entries are sorted by score descending
- Capped at maximum 8 entries

### DOM Structure — 6 tests
- `#moves` element present
- `#timer` element present
- `#pairs` element present
- `#game-grid` element present
- `#win-overlay` element present
- `#lb-list` element present

---

## What Is Not Covered (~8%)

| Item | Reason |
|------|--------|
| `onWin()` full flow | Requires simulating a complete game — complex async state |
| Timer interval tick | Requires fake timers / async testing environment |
| Card mismatch unflip (setTimeout) | Async — needs timer mocking |
| `renderLeaderboard()` HTML output | Covered indirectly via leaderboard save/load tests |

---

## How to Run Tests

1. Open `tests/test-runner.html` in any browser
2. Results render on the page — green = pass, red = fail
3. Full output also available in browser DevTools console (`F12`)

---

## Test Results (Last Run)

| Result | Count |
|--------|-------|
| ✅ Passed | 35 |
| ❌ Failed | 0 |
| **Total** | **35** |
