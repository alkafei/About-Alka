// lahan/script.js — Alka Music Zone (Spotify Library Categorized by Artist with Real Album & Listener Stats)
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
  const navEl = document.getElementById('navLinks');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  function setMenu(open) {
    navEl.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  mobileBtn.addEventListener('click', () => setMenu(!navEl.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navEl.classList.contains('open')) {
      setMenu(false);
      mobileBtn.focus();
    }
  });

  const TRACKS = [
  {
    "id": "3c0CJ0DBgsGZ7I79lyx02Z",
    "title": "Like Ooh-Ahh",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "The Story Begins",
    "year": "2015",
    "listeners": "13.9M"
  },
  {
    "id": "54mnwt3kO0uYsy0ceg14JP",
    "title": "What is Love?",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "What is Love?",
    "year": "2018",
    "listeners": "13.9M"
  },
  {
    "id": "1yPkYnRgZveWLCUSWX16ra",
    "title": "HAPPY HAPPY",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "HAPPY HAPPY",
    "year": "2019",
    "listeners": "13.9M"
  },
  {
    "id": "39GvWlUAF4Y3qzboUyvBkg",
    "title": "Candy Pop",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Candy Pop",
    "year": "2018",
    "listeners": "13.9M"
  },
  {
    "id": "3HWOknOVmd44e1jg4g0Sga",
    "title": "Knock Knock",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Twicecoaster: Lane 2",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "14rWuS6yllHOdfZ8sZsZUj",
    "title": "Feel Special",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Feel Special",
    "year": "2019",
    "listeners": "13.9M"
  },
  {
    "id": "60jFaQV7Z4boGC4ob5B5c6",
    "title": "TT",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Twicecoaster: Lane 1",
    "year": "2016",
    "listeners": "13.9M"
  },
  {
    "id": "6Jkcg39vqttJezD7nfqrSj",
    "title": "Look At Me",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Twicetagram",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "7lB4rxNVc7vm33ZSZXVRAQ",
    "title": "CHEER UP",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "PAGE TWO",
    "year": "2016",
    "listeners": "13.9M"
  },
  {
    "id": "1LQtxz9fIrZskoqDSbhKd3",
    "title": "Turtle",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Twicetagram",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "59TGiILFEI1NYSFcxyFiUZ",
    "title": "Merry & Happy",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Merry &amp; Happy",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "6ceKChoZYLdw24Ph1CDFUJ",
    "title": "BDZ",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "BDZ",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "0IEVKWduAaMcZepZQVr80T",
    "title": "Likey",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Twicetagram",
    "year": "2017",
    "listeners": "13.9M"
  },
  {
    "id": "42H2fVCykCIgTV7bJ4dzdP",
    "title": "FOUR",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "THIS IS FOR",
    "year": "2025",
    "listeners": "13.9M"
  },
  {
    "id": "3598iBWrS4JhJqP5tHlpVK",
    "title": "THIS IS FOR",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "THIS IS FOR",
    "year": "2025",
    "listeners": "13.9M"
  },
  {
    "id": "4AdIi71e7MCdNwy4T9VfTW",
    "title": "BATTITUDE (NAYEON, JEONGYEON, MOMO, MINA)",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "THIS IS FOR",
    "year": "2025",
    "listeners": "13.9M"
  },
  {
    "id": "6bS9w12VuyaqkbNKnw5zZE",
    "title": "1, 3, 2 (JEONGYEON, MINA, TZUYU)",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "Formula of Love: O+T=&lt;3",
    "year": "2021",
    "listeners": "13.9M"
  },
  {
    "id": "4x4cCV6mYMw1aJWyCQU9AT",
    "title": "FIX A DRINK (JEONGYEON)",
    "artist": "TWICE, JEONGYEON",
    "primary": "TWICE",
    "album": "TEN: The Story Goes On",
    "year": "2025",
    "listeners": "13.9M"
  },
  {
    "id": "5vK3WrTOp6rEoASx1jAsp1",
    "title": "DIVE",
    "artist": "TWICE",
    "primary": "TWICE",
    "album": "DIVE",
    "year": "2024",
    "listeners": "13.9M"
  },
  {
    "id": "1BLfQ6dPXmuDrFmbdfW7Jl",
    "title": "A Little Piece of Heaven",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Avenged Sevenfold",
    "year": "2007",
    "listeners": "12.5M"
  },
  {
    "id": "5anCkDvJ17aznvK5TED5uo",
    "title": "Hail to the King",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Hail to the King",
    "year": "2013",
    "listeners": "12.5M"
  },
  {
    "id": "0DkmhHO4yyqCJFjosmmWPU",
    "title": "Almost Easy",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Avenged Sevenfold",
    "year": "2007",
    "listeners": "12.5M"
  },
  {
    "id": "4KyghCEewQOSZ4OdvQwFN3",
    "title": "Mattel",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Life Is But a Dream…",
    "year": "2023",
    "listeners": "12.5M"
  },
  {
    "id": "1fQaoh3imrMunWVZh5kf90",
    "title": "Shepherd of Fire",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Hail to the King",
    "year": "2013",
    "listeners": "12.5M"
  },
  {
    "id": "4UEo1b0wWrtHMC8bVqPiH8",
    "title": "Nightmare",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Nightmare",
    "year": "2010",
    "listeners": "12.5M"
  },
  {
    "id": "2FML7gk7ac6quGFIjvkDb3",
    "title": "Dear God",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Avenged Sevenfold",
    "year": "2007",
    "listeners": "12.5M"
  },
  {
    "id": "7Hr1Ignop7cymbE3FbOtXa",
    "title": "So Far Away",
    "artist": "Avenged Sevenfold",
    "primary": "Avenged Sevenfold",
    "album": "Nightmare",
    "year": "2010",
    "listeners": "12.5M"
  },
  {
    "id": "5UE6tWu8TMW9jXLvq2Hvq5",
    "title": "Sampul Surat",
    "artist": "NonaRia",
    "primary": "NonaRia",
    "album": "Sampul Surat Nonaria (Sebuah Persembahan Untuk Ismail Marzuki)",
    "year": "2020",
    "listeners": "69.6K"
  },
  {
    "id": "1x7uj0HLO0pPSXw4HYWyPL",
    "title": "Sebusur Pelangi",
    "artist": "NonaRia, Junior Soemantri",
    "primary": "NonaRia",
    "album": "NonaRia",
    "year": "2018",
    "listeners": "69.6K"
  },
  {
    "id": "4H38SS8hKD7xp7BUPeDRr0",
    "title": "Sayur Labu",
    "artist": "NonaRia",
    "primary": "NonaRia",
    "album": "NonaRia",
    "year": "2018",
    "listeners": "69.6K"
  },
  {
    "id": "3VdEnnRIfnDaKKq4xjlMCn",
    "title": "Santai",
    "artist": "NonaRia",
    "primary": "NonaRia",
    "album": "NonaRia",
    "year": "2018",
    "listeners": "69.6K"
  },
  {
    "id": "3J0HCmpDtFtqGlX4Lx6Rt4",
    "title": "Maling Jemuran",
    "artist": "NonaRia",
    "primary": "NonaRia",
    "album": "NonaRia",
    "year": "2018",
    "listeners": "69.6K"
  },
  {
    "id": "1d5Qozzms3cdBejlLm411p",
    "title": "Juwita Malam",
    "artist": "NonaRia",
    "primary": "NonaRia",
    "album": "Sampul Surat Nonaria (Sebuah Persembahan Untuk Ismail Marzuki)",
    "year": "2020",
    "listeners": "69.6K"
  },
  {
    "id": "70MJkbp0HYWKYfcizNrubO",
    "title": "Bloody 98 (Feat. Ghostemane)",
    "artist": "$uicideboy$, Ghostemane",
    "primary": "$uicideboy$",
    "album": "YIN YANG TAPES: Summer Season (1989-1990)",
    "year": "2023",
    "listeners": "10.1M"
  },
  {
    "id": "0vMezqQQHkkUrYdL6mgRA2",
    "title": "Grey Magic",
    "artist": "$uicideboy$, Ramirez",
    "primary": "$uicideboy$",
    "album": "G.R.E.Y.G.O.D.S.I.I.",
    "year": "2016",
    "listeners": "10.1M"
  },
  {
    "id": "5fmyW3X3kncOOVlmcWhORH",
    "title": "Terbuang Dalam Waktu",
    "artist": "Barasuara",
    "primary": "Barasuara",
    "album": "Jalaran Sadrah",
    "year": "2024",
    "listeners": "4.4M"
  },
  {
    "id": "3y8RcMPYG22fRnrOi4oFJ1",
    "title": "Nanti Kita Seperti Ini",
    "artist": "Batas Senja",
    "primary": "Batas Senja",
    "album": "Nanti Kita Seperti Ini",
    "year": "2022",
    "listeners": "6.3M"
  },
  {
    "id": "63gCdrDtZlt1PMIGrzYEqt",
    "title": "Love Options",
    "artist": "BESTie",
    "primary": "BESTie",
    "album": "Love Options",
    "year": "2013",
    "listeners": "4.3M"
  },
  {
    "id": "31Xl7EkoKqnCrEig0IJ9zw",
    "title": "One of a Kind",
    "artist": "Sam Ock, Sarah Kang",
    "primary": "Sam Ock",
    "album": "To Belonging",
    "year": "2020",
    "listeners": "249.9K"
  },
  {
    "id": "6oSfdiz0hPopeSXC0AD0Za",
    "title": "Pluto",
    "artist": "Sarah Kang, TRADE L",
    "primary": "Sarah Kang",
    "album": "Pluto",
    "year": "2023",
    "listeners": "663.3K"
  },
  {
    "id": "0G26bGmSc4pZaOA70QkMkN",
    "title": "nevermind",
    "artist": "matt matt",
    "primary": "matt matt",
    "album": "NEW TAPE",
    "year": "2026",
    "listeners": "4.8K"
  },
  {
    "id": "453TYgM0wv1TqIfhPNvTTk",
    "title": "Smoked Out Killaz",
    "artist": "Devilish Trio",
    "primary": "Devilish Trio",
    "album": "Devilish Trio",
    "year": "2017",
    "listeners": "603.3K"
  },
  {
    "id": "6jdwbcH788txYS6Doy1F1j",
    "title": "Step Back!",
    "artist": "1nonly, SXMPRA",
    "primary": "1nonly",
    "album": "Step Back!",
    "year": "2022",
    "listeners": "3.3M"
  },
  {
    "id": "3IK72tnfqeyxnlkgEngLx6",
    "title": "Limewire",
    "artist": "Berniemaceleven, Yvncc",
    "primary": "Berniemaceleven",
    "album": "Limewire",
    "year": "2020",
    "listeners": "3K"
  },
  {
    "id": "547KhAWiwo5rHZR5CbnTIm",
    "title": "Down Bad",
    "artist": "Slyye",
    "primary": "Slyye",
    "album": "Down Bad",
    "year": "2021",
    "listeners": "12.4K"
  }
];

  const artistCounts = {};
  const artistListeners = {};
  TRACKS.forEach((t) => {
    artistCounts[t.primary] = (artistCounts[t.primary] || 0) + 1;
    if (t.listeners && !artistListeners[t.primary]) artistListeners[t.primary] = t.listeners;
  });
  const sortedArtists = Object.keys(artistCounts).sort((a, b) => artistCounts[b] - artistCounts[a] || a.localeCompare(b));

  document.getElementById('statTracks').textContent = TRACKS.length;
  document.getElementById('statArtists').textContent = sortedArtists.length;
  const introCountEl = document.getElementById('introCount');
  if (introCountEl) introCountEl.textContent = TRACKS.length;

  let activeArtist = 'ALL';
  let searchQuery = '';
  let sortMode = 'default';
  let currentId = TRACKS[0].id;

  function parseListeners(str) {
    if (!str) return 0;
    const m = String(str).match(/^([\d.]+)\s*([MK])?$/i);
    if (!m) return 0;
    const val = parseFloat(m[1]);
    const mult = m[2] && m[2].toUpperCase() === 'M' ? 1e6 : (m[2] && m[2].toUpperCase() === 'K' ? 1e3 : 1);
    return val * mult;
  }

  const chipsEl = document.getElementById('artistChips');
  const listWrap = document.getElementById('groupedList');
  const embedEl = document.getElementById('spotifyEmbed');

  function renderChips() {
    const items = ['ALL', ...sortedArtists];
    chipsEl.innerHTML = items.map((a) => `
      <button type="button" class="pill-chip ${activeArtist === a ? 'active' : ''}" data-artist="${a}">
        ${a === 'ALL' ? `Semua (${TRACKS.length})` : `${a} (${artistCounts[a]})`}
      </button>
    `).join('');

    chipsEl.querySelectorAll('[data-artist]').forEach((b) => {
      b.addEventListener('click', () => {
        activeArtist = b.dataset.artist;
        renderChips();
        renderGroups();
      });
    });
  }

  function getVisibleTracks() {
    const q = searchQuery.toLowerCase();
    return TRACKS.filter((t) => {
      if (activeArtist !== 'ALL' && t.primary !== activeArtist) return false;
      if (q && !t.title.toLowerCase().includes(q) && !t.artist.toLowerCase().includes(q) && !t.album.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderGroups() {
    const filtered = getVisibleTracks();
    if (!filtered.length) {
      listWrap.innerHTML = '<p style="color:var(--muted);font-size:13px;">Tidak ada lagu yang cocok dengan pencarian.</p>';
      return;
    }

    const groups = {};
    filtered.forEach((t) => {
      if (!groups[t.primary]) groups[t.primary] = [];
      groups[t.primary].push(t);
    });

    const ordered = Object.keys(groups).sort((a, b) => {
      if (sortMode === 'listeners') {
        return parseListeners(artistListeners[b]) - parseListeners(artistListeners[a]) || a.localeCompare(b);
      }
      if (sortMode === 'year') {
        const maxA = Math.max(...groups[a].map((x) => parseInt(x.year, 10) || 0));
        const maxB = Math.max(...groups[b].map((x) => parseInt(x.year, 10) || 0));
        return maxB - maxA || a.localeCompare(b);
      }
      return groups[b].length - groups[a].length || a.localeCompare(b);
    });
    if (sortMode === 'year') {
      ordered.forEach((artist) => {
        groups[artist].sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
      });
    }
    listWrap.innerHTML = ordered.map((artist) => {
      const lCount = artistListeners[artist] ? `${artistListeners[artist]} pendengar/bln` : '';
      return `
        <div class="artist-group">
          <div class="artist-head">
            <h3>✦ ${artist}</h3>
            <span class="eyebrow">${groups[artist].length} lagu${lCount ? ' • ' + lCount : ''}</span>
          </div>
          <ul class="track-list">
            ${groups[artist].map((t) => `
              <li class="track-item ${t.id === currentId ? 'active' : ''}" data-id="${t.id}">
                <div class="t-title">
                  ${t.title}
                  <span class="t-sub">${t.album}${t.year ? ' (' + t.year + ')' : ''}</span>
                </div>
                <span class="t-meta">${t.listeners ? t.listeners + ' / bln' : ''}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }).join('');

    listWrap.querySelectorAll('.track-item').forEach((li) => {
      li.addEventListener('click', () => selectTrack(li.dataset.id));
    });
  }

  function selectTrack(id) {
    const t = TRACKS.find((x) => x.id === id) || TRACKS[0];
    currentId = t.id;
    document.getElementById('npAlbum').textContent = `Album: ${t.album}${t.year ? ' (' + t.year + ')' : ''}`;
    document.getElementById('npTitle').textContent = t.title;
    document.getElementById('npArtist').textContent = t.artist;
    document.getElementById('statListeners').textContent = t.listeners || '—';
    document.getElementById('openSpotify').href = `https://open.spotify.com/track/${t.id}`;
    embedEl.src = `https://open.spotify.com/embed/track/${t.id}?utm_source=generator`;
    renderGroups();
  }

  function stepTrack(dir) {
    const vis = getVisibleTracks();
    if (!vis.length) return;
    const idx = vis.findIndex((t) => t.id === currentId);
    const next = vis[(idx + dir + vis.length) % vis.length];
    selectTrack(next.id);
  }

  document.getElementById('btnPrev').addEventListener('click', () => stepTrack(-1));
  document.getElementById('btnNext').addEventListener('click', () => stepTrack(1));
  document.getElementById('btnShuffle')?.addEventListener('click', () => {
    const vis = getVisibleTracks();
    if (!vis.length) return;
    const pool = vis.length > 1 ? vis.filter((t) => t.id !== currentId) : vis;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) selectTrack(pick.id);
  });
  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderGroups();
  });
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderGroups();
  });

  renderChips();
  selectTrack(TRACKS[0].id);
  document.querySelectorAll('.js-year').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
