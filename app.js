/* ============================================================
   Для Анюти — Interactive Logic
   • Floating rose petals & celebration confetti
   • Dreamy Web Audio music box + Custom URL / YouTube / File + Timecode
   • Wax-sealed envelope → Perforated Vintage Coupon
   • Interactive Lambeth Cake with click/button/mic candle blowing
   ============================================================ */

(() => {
  "use strict";

  const STORAGE_MUSIC = "anyuta_bday_music_v3";
  const STORAGE_COUPON = "anyuta_bday_coupon_v1";
  const IDB_NAME = "anyuta_bday_audio_db";
  const IDB_STORE = "tracks";
  const IDB_KEY = "custom_audio_blob";

  // ------------------------------------------------------------
  // 1. Petals & Sparkle Burst Canvas
  // ------------------------------------------------------------
  const canvas = document.getElementById("petal-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const ambientPetals = [];
  const bursts = [];
  let width = window.innerWidth;
  let height = window.innerHeight;

  const isMobile = window.innerWidth <= 768;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = window.innerWidth <= 768 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const petalPalette = ["#f7cad7", "#f2a9be", "#fde3ea", "#d8738e", "#a92c49"];
  function spawnAmbientPetal(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20,
      size: 5 + Math.random() * 7,
      vy: 0.4 + Math.random() * 0.75,
      vx: -0.35 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2,
      spin: (-0.015 + Math.random() * 0.03),
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.016,
      alpha: 0.35 + Math.random() * 0.4,
      color: petalPalette[Math.floor(Math.random() * petalPalette.length)]
    };
  }
  const petalCount = isMobile ? 8 : 20;
  for (let i = 0; i < petalCount; i++) ambientPetals.push(spawnAmbientPetal(true));

  function burstConfetti(originX, originY, count = 42, spread = 1) {
    if (isMobile) count = Math.min(count, Math.max(8, Math.round(count * 0.55)));
    const colors = ["#9c203b", "#e892aa", "#f8d4de", "#d4ae6a", "#fff7f2", "#c84664"];
    const shapes = ["heart", "petal", "star", "ribbon"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (2.2 + Math.random() * 6.5) * spread;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 5 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (-0.14 + Math.random() * 0.28),
        life: 1,
        decay: 0.008 + Math.random() * 0.01,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)]
      });
    }
  }

  function drawHeart(c, s) {
    c.beginPath();
    c.moveTo(0, s * 0.35);
    c.bezierCurveTo(s * 0.65, -s * 0.25, s * 0.9, s * 0.45, 0, s);
    c.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.65, -s * 0.25, 0, s * 0.35);
    c.fill();
  }

  function drawStar(c, s) {
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const a2 = a + Math.PI / 4;
      const ox = Math.cos(a) * s;
      const oy = Math.sin(a) * s;
      const ix = Math.cos(a2) * s * 0.32;
      const iy = Math.sin(a2) * s * 0.32;
      if (i === 0) c.moveTo(ox, oy);
      else c.lineTo(ox, oy);
      c.lineTo(ix, iy);
    }
    c.closePath();
    c.fill();
  }

  function tickCanvas() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < ambientPetals.length; i++) {
      const p = ambientPetals[i];
      p.sway += p.swaySpeed;
      p.x += p.vx + Math.sin(p.sway) * 0.45;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
        ambientPetals[i] = spawnAmbientPetal(false);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.vy += 0.12;
      b.vx *= 0.985;
      b.x += b.vx;
      b.y += b.vy;
      b.rotation += b.vRot;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rotation);
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = b.color;
      if (b.shape === "heart") drawHeart(ctx, b.size * 0.9);
      else if (b.shape === "star") drawStar(ctx, b.size * 0.9);
      else if (b.shape === "ribbon") ctx.fillRect(-b.size * 0.7, -b.size * 0.25, b.size * 1.4, b.size * 0.5);
      else {
        ctx.beginPath();
        ctx.ellipse(0, 0, b.size * 0.75, b.size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(tickCanvas);
  }
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) requestAnimationFrame(tickCanvas);

  // ------------------------------------------------------------
  // 2. Scroll Reveal & Header Menu
  // ------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "140px 0px 140px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Ensure menu jump targets reveal immediately without waiting for scroll
  document.querySelectorAll('.menu-popover a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.classList.add("visible");
    });
  });

  // Cute top-right cherry charm burst
  document.getElementById("charm-pill")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.bottom, 26, 0.9);
    playChime(783.99, 0.075);
  });

  // Hero tiles reveal sincere wishes underneath + sparkle burst
  const heroWishNote = document.getElementById("hero-wish-note");
  const heroWishTag = document.getElementById("hero-wish-tag");
  const heroWishBody = document.getElementById("hero-wish-body");
  const heroTiles = document.querySelectorAll(".hero-tile");
  heroTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      heroTiles.forEach((t) => t.classList.remove("selected"));
      tile.classList.add("selected");
      if (heroWishTag && tile.dataset.wishLabel) heroWishTag.textContent = tile.dataset.wishLabel;
      if (heroWishBody && tile.dataset.wish) heroWishBody.textContent = tile.dataset.wish;
      if (heroWishNote) {
        heroWishNote.classList.remove("flash");
        void heroWishNote.offsetWidth;
        heroWishNote.classList.add("flash");
      }
      const r = tile.getBoundingClientRect();
      burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 18, 0.72);
      playChime(659.25, 0.08);
    });
  });

  document.getElementById("brand-pill")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.bottom, 16, 0.65);
  });

  // ------------------------------------------------------------
  // 3. Soft UI Sound Effects (Web Audio API)
  // ------------------------------------------------------------
  let sfxCtx = null;
  function getAudioCtx() {
    if (!sfxCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCtor) sfxCtx = new AudioContextCtor();
    }
    if (sfxCtx && sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
    return sfxCtx;
  }

  function playChime(freq = 587.33, vol = 0.07) {
    const c = getAudioCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.005, now + 0.5);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.72);
  }

  function playArpeggio(notes, gap = 0.095, vol = 0.075) {
    notes.forEach((n, idx) => {
      setTimeout(() => playChime(n, vol), idx * gap * 1000);
    });
  }

  function playBlowPuff() {
    const c = getAudioCtx();
    if (!c) return;
    const len = c.sampleRate * 0.22;
    const buffer = c.createBuffer(1, len, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 620;
    filter.Q.value = 0.9;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.09, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.22);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    noise.start();
  }

  // ------------------------------------------------------------
  // 4. Background Music Engine (Built-in Dreamy Synth + URL + YouTube + Local File + Timecode)
  // ------------------------------------------------------------
  const bgAudio = document.getElementById("bg-audio");
  const floatingBtn = document.getElementById("music-floating-btn");
  const floatingLabel = document.getElementById("music-floating-label");
  const vinylArt = document.getElementById("vinyl-art-toggle");
  const vinylPlayBtn = document.getElementById("vinyl-play-btn");
  const vinylPlayLabel = document.getElementById("vinyl-play-label");
  const vinylTrackTitle = document.getElementById("vinyl-track-title");
  const autoplayHint = document.getElementById("autoplay-hint");

  const secretBtn = document.getElementById("secret-audio-btn");
  const musicModal = document.getElementById("music-modal");
  const musicModalClose = document.getElementById("music-modal-close");
  const titleInput = document.getElementById("track-title-input");
  const urlInput = document.getElementById("track-url-input");
  const fileInput = document.getElementById("track-file-input");
  const fileDropLabel = document.getElementById("file-drop-label");
  const timeInput = document.getElementById("track-time-input");
  const volumeInput = document.getElementById("track-volume-input");
  const volumeVal = document.getElementById("track-volume-val");
  const saveMusicBtn = document.getElementById("save-music-btn");
  const resetMusicBtn = document.getElementById("reset-music-btn");
  const modalStatus = document.getElementById("music-modal-status");

  let musicConfig = loadMusicConfig();
  let isPlaying = false;
  let synthTimer = null;
  let synthStep = 0;
  let synthMaster = null;
  let currentObjectUrl = null;
  let ytPlayer = null;
  let ytReady = false;
  let ytPendingVideoId = null;
  let ytPendingStart = 0;
  let ytApiRequested = false;

  function loadMusicConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_MUSIC);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      mode: "youtube", // "synth" | "audio" | "youtube" | "file"
      title: "The Weeknd",
      url: "https://music.youtube.com/watch?v=Vb8V7o5TUyg&drli=1",
      fileName: "",
      timecodeRaw: "1:03",
      startSeconds: 63,
      volume: 55
    };
  }

  function saveMusicConfig() {
    try {
      localStorage.setItem(STORAGE_MUSIC, JSON.stringify(musicConfig));
    } catch (_) {}
  }

  function parseTimecode(raw) {
    if (!raw) return 0;
    const cleaned = String(raw).trim();
    if (!cleaned) return 0;
    if (/^\d+(\.\d+)?$/.test(cleaned)) return Math.max(0, Math.floor(Number(cleaned)));
    const parts = cleaned.split(":").map((p) => Number(p.trim()));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return 0;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return 0;
  }

  function extractYouTubeId(url) {
    if (!url) return null;
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
      if (host === "youtu.be") {
        const id = u.pathname.slice(1).split("/")[0];
        return id && id.length >= 6 ? id : null;
      }
      if (host === "youtube.com" || host === "music.youtube.com" || host === "youtube-nocookie.com") {
        if (u.searchParams.get("v")) return u.searchParams.get("v");
        const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
        if (m) return m[1];
      }
    } catch (_) {}
    return null;
  }

  // IndexedDB helpers for persisting uploaded local audio file
  function openIdb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no-idb"));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveBlobToIdb(blob) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(blob, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadBlobFromIdb() {
    try {
      const db = await openIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  }

  async function clearBlobFromIdb() {
    try {
      const db = await openIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (_) {}
  }

  // Romantic built-in Lana-inspired waltz music box + dreamy pad synth
  const chordProg = [
    // Fmaj7
    { bass: 174.61, pad: [261.63, 329.63, 392.0], bell: [523.25, 659.25, 587.33, 523.25] },
    // Em7
    { bass: 164.81, pad: [246.94, 293.66, 392.0], bell: [493.88, 587.33, 659.25, 493.88] },
    // Dm7
    { bass: 146.83, pad: [220.0, 261.63, 349.23], bell: [440.0, 523.25, 659.25, 587.33] },
    // Cmaj7
    { bass: 130.81, pad: [196.0, 246.94, 329.63], bell: [523.25, 493.88, 392.0, 329.63] }
  ];

  function startSynth() {
    stopAllPlayback(false);
    const c = getAudioCtx();
    if (!c) return false;
    if (c.state === "suspended") {
      // Autoplay might block resume until gesture
      c.resume().catch(() => {});
    }
    synthMaster = c.createGain();
    synthMaster.gain.value = (musicConfig.volume / 100) * 0.22;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1850;
    synthMaster.connect(lp);
    lp.connect(c.destination);

    const playStep = () => {
      if (!synthMaster) return;
      const chord = chordProg[Math.floor(synthStep / 4) % chordProg.length];
      const beat = synthStep % 4;
      const now = c.currentTime;

      if (beat === 0) {
        // Warm velvet pad chord
        [chord.bass, ...chord.pad].forEach((freq, idx) => {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = idx === 0 ? "sine" : "triangle";
          o.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.26 : 0.085, now + 0.5);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 3.5);
          o.connect(g);
          g.connect(synthMaster);
          o.start(now);
          o.stop(now + 3.6);
        });
      }

      // Delicate music-box bell sparkle
      const note = chord.bell[beat];
      const bell = c.createOscillator();
      const bellGain = c.createGain();
      bell.type = "sine";
      bell.frequency.setValueAtTime(note, now);
      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.linearRampToValueAtTime(0.18, now + 0.02);
      bellGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.9);
      bell.connect(bellGain);
      bellGain.connect(synthMaster);
      bell.start(now);
      bell.stop(now + 1.95);

      synthStep++;
    };

    playStep();
    synthTimer = setInterval(playStep, 820);
    setPlayingUI(true);
    return c.state === "running";
  }

  function stopSynth() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    if (synthMaster) {
      try {
        synthMaster.gain.value = 0;
        synthMaster.disconnect();
      } catch (_) {}
      synthMaster = null;
    }
  }

  function loadYouTubeApi() {
    if (ytApiRequested) return;
    ytApiRequested = true;
    window.onYouTubeIframeAPIReady = () => {
      ytReady = true;
      if (ytPendingVideoId) {
        initOrLoadYouTube(ytPendingVideoId, ytPendingStart, true);
      }
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }

  function initOrLoadYouTube(videoId, startSec, autoPlay) {
    if (!ytReady || !window.YT || !window.YT.Player) {
      ytPendingVideoId = videoId;
      ytPendingStart = startSec;
      loadYouTubeApi();
      return;
    }
    if (!ytPlayer) {
      ytPlayer = new window.YT.Player("yt-player-host", {
        height: "180",
        width: "180",
        videoId,
        playerVars: {
          autoplay: autoPlay ? 1 : 0,
          controls: 0,
          loop: 1,
          playlist: videoId,
          start: startSec,
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: (ev) => {
            ev.target.setVolume(musicConfig.volume);
            if (startSec > 0) ev.target.seekTo(startSec, true);
            if (autoPlay) {
              ev.target.playVideo();
              setPlayingUI(true);
            }
          },
          onStateChange: (ev) => {
            if (ev.data === window.YT.PlayerState.PLAYING) {
              setPlayingUI(true);
              hideAutoplayHint();
            } else if (ev.data === window.YT.PlayerState.ENDED) {
              ev.target.seekTo(musicConfig.startSeconds || 0, true);
              ev.target.playVideo();
            }
          },
          onError: () => {
            // If YouTube blocks embedding in this network/browser, fall back softly to built-in melody
            startSynth();
          }
        }
      });
    } else {
      ytPlayer.loadVideoById({ videoId, startSeconds: startSec });
      ytPlayer.setVolume(musicConfig.volume);
      if (autoPlay) {
        ytPlayer.playVideo();
        setPlayingUI(true);
      }
    }
  }

  function stopAllPlayback(updateUI = true) {
    stopSynth();
    if (bgAudio && !bgAudio.paused) bgAudio.pause();
    if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
      try { ytPlayer.pauseVideo(); } catch (_) {}
    }
    if (updateUI) setPlayingUI(false);
  }

  function setPlayingUI(playing) {
    isPlaying = playing;
    floatingBtn?.classList.toggle("playing", playing);
    vinylArt?.classList.toggle("playing", playing);
    if (floatingLabel) floatingLabel.textContent = playing ? "Грає" : "Музика";
    if (vinylPlayLabel) vinylPlayLabel.textContent = playing ? "Пауза" : "Увімкнути";
    if (vinylTrackTitle) vinylTrackTitle.textContent = "особливе привітання від хайпуліка";
  }

  function showAutoplayHint() {
    autoplayHint?.classList.add("visible");
  }
  function hideAutoplayHint() {
    autoplayHint?.classList.remove("visible");
  }

  async function startConfiguredMusic(resetToStart = false) {
    const startSec = Math.max(0, Number(musicConfig.startSeconds) || 0);
    bgAudio.volume = Math.max(0, Math.min(1, musicConfig.volume / 100));

    if (musicConfig.mode === "youtube") {
      const id = extractYouTubeId(musicConfig.url);
      if (id) {
        stopSynth();
        bgAudio.pause();
        initOrLoadYouTube(id, startSec, true);
        return true;
      }
    }

    if (musicConfig.mode === "audio" && musicConfig.url) {
      stopSynth();
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
      if (bgAudio.dataset.src !== musicConfig.url) {
        bgAudio.src = musicConfig.url;
        bgAudio.dataset.src = musicConfig.url;
        bgAudio.load();
      }
      if (resetToStart || bgAudio.currentTime < 0.2) {
        const applySeek = () => {
          try { bgAudio.currentTime = startSec; } catch (_) {}
        };
        if (bgAudio.readyState >= 1) applySeek();
        else bgAudio.addEventListener("loadedmetadata", applySeek, { once: true });
      }
      try {
        await bgAudio.play();
        setPlayingUI(true);
        hideAutoplayHint();
        return true;
      } catch (_) {
        setPlayingUI(false);
        showAutoplayHint();
        return false;
      }
    }

    if (musicConfig.mode === "file") {
      const blob = await loadBlobFromIdb();
      if (blob) {
        stopSynth();
        if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
        if (!currentObjectUrl) {
          currentObjectUrl = URL.createObjectURL(blob);
          bgAudio.src = currentObjectUrl;
          bgAudio.dataset.src = "local-file";
        }
        if (resetToStart || bgAudio.currentTime < 0.2) {
          const applySeek = () => {
            try { bgAudio.currentTime = startSec; } catch (_) {}
          };
          if (bgAudio.readyState >= 1) applySeek();
          else bgAudio.addEventListener("loadedmetadata", applySeek, { once: true });
        }
        try {
          await bgAudio.play();
          setPlayingUI(true);
          hideAutoplayHint();
          return true;
        } catch (_) {
          setPlayingUI(false);
          showAutoplayHint();
          return false;
        }
      }
    }

    // Default dreamy synth music box
    const running = startSynth();
    if (running) hideAutoplayHint();
    else showAutoplayHint();
    return running;
  }

  function toggleMusic() {
    if (isPlaying) {
      stopAllPlayback(true);
      hideAutoplayHint();
    } else {
      startConfiguredMusic(false);
    }
  }

  floatingBtn?.addEventListener("click", toggleMusic);
  vinylArt?.addEventListener("click", toggleMusic);
  vinylPlayBtn?.addEventListener("click", toggleMusic);

  // Start button in hero scrolls smoothly & kicks on music
  document.getElementById("start-btn")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 26, 0.9);
    if (!isPlaying) startConfiguredMusic(true);
    document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
  });

  // Update track title label immediately on load (music starts on clicking the pink CTA button)
  setPlayingUI(false);
  hideAutoplayHint();

  // Secret Music Settings Modal
  function populateModal() {
    titleInput.value = musicConfig.mode === "synth" ? "" : (musicConfig.title || "");
    urlInput.value = musicConfig.url || "";
    timeInput.value = musicConfig.timecodeRaw || "0:00";
    volumeInput.value = musicConfig.volume ?? 55;
    volumeVal.textContent = `${volumeInput.value}%`;
    fileDropLabel.textContent = musicConfig.mode === "file" && musicConfig.fileName
      ? `♫ Обрано: ${musicConfig.fileName}`
      : "♫ Обрати файл з пристрою (.mp3, .wav, .m4a, .ogg)";
    modalStatus.textContent = "";
  }

  secretBtn?.addEventListener("click", () => {
    populateModal();
    musicModal.classList.add("open");
  });
  musicModalClose?.addEventListener("click", () => musicModal.classList.remove("open"));
  musicModal?.addEventListener("click", (e) => {
    if (e.target === musicModal) musicModal.classList.remove("open");
  });

  volumeInput?.addEventListener("input", () => {
    const v = Number(volumeInput.value);
    volumeVal.textContent = `${v}%`;
    musicConfig.volume = v;
    if (bgAudio) bgAudio.volume = v / 100;
    if (synthMaster) synthMaster.gain.value = (v / 100) * 0.22;
    if (ytPlayer && typeof ytPlayer.setVolume === "function") {
      try { ytPlayer.setVolume(v); } catch (_) {}
    }
    saveMusicConfig();
  });

  let pendingUploadedFile = null;
  fileInput?.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    pendingUploadedFile = file;
    fileDropLabel.textContent = `♫ Обрано: ${file.name}`;
    if (!titleInput.value.trim()) {
      titleInput.value = file.name.replace(/\.[^.]+$/, "");
    }
    urlInput.value = "";
    modalStatus.textContent = "Файл готовий — натисни «Зберегти й увімкнути».";
  });

  saveMusicBtn?.addEventListener("click", async () => {
    const rawTime = timeInput.value.trim() || "0:00";
    const startSec = parseTimecode(rawTime);
    const customUrl = urlInput.value.trim();
    const customTitle = titleInput.value.trim();
    const vol = Number(volumeInput.value);

    musicConfig.timecodeRaw = rawTime;
    musicConfig.startSeconds = startSec;
    musicConfig.volume = vol;

    if (pendingUploadedFile) {
      try {
        await saveBlobToIdb(pendingUploadedFile);
      } catch (_) {}
      if (currentObjectUrl) {
        URL.revokeObjectURL(currentObjectUrl);
        currentObjectUrl = null;
      }
      musicConfig.mode = "file";
      musicConfig.url = "";
      musicConfig.fileName = pendingUploadedFile.name;
      musicConfig.title = customTitle || pendingUploadedFile.name.replace(/\.[^.]+$/, "");
      pendingUploadedFile = null;
      saveMusicConfig();
      await startConfiguredMusic(true);
      modalStatus.textContent = `Збережено! Грає з ${rawTime} ♫`;
      return;
    }

    if (customUrl) {
      const ytId = extractYouTubeId(customUrl);
      musicConfig.url = customUrl;
      musicConfig.fileName = "";
      if (ytId) {
        musicConfig.mode = "youtube";
        musicConfig.title = customTitle || "YouTube саундтрек";
      } else {
        musicConfig.mode = "audio";
        musicConfig.title = customTitle || "Особлива пісня";
      }
      saveMusicConfig();
      await startConfiguredMusic(true);
      modalStatus.textContent = ytId
        ? `YouTube підключено! Старт із ${rawTime} ♫`
        : `Посилання збережено! Старт із ${rawTime} ♫`;
      return;
    }

    saveMusicConfig();
    await startConfiguredMusic(true);
    modalStatus.textContent = `Оновлено! Гучність ${vol}%, старт із ${rawTime} ♫`;
  });

  resetMusicBtn?.addEventListener("click", async () => {
    pendingUploadedFile = null;
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    await clearBlobFromIdb();
    musicConfig = {
      mode: "synth",
      title: "Ніжна музична скринька",
      url: "",
      fileName: "",
      timecodeRaw: "0:00",
      startSeconds: 0,
      volume: Number(volumeInput.value) || 55
    };
    bgAudio.removeAttribute("src");
    bgAudio.dataset.src = "";
    saveMusicConfig();
    populateModal();
    startSynth();
    modalStatus.textContent = "Повернуто вбудовану ніжну мелодію ✨";
  });

  // Postcards sparkle on click
  document.querySelectorAll(".wish-postcard").forEach((card) => {
    card.addEventListener("click", () => {
      const r = card.getBoundingClientRect();
      burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 14, 0.65);
      playChime(783.99, 0.06);
    });
  });

  // ------------------------------------------------------------
  // 6. Interactive Wax-Sealed Envelope → Vintage Perforated Coupon
  // ------------------------------------------------------------
  const envelope = document.getElementById("gift-envelope");
  const envelopeCaption = document.getElementById("envelope-caption");
  const giftIntro = document.getElementById("gift-intro");
  const couponReveal = document.getElementById("coupon-reveal");
  const vintageCoupon = document.getElementById("vintage-coupon");
  const activateBtn = document.getElementById("activate-coupon-btn");
  const activatedNote = document.getElementById("coupon-activated-note");
  const stampDate = document.getElementById("stamp-date");
  const resetGiftBtn = document.getElementById("reset-gift-btn");

  function formatTodayUk() {
    try {
      return new Intl.DateTimeFormat("uk-UA", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(new Date());
    } catch (_) {
      return "назавжди";
    }
  }

  function applyCouponState(state) {
    if (!state) return;
    if (state.opened) {
      envelope.style.display = "none";
      envelopeCaption.style.display = "none";
      couponReveal.classList.add("visible");
      giftIntro.textContent = "Твій офіційний вінтажний купон готовий! Натисни «Активувати купон», щоб поставити печатку ♥";
    }
    if (state.activated) {
      vintageCoupon.classList.add("activated");
      stampDate.textContent = state.dateLabel || "назавжди";
      activateBtn.textContent = "Купон активовано ♥";
      activateBtn.disabled = true;
      activateBtn.style.opacity = "0.78";
      activatedNote.classList.add("visible");
      giftIntro.textContent = "Відкривай давай, не стісняйся!";
    }
  }

  try {
    const savedCoupon = JSON.parse(localStorage.getItem(STORAGE_COUPON) || "null");
    applyCouponState(savedCoupon);
  } catch (_) {}

  function openEnvelope() {
    if (envelope.classList.contains("opened")) return;
    envelope.classList.add("opened");
    const r = envelope.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 34, 0.9);
    playArpeggio([523.25, 659.25, 783.99, 1046.5], 0.085, 0.07);
    envelopeCaption.textContent = "відкривається…";

    setTimeout(() => {
      envelope.style.display = "none";
      envelopeCaption.style.display = "none";
      couponReveal.classList.add("visible");
      giftIntro.textContent = "Твій офіційний вінтажний купон готовий! Натисни «Активувати купон», щоб поставити печатку ♥";
      try {
        localStorage.setItem(STORAGE_COUPON, JSON.stringify({ opened: true, activated: false }));
      } catch (_) {}
    }, 820);
  }

  envelope?.addEventListener("click", openEnvelope);
  envelope?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  activateBtn?.addEventListener("click", () => {
    if (vintageCoupon.classList.contains("activated")) return;
    const todayLabel = formatTodayUk();
    stampDate.textContent = todayLabel;
    vintageCoupon.classList.add("activated");
    activateBtn.textContent = "Купон активовано ♥";
    activateBtn.disabled = true;
    activateBtn.style.opacity = "0.78";
    activatedNote.classList.add("visible");
    giftIntro.textContent = "Купон активовано і він твій назавжди 🎀";

    const r = vintageCoupon.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 68, 1.25);
    playArpeggio([523.25, 659.25, 783.99, 987.77, 1046.5], 0.075, 0.085);

    try {
      localStorage.setItem(STORAGE_COUPON, JSON.stringify({ opened: true, activated: true, dateLabel: todayLabel }));
    } catch (_) {}
  });

  resetGiftBtn?.addEventListener("click", () => {
    vintageCoupon.classList.remove("activated");
    couponReveal.classList.remove("visible");
    activatedNote.classList.remove("visible");
    activateBtn.disabled = false;
    activateBtn.style.opacity = "";
    activateBtn.textContent = "Активувати купон ♥";
    envelope.classList.remove("opened");
    envelope.style.display = "";
    envelopeCaption.style.display = "";
    envelopeCaption.textContent = "тисни на сердечко, щоб зламати печатку ✦";
    giftIntro.textContent = "Відкривай давай, не стісняйся!";
    try { localStorage.removeItem(STORAGE_COUPON); } catch (_) {}
  });

  // ------------------------------------------------------------
  // 7. Interactive Lambeth Cake & Blowable Candles
  // ------------------------------------------------------------
  const cakeCard = document.getElementById("cake-card");
  const cakeStage = document.getElementById("cake-stage");
  const candleCounter = document.getElementById("candle-counter");
  const candles = Array.from(document.querySelectorAll(".candle"));
  const blowAllBtn = document.getElementById("blow-all-btn");
  const micBlowBtn = document.getElementById("mic-blow-btn");
  const micStatus = document.getElementById("mic-status");
  const finalWishBanner = document.getElementById("final-wish-banner");
  const relightBtn = document.getElementById("relight-btn");

  let micStream = null;
  let micRaf = null;
  let celebrated = false;

  function countLit() {
    return candles.filter((c) => !c.classList.contains("out")).length;
  }

  function updateCandleUI() {
    const lit = countLit();
    const total = candles.length;
    if (lit > 0) {
      candleCounter.textContent = `🕯️ ${lit} з ${total} свічок горить`;
      cakeStage.classList.remove("all-out");
    } else {
      candleCounter.textContent = "✨ Усі свічки задуто — бажання летить у Всесвіт!";
      cakeStage.classList.add("all-out");
      if (!celebrated) {
        celebrated = true;
        triggerFinalWish();
      }
    }
  }

  function extinguishCandle(candle) {
    if (!candle || candle.classList.contains("out")) return;
    candle.classList.add("out");
    playBlowPuff();
    const r = candle.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + 8, 8, 0.45);
    updateCandleUI();
  }

  function triggerFinalWish() {
    stopMicListening();
    cakeCard.classList.add("wish-dim");
    finalWishBanner.classList.add("visible");
    blowAllBtn.disabled = true;
    blowAllBtn.style.opacity = "0.65";

    const r = cakeStage.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + 110, 95, 1.45);
    setTimeout(() => burstConfetti(width * 0.25, height * 0.42, 42, 1.1), 320);
    setTimeout(() => burstConfetti(width * 0.75, height * 0.42, 42, 1.1), 460);
    playArpeggio([523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98], 0.1, 0.085);

    setTimeout(() => {
      finalWishBanner.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 350);
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => extinguishCandle(candle));
  });

  blowAllBtn?.addEventListener("click", () => {
    const litCandles = candles.filter((c) => !c.classList.contains("out"));
    litCandles.forEach((c, idx) => {
      setTimeout(() => extinguishCandle(c), idx * 210);
    });
  });

  relightBtn?.addEventListener("click", () => {
    celebrated = false;
    candles.forEach((c) => c.classList.remove("out"));
    cakeCard.classList.remove("wish-dim");
    finalWishBanner.classList.remove("visible");
    blowAllBtn.disabled = false;
    blowAllBtn.style.opacity = "";
    micStatus.textContent = "";
    updateCandleUI();
    playChime(659.25, 0.07);
  });

  function stopMicListening() {
    if (micRaf) {
      cancelAnimationFrame(micRaf);
      micRaf = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (micBlowBtn) micBlowBtn.textContent = "Дмухнути в мікрофон";
  }

  micBlowBtn?.addEventListener("click", async () => {
    if (micStream) {
      stopMicListening();
      micStatus.textContent = "Мікрофон вимкнено.";
      return;
    }
    if (countLit() === 0) {
      micStatus.textContent = "Усі свічки вже задуто! Запали їх ще раз, якщо хочеш повторити.";
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micStatus.textContent = "Твій браузер не підтримує мікрофон — просто натисни на свічки або кнопку зліва 🕯️";
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const c = getAudioCtx();
      const source = c.createMediaStreamSource(micStream);
      const analyser = c.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let lastBlow = 0;

      micBlowBtn.textContent = "Зупинити мікрофон";
      micStatus.textContent = "Слухаю… легенько дмухни в мікрофон 🌬️";

      const listen = (now) => {
        if (!micStream) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        if (avg > 44 && now - lastBlow > 260) {
          lastBlow = now;
          const next = candles.find((el) => !el.classList.contains("out"));
          if (next) extinguishCandle(next);
        }
        if (countLit() > 0) micRaf = requestAnimationFrame(listen);
      };
      micRaf = requestAnimationFrame(listen);
    } catch (_) {
      micStatus.textContent = "Немає доступу до мікрофону — просто задуй свічки кліком або кнопкою зліва ♡";
    }
  });

  // Escape closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      musicModal?.classList.remove("open");
    }
  });
})();
