// lahan/script.js — Alka Spotify Playlist Library Categorized by Artist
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

  // All 45 tracks from Alka's Spotify playlists (twes, a7x, indog, kar — excluding Popular osu! Songs/Beatmaps)
  const TRACKS = [
    // TWICE (19)
    { id: '3c0CJ0DBgsGZ7I79lyx02Z', title: 'Like Ooh-Ahh', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '54mnwt3kO0uYsy0ceg14JP', title: 'What is Love?', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '1yPkYnRgZveWLCUSWX16ra', title: 'HAPPY HAPPY', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '39GvWlUAF4Y3qzboUyvBkg', title: 'Candy Pop', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '3HWOknOVmd44e1jg4g0Sga', title: 'Knock Knock', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '14rWuS6yllHOdfZ8sZsZUj', title: 'Feel Special', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '60jFaQV7Z4boGC4ob5B5c6', title: 'TT', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '6Jkcg39vqttJezD7nfqrSj', title: 'Look At Me', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '7lB4rxNVc7vm33ZSZXVRAQ', title: 'CHEER UP', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '1LQtxz9fIrZskoqDSbhKd3', title: 'Turtle', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '59TGiILFEI1NYSFcxyFiUZ', title: 'Merry & Happy', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '6ceKChoZYLdw24Ph1CDFUJ', title: 'BDZ', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '0IEVKWduAaMcZepZQVr80T', title: 'Likey', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '42H2fVCykCIgTV7bJ4dzdP', title: 'FOUR', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '3598iBWrS4JhJqP5tHlpVK', title: 'THIS IS FOR', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '4AdIi71e7MCdNwy4T9VfTW', title: 'BATTITUDE (NAYEON, JEONGYEON, MOMO, MINA)', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '6bS9w12VuyaqkbNKnw5zZE', title: '1, 3, 2 (JEONGYEON, MINA, TZUYU)', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },
    { id: '4x4cCV6mYMw1aJWyCQU9AT', title: 'FIX A DRINK (JEONGYEON)', artist: 'TWICE, JEONGYEON', primary: 'TWICE', playlist: 'twes' },
    { id: '5vK3WrTOp6rEoASx1jAsp1', title: 'DIVE', artist: 'TWICE', primary: 'TWICE', playlist: 'twes' },

    // Avenged Sevenfold (8)
    { id: '1BLfQ6dPXmuDrFmbdfW7Jl', title: 'A Little Piece of Heaven', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '5anCkDvJ17aznvK5TED5uo', title: 'Hail to the King', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '0DkmhHO4yyqCJFjosmmWPU', title: 'Almost Easy', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '4KyghCEewQOSZ4OdvQwFN3', title: 'Mattel', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '1fQaoh3imrMunWVZh5kf90', title: 'Shepherd of Fire', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '4UEo1b0wWrtHMC8bVqPiH8', title: 'Nightmare', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '2FML7gk7ac6quGFIjvkDb3', title: 'Dear God', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },
    { id: '7Hr1Ignop7cymbE3FbOtXa', title: 'So Far Away', artist: 'Avenged Sevenfold', primary: 'Avenged Sevenfold', playlist: 'a7x' },

    // NonaRia (6)
    { id: '5UE6tWu8TMW9jXLvq2Hvq5', title: 'Sampul Surat', artist: 'NonaRia', primary: 'NonaRia', playlist: 'indog' },
    { id: '1x7uj0HLO0pPSXw4HYWyPL', title: 'Sebusur Pelangi', artist: 'NonaRia, Junior Soemantri', primary: 'NonaRia', playlist: 'indog' },
    { id: '4H38SS8hKD7xp7BUPeDRr0', title: 'Sayur Labu', artist: 'NonaRia', primary: 'NonaRia', playlist: 'indog' },
    { id: '3VdEnnRIfnDaKKq4xjlMCn', title: 'Santai', artist: 'NonaRia', primary: 'NonaRia', playlist: 'indog' },
    { id: '3J0HCmpDtFtqGlX4Lx6Rt4', title: 'Maling Jemuran', artist: 'NonaRia', primary: 'NonaRia', playlist: 'indog' },
    { id: '1d5Qozzms3cdBejlLm411p', title: 'Juwita Malam', artist: 'NonaRia', primary: 'NonaRia', playlist: 'indog' },

    // $uicideboy$ (2)
    { id: '70MJkbp0HYWKYfcizNrubO', title: 'Bloody 98 (Feat. Ghostemane)', artist: '$uicideboy$, Ghostemane', primary: '$uicideboy$', playlist: 'kar' },
    { id: '0vMezqQQHkkUrYdL6mgRA2', title: 'Grey Magic', artist: '$uicideboy$, Ramirez', primary: '$uicideboy$', playlist: 'kar' },

    // Other Artists
    { id: '5fmyW3X3kncOOVlmcWhORH', title: 'Terbuang Dalam Waktu', artist: 'Barasuara', primary: 'Barasuara', playlist: 'indog' },
    { id: '3y8RcMPYG22fRnrOi4oFJ1', title: 'Nanti Kita Seperti Ini', artist: 'Batas Senja', primary: 'Batas Senja', playlist: 'indog' },
    { id: '63gCdrDtZlt1PMIGrzYEqt', title: 'Love Options', artist: 'BESTie', primary: 'BESTie', playlist: 'twes' },
    { id: '31Xl7EkoKqnCrEig0IJ9zw', title: 'One of a Kind', artist: 'Sam Ock, Sarah Kang', primary: 'Sam Ock', playlist: 'twes' },
    { id: '6oSfdiz0hPopeSXC0AD0Za', title: 'Pluto', artist: 'Sarah Kang, TRADE L', primary: 'Sarah Kang', playlist: 'twes' },
    { id: '0G26bGmSc4pZaOA70QkMkN', title: 'nevermind', artist: 'matt matt', primary: 'matt matt', playlist: 'twes' },
    { id: '453TYgM0wv1TqIfhPNvTTk', title: 'Smoked Out Killaz', artist: 'Devilish Trio', primary: 'Devilish Trio', playlist: 'kar' },
    { id: '6jdwbcH788txYS6Doy1F1j', title: 'Step Back!', artist: '1nonly, SXMPRA', primary: '1nonly', playlist: 'kar' },
    { id: '3IK72tnfqeyxnlkgEngLx6', title: 'Limewire', artist: 'Berniemaceleven, Yvncc', primary: 'Berniemaceleven', playlist: 'kar' },
    { id: '547KhAWiwo5rHZR5CbnTIm', title: 'Down Bad', artist: 'Slyye', primary: 'Slyye', playlist: 'kar' }
  ];

  // Count artists sorted by popularity
  const artistCounts = {};
  TRACKS.forEach((t) => { artistCounts[t.primary] = (artistCounts[t.primary] || 0) + 1; });
  const sortedArtists = Object.keys(artistCounts).sort((a, b) => artistCounts[b] - artistCounts[a] || a.localeCompare(b));

  document.getElementById('statTracks').textContent = TRACKS.length;
  document.getElementById('statArtists').textContent = sortedArtists.length;

  let activeArtist = 'ALL';
  let searchQuery = '';
  let currentId = TRACKS[0].id;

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
      if (q && !t.title.toLowerCase().includes(q) && !t.artist.toLowerCase().includes(q) && !t.playlist.toLowerCase().includes(q)) return false;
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

    const ordered = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length || a.localeCompare(b));
    listWrap.innerHTML = ordered.map((artist) => `
      <div class="artist-group">
        <div class="artist-head">
          <h3>✦ ${artist}</h3>
          <span class="eyebrow">${groups[artist].length} lagu</span>
        </div>
        <ul class="track-list">
          ${groups[artist].map((t) => `
            <li class="track-item ${t.id === currentId ? 'active' : ''}" data-id="${t.id}">
              <div class="t-title">
                ${t.title}
                <span class="t-sub">${t.artist}</span>
              </div>
              <span class="t-meta">#${t.playlist}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');

    listWrap.querySelectorAll('.track-item').forEach((li) => {
      li.addEventListener('click', () => selectTrack(li.dataset.id));
    });
  }

  function selectTrack(id) {
    const t = TRACKS.find((x) => x.id === id) || TRACKS[0];
    currentId = t.id;
    document.getElementById('npPlaylist').textContent = `Playlist: #${t.playlist}`;
    document.getElementById('npTitle').textContent = t.title;
    document.getElementById('npArtist').textContent = t.artist;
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
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderGroups();
  });

  renderChips();
  selectTrack(TRACKS[0].id);
})();
