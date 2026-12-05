// lahan/script.js — Vanilla HTML5 Vinyl Zine Music Player
(function () {
  'use strict';

  let theme = localStorage.getItem('alka_zine_theme') || 'light';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('alka_zine_theme', t);
    document.getElementById('themeIcon').className = t === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
  applyTheme(theme);
  document.getElementById('themeToggle').addEventListener('click', () => applyTheme(theme === 'light' ? 'dark' : 'light'));
  document.getElementById('mobileMenuBtn').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));

  const MEDIA_PATH = 'https://archive.org/download/lahan/';
  const TRACKS = [
    { name: 'FLILV - Something to Gain After the Pain', duration: '3:32', file: 'Fear, and Loathing in Las Vegas - Something to Gain After the Pain' },
    { name: 'TWICE - Feel Special', duration: '3:27', file: 'TWICE - Feel Special' },
    { name: 'FLILV - Abyss', duration: '3:46', file: 'Fear, and Loathing in Las Vegas - Abyss' },
    { name: 'TWICE - FANCY', duration: '3:34', file: 'TWICE - FANCY' },
    { name: 'FLILV - LLLD', duration: '3:17', file: 'Fear, and Loathing in Las Vegas - LLLD' },
    { name: 'Goose house - Swing Girl', duration: '3:40', file: 'Goose house - Swing Girl' },
    { name: 'FLILV - Crossover', duration: '3:12', file: 'Fear, and Loathing in Las Vegas - Crossover' },
    { name: 'TWICE - YES or YES', duration: '3:58', file: 'TWICE - YES or YES' }
  ];

  const audio = document.getElementById('audioEl');
  const listEl = document.getElementById('trackList');
  const vinyl = document.getElementById('vinylDisc');
  const npStatus = document.getElementById('npStatus');
  const npTitle = document.getElementById('npTitle');
  const playIcon = document.getElementById('playIcon');
  const playText = document.getElementById('playText');
  const seekBar = document.getElementById('seekBar');
  const curTime = document.getElementById('curTime');
  const durTime = document.getElementById('durTime');

  let index = 0;

  function fmtTime(sec) {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function renderList() {
    listEl.innerHTML = TRACKS.map((t, i) => `
      <li class="track-item ${i === index ? 'active' : ''}" data-i="${i}">
        <span class="t-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="t-name">${t.name}</span>
        <span class="t-len">${t.duration}</span>
      </li>
    `).join('');

    listEl.querySelectorAll('.track-item').forEach((li) => {
      li.addEventListener('click', () => loadTrack(+li.dataset.i, true));
    });
  }

  function loadTrack(i, autoPlay = false) {
    index = (i + TRACKS.length) % TRACKS.length;
    const t = TRACKS[index];
    npTitle.textContent = t.name;
    audio.src = MEDIA_PATH + encodeURIComponent(t.file) + '.mp3';
    durTime.textContent = t.duration;
    curTime.textContent = '0:00';
    seekBar.value = 0;
    renderList();
    if (autoPlay) audio.play().catch(() => {});
  }

  function syncPlayState(isPlaying) {
    vinyl.classList.toggle('spinning', isPlaying);
    npStatus.textContent = isPlaying ? 'Now Playing' : 'Paused';
    playIcon.className = isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    playText.textContent = isPlaying ? 'Pause' : 'Play';
  }

  audio.addEventListener('play', () => syncPlayState(true));
  audio.addEventListener('pause', () => syncPlayState(false));
  audio.addEventListener('ended', () => loadTrack(index + 1, true));
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    curTime.textContent = fmtTime(audio.currentTime);
    durTime.textContent = fmtTime(audio.duration);
    seekBar.value = (audio.currentTime / audio.duration) * 100;
  });

  seekBar.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (seekBar.value / 100) * audio.duration;
  });

  document.getElementById('btnPlay').addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  document.getElementById('btnPrev').addEventListener('click', () => loadTrack(index - 1, !audio.paused));
  document.getElementById('btnNext').addEventListener('click', () => loadTrack(index + 1, !audio.paused));

  loadTrack(0, false);
})();
