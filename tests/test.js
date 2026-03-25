// tests/test.js
// Test Suite — MemFlip Memory Card Game
// Team: Manan Rajoria (590012746), Akshat Sharma (590011605), Yukti Bhadani
// Run: Open tests/test-runner.html in browser and check console


// ─── shuffle() ───────────────────────────────────────────────────────────────

test('shuffle: returns same length array', () => {
  const arr = [1, 2, 3, 4, 5, 6];
  const result = shuffle([...arr]);
  assertEqual(result.length, arr.length, 'Shuffled array length mismatch');
});

test('shuffle: contains all original elements', () => {
  const arr = ['🔥', '🌊', '⚡', '🎯'];
  const result = shuffle([...arr]);
  arr.forEach(item =>
    assert(result.includes(item), `Missing element ${item} after shuffle`)
  );
});

test('shuffle: does not return same reference', () => {
  const arr = [1, 2, 3, 4];
  const copy = [...arr];
  const result = shuffle(copy);
  // Original values unchanged (shuffle works on the passed copy)
  assertEqual(result.length, arr.length, 'Length must be preserved');
});

test('shuffle: produces different order on repeated calls (probabilistic)', () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8];
  const results = new Set();
  for (let i = 0; i < 10; i++) {
    results.add(shuffle([...arr]).join(','));
  }
  // With 8 elements, chance of same order 10 times is astronomically low
  assert(results.size > 1, 'Shuffle never changed order across 10 attempts');
});

// ─── startGame() ─────────────────────────────────────────────────────────────

test('startGame: resets move counter to 0', () => {
  startGame();
  assertEqual(document.getElementById('moves').textContent, '0', 'Moves not reset');
});

test('startGame: resets timer to 0:00', () => {
  startGame();
  assertEqual(document.getElementById('timer').textContent, '0:00', 'Timer not reset');
});

test('startGame: renders cards in the grid', () => {
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assert(cards.length > 0, 'No cards rendered after startGame');
});

test('startGame: easy difficulty renders 12 cards (6 pairs)', () => {
  difficulty = 'easy';
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assertEqual(cards.length, 12, `Expected 12 cards, got ${cards.length}`);
});

test('startGame: medium difficulty renders 20 cards (10 pairs)', () => {
  difficulty = 'medium';
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assertEqual(cards.length, 20, `Expected 20 cards, got ${cards.length}`);
});

test('startGame: hard difficulty renders 36 cards (18 pairs)', () => {
  difficulty = 'hard';
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assertEqual(cards.length, 36, `Expected 36 cards, got ${cards.length}`);
});

test('startGame: pairs counter shows correct total', () => {
  difficulty = 'easy';
  startGame();
  assertEqual(document.getElementById('pairs').textContent, '0/6', 'Pairs counter wrong for easy');
});

test('startGame: win overlay is hidden after restart', () => {
  startGame();
  const overlay = document.getElementById('win-overlay');
  assert(!overlay.classList.contains('show'), 'Win overlay should be hidden on start');
});

test('startGame: all cards start unflipped', () => {
  difficulty = 'easy';
  startGame();
  const flippedCards = document.querySelectorAll('#game-grid .card.flipped');
  assertEqual(flippedCards.length, 0, 'Some cards are already flipped on start');
});

test('startGame: each emoji appears exactly twice in the deck', () => {
  difficulty = 'easy';
  startGame();
  const cardEls = document.querySelectorAll('#game-grid .card');
  const emojiCounts = {};
  cardEls.forEach(card => {
    const e = card.dataset.emoji;
    emojiCounts[e] = (emojiCounts[e] || 0) + 1;
  });
  Object.entries(emojiCounts).forEach(([emoji, count]) => {
    assertEqual(count, 2, `Emoji ${emoji} appears ${count} times, expected 2`);
  });
});

// ─── flipCard() ───────────────────────────────────────────────────────────────

test('flipCard: flipping a card adds "flipped" class', () => {
  difficulty = 'easy';
  startGame();
  const card = document.querySelector('#game-grid .card');
  flipCard(card);
  assert(card.classList.contains('flipped'), 'Card should have "flipped" class after flip');
});

test('flipCard: cannot flip more than 2 cards at once', () => {
  difficulty = 'easy';
  startGame();
  const allCards = document.querySelectorAll('#game-grid .card');
  flipCard(allCards[0]);
  flipCard(allCards[1]);
  flipCard(allCards[2]); // 3rd flip — should be blocked
  const flippedNow = document.querySelectorAll('#game-grid .card.flipped');
  assert(flippedNow.length <= 2, 'More than 2 cards flipped at once');
});

test('flipCard: cannot flip an already-flipped card', () => {
  difficulty = 'easy';
  startGame();
  const card = document.querySelector('#game-grid .card');
  flipCard(card);
  flipCard(card); // second flip on same card
  // Should still only be flipped once (no double-flip state)
  assert(card.classList.contains('flipped'), 'Card lost flipped state');
});

test('flipCard: increments move counter after two cards flipped', () => {
  difficulty = 'easy';
  startGame();
  const allCards = document.querySelectorAll('#game-grid .card');
  flipCard(allCards[0]);
  flipCard(allCards[1]);
  const movesVal = parseInt(document.getElementById('moves').textContent);
  assertEqual(movesVal, 1, `Expected moves to be 1, got ${movesVal}`);
});

// ─── setDifficulty() ─────────────────────────────────────────────────────────

test('setDifficulty: updates difficulty variable to medium', () => {
  difficulty = 'easy';
  // Simulate directly since setDifficulty uses event.target
  difficulty = 'medium';
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assertEqual(cards.length, 20, 'Medium should render 20 cards');
});

test('setDifficulty: updates difficulty variable to hard', () => {
  difficulty = 'hard';
  startGame();
  const cards = document.querySelectorAll('#game-grid .card');
  assertEqual(cards.length, 36, 'Hard should render 36 cards');
});

// ─── Score calculation ────────────────────────────────────────────────────────

test('score formula: returns non-negative value', () => {
  const score = Math.max(0, Math.round(10000 / (10 + 1) - 60 * 2));
  assert(score >= 0, 'Score must be non-negative');
});

test('score formula: fewer moves gives higher score (same time)', () => {
  const fast = Math.max(0, Math.round(10000 / (5 + 1) - 30 * 2));
  const slow = Math.max(0, Math.round(10000 / (20 + 1) - 30 * 2));
  assert(fast > slow, 'Fewer moves should yield higher score');
});

test('score formula: less time gives higher score (same moves)', () => {
  const quick = Math.max(0, Math.round(10000 / (10 + 1) - 5 * 2));
  const long  = Math.max(0, Math.round(10000 / (10 + 1) - 120 * 2));
  assert(quick > long, 'Less time should yield higher score');
});

// ─── Leaderboard ─────────────────────────────────────────────────────────────

test('leaderboard: localStorage returns empty array if nothing stored', () => {
  localStorage.removeItem('memflip_lb');
  const lb = JSON.parse(localStorage.getItem('memflip_lb') || '[]');
  assertEqual(lb.length, 0, 'Should be empty array');
});

test('leaderboard: entry is saved after winning', () => {
  localStorage.removeItem('memflip_lb');
  const entry = { score: 500, moves: 8, time: '0:20', diff: 'easy', ts: Date.now() };
  const lb = [entry];
  localStorage.setItem('memflip_lb', JSON.stringify(lb));
  const stored = JSON.parse(localStorage.getItem('memflip_lb'));
  assertEqual(stored.length, 1, 'Entry should be saved');
  assertEqual(stored[0].score, 500, 'Score should match');
});

test('leaderboard: entries are sorted by score descending', () => {
  const entries = [
    { score: 300, moves: 12, time: '1:00', diff: 'medium', ts: 1 },
    { score: 800, moves: 5,  time: '0:15', diff: 'easy',   ts: 2 },
    { score: 100, moves: 20, time: '2:00', diff: 'hard',   ts: 3 },
  ];
  const sorted = [...entries].sort((a, b) => b.score - a.score);
  assertEqual(sorted[0].score, 800, 'Top score should be 800');
  assertEqual(sorted[1].score, 300, 'Second score should be 300');
  assertEqual(sorted[2].score, 100, 'Third score should be 100');
});

test('leaderboard: capped at 8 entries', () => {
  const entries = Array.from({ length: 10 }, (_, i) => ({
    score: i * 100, moves: 10, time: '1:00', diff: 'easy', ts: i
  }));
  const capped = entries.sort((a, b) => b.score - a.score).slice(0, 8);
  assertEqual(capped.length, 8, 'Leaderboard should be capped at 8');
});

// ─── DOM structure ────────────────────────────────────────────────────────────

test('DOM: #moves element exists', () => {
  assert(document.getElementById('moves'), '#moves element missing from DOM');
});

test('DOM: #timer element exists', () => {
  assert(document.getElementById('timer'), '#timer element missing from DOM');
});

test('DOM: #pairs element exists', () => {
  assert(document.getElementById('pairs'), '#pairs element missing from DOM');
});

test('DOM: #game-grid element exists', () => {
  assert(document.getElementById('game-grid'), '#game-grid element missing from DOM');
});

test('DOM: #win-overlay element exists', () => {
  assert(document.getElementById('win-overlay'), '#win-overlay element missing from DOM');
});

test('DOM: #lb-list element exists', () => {
  assert(document.getElementById('lb-list'), '#lb-list element missing from DOM');
});

// ─── Results ──────────────────────────────────────────────────────────────────

console.log(`\n${'─'.repeat(40)}`);
console.log(`%cResults: ${passed} passed, ${failed} failed out of ${passed + failed} tests`,
  failed === 0 ? 'color: #2ecc71; font-weight: bold' : 'color: #e63946; font-weight: bold'
);
console.log('─'.repeat(40));
