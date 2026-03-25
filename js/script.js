
  const EMOJIS = ['🔥','🌊','⚡','🎯','🦋','🌙','🎸','🍀','🦊','🐉','🎲','🌺','🚀','💎','🎭','🦁','🍕','🌈'];

  const DIFFICULTIES = {
    easy:   { pairs: 6,  cols: 4 },
    medium: { pairs: 10, cols: 5 },
    hard:   { pairs: 18, cols: 6 },
  };

  let difficulty = 'easy';
  let cards = [], flipped = [], matched = 0, moves = 0;
  let timerInterval = null, seconds = 0, gameActive = false;
  let leaderboard = JSON.parse(localStorage.getItem('memflip_lb') || '[]');

  function setDifficulty(d) {
    difficulty = d;
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    startGame();
  }

  function startGame() {
    clearInterval(timerInterval);
    seconds = 0;
    moves = 0;
    matched = 0;
    flipped = [];
    gameActive = false;

    const { pairs, cols } = DIFFICULTIES[difficulty];
    const emojis = EMOJIS.slice(0, pairs);
    cards = shuffle([...emojis, ...emojis]);

    document.getElementById('moves').textContent = '0';
    document.getElementById('timer').textContent = '0:00';
    document.getElementById('pairs').textContent = `0/${pairs}`;
    updateBestDisplay();
    document.getElementById('win-overlay').classList.remove('show');

    const grid = document.getElementById('game-grid');
    grid.style.gridTemplateColumns = `repeat(${cols}, 80px)`;
    grid.innerHTML = '';

    cards.forEach((emoji, i) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.index = i;
      card.dataset.emoji = emoji;
      card.innerHTML = `<div class="card-inner"><div class="card-back"></div><div class="card-front">${emoji}</div></div>`;
      card.addEventListener('click', () => flipCard(card));
      grid.appendChild(card);
    });
  }

  function flipCard(card) {
    if (!gameActive) {
      gameActive = true;
      timerInterval = setInterval(() => {
        seconds++;
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        document.getElementById('timer').textContent = `${m}:${s.toString().padStart(2,'0')}`;
      }, 1000);
    }

    if (card.classList.contains('flipped') || card.classList.contains('matched') || flipped.length === 2) return;

    card.classList.add('flipped');
    flipped.push(card);

    if (flipped.length === 2) {
      moves++;
      document.getElementById('moves').textContent = moves;

      if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
        flipped.forEach(c => c.classList.add('matched'));
        matched++;
        document.getElementById('pairs').textContent = `${matched}/${DIFFICULTIES[difficulty].pairs}`;
        flipped = [];
        if (matched === DIFFICULTIES[difficulty].pairs) onWin();
      } else {
        const pair = [...flipped];
        setTimeout(() => {
          pair.forEach(c => c.classList.remove('flipped'));
          flipped = [];
        }, 900);
      }
    }
  }

  function onWin() {
    clearInterval(timerInterval);
    gameActive = false;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    const timeStr = `${m}:${s.toString().padStart(2,'0')}`;
    const score = Math.max(0, Math.round(10000 / (moves + 1) - seconds * 2));

    document.getElementById('win-moves').textContent = moves;
    document.getElementById('win-time').textContent = timeStr;
    document.getElementById('win-score').textContent = score;

    leaderboard.push({ score, moves, time: timeStr, diff: difficulty, ts: Date.now() });
    leaderboard.sort((a,b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 8);
    localStorage.setItem('memflip_lb', JSON.stringify(leaderboard));
    updateBestDisplay();
    renderLeaderboard();

    setTimeout(() => document.getElementById('win-overlay').classList.add('show'), 500);
  }

  function updateBestDisplay() {
    const best = leaderboard.filter(e => e.diff === difficulty)[0];
    document.getElementById('best-score').textContent = best ? best.score : '—';
  }

  function renderLeaderboard() {
    const list = document.getElementById('lb-list');
    if (!leaderboard.length) {
      list.innerHTML = '<li style="justify-content:center; padding: 1rem 0;">No scores yet</li>';
      return;
    }
    list.innerHTML = leaderboard.map((e, i) => `
      <li>
        <span class="rank">#${i+1}</span>
        <span class="lb-score">${e.score} pts</span>
        <span>${e.moves} moves</span>
        <span>${e.time}</span>
        <span class="lb-diff">${e.diff}</span>
      </li>
    `).join('');
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  startGame();
  renderLeaderboard();
