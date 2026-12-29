/* ==========================================================================
   FJORD ABACUS
   A cozy pixel-art 2D HTML5 Canvas counting & arithmetic game
   set on a serene frozen Nordic fjord under shimmering aurora borealis.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CONSTANTS & NORDIC PIXEL PALETTE
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'fjord_abacus_save_v1';
  const BEADS_PER_ROD = 9;
  const ROD_META = [
    {
      place: 100,
      label: '100',
      name: 'SUN',
      base: '#d9932b',
      light: '#ffe07d',
      mid: '#f0b23e',
      dark: '#8d5318',
      glow: '#ffd966',
      text: '#ffe89a',
      symbol: 'diamond'
    },
    {
      place: 10,
      label: '10',
      name: 'ICE',
      base: '#259d93',
      light: '#8cf7df',
      mid: '#3ecfb8',
      dark: '#125958',
      glow: '#62f0d4',
      text: '#9afce7',
      symbol: 'bar'
    },
    {
      place: 1,
      label: '1',
      name: 'FIRE',
      base: '#c9524c',
      light: '#ffb3a3',
      mid: '#e87266',
      dark: '#782628',
      glow: '#ff9685',
      text: '#ffc2b6',
      symbol: 'dot'
    }
  ];

  const PALETTE = {
    skyStops: ['#091022', '#0f1c38', '#172e52', '#22466a', '#356985', '#5590a3', '#84bdca'],
    moonCore: '#f2fbff',
    moonShade: '#cde8f2',
    moonHalo: '#5690a8',
    starBright: '#f4fbff',
    starDim: '#9ec8dc',
    starGold: '#ffe9aa',
    aurora: [
      ['#2be89f', '#60f7d4', '#38bdf8', '#9980fa'],
      ['#1fd195', '#53e5c7', '#2da6e0', '#b77af5']
    ],
    farMtnDark: '#192e4b',
    farMtnMid: '#244164',
    farMtnSnow: '#c8e4ee',
    farMtnSnowShade: '#8fb4c9',
    cliffDark: '#112036',
    cliffMid: '#1e3552',
    cliffLight: '#2f4f72',
    cliffSnow: '#d6eef5',
    cliffSnowShade: '#9cc2d4',
    pineDark: '#0f2930',
    pineMid: '#1b4548',
    pineLight: '#2d635d',
    pineSnow: '#d7f0f5',
    waterfallBase: '#72c8db',
    waterfallLight: '#c8f3fa',
    waterfallFoam: '#eefcff',
    cabinWall: '#8f3734',
    cabinWallDark: '#5e2122',
    cabinRoof: '#e5f5f9',
    cabinRoofShade: '#a7cad8',
    cabinWood: '#4d3326',
    windowGlow: '#ffcb63',
    windowHot: '#fff1b5',
    waterDeep: '#102840',
    waterMid: '#193e5c',
    waterLight: '#275c7a',
    waterShimmer: '#5da6bc',
    iceLight: '#d8f2f7',
    iceMid: '#9cd0de',
    iceDark: '#5c93ab',
    woodDark: '#2c1c16',
    woodMid: '#4f3326',
    woodLight: '#754e38',
    woodHi: '#9b6e4e',
    brassDark: '#6b4c1d',
    brassMid: '#b58432',
    brassLight: '#ebc365',
    brassHi: '#fff0ad',
    ironDark: '#24303e',
    ironMid: '#485b6e',
    ironLight: '#829bb0',
    panelBg: '#102035',
    panelBgAlt: '#162d47',
    textMain: '#eaf7fb',
    textMuted: '#8eb4c7',
    textGold: '#ffe184',
    textMint: '#7cf5d8',
    textCoral: '#ff9684',
    heartFull: '#f2666b',
    heartHi: '#ffbfc0',
    heartEmpty: '#324861'
  };

  /* ------------------------------------------------------------------------
     2. CUSTOM CRISP 5x7 PIXEL BITMAP FONT
     ------------------------------------------------------------------------ */
  const FONT_5X7 = {
    '0': ['01110','10001','10011','10101','11001','10001','01110'],
    '1': ['00100','01100','00100','00100','00100','00100','01110'],
    '2': ['01110','10001','00001','00110','01000','10000','11111'],
    '3': ['11110','00001','00001','01110','00001','00001','11110'],
    '4': ['00010','00110','01010','10010','11111','00010','00010'],
    '5': ['11111','10000','11110','00001','00001','10001','01110'],
    '6': ['00110','01000','10000','11110','10001','10001','01110'],
    '7': ['11111','00001','00010','00100','01000','01000','01000'],
    '8': ['01110','10001','10001','01110','10001','10001','01110'],
    '9': ['01110','10001','10001','01111','00001','00010','01100'],
    'A': ['01110','10001','10001','11111','10001','10001','10001'],
    'B': ['11110','10001','10001','11110','10001','10001','11110'],
    'C': ['01110','10001','10000','10000','10000','10001','01110'],
    'D': ['11100','10010','10001','10001','10001','10010','11100'],
    'E': ['11111','10000','10000','11110','10000','10000','11111'],
    'F': ['11111','10000','10000','11110','10000','10000','10000'],
    'G': ['01110','10001','10000','10111','10001','10001','01111'],
    'H': ['10001','10001','10001','11111','10001','10001','10001'],
    'I': ['01110','00100','00100','00100','00100','00100','01110'],
    'J': ['00111','00010','00010','00010','10010','10010','01100'],
    'K': ['10001','10010','10100','11000','10100','10010','10001'],
    'L': ['10000','10000','10000','10000','10000','10000','11111'],
    'M': ['10001','11011','10101','10101','10001','10001','10001'],
    'N': ['10001','11001','10101','10011','10001','10001','10001'],
    'O': ['01110','10001','10001','10001','10001','10001','01110'],
    'P': ['11110','10001','10001','11110','10000','10000','10000'],
    'Q': ['01110','10001','10001','10001','10101','10010','01101'],
    'R': ['11110','10001','10001','11110','10100','10010','10001'],
    'S': ['01111','10000','10000','01110','00001','00001','11110'],
    'T': ['11111','00100','00100','00100','00100','00100','00100'],
    'U': ['10001','10001','10001','10001','10001','10001','01110'],
    'V': ['10001','10001','10001','10001','10001','01010','00100'],
    'W': ['10001','10001','10001','10101','10101','11011','10001'],
    'X': ['10001','10001','01010','00100','01010','10001','10001'],
    'Y': ['10001','10001','01010','00100','00100','00100','00100'],
    'Z': ['11111','00001','00010','00100','01000','10000','11111'],
    '+': ['00000','00100','00100','11111','00100','00100','00000'],
    '-': ['00000','00000','00000','11111','00000','00000','00000'],
    '−': ['00000','00000','00000','11111','00000','00000','00000'],
    '×': ['00000','10001','01010','00100','01010','10001','00000'],
    '=': ['00000','00000','11111','00000','11111','00000','00000'],
    ':': ['00000','00100','00100','00000','00100','00100','00000'],
    '.': ['00000','00000','00000','00000','00000','01100','01100'],
    ',': ['00000','00000','00000','00000','00100','00100','01000'],
    '!': ['00100','00100','00100','00100','00100','00000','00100'],
    '?': ['01110','10001','00001','00110','00100','00000','00100'],
    '/': ['00001','00010','00010','00100','01000','01000','10000'],
    '%': ['11001','11010','00010','00100','01000','01011','10011'],
    '[': ['01110','01000','01000','01000','01000','01000','01110'],
    ']': ['01110','00010','00010','00010','00010','00010','01110'],
    '(': ['00010','00100','01000','01000','01000','00100','00010'],
    ')': ['01000','00100','00010','00010','00010','00100','01000'],
    '·': ['00000','00000','00000','00100','00000','00000','00000'],
    '<': ['00010','00100','01000','10000','01000','00100','00010'],
    '>': ['01000','00100','00010','00001','00010','00100','01000'],
    '↑': ['00100','01110','10101','00100','00100','00100','00100'],
    '↓': ['00100','00100','00100','00100','10101','01110','00100'],
    '←': ['00000','00100','01000','11111','01000','00100','00000'],
    '→': ['00000','00100','00010','11111','00010','00100','00000'],
    ' ': ['00000','00000','00000','00000','00000','00000','00000']
  };

  const FONT_3X5 = {
    '0': ['111','101','101','101','111'],
    '1': ['010','110','010','010','111'],
    '2': ['111','001','111','100','111'],
    '3': ['111','001','111','001','111'],
    '4': ['101','101','111','001','001'],
    '5': ['111','100','111','001','111'],
    '6': ['111','100','111','101','111'],
    '7': ['111','001','001','010','010'],
    '8': ['111','101','111','101','111'],
    '9': ['111','101','111','001','111']
  };

  function drawMiniDigits(ctx, text, cx, cy, color) {
    const str = String(text);
    const totalW = str.length * 4 - 1;
    let dx = Math.round(cx - totalW / 2);
    const dy = Math.round(cy - 2.5);
    ctx.fillStyle = color;
    for (let i = 0; i < str.length; i++) {
      const g = FONT_3X5[str[i]];
      if (!g) { dx += 4; continue; }
      for (let r = 0; r < 5; r++) {
        const row = g[r];
        for (let c = 0; c < 3; c++) {
          if (row[c] === '1') ctx.fillRect(dx + c, dy + r, 1, 1);
        }
      }
      dx += 4;
    }
  }

  function measurePixelText(text, scale = 1, tracking = 1) {
    const str = String(text).toUpperCase();
    if (!str.length) return 0;
    return str.length * (5 + tracking) * scale - tracking * scale;
  }

  function drawPixelText(ctx, text, x, y, color, scale = 1, align = 'left', shadow = null, tracking = 1) {
    const str = String(text).toUpperCase();
    const width = measurePixelText(str, scale, tracking);
    let drawX = Math.round(x);
    if (align === 'center') drawX = Math.round(x - width / 2);
    else if (align === 'right') drawX = Math.round(x - width);
    const drawY = Math.round(y);

    if (shadow) {
      ctx.fillStyle = shadow;
      let sx = drawX;
      for (let i = 0; i < str.length; i++) {
        const glyph = FONT_5X7[str[i]] || FONT_5X7[' '];
        for (let r = 0; r < 7; r++) {
          const row = glyph[r];
          for (let c = 0; c < 5; c++) {
            if (row[c] === '1') {
              ctx.fillRect(sx + c * scale, drawY + r * scale + scale, scale, scale);
            }
          }
        }
        sx += (5 + tracking) * scale;
      }
    }

    ctx.fillStyle = color;
    let cx = drawX;
    for (let i = 0; i < str.length; i++) {
      const glyph = FONT_5X7[str[i]] || FONT_5X7[' '];
      for (let r = 0; r < 7; r++) {
        const row = glyph[r];
        for (let c = 0; c < 5; c++) {
          if (row[c] === '1') {
            ctx.fillRect(cx + c * scale, drawY + r * scale, scale, scale);
          }
        }
      }
      cx += (5 + tracking) * scale;
    }
  }

  /* ------------------------------------------------------------------------
     3. PERSISTENCE (localStorage)
     ------------------------------------------------------------------------ */
  const defaultSave = {
    bestScore: 0,
    bestStreak: 0,
    muted: false,
    mode: 'voyage',
    showSum: true,
    level: 1,
    friction: 'smooth' // 'high' | 'smooth'
  };
  const LEVELS = [
    { id: 1, name: 'TUTORIAL', range: '1 - 15', desc: 'STEP-BY-STEP GUIDE', startWave: 1, durationMult: 2.4, timeLimit: 180, isTutorial: true },
    { id: 2, name: 'DUAL LANES', range: '20 - 99', desc: 'BALANCE BOTH LANES', startWave: 2, durationMult: 1.05, timeLimit: 180, dualLanes: true, goalPairs: 3 },
    { id: 3, name: 'GLACIER', range: '100 - 399', desc: 'HUNDREDS + SUB', startWave: 3, durationMult: 0.96, timeLimit: 120 },
    { id: 4, name: 'SUMMIT', range: '1 - 999', desc: 'FULL + - ×', startWave: 5, durationMult: 0.88, timeLimit: 90 }
  ];
  const TUTORIAL_CARDS = [
    {
      title: 'BEAD MOVEMENT',
      lines: [
        'CLICK OR DRAG BEADS RIGHT',
        'TO ADD THEM TO YOUR COUNT.',
        'SLIDE THEM LEFT TO REST.',
        'OR USE LEFT/RIGHT ARROWS.'
      ],
      showLegend: false
    },
    {
      title: 'COLUMN VALUES',
      lines: [
        'EACH RAIL HAS ITS OWN VALUE:',
        'MOVE BETWEEN RAILS WITH',
        'UP / DOWN, TAB, OR 1-3.'
      ],
      showLegend: true
    },
    {
      title: 'TARGET SUMS',
      lines: [
        'MATCH THE FLOATING NUMBER!',
        'GREEN COLUMN = BALANCED',
        'RED COLUMN = ADJUST IT',
        'AUTO-SEALS OR PRESS SPACE.'
      ],
      showLegend: false
    }
  ];
  const TUTORIAL_STEPS = [
    {
      expr: '3',
      value: 3,
      tip: 'STEP 1/4: CLICK 3 BEADS ON 1S RAIL',
      tipShort: '1/4: SLIDE 3 ON 1S',
      focusRod: 2
    },
    {
      expr: '6',
      value: 6,
      tip: 'STEP 2/4: DRAG OR PRESS -> FOR 6',
      tipShort: '2/4: SET 1S TO 6',
      focusRod: 2
    },
    {
      expr: '10',
      value: 10,
      tip: 'STEP 3/4: SLIDE 1 BEAD ON 10S RAIL',
      tipShort: '3/4: SET 10S=1, 1S=0',
      focusRod: 1
    },
    {
      expr: '14',
      value: 14,
      tip: 'STEP 4/4: BALANCE 10S=1 & 1S=4',
      tipShort: '4/4: 10S=1 AND 1S=4',
      focusRod: 2
    }
  ];
  function getLevelConfig(id = state.level) {
    return LEVELS.find((lvl) => lvl.id === id) || LEVELS[0];
  }
  let save = { ...defaultSave };

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) save = { ...defaultSave, ...JSON.parse(raw) };
    } catch (_) {
      save = { ...defaultSave };
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (_) {
      // Storage unavailable (private mode, etc.)
    }
  }

  /* ------------------------------------------------------------------------
     4. PROCEDURAL NORDIC WEB AUDIO SYNTH
     ------------------------------------------------------------------------ */
  const Sound = (() => {
    let ctx = null;
    let noiseBuffer = null;

    function ensure() {
      if (save.muted) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (!noiseBuffer && ctx) {
        const len = Math.floor(ctx.sampleRate * 0.08);
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
        }
      }
      return ctx;
    }

    function playClack(rodIndex = 2, count = 1) {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      const baseFreq = rodIndex === 0 ? 310 : rodIndex === 1 ? 420 : 540;
      const hits = Math.min(3, Math.max(1, count));
      for (let i = 0; i < hits; i++) {
        const t = now + i * 0.026;
        // Woody resonant tap
        const osc = a.createOscillator();
        const gain = a.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(baseFreq * (1 + i * 0.08) + (Math.random() * 25 - 12), t);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, t + 0.045);
        gain.gain.setValueAtTime(0.11 / hits + 0.04, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
        osc.connect(gain);
        gain.connect(a.destination);
        osc.start(t);
        osc.stop(t + 0.06);

        // Crisp bead click transient
        if (noiseBuffer) {
          const src = a.createBufferSource();
          const filter = a.createBiquadFilter();
          const nGain = a.createGain();
          src.buffer = noiseBuffer;
          filter.type = 'bandpass';
          filter.frequency.value = baseFreq * 3.1;
          filter.Q.value = 3.2;
          nGain.gain.setValueAtTime(0.09, t);
          nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
          src.connect(filter);
          filter.connect(nGain);
          nGain.connect(a.destination);
          src.start(t);
        }
      }
    }

    function playSolve(streak = 1) {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      // Nordic pentatonic scale (D minor / F major crystalline chime)
      const scale = [587.33, 659.25, 698.46, 880.0, 987.77, 1174.66, 1318.51];
      const rootIdx = Math.min(scale.length - 3, Math.floor((streak - 1) / 2));
      const notes = [scale[rootIdx], scale[rootIdx + 1], scale[rootIdx + 2]];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.065;
        const osc = a.createOscillator();
        const overtone = a.createOscillator();
        const gain = a.createGain();
        osc.type = 'sine';
        overtone.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        overtone.frequency.setValueAtTime(freq * 2, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        const oGain = a.createGain();
        oGain.gain.value = 0.25;
        osc.connect(gain);
        overtone.connect(oGain);
        oGain.connect(gain);
        gain.connect(a.destination);
        osc.start(t);
        overtone.start(t);
        osc.stop(t + 0.45);
        overtone.stop(t + 0.45);
      });
    }

    function playReset() {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      for (let i = 0; i < 4; i++) {
        const t = now + i * 0.028;
        const osc = a.createOscillator();
        const gain = a.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580 - i * 80, t);
        osc.frequency.exponentialRampToValueAtTime(190, t + 0.045);
        gain.gain.setValueAtTime(0.07, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.connect(gain);
        gain.connect(a.destination);
        osc.start(t);
        osc.stop(t + 0.055);
      }
    }

    function playError() {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      const osc = a.createOscillator();
      const gain = a.createGain();
      osc.type = 'sawtooth';
      const filter = a.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(a.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    function playMiss() {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      [280, 210].forEach((freq, i) => {
        const t = now + i * 0.11;
        const osc = a.createOscillator();
        const gain = a.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.24);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        osc.connect(gain);
        gain.connect(a.destination);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    }

    function playLevelComplete() {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      // Joyful Nordic crystalline arpeggio fanfare
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.085;
        const osc = a.createOscillator();
        const gain = a.createGain();
        osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(gain);
        gain.connect(a.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });
    }

    function playButton() {
      const a = ensure();
      if (!a) return;
      const now = a.currentTime;
      const osc = a.createOscillator();
      const gain = a.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.045);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(a.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    return { ensure, playClack, playSolve, playReset, playError, playMiss, playLevelComplete, playButton };
  })();

  /* ------------------------------------------------------------------------
     5. CANVAS & RESPONSIVE VIRTUAL PIXEL VIEWPORT
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const bgCanvas = document.createElement('canvas');
  const bgCtx = bgCanvas.getContext('2d', { alpha: false });
  const farMtnCanvas = document.createElement('canvas');
  const farMtnCtx = farMtnCanvas.getContext('2d');
  const midMtnCanvas = document.createElement('canvas');
  const midMtnCtx = midMtnCanvas.getContext('2d');
  let farTileW = 640;
  let midTileW = 680;
  let stationTileW = 720;
  let parallax = { scroll: 0, pan: 0, targetPan: 0 };
  let icyStations = [];

  let vw = 640;
  let vh = 360;
  let isPortrait = false;
  let layout = {};
  let buttons = [];
  let hoveredButtonId = null;

  // Deterministic seeded PRNG for consistent scenic fjord generation
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let stars = [];
  let snowflakes = [];
  let frostMotes = [];
  let iceFloes = [];
  let smokePuffs = [];
  let waterfallDrops = [];
  let sceneMetrics = {};

  function resizeCanvas() {
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    isPortrait = ch > cw * 1.05;

    if (isPortrait) {
      // Cozy crisp portrait pixel grid that fills phones nicely
      const targetW = cw < 420 ? 276 : 320;
      vw = targetW;
      vh = Math.max(440, Math.round((targetW * ch) / Math.max(1, cw)));
    } else {
      // Crisp integer pixel scale for desktop & tablets
      const scale = Math.max(2, Math.floor(Math.min(cw / 480, ch / 300)));
      vw = Math.max(380, Math.round(cw / scale));
      vh = Math.max(250, Math.round(ch / scale));
    }

    canvas.width = vw;
    canvas.height = vh;
    bgCanvas.width = vw;
    bgCanvas.height = vh;

    ctx.imageSmoothingEnabled = false;
    bgCtx.imageSmoothingEnabled = false;

    computeLayout();
    generateSceneData();
    bakeStaticBackdrop();
  }

  function computeLayout() {
    const horizonY = Math.round(vh * (isPortrait ? 0.35 : 0.35));
    const waterBottomY = Math.round(vh * (isPortrait ? 0.56 : 0.62));

    // Abacus sizing responsive to both wide & tall viewports
    const padX = isPortrait ? 10 : Math.max(16, Math.round(vw * 0.06));
    const maxFrameW = isPortrait ? vw - padX * 2 : Math.min(vw - padX * 2, 460);
    const frameW = Math.max(248, maxFrameW);
    const frameH = isPortrait
      ? Math.min(198, Math.max(158, Math.round(vh * 0.33)))
      : Math.min(138, Math.max(106, Math.round(vh * 0.34)));

    const frameX = Math.round((vw - frameW) / 2);
    const footerH = isPortrait ? 30 : 24;
    const frameBottomMargin = isPortrait
      ? Math.max(16, Math.round(vh * 0.04))
      : Math.max(18, Math.round(vh * 0.05));
    const maxSafeFrameY = vh - frameH - footerH - 8;
    const frameY = Math.min(maxSafeFrameY, Math.max(horizonY + 44, vh - frameH - footerH - frameBottomMargin));

    const badgeW = isPortrait ? 30 : 40;
    const tallyW = isPortrait ? 24 : 30;
    const innerPadX = isPortrait ? 8 : 10;
    const innerPadY = isPortrait ? 12 : 9;

    const trackX = frameX + innerPadX + badgeW + 6;
    const trackRight = frameX + frameW - innerPadX - tallyW - 6;
    const trackW = Math.max(140, trackRight - trackX);
    const trackY = frameY + innerPadY;
    const trackH = frameH - innerPadY * 2;
    const rodSpacing = trackH / 3;

    // Bead dimensions sized so 9 active beads + generous gap always fit cleanly!
    const beadGap = Math.max(14, Math.round(trackW * 0.14));
    const maxBeadW = Math.floor((trackW - beadGap - (BEADS_PER_ROD - 1) * 1) / BEADS_PER_ROD);
    const beadW = Math.max(9, Math.min(isPortrait ? 15 : 22, maxBeadW));
    const beadH = Math.max(14, Math.min(isPortrait ? 24 : 23, Math.round(rodSpacing * 0.66)));
    const beadStride = beadW + 1;

    // Lantern glides cleanly above the 3-column balance bar & abacus
    const colBarH = isPortrait ? 16 : 17;
    const colBarY = frameY - colBarH - 2;
    const channelGap = colBarY - horizonY;
    const lanternY = Math.round(
      Math.min(colBarY - 24, Math.max(32, horizonY + Math.max(6, channelGap * 0.34)))
    );

    layout = {
      horizonY,
      waterBottomY,
      lanternY,
      colBar: {
        x: frameX,
        y: colBarY,
        w: frameW,
        h: colBarH
      },
      abacus: {
        x: frameX,
        y: frameY,
        w: frameW,
        h: frameH,
        footerY: frameY + frameH + 3,
        footerH,
        badgeX: frameX + innerPadX,
        badgeW,
        tallyX: frameX + frameW - innerPadX - tallyW,
        tallyW,
        trackX,
        trackW,
        trackRight,
        trackY,
        trackH,
        rodSpacing,
        beadW,
        beadH,
        beadStride,
        rodY: [0, 1, 2].map((i) => Math.round(trackY + rodSpacing * (i + 0.5)))
      }
    };
  }

  /* ------------------------------------------------------------------------
     6. FROZEN FJORD PIXEL-ART SCENE
     ------------------------------------------------------------------------ */
  function generateSceneData() {
    const rand = mulberry32(42077);
    const { horizonY } = layout;

    // Stars
    stars = [];
    const starCount = Math.round((vw * horizonY) / 1450);
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.floor(rand() * vw),
        y: Math.floor(rand() * (horizonY - 12)),
        phase: rand() * Math.PI * 2,
        speed: 1.2 + rand() * 2.2,
        big: rand() > 0.87,
        gold: rand() > 0.8
      });
    }

    // Snowflakes (3 depth planes)
    snowflakes = [];
    const flakeCount = Math.min(130, Math.round((vw * vh) / 1950));
    for (let i = 0; i < flakeCount; i++) {
      const layer = rand() < 0.52 ? 0 : rand() < 0.86 ? 1 : 2;
      snowflakes.push({
        x: rand() * vw,
        y: rand() * vh,
        layer,
        speedY: 7 + layer * 8.5 + rand() * 5,
        speedX: -3.5 - layer * 2.5 + rand() * 4.5,
        swayPhase: rand() * Math.PI * 2,
        swayAmp: 3 + layer * 3.2
      });
    }

    // Subtle floating diamond-dust frost motes for menu ambiance
    frostMotes = [];
    const moteCount = Math.min(34, Math.max(14, Math.round((vw * vh) / 7000)));
    for (let i = 0; i < moteCount; i++) {
      frostMotes.push({
        x: rand() * vw,
        y: rand() * vh,
        phase: rand() * Math.PI * 2,
        speed: 0.9 + rand() * 1.4,
        driftX: (rand() - 0.5) * 4,
        driftY: -2 - rand() * 3.5,
        cross: rand() > 0.55
      });
    }

    // Drifting pixel ice floes in the fjord channel (2 depth sub-layers)
    iceFloes = [];
    const floeCount = isPortrait ? 5 : 8;
    for (let i = 0; i < floeCount; i++) {
      const depth = i % 2 === 0 ? 0 : 1;
      iceFloes.push({
        x: rand() * vw,
        y: horizonY + 12 + depth * 12 + rand() * (vh * 0.08),
        w: (depth ? 20 : 12) + Math.floor(rand() * 24),
        h: depth ? 4 : 3,
        depth,
        speed: (rand() > 0.45 ? 1 : -1) * (1.2 + depth * 1.4 + rand() * 1.6)
      });
    }

    // Scenic key positions for moon & hero fjord elements
    sceneMetrics = {
      moonX: Math.round(vw * (isPortrait ? 0.77 : 0.73)),
      moonY: Math.round(horizonY * 0.34),
      moonR: isPortrait ? 11 : 14,
      waterfallX: Math.round(vw * 0.17),
      waterfallTopY: Math.round(horizonY * 0.55),
      waterfallBotY: horizonY + 2,
      cabinX: Math.round(vw * (isPortrait ? 0.73 : 0.82)),
      cabinY: horizonY - 12,
      boatX: Math.round(vw * (isPortrait ? 0.27 : 0.29)),
      boatY: horizonY + 11
    };

    // Seamless looping icy platforms & wooden abacus stations along the fjord waterline
    stationTileW = Math.max(vw * (isPortrait ? 1.8 : 1.25), 680);
    icyStations = [
      {
        x: 68,
        w: 84,
        h: 10,
        kind: 'station',
        hasHut: false,
        hasBoat: true,
        icicles: [8, 19, 31, 47, 63, 74]
      },
      {
        x: 248,
        w: 62,
        h: 8,
        kind: 'ice-only',
        hasHut: false,
        hasBoat: false,
        icicles: [10, 22, 39, 51]
      },
      {
        x: 412,
        w: 98,
        h: 11,
        kind: 'station',
        hasHut: true,
        hasBoat: false,
        icicles: [7, 18, 29, 44, 58, 72, 86]
      },
      {
        x: 590,
        w: 72,
        h: 9,
        kind: 'dock',
        hasHut: false,
        hasBoat: true,
        icicles: [11, 27, 42, 59]
      }
    ];

    // Animated waterfall droplets (mapped on midground ridge tile)
    waterfallDrops = [];
    for (let i = 0; i < 16; i++) {
      waterfallDrops.push({
        x: Math.floor(rand() * 7),
        y: rand(),
        speed: 0.35 + rand() * 0.35
      });
    }

    smokePuffs = [];
  }

  // Bayer 2x2 / 4x4 inspired pixel dithering helper for atmospheric gradients
  function ditheredBand(c, x, y, w, h, colorA, colorB, ratio) {
    c.fillStyle = colorA;
    c.fillRect(x, y, w, h);
    if (ratio <= 0) return;
    c.fillStyle = colorB;
    for (let py = y; py < y + h; py++) {
      for (let px = x; px < x + w; px++) {
        const bayer = ((px & 1) * 2 + (py & 1) * 3) % 4;
        if (bayer / 4 < ratio) {
          c.fillRect(px, py, 1, 1);
        }
      }
    }
  }

  function drawPineTree(c, cx, baseY, height, rand) {
    const trunkH = Math.max(2, Math.floor(height * 0.18));
    c.fillStyle = PALETTE.woodDark;
    c.fillRect(cx, baseY - trunkH, 2, trunkH);

    const tiers = Math.max(2, Math.floor(height / 5));
    let y = baseY - trunkH;
    for (let t = 0; t < tiers; t++) {
      const progress = t / tiers;
      const tierW = Math.max(3, Math.round((height * 0.56) * (1 - progress * 0.65)));
      const tierH = Math.max(4, Math.round(height * 0.34));
      for (let r = 0; r < tierH; r++) {
        const rw = Math.max(1, Math.round(tierW * (1 - r / tierH)));
        const lx = cx + 1 - Math.floor(rw / 2);
        const ry = y - r;
        c.fillStyle = r === tierH - 1 || (rand && rand() > 0.6 && r > tierH / 2)
          ? PALETTE.pineSnow
          : r % 2 === 0 ? PALETTE.pineDark : PALETTE.pineMid;
        c.fillRect(lx, ry, rw, 1);
        if (rw >= 3 && r < tierH - 1) {
          c.fillStyle = PALETTE.pineLight;
          c.fillRect(lx + rw - 1, ry, 1, 1);
        }
      }
      y -= Math.max(2, tierH - 2);
    }
  }

  // Seamless periodic ridge generator for infinite parallax mountain tiles
  function bakeParallaxMountains() {
    const { horizonY } = layout;
    const rand = mulberry32(77315);

    // --- Far Arctic Mountain Range (Atmospheric & Calm for Gameplay Clarity) ---
    farTileW = Math.max(vw, 540);
    const farH = Math.max(54, Math.round(horizonY * 0.62));
    farMtnCanvas.width = farTileW;
    farMtnCanvas.height = farH;
    farMtnCtx.imageSmoothingEnabled = false;
    farMtnCtx.clearRect(0, 0, farTileW, farH);

    const fHeights = new Array(farTileW);
    for (let x = 0; x < farTileW; x++) {
      const a = (x / farTileW) * Math.PI * 2;
      // Layered harmonics guarantee exact seamless loop at x=0 and x=farTileW
      const ridge =
        Math.pow(Math.abs(Math.sin(a * 2 + 0.4)), 0.72) * 0.48 +
        Math.pow(Math.abs(Math.sin(a * 3 - 0.9)), 0.85) * 0.34 +
        Math.abs(Math.cos(a * 5 + 1.2)) * 0.14 +
        Math.sin(a * 11) * 0.04;
      fHeights[x] = Math.round(8 + ridge * (farH - 12));
    }

    for (let x = 0; x < farTileW; x++) {
      const mh = fHeights[x];
      const topY = farH - mh;
      const prev = fHeights[(x - 1 + farTileW) % farTileW];
      const shaded = mh > prev;
      // Soft atmospheric misty blues so foreground stays ultra legible
      farMtnCtx.fillStyle = shaded ? '#1e3859' : '#2c4f75';
      farMtnCtx.fillRect(x, topY, 1, mh);
      // Moonlit snow cap along upper slopes
      const cap = Math.max(2, Math.min(14, Math.round(mh * 0.3 + Math.sin(x * 0.19) * 2)));
      farMtnCtx.fillStyle = shaded ? '#8ab0c9' : '#c6e2ee';
      farMtnCtx.fillRect(x, topY, 1, cap);
      // Atmospheric mist band fading mountain base into fjord air
      if (farH > 20) {
        farMtnCtx.fillStyle = 'rgba(132, 189, 202, 0.18)';
        farMtnCtx.fillRect(x, farH - 10, 1, 10);
        farMtnCtx.fillStyle = 'rgba(132, 189, 202, 0.24)';
        farMtnCtx.fillRect(x, farH - 4, 1, 4);
      }
    }

    // --- Midground Jagged Fjord Cliffs, Glaciers, Waterfalls & Pines ---
    midTileW = Math.max(vw, 600);
    const midH = Math.max(58, Math.round(horizonY * 0.72));
    midMtnCanvas.width = midTileW;
    midMtnCanvas.height = midH;
    midMtnCtx.imageSmoothingEnabled = false;
    midMtnCtx.clearRect(0, 0, midTileW, midH);

    // Three dramatic fjord headland masses separated by open sky valleys
    const headlands = [
      { cx: midTileW * 0.15, w: midTileW * 0.19, h: midH * 0.86, waterfall: 0.03 },
      { cx: midTileW * 0.54, w: midTileW * 0.17, h: midH * 0.68, waterfall: -0.02 },
      { cx: midTileW * 0.87, w: midTileW * 0.18, h: midH * 0.76, waterfall: null }
    ];

    const mHeights = new Array(midTileW).fill(0);
    for (let x = 0; x < midTileW; x++) {
      let best = 0;
      for (const hl of headlands) {
        const dx = Math.min(
          Math.abs(x - hl.cx),
          Math.abs(x + midTileW - hl.cx),
          Math.abs(x - midTileW - hl.cx)
        );
        if (dx < hl.w) {
          const t = dx / hl.w;
          const shape = Math.pow(1 - t * t, 0.72) * hl.h + Math.sin(x * 0.16) * 2.5;
          if (shape > best) best = shape;
        }
      }
      // Subtle low icy shoreline linking ridges
      mHeights[x] = Math.round(Math.max(4, best));
    }

    for (let x = 0; x < midTileW; x++) {
      const mh = mHeights[x];
      const topY = midH - mh;
      const prev = mHeights[(x - 1 + midTileW) % midTileW];
      const slopeRight = mh < prev;
      midMtnCtx.fillStyle = slopeRight ? '#1e3957' : '#142842';
      midMtnCtx.fillRect(x, topY, 1, mh);
      // Faceted rocky striations
      if (mh > 14 && (x + topY) % 9 < 2) {
        midMtnCtx.fillStyle = slopeRight ? '#2b4f73' : '#1c3452';
        midMtnCtx.fillRect(x, topY + 5, 1, Math.max(1, mh - 7));
      }
      // Crisp glacier snow ledge on top
      const snowH = mh > 10 ? 3 + (x % 3 === 0 ? 1 : 0) : 2;
      midMtnCtx.fillStyle = slopeRight ? '#d4edf5' : '#96c0d4';
      midMtnCtx.fillRect(x, topY, 1, snowH);
    }

    // Frozen glacier tongues & waterfalls on headlands
    headlands.forEach((hl) => {
      if (hl.waterfall === null) return;
      const wx = Math.round((hl.cx + midTileW * hl.waterfall) % midTileW);
      const wy = midH - mHeights[wx] + 4;
      const wh = mHeights[wx] - 4;
      if (wh < 10) return;
      midMtnCtx.fillStyle = PALETTE.waterfallBase;
      midMtnCtx.fillRect(wx, wy, 7, wh);
      midMtnCtx.fillStyle = PALETTE.waterfallLight;
      midMtnCtx.fillRect(wx + 2, wy, 2, wh);
      midMtnCtx.fillStyle = PALETTE.waterfallFoam;
      midMtnCtx.fillRect(wx - 2, midH - 2, 11, 2);
      // Save waterfall anchor on first headland for animated droplets
      if (!hl._recorded) {
        hl._recorded = true;
      }
    });

    // Scatter snow-dusted Nordic pines along ridge shoulders
    for (let x = 14; x < midTileW - 14; x += 22) {
      const mh = mHeights[x];
      if (mh < 10 || mh > midH - 12) continue;
      if (rand() < 0.35) continue;
      drawPineTree(midMtnCtx, x, midH - mh + 2, 9 + Math.floor(rand() * 7), rand);
    }
  }

  function bakeStaticBackdrop() {
    const c = bgCtx;
    const { horizonY } = layout;
    const rand = mulberry32(99123);

    // 1. Stepped Dithered Arctic Twilight Sky (clean calm palette for gameplay readability)
    const stops = PALETTE.skyStops;
    const bandH = Math.ceil(horizonY / stops.length);
    for (let i = 0; i < stops.length; i++) {
      const y = i * bandH;
      const h = Math.min(bandH, horizonY - y);
      if (h <= 0) break;
      const next = stops[Math.min(stops.length - 1, i + 1)];
      c.fillStyle = stops[i];
      c.fillRect(0, y, vw, h);
      if (i < stops.length - 1 && h >= 6) {
        ditheredBand(c, 0, y + h - 4, vw, 4, stops[i], next, 0.5);
        ditheredBand(c, 0, y + h - 2, vw, 2, stops[i], next, 0.75);
      }
    }

    // 2. Pale Polar Moon Halo & Cratered Pixel Moon
    const { moonX, moonY, moonR } = sceneMetrics;
    for (let dy = -moonR * 2.2; dy <= moonR * 2.2; dy++) {
      for (let dx = -moonR * 2.2; dx <= moonR * 2.2; dx++) {
        const d = Math.hypot(dx, dy);
        if (d <= moonR) continue;
        if (d <= moonR * 1.45 && ((dx + dy) & 1) === 0) {
          c.fillStyle = 'rgba(143, 198, 207, 0.24)';
          c.fillRect(moonX + dx, moonY + dy, 1, 1);
        } else if (d <= moonR * 2.05 && (dx & 1) === 0 && (dy & 1) === 0) {
          c.fillStyle = 'rgba(110, 170, 190, 0.13)';
          c.fillRect(moonX + dx, moonY + dy, 1, 1);
        }
      }
    }
    for (let dy = -moonR; dy <= moonR; dy++) {
      for (let dx = -moonR; dx <= moonR; dx++) {
        const d = Math.hypot(dx, dy);
        if (d <= moonR) {
          c.fillStyle = dx > moonR * 0.25 || dy > moonR * 0.35 ? PALETTE.moonShade : PALETTE.moonCore;
          c.fillRect(moonX + dx, moonY + dy, 1, 1);
        }
      }
    }
    c.fillStyle = '#b4d6e3';
    c.fillRect(moonX - 4, moonY - 3, 3, 2);
    c.fillRect(moonX + 2, moonY + 1, 4, 3);
    c.fillRect(moonX - 2, moonY + 5, 2, 2);

    // 3. Frozen Fjord Water Gradient (calm & clear beneath drifting runestone)
    const waterH = vh - horizonY;
    for (let y = 0; y < waterH; y++) {
      const py = horizonY + y;
      const t = y / waterH;
      if (t < 0.08) c.fillStyle = '#3f7b96';
      else if (t < 0.22) c.fillStyle = PALETTE.waterLight;
      else if (t < 0.4) c.fillStyle = PALETTE.waterMid;
      else if (t < 0.62) c.fillStyle = '#14324d';
      else c.fillStyle = PALETTE.waterDeep;
      c.fillRect(0, py, vw, 1);
      if (y % 8 === 0 && t < 0.5) {
        c.fillStyle = 'rgba(155, 218, 236, 0.08)';
        c.fillRect(0, py, vw, 1);
      }
    }

    // 4. Foreground Cracked Frozen Ice Shelf where the hero abacus rests
    const shelfY = Math.round(layout.abacus.y - 6);
    for (let x = 0; x < vw; x++) {
      const jag = Math.round(Math.sin(x * 0.055) * 3.5 + Math.cos(x * 0.13) * 2);
      const sy = shelfY + jag;
      c.fillStyle = '#99ccdc';
      c.fillRect(x, sy, 1, vh - sy);
      c.fillStyle = '#e6f7fc';
      c.fillRect(x, sy, 1, 3);
      c.fillStyle = '#5f9cb5';
      c.fillRect(x, sy + 3, 1, 2);
      // Soft icy bevel depth toward bottom edge
      if (vh - sy > 24) {
        ditheredBand(c, x, sy + 22, 1, vh - (sy + 22), '#99ccdc', '#6fa8bf', 0.45);
      }
    }

    // Subtle geometric pixel ice cracks (low contrast so abacus stays dominant)
    c.fillStyle = 'rgba(92, 148, 174, 0.55)';
    for (let i = 0; i < 9; i++) {
      let cx = Math.floor(rand() * vw);
      let cy = shelfY + 12 + Math.floor(rand() * (vh - shelfY - 16));
      for (let s = 0; s < 14; s++) {
        c.fillRect(cx, cy, 2, 1);
        cx += rand() > 0.35 ? 2 : -1;
        cy += rand() > 0.5 ? 1 : 0;
        if (cy >= vh - 2) break;
      }
    }

    // Crisp white snowbanks framing bottom corners
    for (let x = 0; x < vw; x++) {
      const leftBank = Math.max(0, 18 - x * 0.25 + Math.sin(x * 0.15) * 2);
      const rightBank = Math.max(0, 18 - (vw - x) * 0.25 + Math.cos(x * 0.14) * 2);
      const h = Math.round(Math.max(leftBank, rightBank));
      if (h > 0) {
        c.fillStyle = '#edf8fc';
        c.fillRect(x, vh - h, 1, h);
        c.fillStyle = '#c1e2ee';
        c.fillRect(x, vh - Math.max(1, h - 3), 1, Math.max(1, h - 3));
      }
    }

    // Pre-bake seamless parallax mountain strips
    bakeParallaxMountains();
  }

  function drawTiledLayer(layerCanvas, offsetX, y, tileW) {
    const start = -(((offsetX % tileW) + tileW) % tileW);
    for (let x = Math.floor(start); x < vw; x += tileW) {
      ctx.drawImage(layerCanvas, x, y);
    }
  }

  function drawIcyPlatform(x, y, w, h, icicles) {
    // Soft reflection shadow on frozen water below platform
    ctx.fillStyle = 'rgba(18, 48, 72, 0.36)';
    ctx.fillRect(x + 2, y + h, w - 4, 4);
    ctx.fillStyle = 'rgba(140, 210, 232, 0.18)';
    ctx.fillRect(x + 6, y + h + 4, w - 12, 2);

    // Sculpted glacial ice underside
    ctx.fillStyle = '#2b6787';
    ctx.fillRect(x + 3, y + h - 3, w - 6, 4);
    ctx.fillStyle = '#4e96b5';
    ctx.fillRect(x + 1, y + 2, w - 2, h - 4);
    ctx.fillStyle = '#8ad3eb';
    ctx.fillRect(x, y + 1, w, 3);

    // Crisp thick snow cap along platform top
    ctx.fillStyle = '#f2fbff';
    ctx.fillRect(x + 1, y - 1, w - 2, 3);
    ctx.fillStyle = '#cfeef8';
    ctx.fillRect(x + 2, y + 1, w - 4, 1);

    // Hanging pixel icicles
    icicles.forEach((ix, idx) => {
      if (ix >= w - 3) return;
      const ilen = 3 + ((idx * 3) % 4);
      ctx.fillStyle = '#bfeaf7';
      ctx.fillRect(x + ix, y + h - 1, 2, Math.max(2, ilen - 1));
      ctx.fillStyle = '#7fc7e0';
      ctx.fillRect(x + ix, y + h + Math.max(1, ilen - 2), 1, 2);
    });
  }

  function drawWoodenAbacusStation(st, sx, sy, time) {
    const { w, h, hasHut, hasBoat, icicles } = st;
    // 1. Base icy platform
    drawIcyPlatform(sx, sy, w, h, icicles);

    // 2. Timber boardwalk deck & stilts anchored into the ice
    const deckX = sx + 8;
    const deckW = w - 16;
    const deckY = sy - 3;
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(deckX, deckY, deckW, 2);
    ctx.fillStyle = PALETTE.woodMid;
    ctx.fillRect(deckX + 1, deckY, deckW - 2, 1);
    // Support posts dipping to snow cap
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(deckX + 2, deckY + 2, 2, 2);
    ctx.fillRect(deckX + deckW - 4, deckY + 2, 2, 2);

    if (st.kind === 'ice-only') {
      // Tiny pine & frost cairn on bare icy platform
      drawPineTree(ctx, sx + 16, sy - 1, 14, null);
      ctx.fillStyle = '#d8f2f7';
      ctx.fillRect(sx + 38, sy - 5, 5, 4);
      ctx.fillStyle = '#89cbe0';
      ctx.fillRect(sx + 39, sy - 7, 3, 2);
      return;
    }

    if (st.kind === 'dock') {
      // Small timber mooring dock + hanging lantern + wooden mini-abacus rack
      const postX = sx + 16;
      ctx.fillStyle = PALETTE.woodDark;
      ctx.fillRect(postX, deckY - 12, 2, 12);
      ctx.fillRect(postX + 2, deckY - 12, 6, 1);
      // Hanging warm lantern
      const flick = 0.8 + Math.sin(time * 5.2 + sx) * 0.16;
      ctx.fillStyle = flick > 0.85 ? PALETTE.windowHot : PALETTE.windowGlow;
      ctx.fillRect(postX + 6, deckY - 10, 2, 3);
      ctx.fillStyle = 'rgba(255, 206, 108, 0.25)';
      ctx.fillRect(postX + 4, deckY - 12, 6, 6);
      // Mini deck abacus stand
      drawMiniAbacusStand(sx + 36, deckY, time);
      if (hasBoat) drawStationBoat(sx + w - 2, sy + h + 1, time);
      return;
    }

    // 3. Full Carved Wooden Abacus Station!
    const roofX = deckX + 4;
    const roofW = deckW - 8;
    const postH = hasHut ? 18 : 16;

    // Corner timber pillars
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(roofX + 2, deckY - postH, 2, postH);
    ctx.fillRect(roofX + roofW - 4, deckY - postH, 2, postH);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(roofX + 2, deckY - postH, 1, postH);
    ctx.fillRect(roofX + roofW - 4, deckY - postH, 1, postH);

    // Optional cozy red Nordic keeper hut nestled beside the abacus stand
    if (hasHut) {
      const hx = roofX + 8;
      const hw = 22;
      ctx.fillStyle = PALETTE.cabinWallDark;
      ctx.fillRect(hx, deckY - 13, hw, 13);
      ctx.fillStyle = PALETTE.cabinWall;
      ctx.fillRect(hx + 1, deckY - 13, hw - 7, 13);
      const flick = 0.78 + Math.sin(time * 4.8 + sx) * 0.14;
      ctx.fillStyle = flick > 0.84 ? PALETTE.windowHot : PALETTE.windowGlow;
      ctx.fillRect(hx + 4, deckY - 8, 4, 4);
      ctx.fillRect(hx + 11, deckY - 8, 4, 4);
      ctx.fillStyle = 'rgba(255, 204, 102, 0.24)';
      ctx.fillRect(hx + 3, deckY - 9, 13, 6);
      // Chimney & puff trigger
      ctx.fillStyle = PALETTE.ironDark;
      ctx.fillRect(hx + hw - 5, deckY - 25, 4, 9);
    }

    // Miniature carved wooden abacus stand on the station deck!
    const abStandX = hasHut ? roofX + 38 : roofX + Math.floor(roofW / 2) - 10;
    drawMiniAbacusStand(abStandX, deckY, time);

    // Snow-dusted pitched timber canopy roof
    const canopyY = deckY - postH;
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(roofX - 2, canopyY, roofW + 4, 3);
    ctx.fillStyle = PALETTE.woodMid;
    ctx.fillRect(roofX - 1, canopyY - 2, roofW + 2, 2);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(roofX + 2, canopyY - 4, roofW - 4, 2);
    // Thick white snow blanket across the station roof
    ctx.fillStyle = '#edf9fc';
    ctx.fillRect(roofX - 1, canopyY - 3, roofW + 2, 2);
    ctx.fillRect(roofX + 3, canopyY - 5, roofW - 6, 2);
    ctx.fillStyle = '#bfe6f5';
    ctx.fillRect(roofX - 2, canopyY, roofW + 4, 1);

    // Warm hanging fjord lanterns under timber eaves + soft water glow
    const flick = 0.78 + Math.sin(time * 5.2 + sx * 0.1) * 0.15 + state.auroraBoost * 0.2;
    [roofX + 1, roofX + roofW - 3].forEach((lx) => {
      ctx.fillStyle = flick > 0.85 ? PALETTE.windowHot : PALETTE.windowGlow;
      ctx.fillRect(lx, canopyY + 3, 2, 3);
      ctx.fillStyle = 'rgba(255, 206, 106, 0.24)';
      ctx.fillRect(lx - 2, canopyY + 2, 6, 5);
      // Warm shimmer dot reflected down into the frozen fjord water
      ctx.fillStyle = 'rgba(255, 198, 92, 0.22)';
      ctx.fillRect(lx - 1 + Math.round(Math.sin(time * 2.4 + lx) * 1.5), sy + h + 3, 4, 1);
      ctx.fillRect(lx + Math.round(Math.sin(time * 2.4 + lx + 1) * 2), sy + h + 6, 2, 1);
    });

    if (hasBoat) drawStationBoat(sx + w + 4, sy + h + 1, time);
  }

  function drawMiniAbacusStand(x, deckY, time) {
    // Timber A-frame stand holding a tiny 3-rod abacus with glowing beads
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(x, deckY - 12, 20, 12);
    ctx.fillStyle = PALETTE.woodMid;
    ctx.fillRect(x + 1, deckY - 11, 18, 9);
    ctx.fillStyle = '#11253d';
    ctx.fillRect(x + 2, deckY - 10, 16, 7);
    // Tiny rods & colored runestone beads gently pulsing
    const rowCols = [ROD_META[0].light, ROD_META[1].light, ROD_META[2].light];
    for (let r = 0; r < 3; r++) {
      const ry = deckY - 9 + r * 2;
      ctx.fillStyle = '#5c7891';
      ctx.fillRect(x + 2, ry, 16, 1);
      ctx.fillStyle = rowCols[r];
      const shift = Math.round(((Math.sin(time * 1.4 + r * 1.9 + x * 0.1) + 1) * 0.5) * 3);
      ctx.fillRect(x + 3 + shift, ry, 2, 1);
      ctx.fillRect(x + 6 + shift, ry, 2, 1);
      ctx.fillRect(x + 14 - shift, ry, 2, 1);
    }
  }

  function drawStationBoat(bx, by, time) {
    const bob = Math.round(Math.sin(time * 2.1 + bx * 0.05) * 1.1);
    const y = by + bob;
    if (y >= layout.abacus.y - 12) return;
    ctx.fillStyle = 'rgba(18, 44, 68, 0.45)';
    ctx.fillRect(bx - 1, y + 4, 22, 2);
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(bx, y + 1, 20, 3);
    ctx.fillStyle = PALETTE.woodMid;
    ctx.fillRect(bx + 1, y, 18, 2);
    ctx.fillRect(bx - 1, y - 2, 2, 3);
    ctx.fillRect(bx + 19, y - 2, 2, 3);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(bx + 4, y - 1, 12, 1);
  }

  function renderAnimatedBackdrop(time, dt, auroraBoost) {
    // 1. Sky & Polar Moon base layer
    ctx.drawImage(bgCanvas, 0, 0);

    const { horizonY } = layout;
    const baseOffset = parallax.scroll + parallax.pan;

    // 2. Twinkling Pixel Stars (very slow parallax)
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const tw = Math.sin(time * s.speed + s.phase);
      if (tw < -0.55) continue;
      const sx = (((s.x - Math.round(baseOffset * 0.04)) % vw) + vw) % vw;
      ctx.fillStyle = s.gold ? PALETTE.starGold : tw > 0.35 ? PALETTE.starBright : PALETTE.starDim;
      ctx.fillRect(sx, s.y, 1, 1);
      if (s.big && tw > 0.5) {
        ctx.fillStyle = 'rgba(232, 248, 255, 0.6)';
        ctx.fillRect(sx - 1, s.y, 3, 1);
        ctx.fillRect(sx, s.y - 1, 1, 3);
      }
    }

    // 3. Shimmering Aurora Borealis Ribbons (slow upper sky parallax)
    const boostAlpha = Math.min(0.42, auroraBoost * 0.32);
    const auroraShift = baseOffset * 0.08;
    for (let r = 0; r < 2; r++) {
      const cols = PALETTE.aurora[r];
      const step = 3;
      const baseTop = r === 0 ? Math.round(horizonY * 0.14) : Math.round(horizonY * 0.25);
      for (let x = 0; x < vw; x += step) {
        const ax = x + auroraShift;
        const wave =
          Math.sin(ax * 0.014 + time * (0.42 + r * 0.16) + r * 2.1) * 13 +
          Math.sin(ax * 0.031 - time * 0.28 + r) * 5;
        const ribbonY = Math.round(baseTop + wave);
        const h = Math.round(
          (18 + auroraBoost * 15) +
          Math.sin(ax * 0.025 + time * 0.65 + r * 1.4) * 8
        );
        const intensity = 0.28 + 0.26 * Math.sin(ax * 0.042 - time * 0.85 + r * 2.5);
        if (intensity < 0.14) continue;

        ctx.globalAlpha = Math.min(0.76, intensity * (r === 0 ? 0.52 : 0.38) + boostAlpha);
        ctx.fillStyle = cols[0];
        ctx.fillRect(x, ribbonY + Math.round(h * 0.55), step, Math.round(h * 0.45));
        ctx.fillStyle = cols[1];
        ctx.fillRect(x, ribbonY + Math.round(h * 0.32), step, Math.round(h * 0.28));
        ctx.fillStyle = cols[2];
        ctx.fillRect(x, ribbonY + Math.round(h * 0.14), step, Math.round(h * 0.2));
        ctx.fillStyle = cols[3];
        ctx.fillRect(x, ribbonY, step, Math.round(h * 0.16));
      }
    }
    ctx.globalAlpha = 1;

    // 4. Layered Parallax Mountain Ranges (Far soft peaks -> Midground cliffs & glaciers)
    drawTiledLayer(farMtnCanvas, baseOffset * 0.16, horizonY - farMtnCanvas.height, farTileW);
    drawTiledLayer(midMtnCanvas, baseOffset * 0.36, horizonY - midMtnCanvas.height, midTileW);

    // Subtle animated fjord mist band along waterline for crisp depth separation
    ctx.fillStyle = 'rgba(176, 224, 238, 0.16)';
    ctx.fillRect(0, horizonY - 2, vw, 3);

    // 5. Frozen Fjord Water Reflections (Moon shimmer + Aurora mirror + icy sheen)
    const maxRefY = Math.min(vh - 10, layout.abacus.y - 6);
    const { moonX } = sceneMetrics;
    for (let y = horizonY + 2; y < maxRefY; y += 2) {
      const depth = (y - horizonY) / Math.max(1, maxRefY - horizonY);
      const ripple = Math.round(Math.sin(time * 2.4 + y * 0.42) * (2 + depth * 3));

      // Moon shimmer ribbon
      const mw = Math.max(2, Math.round(14 - depth * 6 + Math.sin(time * 2.8 + y) * 2));
      ctx.fillStyle = depth < 0.42 ? 'rgba(222, 246, 252, 0.34)' : 'rgba(182, 226, 240, 0.2)';
      ctx.fillRect(moonX - Math.floor(mw / 2) + ripple, y, mw, 1);

      // Gentle drifting aurora reflection streaks
      if ((y & 3) === 0) {
        const ax = Math.round((((vw * 0.38 - baseOffset * 0.12 + Math.sin(time * 0.65 + y * 0.12) * 26) % vw) + vw) % vw);
        const aw = 26 + Math.round(auroraBoost * 22);
        ctx.fillStyle = `rgba(70, 232, 192, ${(0.1 + auroraBoost * 0.1).toFixed(2)})`;
        ctx.fillRect(ax, y, aw, 1);
      }
    }

    // 6. Seamless Parallax Icy Platforms & Wooden Abacus Stations along waterline
    const stationShift = baseOffset * 0.58;
    const stationBaseY = horizonY + 1;
    icyStations.forEach((st) => {
      const rawX = (((st.x - stationShift) % stationTileW) + stationTileW) % stationTileW;
      // Draw wrapped copy seamlessly if entering from the right edge
      const sx0 = Math.round(rawX - 80);
      if (sx0 + st.w >= -18 && sx0 <= vw + 26) {
        drawWoodenAbacusStation(st, sx0, stationBaseY, time);
      }
      const sx1 = sx0 + stationTileW;
      if (sx1 + st.w >= -18 && sx1 <= vw + 26) {
        drawWoodenAbacusStation(st, sx1, stationBaseY, time);
      }
    });

    // Chimney smoke drifting dead-center from the keeper hut station
    if (Math.random() < dt * 2.0) {
      const hutSt = icyStations.find((s) => s.hasHut);
      if (hutSt) {
        const hx = Math.round((((hutSt.x - stationShift) % stationTileW) + stationTileW) % stationTileW) - 80 + 39;
        if (hx > -10 && hx < vw + 10) {
          smokePuffs.push({ x: hx, y: stationBaseY - 28, size: 2, life: 0, maxLife: 2.5 + Math.random() });
        }
      }
    }
    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const sp = smokePuffs[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        smokePuffs.splice(i, 1);
        continue;
      }
      sp.y -= dt * 7;
      sp.x += dt * (4 + Math.sin(time + i) * 2);
      const a = (1 - sp.life / sp.maxLife) * 0.36;
      const sz = sp.size + Math.floor((sp.life / sp.maxLife) * 3);
      ctx.fillStyle = `rgba(225, 242, 248, ${a.toFixed(2)})`;
      ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sz, Math.max(2, sz - 1));
    }

    // 7. Drifting Translucent Ice Floes (layered depth parallax across frozen water)
    for (let i = 0; i < iceFloes.length; i++) {
      const f = iceFloes[i];
      f.x += f.speed * dt;
      const wrapW = vw + 40;
      const shift = baseOffset * (f.depth ? 0.68 : 0.46);
      const fx = Math.round((((f.x - shift) % wrapW) + wrapW) % wrapW) - 20;
      const fy = Math.round(f.y);
      if (fy < layout.abacus.y - 10) {
        ctx.fillStyle = f.depth ? 'rgba(62, 118, 146, 0.5)' : 'rgba(54, 104, 132, 0.36)';
        ctx.fillRect(fx, fy + f.h - 1, f.w, 2);
        ctx.fillStyle = f.depth ? '#ddf4fa' : 'rgba(202, 236, 246, 0.72)';
        ctx.fillRect(fx + 1, fy, f.w - 2, f.h - 1);
      }
    }
  }

  function renderSnow(time, dt) {
    // 1. Parallax falling snowflakes (subtle depth drift across layers)
    const driftBase = parallax.scroll * 0.25 + parallax.pan * 0.35;
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      f.y += f.speedY * dt;
      const windX = f.speedX - (0.8 + f.layer * 1.4);
      f.x += (windX + Math.sin(time * 1.05 + f.swayPhase) * f.swayAmp) * dt;
      if (f.y > vh + 2) {
        f.y = -2;
        f.x = Math.random() * vw;
      }
      if (f.x < -3) f.x = vw + 2;
      if (f.x > vw + 3) f.x = -2;

      const pShift = f.layer === 0 ? 0.22 : f.layer === 1 ? 0.58 : 1.05;
      const fx = Math.round((((f.x - driftBase * pShift) % vw) + vw) % vw);
      const fy = Math.round(f.y);
      if (f.layer === 0) {
        ctx.fillStyle = 'rgba(205, 236, 248, 0.45)';
        ctx.fillRect(fx, fy, 1, 1);
      } else if (f.layer === 1) {
        ctx.fillStyle = 'rgba(232, 249, 255, 0.8)';
        ctx.fillRect(fx, fy, 1, 1);
      } else {
        ctx.fillStyle = 'rgba(246, 253, 255, 0.94)';
        ctx.fillRect(fx, fy, 2, 2);
      }
    }

    // 2. Subtle shimmering diamond-dust frost motes (extra delicate on menu)
    const isMenu = state.screen === 'title' || state.screen === 'levels' || state.screen === 'instructions';
    const moteBoost = isMenu ? 1.0 : 0.48;
    for (let i = 0; i < frostMotes.length; i++) {
      const m = frostMotes[i];
      m.x += m.driftX * dt;
      m.y += m.driftY * dt;
      if (m.y < -4) {
        m.y = vh + 4;
        m.x = Math.random() * vw;
      }
      if (m.x < -4) m.x = vw + 4;
      if (m.x > vw + 4) m.x = -4;

      const tw = (Math.sin(time * m.speed + m.phase) + 1) * 0.5;
      if (tw < 0.35) continue;
      const mx = Math.round(m.x);
      const my = Math.round(m.y);
      ctx.globalAlpha = (tw - 0.35) * 1.15 * moteBoost;
      ctx.fillStyle = tw > 0.78 ? '#ffffff' : '#b8f0ff';
      ctx.fillRect(mx, my, 1, 1);
      if (m.cross && tw > 0.72) {
        ctx.fillStyle = '#9fe3fa';
        ctx.fillRect(mx - 1, my, 3, 1);
        ctx.fillRect(mx, my - 1, 1, 3);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------------------
     7. PIXEL UI PANEL & BUTTON HELPERS
     ------------------------------------------------------------------------ */
  function drawPixelPanel(x, y, w, h, options = {}) {
    const {
      bg = PALETTE.panelBg,
      border = PALETTE.brassMid,
      borderHi = PALETTE.brassLight,
      borderDark = PALETTE.brassDark,
      shadow = true
    } = options;

    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);

    if (shadow) {
      ctx.fillStyle = 'rgba(6, 12, 24, 0.55)';
      ctx.fillRect(x + 2, y + 3, w, h);
    }
    ctx.fillStyle = borderDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = border;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = borderHi;
    ctx.fillRect(x + 1, y + 1, w - 3, 1);
    ctx.fillRect(x + 1, y + 1, 1, h - 3);
    ctx.fillStyle = bg;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  }

  function drawPixelButton(btn, isHovered) {
    const { x, y, w, h, label, accent = 'brass', scale = 1, active = false } = btn;
    const schemes = {
      brass: {
        bg: isHovered || active ? '#3c5368' : '#1b3149',
        border: isHovered || active ? PALETTE.brassHi : PALETTE.brassMid,
        hi: PALETTE.brassHi,
        dark: PALETTE.brassDark,
        text: isHovered || active ? PALETTE.textGold : PALETTE.textMain
      },
      emerald: {
        bg: isHovered || active ? '#1e6e67' : '#154d4f',
        border: isHovered || active ? '#9efce7' : '#43d6b8',
        hi: '#bafff0',
        dark: '#0f3338',
        text: '#ebfffb'
      },
      coral: {
        bg: isHovered ? '#7a3335' : '#4f2228',
        border: isHovered ? '#ffbfb2' : '#cf6158',
        hi: '#ffd5cc',
        dark: '#311419',
        text: '#ffe8e3'
      },
      slate: {
        bg: isHovered || active ? '#284a69' : '#162c44',
        border: isHovered || active ? '#9fe2f2' : '#4a7a96',
        hi: '#c4f0fa',
        dark: '#0c1b2c',
        text: isHovered || active ? '#ffffff' : PALETTE.textMuted
      },
      icePrimary: {
        bg: isHovered ? '#eefaff' : '#cfeefc',
        border: isHovered ? '#ffffff' : '#7fd8f5',
        hi: '#ffffff',
        dark: '#1c5373',
        text: '#0c2c47'
      },
      ice: {
        bg: isHovered || active ? 'rgba(40, 92, 130, 0.94)' : 'rgba(18, 48, 76, 0.9)',
        border: isHovered || active ? '#eafaff' : '#78cde8',
        hi: '#f2fcff',
        dark: '#0d2640',
        text: isHovered || active ? '#ffffff' : '#dcf4fc'
      },
      iceOff: {
        bg: isHovered ? 'rgba(72, 54, 78, 0.92)' : 'rgba(30, 36, 56, 0.9)',
        border: isHovered ? '#ffd4db' : '#7b8ca8',
        hi: '#e8f1fa',
        dark: '#111a2b',
        text: isHovered ? '#ffffff' : '#b8cee0'
      }
    };
    const sc = schemes[accent] || schemes.brass;
    const pressY = isHovered ? 0 : 1;

    ctx.fillStyle = 'rgba(4, 10, 20, 0.5)';
    ctx.fillRect(x + 1, y + 2, w, h);
    ctx.fillStyle = sc.dark;
    ctx.fillRect(x, y + pressY, w, h);
    ctx.fillStyle = sc.border;
    ctx.fillRect(x + 1, y + pressY, w - 2, h - 1);
    ctx.fillStyle = sc.hi;
    ctx.fillRect(x + 1, y + pressY, w - 2, 1);
    ctx.fillStyle = sc.bg;
    ctx.fillRect(x + 2, y + pressY + 1, w - 4, h - 3);

    // Optional soft frost highlight shine on primary icy buttons
    if (btn.sheen) {
      const sx = x + 3 + Math.round(((btn.sheen * (w + 26)) % (w + 26)) - 14);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 2, y + pressY + 1, w - 4, h - 3);
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.fillRect(sx, y + pressY + 1, 5, h - 3);
      ctx.fillRect(sx + 6, y + pressY + 1, 2, h - 3);
      ctx.restore();
    }

    const textY = y + pressY + Math.floor((h - 7 * scale) / 2);
    const labelShadow = accent === 'icePrimary' ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
    const textX = btn.textOffsetX ? x + w / 2 + btn.textOffsetX : x + w / 2;
    drawPixelText(ctx, label, textX, textY, sc.text, scale, 'center', labelShadow);
  }

  function registerButton(id, x, y, w, h, label, onClick, opts = {}) {
    buttons.push({
      id,
      x: Math.round(x),
      y: Math.round(y),
      w: Math.round(w),
      h: Math.round(h),
      label,
      onClick,
      ...opts
    });
  }

  /* ------------------------------------------------------------------------
     8. GAME STATE, ABACUS MODEL & PHYSICS
     ------------------------------------------------------------------------ */
  const state = {
    screen: 'title', // 'title' | 'levels' | 'instructions' | 'playing' | 'paused' | 'gameover'
    mode: save.mode || 'voyage',
    level: save.level || 1,
    rods: [0, 0, 0], // Active counts (0..9) pushed to the RIGHT on each rod [100s, 10s, 1s]
    selectedRod: 2,
    beadPos: [
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD)
    ],
    beadVel: [
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD)
    ],
    beadGlow: [
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD),
      new Float32Array(BEADS_PER_ROD)
    ],
    rodPulse: [0, 0, 0],
    hoveredBead: null, // { rod, bead }
    tutorialActive: false,
    tutorialPage: 0,
    titleIntro: 0,
    frictionBlend: save.friction === 'high' ? 1 : 0, // 0 = icy zero-friction, 1 = rough high-friction
    frictionFlash: 0,
    screenFade: 0,
    lastScreen: 'title',
    inputMode: 'mouse', // 'mouse' | 'keyboard'
    score: 0,
    solved: 0,
    streak: 0,
    maxStreak: 0,
    lives: 3,
    timeLeft: 180,
    completionTime: 0,
    gameOverReason: 'FJORD RESTS',
    wave: 1,
    activeLane: 0,
    laneRods: [[0, 0, 0], [0, 0, 0]],
    laneTargets: [null, null],
    icebergs: [
      { rod: 0, phase: 0.0, w: 22, speed: 0.55 },
      { rod: 1, phase: 2.3, w: 22, speed: 0.45 }
    ],
    target: null, // { expr, value, progress, speed, matchTimer, hintText, hintTimer }
    particles: [],
    popups: [],
    shakeTime: 0,
    shakeMag: 0,
    auroraBoost: 0,
    titleDemoTimer: 0,
    lastFeedback: '',
    feedbackTimer: 0,
    pointer: { x: 0, y: 0, down: false },
    drag: null // { rod, beadIndex, startX, currentOffset, moved }
  };

  function beadBounds(beadIdx) {
    const ab = layout.abacus;
    const min = ab.trackX + beadIdx * ab.beadStride;
    const max = ab.trackRight - ab.beadW - (BEADS_PER_ROD - 1 - beadIdx) * ab.beadStride;
    return { min, max, mid: (min + max) * 0.5 };
  }

  function getActiveIcebergOnRod(rodIdx, timeSec = performance.now() / 1000) {
    if (state.screen !== 'playing' || state.level !== 2) return null;
    const ab = layout.abacus;
    if (!ab || !ab.trackW) return null;
    const berg = state.icebergs.find((ig) => ig.rod === rodIdx);
    if (!berg) return null;
    const cyc = Math.sin(timeSec * berg.speed + berg.phase);
    // Periodically opens a wide safe window so puzzles are NEVER impossible!
    const blocking = cyc > 0.15;
    const xFrac = 0.28 + 0.44 * ((Math.sin(timeSec * (berg.speed * 0.65) + berg.phase) + 1) * 0.5);
    const x = ab.trackX + ab.trackW * xFrac - berg.w * 0.5;
    return { x, w: berg.w, blocking, alpha: blocking ? 0.92 : 0.28 };
  }

  function renderLevel2Icebergs(rodIdx, ry, beadH, timeSec) {
    const ig = getActiveIcebergOnRod(rodIdx, timeSec);
    if (!ig) return;
    const bx = Math.round(ig.x);
    const by = Math.round(ry - beadH * 0.5 - 3);
    const bh = beadH + 6;
    ctx.save();
    ctx.globalAlpha = ig.alpha;
    if (ig.blocking) {
      // Solid glacial iceberg obstacle
      ctx.fillStyle = '#1b4f6e';
      ctx.fillRect(bx, by + 2, ig.w, bh - 2);
      ctx.fillStyle = '#6fd3f0';
      ctx.fillRect(bx + 1, by + 1, ig.w - 2, bh - 4);
      ctx.fillStyle = '#eefbff';
      ctx.fillRect(bx + 3, by, ig.w - 6, 3);
      ctx.fillStyle = '#0d2c42';
      ctx.fillRect(bx + Math.floor(ig.w / 2) - 1, by + 5, 2, bh - 9);
    } else {
      // Safe open-route ghost outline
      ctx.strokeStyle = '#9ceeff';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, ig.w - 1, bh - 1);
    }
    ctx.restore();
  }

  function resolveBeadCollisions(rodIdx, anchorIdx = -1, emitFx = false) {
    const pos = state.beadPos[rodIdx];
    const vel = state.beadVel[rodIdx];
    const ab = layout.abacus;
    const stride = ab.beadStride;

    // 1. Clamp anchor (or all beads) strictly inside rail boundaries
    if (anchorIdx >= 0 && anchorIdx < BEADS_PER_ROD) {
      const b = beadBounds(anchorIdx);
      if (pos[anchorIdx] < b.min) {
        pos[anchorIdx] = b.min;
        if (vel[anchorIdx] < 0) vel[anchorIdx] = 0;
      } else if (pos[anchorIdx] > b.max) {
        pos[anchorIdx] = b.max;
        if (vel[anchorIdx] > 0) vel[anchorIdx] = 0;
      }
      // Push beads to the RIGHT of anchor
      for (let i = anchorIdx + 1; i < BEADS_PER_ROD; i++) {
        const minSep = pos[i - 1] + stride;
        if (pos[i] < minSep) {
          if (emitFx && minSep - pos[i] > 1.2 && Math.random() < 0.25) {
            state.particles.push({
              x: pos[i],
              y: ab.rodY[rodIdx] + (Math.random() * 8 - 4),
              vx: 14 + Math.random() * 16,
              vy: -10 - Math.random() * 12,
              life: 0,
              maxLife: 0.18,
              color: ROD_META[rodIdx].light,
              size: 1
            });
          }
          pos[i] = minSep;
          if (vel[i] < vel[i - 1]) vel[i] = vel[i - 1] * 0.85;
        }
      }
      // Push beads to the LEFT of anchor
      for (let i = anchorIdx - 1; i >= 0; i--) {
        const maxSep = pos[i + 1] - stride;
        if (pos[i] > maxSep) {
          if (emitFx && pos[i] - maxSep > 1.2 && Math.random() < 0.25) {
            state.particles.push({
              x: pos[i] + ab.beadW,
              y: ab.rodY[rodIdx] + (Math.random() * 8 - 4),
              vx: -14 - Math.random() * 16,
              vy: -10 - Math.random() * 12,
              life: 0,
              maxLife: 0.18,
              color: ROD_META[rodIdx].light,
              size: 1
            });
          }
          pos[i] = maxSep;
          if (vel[i] > vel[i + 1]) vel[i] = vel[i + 1] * 0.85;
        }
      }
    }

    // 2. Two-pass global non-overlap & hard rail-wall constraint enforcement
    // Left-to-right wall + separation pass
    if (pos[0] < ab.trackX) {
      pos[0] = ab.trackX;
      if (vel[0] < 0) vel[0] = 0;
    }
    for (let i = 1; i < BEADS_PER_ROD; i++) {
      const minX = pos[i - 1] + stride;
      if (pos[i] < minX) {
        pos[i] = minX;
        if (vel[i] < vel[i - 1]) vel[i] = vel[i - 1] * 0.5;
      }
    }
    // Right-to-left wall + separation pass
    const lastIdx = BEADS_PER_ROD - 1;
    const rightWall = ab.trackRight - ab.beadW;
    if (pos[lastIdx] > rightWall) {
      pos[lastIdx] = rightWall;
      if (vel[lastIdx] > 0) vel[lastIdx] = 0;
    }
    for (let i = lastIdx - 1; i >= 0; i--) {
      const maxX = pos[i + 1] - stride;
      if (pos[i] > maxX) {
        pos[i] = maxX;
        if (vel[i] > vel[i + 1]) vel[i] = vel[i + 1] * 0.5;
      }
    }
  }

  function countActiveBeadsFromPositions(rodIdx, velLookaheadSec = 0) {
    const pos = state.beadPos[rodIdx];
    const vel = state.beadVel[rodIdx];
    let count = 0;
    for (let b = 0; b < BEADS_PER_ROD; b++) {
      const { mid } = beadBounds(b);
      if (pos[b] + vel[b] * velLookaheadSec >= mid) {
        count++;
      }
    }
    return count;
  }

  function getPreviewRodCount(rodIdx) {
    if (state.drag && state.drag.rod === rodIdx && state.drag.moved) {
      return countActiveBeadsFromPositions(rodIdx);
    }
    return state.rods[rodIdx];
  }

  function getAbacusValue(usePreview = false) {
    if (usePreview) {
      return getPreviewRodCount(0) * 100 + getPreviewRodCount(1) * 10 + getPreviewRodCount(2);
    }
    return state.rods[0] * 100 + state.rods[1] * 10 + state.rods[2];
  }

  function getColumnBalance(targetValue = state.target ? state.target.value : null) {
    return ROD_META.map((meta, r) => {
      const currentDigit = getPreviewRodCount(r);
      const currentSum = currentDigit * meta.place;
      const hasTarget = typeof targetValue === 'number';
      const targetDigit = hasTarget ? Math.floor(targetValue / meta.place) % 10 : null;
      const targetSum = hasTarget ? targetDigit * meta.place : null;
      const balanced = hasTarget ? currentDigit === targetDigit : null;
      const diff = hasTarget ? currentDigit - targetDigit : 0;
      return {
        rod: r,
        place: meta.place,
        label: `${meta.label}S`,
        shortLabel: meta.label,
        currentDigit,
        currentSum,
        targetDigit,
        targetSum,
        diff,
        balanced
      };
    });
  }

  function beadTargetX(rodIdx, beadIdx, count = state.rods[rodIdx]) {
    const ab = layout.abacus;
    const isActive = beadIdx >= BEADS_PER_ROD - count;
    if (!isActive) {
      // Resting cleanly on the LEFT rail
      return ab.trackX + beadIdx * ab.beadStride;
    }
    // Active beads packed snugly against the RIGHT tally rail
    const slotFromRight = BEADS_PER_ROD - 1 - beadIdx;
    return ab.trackRight - ab.beadW - slotFromRight * ab.beadStride;
  }

  function snapBeadsImmediate() {
    for (let r = 0; r < 3; r++) {
      for (let b = 0; b < BEADS_PER_ROD; b++) {
        state.beadPos[r][b] = beadTargetX(r, b);
        state.beadVel[r][b] = 0;
      }
    }
  }

  function setRodCount(rodIdx, newCount, playAudio = true) {
    const clamped = Math.max(0, Math.min(BEADS_PER_ROD, newCount));
    const prev = state.rods[rodIdx];
    if (clamped === prev) return;
    state.rods[rodIdx] = clamped;
    state.selectedRod = rodIdx;
    state.rodPulse[rodIdx] = 1;

    // Pulse glow across every bead that moved
    const lo = Math.min(BEADS_PER_ROD - prev, BEADS_PER_ROD - clamped);
    const hi = Math.max(BEADS_PER_ROD - prev, BEADS_PER_ROD - clamped);
    for (let b = Math.max(0, lo); b < Math.min(BEADS_PER_ROD, hi); b++) {
      state.beadGlow[rodIdx][b] = 1;
    }

    // Emit crisp frost puffs at the boundary bead
    const delta = Math.abs(clamped - prev);
    const ab = layout.abacus;
    const moveBead = clamped > prev
      ? BEADS_PER_ROD - clamped
      : BEADS_PER_ROD - prev;
    const bx = Math.round(beadTargetX(rodIdx, Math.max(0, Math.min(BEADS_PER_ROD - 1, moveBead))) + ab.beadW / 2);
    const by = ab.rodY[rodIdx];
    const puffCount = Math.min(8, 3 + delta);
    for (let i = 0; i < puffCount; i++) {
      state.particles.push({
        x: bx + (Math.random() * 8 - 4),
        y: by + (Math.random() * 8 - 4),
        vx: (clamped > prev ? 1 : -1) * (14 + Math.random() * 28),
        vy: -12 - Math.random() * 22,
        life: 0,
        maxLife: 0.24 + Math.random() * 0.18,
        color: i % 2 === 0 ? ROD_META[rodIdx].light : PALETTE.iceLight,
        size: i === 0 ? 2 : 1
      });
    }

    if (playAudio) Sound.playClack(rodIdx, delta);
  }

  function resetAbacus(playAudio = true) {
    const hadAny = state.rods[0] || state.rods[1] || state.rods[2];
    state.rods = [0, 0, 0];
    if (playAudio && hadAny) {
      Sound.playReset();
    }
  }

  /* ------------------------------------------------------------------------
     9. TARGET GENERATOR & SCORING
     ------------------------------------------------------------------------ */
  function makeComplexTwoDigitPair() {
    const pick = Math.random();
    if (pick < 0.45) {
      const a = randInt(16, 58);
      const b = randInt(12, 39);
      return { expr: `${a} + ${b}`, value: a + b };
    } else if (pick < 0.85) {
      const a = randInt(48, 98);
      const b = randInt(14, Math.min(44, a - 12));
      return { expr: `${a} - ${b}`, value: a - b };
    }
    const a = randInt(3, 9);
    const b = randInt(4, 9);
    return { expr: `${a} × ${b}`, value: a * b };
  }

  function isLaneBalanced(laneIdx) {
    const tgt = state.laneTargets[laneIdx];
    const rods = laneIdx === state.activeLane ? state.rods : state.laneRods[laneIdx];
    if (!tgt || !rods) return false;
    return (rods[0] * 100 + rods[1] * 10 + rods[2]) === tgt.value;
  }

  function switchLane(idx) {
    if (state.level !== 2 || idx === state.activeLane) return;
    // Save current lane's beads, swap to target lane, and snap smoothly
    state.laneRods[state.activeLane] = [...state.rods];
    state.activeLane = idx;
    state.rods = [...state.laneRods[idx]];
    state.target = state.laneTargets[idx];
    Sound.playButton();
  }

  function generateTarget() {
    const solved = state.solved;
    const lvl = getLevelConfig(state.level);
    const wave = lvl.startWave + Math.floor(solved / 4);
    state.wave = wave;

    // Level 2 Dual-Lane Puzzle: two separate abacus lanes with complex two-digit sums
    if (lvl.dualLanes) {
      const p0 = makeComplexTwoDigitPair();
      const p1 = makeComplexTwoDigitPair();
      state.laneRods = [[0, 0, 0], [0, 0, 0]];
      state.laneTargets = [
        { expr: p0.expr, value: p0.value, progress: 0, duration: 999, matchTimer: 0, spawnPop: 1, shake: 0 },
        { expr: p1.expr, value: p1.value, progress: 0, duration: 999, matchTimer: 0, spawnPop: 1, shake: 0 }
      ];
      state.activeLane = 0;
      state.rods = [0, 0, 0];
      state.target = state.laneTargets[0];
      snapBeadsImmediate();
      return;
    }

    let value = 1;
    let expr = '1';
    const roll = Math.random();

    if (state.level === 1 && solved < TUTORIAL_STEPS.length) {
      const step = TUTORIAL_STEPS[solved];
      state.wave = 1;
      state.selectedRod = step.focusRod;
      state.target = {
        expr: step.expr,
        value: step.value,
        progress: 0,
        duration: 999, // No timer pressure during beginner tutorial!
        matchTimer: 0,
        spawnPop: 1,
        shake: 0,
        tutorialTip: step.tip,
        tutorialTipShort: step.tipShort,
        isTutorial: true
      };
      return;
    }

    if (wave === 1) {
      // Easy practice after tutorial steps: simple 1–15 sums
      value = randInt(2, 15);
      expr = String(value);
    } else if (wave === 2) {
      // Full two-digit mastery (or simple add)
      if (roll < 0.72) {
        value = randInt(12, 95);
        expr = String(value);
      } else {
        const a = randInt(5, 29);
        const b = randInt(3, 19);
        value = a + b;
        expr = `${a} + ${b}`;
      }
    } else if (wave === 3) {
      // Introduce the golden 100s rod!
      if (roll < 0.65) {
        value = randInt(101, 399);
        expr = String(value);
      } else {
        const a = randInt(18, 65);
        const b = randInt(12, 34);
        value = a + b;
        expr = `${a} + ${b}`;
      }
    } else if (wave === 4) {
      if (roll < 0.4) {
        value = randInt(120, 680);
        expr = String(value);
      } else if (roll < 0.72) {
        const a = randInt(40, 180);
        const b = randInt(15, 75);
        value = a + b;
        expr = `${a} + ${b}`;
      } else {
        const a = randInt(35, 99);
        const b = randInt(11, a - 5);
        value = a - b;
        expr = `${a} - ${b}`;
      }
    } else {
      // Full fjord mastery (1..999 with mental arithmetic)
      if (roll < 0.34) {
        value = randInt(110, 999);
        expr = String(value);
      } else if (roll < 0.66) {
        const a = randInt(50, 420);
        const b = randInt(25, 260);
        value = a + b;
        expr = `${a} + ${b}`;
      } else if (roll < 0.9) {
        const a = randInt(90, 520);
        const b = randInt(18, Math.min(220, a - 12));
        value = a - b;
        expr = `${a} - ${b}`;
      } else {
        const a = randInt(3, 12);
        const b = randInt(4, 12);
        value = a * b;
        expr = `${a} × ${b}`;
      }
    }

    // Drift duration scales kindly with wave, selected level & expression complexity
    const baseTime = expr.includes('+') || expr.includes('-') || expr.includes('×') ? 26 : 22;
    const speedFactor = Math.min(0.45, Math.max(0, wave - lvl.startWave) * 0.05);
    const duration = Math.max(12, baseTime * lvl.durationMult * (1 - speedFactor));

    state.target = {
      expr,
      value,
      progress: 0, // 0 = spawned right, 1 = reached cliff pier left
      duration,
      matchTimer: 0,
      spawnPop: 1,
      shake: 0
    };
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function startGame(mode = state.mode, levelId = state.level) {
    Sound.ensure();
    Sound.playButton();
    state.mode = mode;
    state.level = levelId;
    save.mode = mode;
    save.level = levelId;
    persistSave();

    state.screen = 'playing';
    state.tutorialActive = levelId === 1;
    state.tutorialPage = 0;
    state.score = 0;
    state.solved = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.lives = 3;
    state.timeLeft = getLevelConfig(levelId).timeLimit || 120;
    state.completionTime = 0;
    state.gameOverReason = 'FJORD RESTS';
    state.wave = getLevelConfig(levelId).startWave;
    state.activeLane = 0;
    state.laneRods = [[0, 0, 0], [0, 0, 0]];
    state.laneTargets = [null, null];
    state.rods = [0, 0, 0];
    state.selectedRod = 2;
    state.drag = null;
    state.hoveredBead = null;
    state.rodPulse = [0, 0, 0];
    for (let r = 0; r < 3; r++) state.beadGlow[r].fill(0);
    state.particles = [];
    state.popups = [];
    state.auroraBoost = 0.25;
    state.shakeTime = 0;
    state.frictionFlash = 0;
    state.lastFeedback = '';
    state.feedbackTimer = 0;
    snapBeadsImmediate();
    generateTarget();
  }

  function getLanternPosition() {
    const t = state.target;
    const margin = isPortrait ? 52 : 90;
    const startX = vw - margin;
    const endX = margin;
    if (state.mode === 'zen' || !t || t.isTutorial) {
      return { x: vw / 2, y: layout.lanternY };
    }
    return {
      x: startX + (endX - startX) * t.progress,
      y: layout.lanternY
    };
  }

  function spawnSolveBurst(x, y, count = 26) {
    const colors = [PALETTE.textGold, PALETTE.textMint, PALETTE.iceLight, '#ffffff', '#ff9684'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 28 + Math.random() * 68;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 14,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        color: colors[i % colors.length],
        size: Math.random() > 0.5 ? 2 : 1
      });
    }
  }

  function confirmSolve(isManual = false) {
    if (state.screen !== 'playing' || !state.target) return;
    const val = getAbacusValue();
    const pos = getLanternPosition();

    // Level 2 Dual-Lane completion check: BOTH lanes must be balanced!
    if (state.level === 2 && getLevelConfig(2).dualLanes) {
      state.laneRods[state.activeLane] = [...state.rods];
      const bothOk = isLaneBalanced(0) && isLaneBalanced(1);
      if (!bothOk) {
        if (isManual) {
          const other = state.activeLane === 0 ? 1 : 0;
          if (isLaneBalanced(state.activeLane) && !isLaneBalanced(other)) {
            switchLane(other);
            state.popups.push({
              x: vw / 2,
              y: layout.abacus.y - 16,
              text: `LANE ${other === 0 ? 'A' : 'B'} NEEDS BALANCE`,
              color: '#ffd98a',
              life: 0,
              maxLife: 1.0
            });
          } else {
            Sound.playError();
            state.target.shake = 0.25;
            state.popups.push({
              x: pos.x,
              y: pos.y - 14,
              text: 'BALANCE BOTH LANES',
              color: PALETTE.textCoral,
              life: 0,
              maxLife: 0.9
            });
          }
        }
        return;
      }
      // Both lanes balanced!
      state.solved += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      const gained = 250 + Math.round(state.timeLeft * 2);
      state.score += gained;
      if (state.score > save.bestScore) { save.bestScore = state.score; persistSave(); }
      Sound.playSolve(state.streak);
      spawnSolveBurst(vw / 2, vh * 0.42, 34);
      state.auroraBoost = Math.min(1, state.auroraBoost + 0.5);
      state.popups.push({ x: vw / 2, y: layout.abacus.y - 18, text: `BOTH LANES +${gained}`, color: PALETTE.textGold, life: 0, maxLife: 1.2 });
      if (state.solved >= (getLevelConfig(2).goalPairs || 3)) {
        const limit = getLevelConfig(2).timeLimit || 180;
        state.completionTime = Math.max(0, limit - state.timeLeft);
        state.target = null;
        state.screen = 'levelcomplete';
        return;
      }
      generateTarget();
      return;
    }

    if (val === state.target.value) {
      state.solved += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;

      const timeBonus = state.mode === 'voyage' ? Math.round((1 - state.target.progress) * 60) : 25;
      const mult = Math.min(5, 1 + Math.floor((state.streak - 1) / 2));
      const noHintBonus = save.showSum ? 1 : 1.5;
      const manualBonus = isManual ? 15 : 0;
      const gained = Math.round((100 + timeBonus + manualBonus) * mult * noHintBonus);
      state.score += gained;

      if (state.score > save.bestScore) {
        save.bestScore = state.score;
        persistSave();
      }
      if (state.streak > save.bestStreak) {
        save.bestStreak = state.streak;
        persistSave();
      }

      Sound.playSolve(state.streak);
      spawnSolveBurst(pos.x, pos.y, 28);
      state.shakeTime = 0.16;
      state.shakeMag = 2;
      state.auroraBoost = Math.min(1, state.auroraBoost + 0.42);

      state.popups.push({
        x: pos.x,
        y: pos.y - 10,
        text: `+${gained}`,
        color: PALETTE.textGold,
        life: 0,
        maxLife: 1.05
      });
      if (state.streak >= 2) {
        state.popups.push({
          x: pos.x,
          y: pos.y - 22,
          text: `${state.streak}X STREAK`,
          color: PALETTE.textMint,
          life: 0,
          maxLife: 1.05
        });
      }

      if (state.level === 1 && state.solved >= TUTORIAL_STEPS.length) {
        const limit = getLevelConfig(1).timeLimit || 180;
        state.completionTime = Math.max(0, limit - state.timeLeft);
        state.target = null;
        state.screen = 'levelcomplete';
        state.auroraBoost = 1;
        Sound.playLevelComplete();
        spawnSolveBurst(vw / 2, vh * 0.42, 42);
        return;
      }

      generateTarget();
      // Gently keep the abacus ready for smooth continuous arithmetic (or reset? Keeping beads makes chaining numbers feel awesome!)
    } else if (isManual) {
      Sound.playError();
      state.target.shake = 0.25;
      state.lastFeedback = val < state.target.value ? 'TOO LOW' : 'TOO HIGH';
      state.feedbackTimer = 1.1;
      state.popups.push({
        x: pos.x,
        y: pos.y - 14,
        text: state.lastFeedback,
        color: PALETTE.textCoral,
        life: 0,
        maxLife: 0.9
      });
    }
  }

  function handleMiss() {
    const pos = getLanternPosition();
    Sound.playMiss();
    spawnSolveBurst(pos.x, pos.y, 18);
    state.lives -= 1;
    state.streak = 0;
    state.shakeTime = 0.28;
    state.shakeMag = 3;
    state.popups.push({
      x: pos.x,
      y: pos.y - 10,
      text: `WAS ${state.target.value}`,
      color: PALETTE.textCoral,
      life: 0,
      maxLife: 1.25
    });

    if (state.lives <= 0) {
      state.screen = 'gameover';
      state.target = null;
    } else {
      if (state.level === 1 && state.solved >= TUTORIAL_STEPS.length) {
        const limit = getLevelConfig(1).timeLimit || 180;
        state.completionTime = Math.max(0, limit - state.timeLeft);
        state.target = null;
        state.screen = 'levelcomplete';
        state.auroraBoost = 1;
        Sound.playLevelComplete();
        spawnSolveBurst(vw / 2, vh * 0.42, 42);
        return;
      }

      generateTarget();
    }
  }

  /* ------------------------------------------------------------------------
     10. ABACUS & TARGET RENDERING
     ------------------------------------------------------------------------ */
  function drawPixelCheck(x, y, color = '#b8ffe0') {
    const pts = [[0, 3], [1, 4], [2, 3], [3, 2], [4, 1], [5, 0]];
    ctx.fillStyle = color;
    pts.forEach(([px, py]) => ctx.fillRect(x + px, y + py, 1, 1));
  }

  function drawPixelCross(x, y, color = '#ffb8bd') {
    ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(x + i, y + i, 1, 1);
      ctx.fillRect(x + 4 - i, y + i, 1, 1);
    }
  }

  function renderColumnBalanceBar(cols) {
    if (!layout.colBar || !cols || cols[0].balanced === null) return;
    const { x, y, w, h } = layout.colBar;
    const gap = isPortrait ? 3 : 5;
    const cardW = Math.floor((w - gap * 2) / 3);

    cols.forEach((col, i) => {
      const cx = x + i * (cardW + gap);
      const cw = i === 2 ? w - i * (cardW + gap) : cardW;
      const isBalanced = col.balanced;
      const isSelected = state.selectedRod === col.rod;

      // Highlight correctly balanced columns in GREEN, incorrect in RED
      drawPixelPanel(cx, y, cw, h, {
        bg: isBalanced ? 'rgba(15, 68, 52, 0.94)' : 'rgba(78, 24, 38, 0.94)',
        border: isBalanced
          ? (isSelected ? '#baffdf' : '#3ee09c')
          : (isSelected ? '#ffd1d5' : '#ed646d'),
        borderHi: isBalanced ? '#d6ffec' : '#ffc2c7',
        borderDark: isBalanced ? '#0b2b22' : '#38111a',
        shadow: true
      });

      const textY = y + Math.floor((h - 7) / 2);
      const textCol = isBalanced ? '#dcffee' : '#ffe2e5';
      const labelStr = isPortrait
        ? `${col.shortLabel}:${col.currentDigit}/${col.targetDigit}`
        : `${col.label} ${col.currentSum}/${col.targetSum}`;

      drawPixelText(ctx, labelStr, cx + (isPortrait ? 5 : 7), textY, textCol, 1, 'left', 'rgba(0,0,0,0.45)');

      // Crisp green checkmark when balanced, red cross when incorrect
      const iconX = cx + cw - (isPortrait ? 9 : 11);
      const iconY = y + Math.floor((h - 5) / 2);
      if (isBalanced) {
        drawPixelCheck(iconX, iconY, '#99ffd1');
      } else {
        drawPixelCross(iconX, iconY, '#ffadb4');
      }
    });
  }

  function renderAbacus(time) {
    const ab = layout.abacus;
    const fx = ab.x;
    const fy = ab.y;
    const fw = ab.w;
    const fh = ab.h;

    // Ground contact shadow on the frozen fjord ice
    ctx.fillStyle = 'rgba(18, 44, 66, 0.45)';
    ctx.fillRect(fx + 5, fy + fh + 2, fw - 2, 5);

    // 0. Sculpted Floating Glacier-Floe Base beneath the Abacus!
    const floePadX = 10;
    const floeX = fx - floePadX;
    const floeW = fw + floePadX * 2;
    const floeTopY = fy + fh - 10;
    const floeH = 18;
    // Soft glacial shadow on water/ice shelf
    ctx.fillStyle = 'rgba(12, 36, 58, 0.42)';
    ctx.fillRect(floeX + 4, floeTopY + floeH + 2, floeW - 8, 5);
    // Translucent cyan glacier wall facets
    ctx.fillStyle = '#2c6f91';
    ctx.fillRect(floeX + 6, floeTopY + floeH - 4, floeW - 12, 6);
    ctx.fillStyle = '#4e9fc0';
    ctx.fillRect(floeX + 2, floeTopY + 4, floeW - 4, floeH - 6);
    ctx.fillStyle = '#8ad6ee';
    ctx.fillRect(floeX, floeTopY + 1, floeW, 5);
    // Bright crisp snow-white top rim on glacier floe
    ctx.fillStyle = '#f2fcff';
    ctx.fillRect(floeX + 2, floeTopY - 1, floeW - 4, 3);
    ctx.fillStyle = '#c8eef9';
    ctx.fillRect(floeX + 2, floeTopY + 2, floeW - 4, 1);
    // Tiny sculpted pixel icicles under floe edges
    [12, 34, 62, floeW - 64, floeW - 36, floeW - 14].forEach((ix, idx) => {
      if (ix < 4 || ix > floeW - 6) return;
      const ilen = 3 + (idx % 3);
      ctx.fillStyle = '#c6effa';
      ctx.fillRect(floeX + ix, floeTopY + floeH, 2, ilen);
      ctx.fillStyle = '#79c6e0';
      ctx.fillRect(floeX + ix, floeTopY + floeH + ilen - 1, 1, 2);
    });

    // Outer carved Nordic oak wooden frame with frosty trim
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(fx, fy, fw, fh);
    ctx.fillStyle = PALETTE.woodMid;
    ctx.fillRect(fx + 2, fy + 2, fw - 4, fh - 4);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(fx + 2, fy + 2, fw - 4, 2);
    ctx.fillRect(fx + 2, fy + 2, 2, fh - 4);

    // Inner recessed glacial-slate backing panel (smoothly blends icy blue <-> rough frost!)
    const inX = fx + 6;
    const inY = fy + 6;
    const inW = fw - 12;
    const inH = fh - 12;
    const fb = state.frictionBlend;
    ctx.fillStyle = '#0a192b';
    ctx.fillRect(inX, inY, inW, inH);
    ctx.fillStyle = '#112740';
    ctx.fillRect(inX + 1, inY + 1, inW - 2, inH - 2);

    // Zero-friction icy blue aura & crystalline glide sheen
    if (fb < 0.99) {
      ctx.globalAlpha = (1 - fb) * 0.16;
      ctx.fillStyle = '#4ad8ff';
      ctx.fillRect(inX + 1, inY + 1, inW - 2, inH - 2);
      const sheenX = inX + Math.round(((time * 90) % (inW + 40)) - 20);
      ctx.globalAlpha = (1 - fb) * 0.22;
      ctx.fillStyle = '#e8fbff';
      ctx.fillRect(Math.max(inX + 1, sheenX), inY + 1, 8, inH - 2);
      ctx.globalAlpha = 1;
    }

    // High-friction rough frosty speckled grit overlay
    if (fb > 0.01) {
      ctx.globalAlpha = fb * 0.16;
      ctx.fillStyle = '#dce8f0';
      for (let gx = inX + 4; gx < inX + inW - 4; gx += 12) {
        for (let gy = inY + 4; gy < inY + inH - 4; gy += 9) {
          const jitter = ((gx * 7 + gy * 13) % 5);
          ctx.fillRect(gx + jitter, gy, 2, 1);
          ctx.fillRect(gx, gy + 3, 1, 2);
        }
      }
      ctx.globalAlpha = 1;
    }

    // Transition ripple border flash when switching friction modes
    if (state.frictionFlash > 0) {
      ctx.globalAlpha = state.frictionFlash * 0.65;
      ctx.fillStyle = save.friction === 'high' ? '#ffe09e' : '#7ae8ff';
      ctx.fillRect(fx - 2, fy - 2, fw + 4, 2);
      ctx.fillRect(fx - 2, fy + fh, fw + 4, 2);
      ctx.fillRect(fx - 2, fy, 2, fh);
      ctx.fillRect(fx + fw, fy, 2, fh);
      ctx.globalAlpha = 1;
    }
    // Subtle vertical frost divider lines
    ctx.fillStyle = '#244b6e';
    ctx.fillRect(ab.badgeX + ab.badgeW + 2, inY + 2, 1, inH - 4);
    ctx.fillRect(ab.tallyX - 3, inY + 2, 1, inH - 4);

    // Faint glacial sheen ticks along the active (right) zone header
    ctx.fillStyle = 'rgba(130, 224, 248, 0.16)';
    ctx.fillRect(ab.trackRight - 2, inY + 2, 1, inH - 4);

    // Snowdrifts perched softly on top of the abacus frame (hidden during active column bar)
    if (state.screen !== 'playing') {
      ctx.fillStyle = '#f2fcff';
      ctx.fillRect(fx + 10, fy - 2, 26, 3);
      ctx.fillRect(fx + 14, fy - 3, 16, 1);
      ctx.fillRect(fx + fw - 42, fy - 2, 28, 3);
      ctx.fillRect(fx + fw - 36, fy - 3, 14, 1);
      ctx.fillStyle = '#b9e2f0';
      ctx.fillRect(fx + 10, fy, 26, 1);
      ctx.fillRect(fx + fw - 42, fy, 28, 1);
    }

    // Brass frost-rimmed corner brackets & rivets
    const corners = [
      [fx, fy],
      [fx + fw - 8, fy],
      [fx, fy + fh - 8],
      [fx + fw - 8, fy + fh - 8]
    ];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = PALETTE.brassDark;
      ctx.fillRect(cx, cy, 8, 8);
      ctx.fillStyle = PALETTE.brassMid;
      ctx.fillRect(cx + 1, cy + 1, 6, 6);
      ctx.fillStyle = PALETTE.brassHi;
      ctx.fillRect(cx + 2, cy + 2, 2, 2);
    });

    // Draw the 3 Horizontal Rails (100s, 10s, 1s) with Column Balancing highlights
    const isPlaying = state.screen === 'playing';
    const liveTotal = getAbacusValue(true);
    const hasTarget = isPlaying && Boolean(state.target);
    const cols = hasTarget ? getColumnBalance(state.target.value) : null;
    const isMatching = hasTarget && cols.every((c) => c.balanced);

    // Top 3-column numerical balance strip showing target & sum per column
    if (hasTarget) {
      renderColumnBalanceBar(cols);
    }

    for (let r = 0; r < 3; r++) {
      const meta = ROD_META[r];
      const ry = ab.rodY[r];
      const isSelected = isPlaying && state.selectedRod === r;
      const previewDigit = getPreviewRodCount(r);
      const isDraggingThisRod = Boolean(state.drag && state.drag.rod === r);
      const colStatus = cols ? cols[r] : null;
      const isColBalanced = colStatus ? colStatus.balanced : null;

      // Subtle active zone tint on the right side of each horizontal rail (GREEN if balanced, RED if wrong!)
      if (hasTarget) {
        const tintCol = isColBalanced
          ? 'rgba(52, 224, 152, 0.16)'
          : 'rgba(235, 86, 98, 0.13)';
        ctx.fillStyle = tintCol;
        ctx.fillRect(ab.trackX - 2, ry - Math.round(ab.beadH / 2) - 2, ab.trackW + 4, ab.beadH + 4);
      } else if (previewDigit > 0) {
        const rightMostLeft = beadTargetX(r, BEADS_PER_ROD - previewDigit, previewDigit);
        ctx.fillStyle = 'rgba(150, 224, 248, 0.08)';
        ctx.fillRect(rightMostLeft - 2, ry - Math.round(ab.beadH / 2) - 2, ab.trackRight - rightMostLeft + 3, ab.beadH + 4);
      }

      // Keyboard / selection indicator diamond on left badge
      if (isSelected) {
        ctx.fillStyle = isColBalanced === true
          ? 'rgba(72, 232, 160, 0.18)'
          : isColBalanced === false
            ? 'rgba(240, 96, 108, 0.18)'
            : 'rgba(143, 224, 240, 0.14)';
        ctx.fillRect(ab.badgeX - 1, ry - Math.round(ab.beadH / 2) - 2, ab.badgeW + 2, ab.beadH + 4);
        ctx.fillStyle = isColBalanced === true ? '#6ef7be' : isColBalanced === false ? '#ff8f96' : meta.glow;
        ctx.fillRect(fx + 2, ry - 2, 3, 4);
      }

      // Left place-value rune badge (turns GREEN when balanced, RED when wrong!)
      drawPixelPanel(ab.badgeX, ry - 8, ab.badgeW, 16, {
        bg: isColBalanced === true
          ? '#124a38'
          : isColBalanced === false
            ? '#4a1b27'
            : (isSelected ? '#1d3a59' : '#102238'),
        border: isColBalanced === true
          ? '#42e09c'
          : isColBalanced === false
            ? '#ed646d'
            : (isSelected ? meta.glow : meta.base),
        borderHi: isColBalanced === true
          ? '#c4ffe5'
          : isColBalanced === false
            ? '#ffc0c5'
            : meta.light,
        borderDark: isColBalanced === true ? '#0b2b22' : isColBalanced === false ? '#301018' : meta.dark,
        shadow: false
      });
      drawPixelText(
        ctx,
        meta.label,
        ab.badgeX + ab.badgeW / 2,
        ry - 3,
        isColBalanced === true ? '#d4ffeb' : isColBalanced === false ? '#ffe0e3' : meta.text,
        1,
        'center',
        '#081220'
      );

      // Gleaming horizontal frost-steel rail with bead tick grooves
      ctx.fillStyle = PALETTE.ironDark;
      ctx.fillRect(ab.trackX - 3, ry - 2, ab.trackW + 6, 5);
      ctx.fillStyle = isDraggingThisRod ? '#6b94ad' : PALETTE.ironMid;
      ctx.fillRect(ab.trackX - 3, ry - 1, ab.trackW + 6, 3);
      ctx.fillStyle = isDraggingThisRod ? '#d6f5ff' : PALETTE.ironLight;
      ctx.fillRect(ab.trackX - 3, ry - 1, ab.trackW + 6, 1);

      // Level 2 moving iceberg obstacle (simple safe/blocked collision visual)
      renderLevel2Icebergs(r, ry, ab.beadH, time);

      // Subtle center snap-threshold notch on the rail (where bead flips active/resting)
      const snapMidX = Math.round((ab.trackX + ab.trackRight) / 2);
      ctx.fillStyle = isDraggingThisRod ? 'rgba(150, 240, 255, 0.72)' : 'rgba(130, 210, 232, 0.28)';
      ctx.fillRect(snapMidX, ry - Math.round(ab.beadH / 2) - 3, 1, 2);
      ctx.fillRect(snapMidX, ry + Math.round(ab.beadH / 2) + 1, 1, 2);

      // Compute which bead group is hovered so player previews exact move
      const hBead = isPlaying && !state.drag && state.hoveredBead && state.hoveredBead.rod === r
        ? state.hoveredBead.bead
        : -1;
      const activeStart = BEADS_PER_ROD - state.rods[r];
      const hIsActive = hBead >= 0 && hBead >= activeStart;
      // Next movable boundary bead highlighted for crisp keyboard navigation
      const kbFocusBead = (isPlaying && state.inputMode === 'keyboard' && isSelected)
        ? (activeStart > 0 ? activeStart - 1 : activeStart)
        : -1;

      // Draw all 9 carved movable beads with etched numerical value!
      for (let b = 0; b < BEADS_PER_ROD; b++) {
        const active = b >= activeStart;
        const inHoverGroup = hBead >= 0 && (hIsActive ? (b <= hBead && b >= activeStart) : (b >= hBead && b < activeStart));
        const inDragGroup = isDraggingThisRod && (
          b === state.drag.beadIndex || Math.abs(state.beadVel[r][b]) > 6
        );
        const isKbFocus = b === kbFocusBead;
        const glowAmt = state.beadGlow[r][b];
        const liftY = inDragGroup ? -1 : inHoverGroup ? -1 : 0;
        const bx = Math.round(state.beadPos[r][b]);
        const by = ry - Math.round(ab.beadH / 2) + liftY;
        const bw = ab.beadW;
        const bh = ab.beadH;

        // Soft drop shadow on backing panel
        ctx.fillStyle = 'rgba(4, 10, 20, 0.48)';
        ctx.fillRect(bx + 1, by + 2 - liftY, bw, bh);

        // Glow rim when active & matching, dragged, hovered, or freshly slid
        if ((active && isMatching) || inDragGroup || inHoverGroup || glowAmt > 0.15) {
          const rimAlpha = (active && isMatching)
            ? 0.48
            : inDragGroup
              ? 0.55
              : inHoverGroup
                ? 0.34
                : glowAmt * 0.4;
          ctx.fillStyle = (active && isMatching)
            ? `rgba(130, 255, 215, ${rimAlpha.toFixed(2)})`
            : `rgba(210, 248, 255, ${rimAlpha.toFixed(2)})`;
          ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        }

        // Rounded pixel-art bead silhouette (cut corners)
        ctx.fillStyle = meta.dark;
        ctx.fillRect(bx + 1, by, bw - 2, bh);
        ctx.fillRect(bx, by + 1, bw, bh - 2);

        // Bead mid body
        ctx.fillStyle = active || inDragGroup || inHoverGroup ? meta.mid : meta.base;
        ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);

        // Subtle cool shading on resting beads so counted beads shine brightly
        if (!active && !inDragGroup && !inHoverGroup) {
          ctx.fillStyle = 'rgba(10, 22, 42, 0.36)';
          ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
        }

        // Top glossy frost highlight band
        ctx.fillStyle = active || inDragGroup ? meta.light : meta.mid;
        ctx.fillRect(bx + 2, by + 2, Math.max(2, bw - 4), 2);
        if (active || inDragGroup || inHoverGroup) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(bx + 2, by + 2, 2, 1);
        }

        // Bottom carved shadow band
        ctx.fillStyle = meta.dark;
        ctx.fillRect(bx + 2, by + bh - 3, Math.max(2, bw - 4), 2);

        // Crisp icy focus brackets around the keyboard-selected boundary bead
        if (isKbFocus) {
          ctx.fillStyle = '#f2fcff';
          ctx.fillRect(bx - 1, by - 1, 3, 1);
          ctx.fillRect(bx - 1, by - 1, 1, 3);
          ctx.fillRect(bx + bw - 2, by - 1, 3, 1);
          ctx.fillRect(bx + bw, by - 1, 1, 3);
          ctx.fillRect(bx - 1, by + bh, 3, 1);
          ctx.fillRect(bx - 1, by + bh - 2, 1, 3);
          ctx.fillRect(bx + bw - 2, by + bh, 3, 1);
          ctx.fillRect(bx + bw, by + bh - 2, 1, 3);
        }

        // Numerical value etched right onto each movable bead (100 / 10 / 1)!
        if (bw >= 13) {
          const valColor = active || inDragGroup || inHoverGroup
            ? '#ffffff'
            : 'rgba(225, 242, 250, 0.56)';
          // Tiny etched shadow for crisp readability
          drawMiniDigits(ctx, meta.label, bx + bw / 2, by + bh / 2 + 1, 'rgba(6, 14, 24, 0.45)');
          drawMiniDigits(ctx, meta.label, bx + bw / 2, by + bh / 2, valColor);
        } else {
          // Ultra-narrow fallback dot groove
          const midX = bx + Math.floor(bw / 2);
          const midY = by + Math.floor(bh / 2);
          ctx.fillStyle = active ? '#fff6d6' : 'rgba(20, 30, 48, 0.45)';
          ctx.fillRect(midX - 1, midY - 1, 2, 2);
        }
      }

      // Right live digit counter plaque (GREEN if balanced, RED + directional hint if incorrect!)
      const pulseLift = Math.round(state.rodPulse[r] * 1.5);
      const digitActive = previewDigit > 0;
      const tallyBg = isColBalanced === true
        ? '#124f3a'
        : isColBalanced === false
          ? '#4f1b28'
          : (digitActive ? (isDraggingThisRod ? '#214d6e' : '#18344f') : '#0d1d30');
      const tallyBorder = isColBalanced === true
        ? '#45e6a0'
        : isColBalanced === false
          ? '#f06970'
          : (digitActive || isDraggingThisRod) ? meta.light : '#2c4863';
      const tallyHi = isColBalanced === true
        ? '#c8ffe6'
        : isColBalanced === false
          ? '#ffc4c9'
          : (digitActive ? '#ffffff' : '#43698c');

      drawPixelPanel(ab.tallyX, ry - 9 - pulseLift, ab.tallyW, 18, {
        bg: tallyBg,
        border: tallyBorder,
        borderHi: tallyHi,
        borderDark: isColBalanced === true ? '#0a2b20' : isColBalanced === false ? '#301018' : '#0b1826',
        shadow: false
      });
      const tallyLabel = hasTarget
        ? `${previewDigit}${isColBalanced ? '' : (colStatus.diff < 0 ? '>' : '<')}`
        : String(previewDigit);
      drawPixelText(
        ctx,
        tallyLabel,
        ab.tallyX + ab.tallyW / 2,
        ry - 3 - pulseLift,
        isColBalanced === true
          ? '#d6ffec'
          : isColBalanced === false
            ? '#ffe0e3'
            : (digitActive ? meta.text : '#51738f'),
        1,
        'center',
        '#06101c'
      );
    }

    // Bottom Action Pedestal Bar (Reset | Current Total | Seal/Cast)
    if (state.screen === 'playing' || state.screen === 'paused') {
      const barY = ab.footerY;
      const barH = ab.footerH;
      const btnW = isPortrait ? Math.floor((fw - 10) * 0.30) : 78;

      registerButton('reset', fx, barY, btnW, barH, 'RESET', () => {
        resetAbacus(true);
      }, { accent: 'coral', scale: 1 });

      const sealW = btnW;
      registerButton('seal', fx + fw - sealW, barY, sealW, barH, isMatching ? 'SEAL!' : 'SEAL', () => {
        confirmSolve(true);
      }, { accent: isMatching ? 'emerald' : 'brass', active: isMatching, scale: 1 });

      // Central live total readout plaque (updates smoothly while dragging!)
      const sumX = fx + btnW + 6;
      const sumW = fw - btnW - sealW - 12;
      const sumText = save.showSum ? `SUM ${liveTotal}` : 'SUM ???';
      registerButton('toggle-sum', sumX, barY, sumW, barH, sumText, () => {
        save.showSum = !save.showSum;
        persistSave();
        Sound.playButton();
      }, { accent: save.showSum ? (isMatching ? 'emerald' : 'slate') : 'brass', scale: 1 });

      // Subtle pulse glow around seal button when exact match
      if (isMatching) {
        const pulse = 0.25 + 0.2 * Math.sin(time * 12);
        ctx.fillStyle = `rgba(110, 247, 212, ${pulse.toFixed(2)})`;
        ctx.fillRect(fx + fw - sealW - 2, barY - 2, sealW + 4, barH + 4);
      }
    }
  }

  function renderTargetLantern(time) {
    const t = state.target;
    if (!t) return;
    const pos = getLanternPosition();
    const lx = Math.round(pos.x + (t.shake > 0 ? Math.sin(time * 65) * 3 : 0));
    const ly = Math.round(pos.y + Math.sin(time * 3.1) * 2.2);
    const val = getAbacusValue();
    const isMatch = val === t.value;

    const exprScale = isPortrait ? 2 : 2;
    const textW = measurePixelText(t.expr, exprScale);
    const cardW = Math.max(isPortrait ? 86 : 104, textW + 26);
    const cardH = isPortrait ? 34 : 32;
    const cardX = Math.round(lx - cardW / 2);
    const cardY = Math.round(ly - cardH / 2);

    // Floating wooden ice-barge underneath lantern
    ctx.fillStyle = PALETTE.iceLight;
    ctx.fillRect(cardX + 6, cardY + cardH, cardW - 12, 3);
    ctx.fillStyle = PALETTE.iceDark;
    ctx.fillRect(cardX + 10, cardY + cardH + 3, cardW - 20, 2);

    // Glowing rune halo behind plaque
    const haloColor = isMatch ? 'rgba(105, 250, 215, 0.36)' : 'rgba(120, 200, 230, 0.16)';
    ctx.fillStyle = haloColor;
    ctx.fillRect(cardX - 3, cardY - 3, cardW + 6, cardH + 6);

    // Main carved runestone plaque
    drawPixelPanel(cardX, cardY, cardW, cardH, {
      bg: isMatch ? '#124a48' : '#10243d',
      border: isMatch ? '#7cf7da' : PALETTE.brassLight,
      borderHi: isMatch ? '#d9fff6' : PALETTE.brassHi,
      borderDark: isMatch ? '#0b2b2c' : PALETTE.brassDark,
      shadow: true
    });

    // Hanging corner lantern gems
    const gemCol = isMatch ? '#91ffe4' : '#ffcf6e';
    ctx.fillStyle = gemCol;
    ctx.fillRect(cardX + 3, cardY + 3, 2, 2);
    ctx.fillRect(cardX + cardW - 5, cardY + 3, 2, 2);

    // Target expression / number
    drawPixelText(
      ctx,
      t.expr,
      lx,
      cardY + Math.round((cardH - 7 * exprScale) / 2) - 1,
      isMatch ? '#e6fff9' : '#fff5d1',
      exprScale,
      'center',
      'rgba(4, 12, 24, 0.7)'
    );

    // Progress / match charge bar along bottom edge of runestone
    if (isMatch) {
      const pct = Math.min(1, t.matchTimer / 0.28);
      ctx.fillStyle = '#0c292b';
      ctx.fillRect(cardX + 5, cardY + cardH - 6, cardW - 10, 3);
      ctx.fillStyle = '#8efce3';
      ctx.fillRect(cardX + 5, cardY + cardH - 6, Math.round((cardW - 10) * pct), 3);
    } else if (state.mode === 'voyage') {
      const rem = Math.max(0, 1 - t.progress);
      ctx.fillStyle = '#091524';
      ctx.fillRect(cardX + 5, cardY + cardH - 6, cardW - 10, 3);
      ctx.fillStyle = rem < 0.25 ? PALETTE.heartFull : rem < 0.5 ? '#f5b84b' : '#58d4e8';
      ctx.fillRect(cardX + 5, cardY + cardH - 6, Math.round((cardW - 10) * rem), 3);
    }

    // Little "NEXT" arrow / wave badge above plaque
    const badgeLabel = t.isTutorial
      ? `TUTORIAL ${Math.min(TUTORIAL_STEPS.length, state.solved + 1)}/${TUTORIAL_STEPS.length}`
      : `WAVE ${state.wave}`;
    drawPixelText(ctx, badgeLabel, lx, cardY - 9, t.isTutorial ? '#9efce7' : PALETTE.textMuted, 1, 'center', '#081220');

    // Helpful step-by-step beginner instruction banner
    if (t.isTutorial && t.tutorialTip) {
      const tip = isPortrait ? t.tutorialTipShort : t.tutorialTip;
      const tipW = measurePixelText(tip, 1) + 12;
      const tipX = Math.round(vw / 2 - tipW / 2);
      const tipY = Math.round(cardY + cardH + 2);
      if (tipY + 12 < layout.colBar.y) {
        ctx.fillStyle = 'rgba(10, 42, 60, 0.9)';
        ctx.fillRect(tipX, tipY, tipW, 12);
        ctx.fillStyle = '#78e6ff';
        ctx.fillRect(tipX, tipY, tipW, 1);
        ctx.fillRect(tipX, tipY + 11, tipW, 1);
        drawPixelText(ctx, tip, vw / 2, tipY + 2, '#f2fcff', 1, 'center', '#051524');
      }
    }
  }

  function toggleFrictionMode() {
    save.friction = save.friction === 'high' ? 'smooth' : 'high';
    persistSave();
    Sound.playButton();
    state.frictionFlash = 1;

    const isHigh = save.friction === 'high';
    const ab = layout.abacus;
    // Burst frost grit (high friction) or icy blue sparkles (zero-friction) along rails
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 8; i++) {
        const px = ab.trackX + Math.random() * ab.trackW;
        const py = ab.rodY[r] + (Math.random() * 10 - 5);
        state.particles.push({
          x: px,
          y: py,
          vx: (Math.random() - 0.5) * (isHigh ? 22 : 52),
          vy: -10 - Math.random() * (isHigh ? 14 : 26),
          life: 0,
          maxLife: isHigh ? 0.35 + Math.random() * 0.2 : 0.45 + Math.random() * 0.25,
          color: isHigh
            ? (i % 2 === 0 ? '#e6edf2' : '#ffcf7d')
            : (i % 2 === 0 ? '#7ae8ff' : '#ffffff'),
          size: isHigh ? 2 : 1
        });
      }
    }

    state.popups.push({
      x: vw / 2,
      y: ab.y - 14,
      text: isHigh ? 'HIGH-FRICTION · ROUGH FROST' : 'ZERO-FRICTION · ICY GLIDE',
      color: isHigh ? '#ffd98a' : '#8ef4ff',
      life: 0,
      maxLife: 1.15
    });
  }

  function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function renderHUD() {
    const pad = isPortrait ? 6 : 10;
    const h = 20;

    // Current Level badge (top-left)
    const lvlStr = isPortrait ? `L${state.level}` : `LVL ${state.level}`;
    const lvlW = measurePixelText(lvlStr, 1) + 10;
    drawPixelPanel(pad, pad, lvlW, h, {
      bg: 'rgba(14, 42, 68, 0.92)',
      border: '#7bd2ee',
      borderHi: '#e8fbff',
      borderDark: '#0e2840',
      shadow: true
    });
    drawPixelText(ctx, lvlStr, pad + 5, pad + 6, '#e8fbff', 1, 'left', '#050c16');

    // Score pill (next to level badge)
    const scoreX = pad + lvlW + 4;
    const scoreStr = isPortrait ? `${state.score}` : `SCORE ${state.score}`;
    const scoreW = Math.max(isPortrait ? 34 : 62, measurePixelText(scoreStr, 1) + 12);
    drawPixelPanel(scoreX, pad, scoreW, h, {
      bg: 'rgba(12, 25, 44, 0.88)',
      border: PALETTE.brassMid,
      borderHi: PALETTE.brassLight,
      borderDark: PALETTE.brassDark,
      shadow: true
    });
    drawPixelText(ctx, scoreStr, scoreX + 6, pad + 6, PALETTE.textGold, 1, 'left', '#050c16');

    // Streak badge next to score
    let nextLeftX = scoreX + scoreW + 4;
    if (state.streak >= 2) {
      const stStr = `${state.streak}X`;
      const stW = measurePixelText(stStr, 1) + 10;
      drawPixelPanel(nextLeftX, pad, stW, h, {
        bg: 'rgba(16, 62, 62, 0.9)',
        border: '#4de3c0',
        borderHi: '#b8ffef',
        borderDark: '#0f3636',
        shadow: false
      });
      drawPixelText(ctx, stStr, nextLeftX + 5, pad + 6, PALETTE.textMint, 1, 'left', '#051414');
      nextLeftX += stW + 4;
    }

    // Room Friction Mode toggle button (HIGH = slow & quick stop | SMOOTH = momentum glide)
    const isHighFric = save.friction === 'high';
    const fricLabel = isPortrait
      ? (isHighFric ? 'FRIC:HI' : 'FRIC:LO')
      : (isHighFric ? 'HIGH FRICTION' : 'SMOOTH GLIDE');
    const fricW = measurePixelText(fricLabel, 1) + 12;
    registerButton('friction-toggle', nextLeftX, pad, fricW, h, fricLabel, () => {
      toggleFrictionMode();
    }, { accent: isHighFric ? 'brass' : 'ice', scale: 1 });

    // Countdown Timer pill (center top) — pauses automatically when paused or in tutorial!
    if (state.mode === 'voyage') {
      const clockStr = formatClock(state.timeLeft);
      const clockW = measurePixelText(clockStr, 1) + 14;
      const clockX = Math.round(vw / 2 - clockW / 2);
      const lowTime = state.timeLeft <= 10;
      const warnTime = state.timeLeft <= 30;
      drawPixelPanel(clockX, pad, clockW, h, {
        bg: lowTime
          ? 'rgba(84, 24, 34, 0.94)'
          : warnTime
            ? 'rgba(72, 48, 22, 0.92)'
            : 'rgba(12, 30, 50, 0.9)',
        border: lowTime ? '#ff7d85' : warnTime ? '#ffd26e' : '#78d4f0',
        borderHi: lowTime ? '#ffc8cc' : warnTime ? '#fff0b3' : '#e8fbff',
        borderDark: lowTime ? '#3b1016' : '#0b2238',
        shadow: true
      });
      drawPixelText(
        ctx,
        clockStr,
        vw / 2,
        pad + 6,
        lowTime ? '#ffd4d8' : warnTime ? '#ffe89a' : '#f2fcff',
        1,
        'center',
        '#050c16'
      );
    }

    // Right side buttons: Mute & Pause
    const iconBtnW = 24;
    const pauseX = vw - pad - iconBtnW;
    const muteX = pauseX - iconBtnW - 4;
    registerButton('pause', pauseX, pad, iconBtnW, h, 'II', () => {
      state.screen = state.screen === 'paused' ? 'playing' : 'paused';
      Sound.playButton();
    }, { accent: 'slate', scale: 1 });

    registerButton('mute', muteX, pad, iconBtnW, h, save.muted ? 'X' : '♪', () => {
      save.muted = !save.muted;
      persistSave();
      if (!save.muted) Sound.playButton();
    }, { accent: save.muted ? 'coral' : 'slate', scale: 1 });

    // Custom drawn speaker glyph on mute button because font uses crisp icons
    // Hearts (Voyage mode) or ZEN badge
    const heartsRight = muteX - 8;
    if (state.mode === 'voyage') {
      for (let i = 0; i < 3; i++) {
        const hx = heartsRight - (2 - i) * 12 - 9;
        const hy = pad + 6;
        drawPixelHeart(hx, hy, i < state.lives);
      }
    } else {
      drawPixelText(ctx, 'ZEN', heartsRight, pad + 6, PALETTE.textMint, 1, 'right', '#05101c');
    }

    // Level 2 Dual-Lane Switcher Bar with INDEPENDENT progress indicators (0..3 cols)
    if (state.screen === 'playing' && state.level === 2 && state.laneTargets[0] && state.laneTargets[1]) {
      // Keep active lane rods synced live for accurate separate progress bars
      state.laneRods[state.activeLane] = [...state.rods];
      const lBarY = layout.colBar.y - 22;
      const lGap = 6;
      const lW = Math.floor((layout.colBar.w - lGap) / 2);
      [0, 1].forEach((laneIdx) => {
        const lx = layout.colBar.x + laneIdx * (lW + lGap);
        const bal = isLaneBalanced(laneIdx);
        const isAct = state.activeLane === laneIdx;
        const tgt = state.laneTargets[laneIdx];
        const rods = state.laneRods[laneIdx];
        let matchedCols = 0;
        for (let r = 0; r < 3; r++) {
          const td = Math.floor(tgt.value / ROD_META[r].place) % 10;
          if (rods[r] === td) matchedCols++;
        }
        const tag = laneIdx === 0 ? 'A' : 'B';
        const lbl = isPortrait
          ? `${tag}:${tgt.expr} ${matchedCols}/3`
          : `LANE ${tag}: ${tgt.expr} (${matchedCols}/3)`;
        registerButton(`lane-${laneIdx}`, lx, lBarY, lW, 18, lbl, () => {
          switchLane(laneIdx);
        }, {
          accent: bal ? 'emerald' : (isAct ? 'icePrimary' : 'coral'),
          active: isAct,
          scale: 1
        });
        // Independent progress bar right beneath each lane button
        const pct = matchedCols / 3;
        ctx.fillStyle = '#091626';
        ctx.fillRect(lx, lBarY + 18, lW, 3);
        ctx.fillStyle = bal ? '#5cf2b4' : (matchedCols >= 2 ? '#ffd26e' : '#ff7b85');
        ctx.fillRect(lx, lBarY + 18, Math.round(lW * pct), 3);
      });
    }

    // Simple, high-contrast controls instructions strip anchored cleanly at the bottom
    if (state.screen === 'playing') {
      const hintText = isPortrait
        ? 'TAP OR DRAG BEADS · F: FRICTION'
        : vw < 520
          ? '↑↓ COL · ←→ MOVE · F: FRICTION · SPACE SEAL'
          : '↑↓/TAB: COL · ←→: MOVE · F: FRICTION · SPACE: SEAL · R: RESET';
      const hintW = measurePixelText(hintText, 1) + 10;
      const hintY = vh - 12;
      ctx.fillStyle = 'rgba(10, 28, 48, 0.72)';
      ctx.fillRect(Math.round(vw / 2 - hintW / 2), hintY - 2, hintW, 11);
      ctx.fillStyle = 'rgba(123, 210, 238, 0.45)';
      ctx.fillRect(Math.round(vw / 2 - hintW / 2), hintY - 2, hintW, 1);
      drawPixelText(ctx, hintText, vw / 2, hintY, '#e4f7fc', 1, 'center', '#061220');
    }
  }

  function drawPixelHeart(x, y, full) {
    const pattern = [
      '01010',
      '11111',
      '11111',
      '01110',
      '00100'
    ];
    ctx.fillStyle = '#091422';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (pattern[r][c] === '1') ctx.fillRect(x + c * 2, y + r * 2 + 1, 2, 2);
      }
    }
    ctx.fillStyle = full ? PALETTE.heartFull : PALETTE.heartEmpty;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (pattern[r][c] === '1') ctx.fillRect(x + c * 2, y + r * 2, 2, 2);
      }
    }
    if (full) {
      ctx.fillStyle = PALETTE.heartHi;
      ctx.fillRect(x + 2, y + 2, 2, 2);
    }
  }

  function drawSnowflakeCrest(cx, cy, r, color = '#f2fbff', glow = '#7ed9f5') {
    const x = Math.round(cx);
    const y = Math.round(cy);
    ctx.fillStyle = glow;
    ctx.fillRect(x - r, y, r * 2 + 1, 1);
    ctx.fillRect(x, y - r, 1, r * 2 + 1);
    const d = Math.max(2, Math.floor(r * 0.65));
    for (let i = -d; i <= d; i++) {
      ctx.fillRect(x + i, y + i, 1, 1);
      ctx.fillRect(x + i, y - i, 1, 1);
    }
    ctx.fillStyle = color;
    ctx.fillRect(x - 1, y - 1, 3, 3);
    ctx.fillRect(x - r, y - 1, 1, 3);
    ctx.fillRect(x + r, y - 1, 1, 3);
    ctx.fillRect(x - 1, y - r, 3, 1);
    ctx.fillRect(x - 1, y + r, 3, 1);
  }

  function drawSnowCaps(x, y, w) {
    ctx.fillStyle = '#f4fcff';
    ctx.fillRect(x + 6, y - 2, 24, 3);
    ctx.fillRect(x + 10, y - 3, 14, 1);
    ctx.fillRect(x + w - 32, y - 2, 26, 3);
    ctx.fillRect(x + w - 26, y - 3, 12, 1);
    ctx.fillStyle = '#bfe8f7';
    ctx.fillRect(x + 6, y, 24, 1);
    ctx.fillRect(x + w - 32, y, 26, 1);
  }

  function drawIcyPanel(x, y, w, h, bg = 'rgba(11, 32, 56, 0.86)') {
    drawPixelPanel(x, y, w, h, {
      bg,
      border: '#7bd2ee',
      borderHi: '#f4fcff',
      borderDark: '#1c4d6e',
      shadow: true
    });
    // Crisp frosted inner corner glints
    ctx.fillStyle = '#e8faff';
    ctx.fillRect(x + 2, y + 2, 2, 2);
    ctx.fillRect(x + w - 4, y + 2, 2, 2);
    ctx.fillStyle = '#8ad8f2';
    ctx.fillRect(x + 2, y + h - 4, 2, 2);
    ctx.fillRect(x + w - 4, y + h - 4, 2, 2);
  }

  function renderTitleOverlay(time) {
    const compact = vh < 280;
    // Soft frosty vignette so white & ice-blue menu pops against the aurora
    ctx.fillStyle = 'rgba(8, 22, 42, 0.24)';
    ctx.fillRect(0, 0, vw, vh);

    const titleScale = isPortrait ? 3 : compact ? 3 : 4;
    const bob = Math.round(Math.sin(time * 2.0) * 1.4);
    const titleH = 7 * titleScale;

    const cardW = isPortrait ? Math.min(vw - 24, 232) : compact ? 228 : 238;
    const playH = compact ? 24 : 26;
    const subBtnH = compact ? 18 : 20;
    const gap = compact ? 5 : 6;
    const lvl = getLevelConfig(state.level);
    const cardH = (compact ? 12 : 14) + playH + gap + subBtnH + gap + subBtnH + gap + subBtnH + (compact ? 10 : 12);

    const pillH = compact ? 15 : 16;
    const pillGap = compact ? 5 : 6;
    const showPills = vh >= 230;
    const headerGap = compact ? 12 : 16;
    const subGap = compact ? 5 : 7;
    const cardGap = compact ? 11 : 14;
    const totalPillsH = showPills ? pillGap + pillH : 0;

    // Include subtitle, card, and mode pills in blockH for exact vertical centering
    const blockH = headerGap + titleH + subGap + 7 + cardGap + cardH + totalPillsH;
    const startY = Math.max(compact ? 8 : 14, Math.round((vh - blockH) / 2));

    // Snowflake crest + flanking ice lines above title
    const crestY = startY + 5;
    const lineW = isPortrait ? 36 : 56;
    ctx.fillStyle = 'rgba(195, 240, 255, 0.65)';
    ctx.fillRect(Math.round(vw / 2 - 12 - lineW), crestY, lineW, 1);
    ctx.fillRect(Math.round(vw / 2 + 13), crestY, lineW, 1);
    drawSnowflakeCrest(vw / 2, crestY, compact ? 4 : 5);

    // Smooth ease-out entrance animation for the title display
    const intro = state.titleIntro;
    const ease = 1 - Math.pow(1 - intro, 3);
    const introOffsetY = Math.round((1 - ease) * -10);

    // Keep base layout anchored so buttons never jitter; only the title text gently bobs
    const baseTitleY = startY + headerGap;
    const titleY = baseTitleY + bob + introOffsetY;
    const glowPulse = 0.22 + 0.14 * Math.sin(time * 2.4);

    const subY = baseTitleY + titleH + subGap;
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, ease);

    // Glowing icy-blue halo behind the title lettering
    ctx.fillStyle = `rgba(92, 214, 255, ${glowPulse.toFixed(3)})`;
    const titleW = measurePixelText('FJORD ABACUS', titleScale);
    ctx.fillRect(Math.round(vw / 2 - titleW / 2 - 6), titleY - 3, titleW + 12, titleH + 6);
    ctx.fillStyle = `rgba(195, 246, 255, ${(glowPulse * 0.65).toFixed(3)})`;
    ctx.fillRect(Math.round(vw / 2 - titleW / 2 - 3), titleY - 1, titleW + 6, titleH + 2);

    // Multi-layered frozen bevel typography
    drawPixelText(ctx, 'FJORD ABACUS', vw / 2, titleY + 3, 'rgba(4, 14, 30, 0.78)', titleScale, 'center');
    drawPixelText(ctx, 'FJORD ABACUS', vw / 2, titleY + 2, '#1a5a82', titleScale, 'center');
    drawPixelText(ctx, 'FJORD ABACUS', vw / 2, titleY + 1, '#58c0e8', titleScale, 'center');
    drawPixelText(ctx, 'FJORD ABACUS', vw / 2, titleY, '#f6fdff', titleScale, 'center');

    // Subtle frosted pill behind subtitle for crisp alignment and readability
    const subText = 'ARCTIC COUNTING PUZZLE';
    const subW = measurePixelText(subText, 1) + 14;
    ctx.fillStyle = 'rgba(10, 32, 56, 0.62)';
    ctx.fillRect(Math.round(vw / 2 - subW / 2), subY - 2, subW, 11);
    ctx.fillStyle = 'rgba(128, 218, 248, 0.45)';
    ctx.fillRect(Math.round(vw / 2 - subW / 2), subY - 2, subW, 1);
    drawPixelText(ctx, subText, vw / 2, subY, '#d8f6ff', 1, 'center', '#081d33');
    ctx.restore();

    // Frosted main menu card (rock-steady alignment)
    const cx = Math.round((vw - cardW) / 2);
    const cy = subY + 7 + cardGap;
    drawIcyPanel(cx, cy, cardW, cardH, 'rgba(12, 34, 58, 0.84)');
    drawSnowCaps(cx, cy, cardW);

    const bx = cx + 14;
    const bw = cardW - 28;
    let by = cy + (compact ? 10 : 12);

    // 1. Primary PLAY Button with gentle ice sheen sweep
    const sheenPhase = (time * 0.36) % 1.8;
    registerButton('play', bx, by, bw, playH, 'PLAY', () => {
      startGame(state.mode, state.level);
    }, { accent: 'icePrimary', scale: 2, sheen: sheenPhase < 1 ? sheenPhase : 0 });

    by += playH + gap;

    // 2. LEVEL SELECT Button showing active level
    registerButton(
      'levels',
      bx,
      by,
      bw,
      subBtnH,
      `LEVEL ${lvl.id}: ${lvl.name}`,
      () => {
        state.screen = 'levels';
        Sound.playButton();
      },
      { accent: 'ice', scale: 1 }
    );

    by += subBtnH + gap;

    // 3. INSTRUCTIONS Button
    registerButton('instructions', bx, by, bw, subBtnH, 'INSTRUCTIONS', () => {
      state.screen = 'instructions';
      Sound.playButton();
    }, { accent: 'ice', scale: 1 });

    by += subBtnH + gap;

    // 4. SOUND ON/OFF Button
    registerButton(
      'sound-toggle',
      bx,
      by,
      bw,
      subBtnH,
      save.muted ? 'SOUND: OFF' : 'SOUND: ON',
      () => {
        save.muted = !save.muted;
        persistSave();
        if (!save.muted) Sound.playButton();
      },
      { accent: save.muted ? 'iceOff' : 'ice', textOffsetX: 6, scale: 1 }
    );

    // Mode toggle pills aligned flush with the menu card edges
    const pillY = cy + cardH + pillGap;
    if (showPills && pillY + pillH < vh) {
      const pGap = 6;
      const mw = Math.floor((cardW - pGap) / 2);
      const mrW = cardW - mw - pGap;
      registerButton('mode-voyage', cx, pillY, mw, pillH, 'VOYAGE', () => {
        state.mode = 'voyage';
        save.mode = 'voyage';
        persistSave();
        Sound.playButton();
      }, { accent: state.mode === 'voyage' ? 'icePrimary' : 'ice', scale: 1 });
      registerButton('mode-zen', cx + mw + pGap, pillY, mrW, pillH, 'ZEN', () => {
        state.mode = 'zen';
        save.mode = 'zen';
        persistSave();
        Sound.playButton();
      }, { accent: state.mode === 'zen' ? 'icePrimary' : 'ice', scale: 1 });
    }

    // Best score frosty badge top-left
    if (save.bestScore > 0) {
      const bestStr = `BEST ${save.bestScore}`;
      const bestW = measurePixelText(bestStr, 1) + 12;
      drawIcyPanel(10, 10, bestW, 18, 'rgba(12, 34, 58, 0.84)');
      drawPixelText(ctx, bestStr, 16, 15, '#f2fcff', 1, 'left', '#071a30');
    }
  }

  function renderLevelSelectOverlay() {
    ctx.fillStyle = 'rgba(7, 20, 38, 0.56)';
    ctx.fillRect(0, 0, vw, vh);

    const compact = vh < 280;
    const cardW = Math.min(vw - 20, 268);
    const cardH = compact ? 186 : 210;
    const cx = Math.round((vw - cardW) / 2);
    const cy = Math.round((vh - cardH) / 2);

    drawIcyPanel(cx, cy, cardW, cardH, 'rgba(11, 32, 56, 0.94)');
    drawSnowCaps(cx, cy, cardW);
    drawPixelText(ctx, 'SELECT LEVEL', vw / 2, cy + 12, '#f6fdff', 2, 'center', '#1c5373');

    const rowH = compact ? 24 : 27;
    const rowGap = compact ? 4 : 5;
    let ry = cy + (compact ? 32 : 36);
    const rx = cx + 14;
    const rw = cardW - 28;

    LEVELS.forEach((lvl) => {
      const selected = state.level === lvl.id;
      const label = `${lvl.id}. ${lvl.name} (${lvl.range})`;
      registerButton(`lvl-${lvl.id}`, rx, ry, rw, rowH, label, () => {
        state.level = lvl.id;
        save.level = lvl.id;
        persistSave();
        Sound.playClack(Math.min(2, lvl.id - 1), 1);
      }, { accent: selected ? 'icePrimary' : 'ice', active: selected, scale: 1 });
      if (selected) {
        drawSnowflakeCrest(rx + 9, ry + Math.round(rowH / 2), 2, '#0c2c47', '#4cb4d9');
        drawSnowflakeCrest(rx + rw - 10, ry + Math.round(rowH / 2), 2, '#0c2c47', '#4cb4d9');
      }
      ry += rowH + rowGap;
    });

    // Selected level descriptor
    const activeLvl = getLevelConfig(state.level);
    drawPixelText(
      ctx,
      `${activeLvl.desc} · MODE: ${state.mode.toUpperCase()}`,
      vw / 2,
      ry + 2,
      '#a8e6fa',
      1,
      'center',
      '#081d33'
    );

    const btnY = cy + cardH - (compact ? 27 : 29);
    const bw = Math.floor((cardW - 34) / 2);
    registerButton('lvl-play', cx + 14, btnY, bw, 20, 'PLAY LEVEL', () => {
      startGame(state.mode, state.level);
    }, { accent: 'icePrimary', scale: 1 });
    registerButton('lvl-back', cx + 20 + bw, btnY, bw, 20, 'BACK', () => {
      state.screen = 'title';
      Sound.playButton();
    }, { accent: 'ice', scale: 1 });
  }

  function renderInstructionsOverlay() {
    ctx.fillStyle = 'rgba(7, 20, 38, 0.56)';
    ctx.fillRect(0, 0, vw, vh);

    const compact = vh < 280;
    const cardW = Math.min(vw - 20, 276);
    const cardH = compact ? 186 : 210;
    const cx = Math.round((vw - cardW) / 2);
    const cy = Math.round((vh - cardH) / 2);

    drawIcyPanel(cx, cy, cardW, cardH, 'rgba(11, 32, 56, 0.94)');
    drawSnowCaps(cx, cy, cardW);
    drawPixelText(ctx, 'INSTRUCTIONS', vw / 2, cy + 12, '#f6fdff', 2, 'center', '#1c5373');

    // Place-value bead color legend
    const legY = cy + (compact ? 34 : 38);
    const items = [
      { label: '100', col: ROD_META[0].mid, hi: ROD_META[0].light },
      { label: '10', col: ROD_META[1].mid, hi: ROD_META[1].light },
      { label: '1', col: ROD_META[2].mid, hi: ROD_META[2].light }
    ];
    const spacing = Math.floor((cardW - 36) / 3);
    items.forEach((it, idx) => {
      const ix = cx + 22 + idx * spacing;
      ctx.fillStyle = it.col;
      ctx.fillRect(ix, legY, 12, 9);
      ctx.fillStyle = it.hi;
      ctx.fillRect(ix + 1, legY + 1, 10, 2);
      drawPixelText(ctx, `= ${it.label}`, ix + 16, legY + 1, '#eafaff', 1, 'left');
    });

    // Clear crisp keyboard & mouse controls guide
    const lines = [
      'CLICK OR DRAG BEADS RIGHT/LEFT',
      'UP/DOWN OR TAB: SWITCH COLUMN',
      'LEFT/RIGHT: MOVE BEAD (+1 / -1)',
      '1-3: JUMP COLUMN · HOME/END: 0/9',
      'GREEN = BALANCED · RED = ADJUST',
      'SPACE: SEAL · R: RESET',
      'HIDE SUM = 1.5X BONUS!',
      'M: SOUND · P: PAUSE'
    ];
    const lineStart = legY + (compact ? 18 : 22);
    const lineStep = compact ? 11 : 13;
    lines.forEach((line, i) => {
      drawPixelText(
        ctx,
        line,
        vw / 2,
        lineStart + i * lineStep,
        i === 6 ? '#ffe89a' : '#d8f4fc',
        1,
        'center',
        '#071b30'
      );
    });

    const btnY = cy + cardH - (compact ? 26 : 29);
    const bw = 96;
    registerButton('inst-back', vw / 2 - bw / 2, btnY, bw, 20, 'BACK', () => {
      state.screen = 'title';
      Sound.playButton();
    }, { accent: 'icePrimary', scale: 1 });
  }

  function renderInteractiveTutorialCard() {
    const page = TUTORIAL_CARDS[state.tutorialPage];
    if (!page) {
      state.tutorialActive = false;
      return;
    }

    ctx.fillStyle = 'rgba(6, 18, 36, 0.56)';
    ctx.fillRect(0, 0, vw, vh);

    const cardW = Math.min(vw - 24, 268);
    const cardH = 148;
    const cx = Math.round((vw - cardW) / 2);
    const cy = Math.round((vh - cardH) / 2 - 8);

    drawIcyPanel(cx, cy, cardW, cardH, 'rgba(11, 34, 58, 0.95)');
    drawSnowCaps(cx, cy, cardW);

    // Step indicator badge (e.g. 1 / 3)
    drawPixelText(
      ctx,
      `GUIDE ${state.tutorialPage + 1}/${TUTORIAL_CARDS.length}`,
      vw / 2,
      cy + 10,
      '#9efce7',
      1,
      'center',
      '#061220'
    );

    // Card title
    drawPixelText(ctx, page.title, vw / 2, cy + 22, '#f6fdff', 2, 'center', '#1c5373');

    // Optional color-coded bead legend on Column Values card
    let textStartY = cy + 46;
    if (page.showLegend) {
      const legY = cy + 44;
      const items = [
        { label: '100', col: ROD_META[0].mid, hi: ROD_META[0].light },
        { label: '10', col: ROD_META[1].mid, hi: ROD_META[1].light },
        { label: '1', col: ROD_META[2].mid, hi: ROD_META[2].light }
      ];
      const spacing = Math.floor((cardW - 36) / 3);
      items.forEach((it, idx) => {
        const ix = cx + 22 + idx * spacing;
        ctx.fillStyle = it.col;
        ctx.fillRect(ix, legY, 12, 9);
        ctx.fillStyle = it.hi;
        ctx.fillRect(ix + 1, legY + 1, 10, 2);
        drawPixelText(ctx, `=${it.label}`, ix + 15, legY + 1, '#eafaff', 1, 'left');
      });
      textStartY = cy + 62;
    }

    // Body explanation lines
    page.lines.forEach((line, i) => {
      const col = line.includes('GREEN') ? '#8ef5c8' : line.includes('RED') ? '#ffadb4' : '#ddf4fc';
      drawPixelText(ctx, line, vw / 2, textStartY + i * 13, col, 1, 'center', '#071a30');
    });

    // Progress dots
    const dotY = cy + cardH - 36;
    for (let i = 0; i < TUTORIAL_CARDS.length; i++) {
      const dx = Math.round(vw / 2 + (i - 1) * 10 - 2);
      ctx.fillStyle = i === state.tutorialPage ? '#f4fcff' : 'rgba(130, 200, 224, 0.35)';
      ctx.fillRect(dx, dotY, 4, 4);
    }

    // Functional SKIP and NEXT / START buttons
    const btnY = cy + cardH - 27;
    const bw = Math.floor((cardW - 34) / 2);
    const isLast = state.tutorialPage >= TUTORIAL_CARDS.length - 1;

    registerButton('tut-skip', cx + 14, btnY, bw, 20, 'SKIP', () => {
      state.tutorialActive = false;
      Sound.playButton();
    }, { accent: 'ice', scale: 1 });

    registerButton('tut-next', cx + 20 + bw, btnY, bw, 20, isLast ? 'START' : 'NEXT', () => {
      Sound.playButton();
      if (isLast) {
        state.tutorialActive = false;
      } else {
        state.tutorialPage += 1;
      }
    }, { accent: 'icePrimary', scale: 1 });
  }

  function renderModal(title, stats, primaryBtn, secondaryBtn) {
    ctx.fillStyle = 'rgba(6, 18, 36, 0.62)';
    ctx.fillRect(0, 0, vw, vh);

    const cardW = Math.min(vw - 24, 224);
    const cardH = 128;
    const cx = Math.round((vw - cardW) / 2);
    const cy = Math.round((vh - cardH) / 2);

    drawIcyPanel(cx, cy, cardW, cardH, 'rgba(11, 32, 56, 0.94)');
    drawSnowCaps(cx, cy, cardW);

    drawPixelText(ctx, title, vw / 2, cy + 12, '#f6fdff', 2, 'center', '#1c5373');

    stats.forEach(([label, val], idx) => {
      const ry = cy + 38 + idx * 14;
      drawPixelText(ctx, label, cx + 18, ry, '#9ed8eb', 1, 'left');
      drawPixelText(ctx, val, cx + cardW - 18, ry, '#f4fcff', 1, 'right');
    });

    const btnY = cy + cardH - 30;
    const bw = Math.floor((cardW - 34) / 2);
    registerButton(primaryBtn.id, cx + 14, btnY, bw, 20, primaryBtn.label, primaryBtn.onClick, {
      accent: 'icePrimary',
      scale: 1
    });
    registerButton(secondaryBtn.id, cx + 20 + bw, btnY, bw, 20, secondaryBtn.label, secondaryBtn.onClick, {
      accent: 'ice',
      scale: 1
    });
  }

  function renderMuteGlyph(btn, leftOffset = null) {
    // Draw a crisp tiny pixel speaker icon inside the mute/sound button
    const cx = leftOffset !== null ? Math.round(btn.x + leftOffset) : Math.round(btn.x + btn.w / 2);
    const cy = Math.round(btn.y + btn.h / 2);
    ctx.fillStyle = '#f2fcff';
    ctx.fillRect(cx - 5, cy - 2, 2, 4);
    ctx.fillRect(cx - 3, cy - 3, 2, 6);
    ctx.fillRect(cx - 1, cy - 4, 1, 8);
    if (save.muted) {
      ctx.fillStyle = '#ff9684';
      ctx.fillRect(cx + 2, cy - 2, 1, 1);
      ctx.fillRect(cx + 3, cy - 1, 1, 2);
      ctx.fillRect(cx + 4, cy - 2, 1, 1);
      ctx.fillRect(cx + 2, cy + 1, 1, 1);
      ctx.fillRect(cx + 4, cy + 1, 1, 1);
    } else {
      ctx.fillStyle = '#8ef0ff';
      ctx.fillRect(cx + 2, cy - 2, 1, 4);
      ctx.fillRect(cx + 4, cy - 3, 1, 6);
    }
  }

  function renderParticlesAndPopups(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      p.vy += 90 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;

    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pop = state.popups[i];
      pop.life += dt;
      if (pop.life >= pop.maxLife) {
        state.popups.splice(i, 1);
        continue;
      }
      pop.y -= 18 * dt;
      ctx.globalAlpha = Math.min(1, (1 - pop.life / pop.maxLife) * 1.6);
      drawPixelText(ctx, pop.text, Math.round(pop.x), Math.round(pop.y), pop.color, 1, 'center', '#06101c');
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------------------
     11. UPDATE LOOP
     ------------------------------------------------------------------------ */
  function update(dt) {
    // Smooth continuous fjord parallax drift + gentle cursor look-ahead
    const driftRate = state.screen === 'paused' ? 0.5 : state.screen === 'playing' ? 4.6 : 3.6;
    parallax.scroll += dt * driftRate;
    parallax.pan += (parallax.targetPan - parallax.pan) * Math.min(1, dt * 3.2);

    // Aurora shimmer gently fades back to serene ambient level
    state.auroraBoost = Math.max(0, state.auroraBoost - dt * 0.22);

    if (state.shakeTime > 0) {
      state.shakeTime = Math.max(0, state.shakeTime - dt);
    }

    // Smooth entrance animation for the title screen
    if (state.screen === 'title') {
      state.titleIntro = Math.min(1, state.titleIntro + dt * 1.15);
    } else if (state.lastScreen === 'title') {
      state.titleIntro = 0;
    }

    // Smooth frosted fade transition when changing screens
    if (state.screen !== state.lastScreen) {
      state.lastScreen = state.screen;
      state.screenFade = 0.52;
    }
    if (state.screenFade > 0) {
      state.screenFade = Math.max(0, state.screenFade - dt * 2.2);
    }

    // Smoothly interpolate visual friction blend & fade flash ring
    const targetFric = save.friction === 'high' ? 1 : 0;
    state.frictionBlend += (targetFric - state.frictionBlend) * Math.min(1, dt * 6.5);
    if (state.frictionFlash > 0) {
      state.frictionFlash = Math.max(0, state.frictionFlash - dt * 2.6);
    }

    // Ambient playful bead sliding on the Title Screen
    if (state.screen === 'title') {
      state.titleDemoTimer += dt;
      if (state.titleDemoTimer > 1.75) {
        state.titleDemoTimer = 0;
        const r = Math.floor(Math.random() * 3);
        const target = randInt(0, BEADS_PER_ROD);
        setRodCount(r, target, false);
      }
    }

    // Decay rod counter pulse & bead slide glow smoothly
    for (let r = 0; r < 3; r++) {
      if (state.rodPulse[r] > 0) {
        state.rodPulse[r] = Math.max(0, state.rodPulse[r] - dt * 5.2);
      }
      for (let b = 0; b < BEADS_PER_ROD; b++) {
        if (state.beadGlow[r][b] > 0) {
          state.beadGlow[r][b] = Math.max(0, state.beadGlow[r][b] - dt * 2.8);
        }
      }
    }

    // Bead spring-damper physics tuned by the active room friction mode!
    const isHighFric = save.friction === 'high';
    const stiffness = isHighFric ? 155 : 320;
    const damping = isHighFric ? 36 : 11;
    const dragFollow = isHighFric ? 14 : 44;
    for (let r = 0; r < 3; r++) {
      const isDraggingRod = Boolean(state.drag && state.drag.rod === r && state.drag.moved);
      if (isDraggingRod) {
        const d = state.drag;
        const anchor = d.beadIndex;
        const b = beadBounds(anchor);
        const targetAnchorX = Math.max(b.min, Math.min(b.max, d.anchorStartX + d.deltaX));
        const prevAnchorX = state.beadPos[r][anchor];
        state.beadPos[r][anchor] = prevAnchorX + (targetAnchorX - prevAnchorX) * Math.min(1, dt * dragFollow);
        state.beadVel[r][anchor] = (state.beadPos[r][anchor] - prevAnchorX) / Math.max(0.008, dt);

        // Push neighboring beads cleanly left & right with exact collision detection
        resolveBeadCollisions(r, anchor, true);

        // Simple moving iceberg collision check in Level 2 (never blocks permanently!)
        const ig = getActiveIcebergOnRod(r);
        if (ig && ig.blocking) {
          const beadX = state.beadPos[r][anchor];
          const beadR = beadX + layout.abacus.beadW;
          const igR = ig.x + ig.w;
          if (beadR > ig.x && beadX < igR) {
            // Gently nudge bead back to the nearest safe side of the iceberg
            if (Math.abs(beadR - ig.x) < Math.abs(igR - beadX)) {
              state.beadPos[r][anchor] = ig.x - layout.abacus.beadW - 1;
            } else {
              state.beadPos[r][anchor] = igR + 1;
            }
            state.beadVel[r][anchor] = 0;
            resolveBeadCollisions(r, anchor, false);
          }
        }

        // Update displayed rod count & play clack immediately whenever a bead crosses midpoint!
        const liveCount = countActiveBeadsFromPositions(r);
        if (liveCount !== state.rods[r]) {
          const prevCount = state.rods[r];
          state.rods[r] = liveCount;
          state.rodPulse[r] = 1;
          const delta = Math.abs(liveCount - prevCount);
          const lo = Math.min(BEADS_PER_ROD - prevCount, BEADS_PER_ROD - liveCount);
          const hi = Math.max(BEADS_PER_ROD - prevCount, BEADS_PER_ROD - liveCount);
          for (let bi = Math.max(0, lo); bi < Math.min(BEADS_PER_ROD, hi); bi++) {
            state.beadGlow[r][bi] = 1;
          }
          Sound.playClack(r, delta);
        }
        continue;
      }

      // Free spring-snapping toward exact resting (left) or active (right) rail slots
      for (let b = 0; b < BEADS_PER_ROD; b++) {
        const tx = beadTargetX(r, b);
        const diff = tx - state.beadPos[r][b];
        state.beadVel[r][b] += diff * stiffness * dt;
        state.beadVel[r][b] *= Math.exp(-damping * dt);
        state.beadPos[r][b] += state.beadVel[r][b] * dt;
        if (Math.abs(diff) < 0.16 && Math.abs(state.beadVel[r][b]) < 0.4) {
          state.beadPos[r][b] = tx;
          state.beadVel[r][b] = 0;
        }
      }
      // Guarantee zero overlap and strict rail boundaries every single frame
      resolveBeadCollisions(r, -1, false);
    }

    if (state.screen === 'playing' && state.target && !state.tutorialActive) {
      if (state.mode === 'voyage') {
        state.timeLeft = Math.max(0, state.timeLeft - dt);
        if (state.timeLeft <= 0) {
          Sound.playMiss();
          state.gameOverReason = "TIME'S UP!";
          state.screen = 'gameover';
          state.target = null;
          return;
        }
      }
      if (state.target.shake > 0) state.target.shake = Math.max(0, state.target.shake - dt);
      if (state.feedbackTimer > 0) state.feedbackTimer = Math.max(0, state.feedbackTimer - dt);

      const isMatch = getAbacusValue() === state.target.value;
      if (isMatch) {
        state.target.matchTimer += dt;
        if (state.target.matchTimer >= 0.28) {
          confirmSolve(false);
        }
      } else {
        state.target.matchTimer = 0;
        if (state.mode === 'voyage') {
          state.target.progress += dt / state.target.duration;
          if (state.target.progress >= 1) {
            handleMiss();
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     12. INPUT HANDLING (MOUSE, TOUCH & KEYBOARD)
     ------------------------------------------------------------------------ */
  function toVirtualCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) * vw) / Math.max(1, rect.width),
      y: ((clientY - rect.top) * vh) / Math.max(1, rect.height)
    };
  }

  function findButtonAt(x, y) {
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    }
    return null;
  }

  function findBeadAt(x, y) {
    const ab = layout.abacus;
    if (x < ab.trackX - 6 || x > ab.trackRight + 6) return null;
    for (let r = 0; r < 3; r++) {
      const ry = ab.rodY[r];
      if (Math.abs(y - ry) <= ab.rodSpacing * 0.48) {
        // Check actual bead rectangles first (from right to left for natural overlap)
        for (let b = 0; b < BEADS_PER_ROD; b++) {
          const bx = state.beadPos[r][b];
          if (x >= bx - 2 && x <= bx + ab.beadW + 2) {
            return { rod: r, bead: b };
          }
        }
        return { rod: r, bead: -1 };
      }
    }
    return null;
  }

  function applyBeadClick(rod, bead) {
    if (bead < 0) return;
    const activeStart = BEADS_PER_ROD - state.rods[rod];
    const isActive = bead >= activeStart;
    if (isActive) {
      // Slide this active bead (and any active beads to its left) back to rest!
      const newCount = BEADS_PER_ROD - 1 - bead;
      setRodCount(rod, newCount, true);
    } else {
      // Slide this resting bead (and any resting beads to its right) to active!
      const newCount = BEADS_PER_ROD - bead;
      setRodCount(rod, newCount, true);
    }
  }

  function handlePointerDown(e) {
    Sound.ensure();
    const { x, y } = toVirtualCoords(e.clientX, e.clientY);
    state.pointer.x = x;
    state.pointer.y = y;
    state.pointer.down = true;
    state.inputMode = 'mouse';

    const btn = findButtonAt(x, y);
    if (btn) {
      btn.onClick();
      return;
    }

    if (state.screen === 'title' || state.screen === 'levels' || state.screen === 'instructions') {
      const hit = state.screen === 'title' ? findBeadAt(x, y) : null;
      if (hit && hit.bead >= 0) {
        // Ignore background abacus clicks while menu overlay is open
        return;
      }
    }

    if (state.screen === 'playing' && state.tutorialActive) {
      if (e.key === 'Escape') {
        state.tutorialActive = false;
        Sound.playButton();
      } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        Sound.playButton();
        if (state.tutorialPage >= TUTORIAL_CARDS.length - 1) {
          state.tutorialActive = false;
        } else {
          state.tutorialPage += 1;
        }
      } else if (e.key === 'ArrowLeft' && state.tutorialPage > 0) {
        state.tutorialPage -= 1;
        Sound.playButton();
      }
      return;
    }

    if (state.screen === 'playing') {
      // Clicking a top column balance card focuses that rail
      if (layout.colBar && y >= layout.colBar.y && y <= layout.colBar.y + layout.colBar.h &&
          x >= layout.colBar.x && x <= layout.colBar.x + layout.colBar.w) {
        const colIdx = Math.min(2, Math.max(0, Math.floor(((x - layout.colBar.x) / layout.colBar.w) * 3)));
        state.selectedRod = colIdx;
        Sound.playButton();
        return;
      }

      const hit = findBeadAt(x, y);
      if (hit && hit.bead >= 0) {
        state.selectedRod = hit.rod;
        state.hoveredBead = hit;
        state.drag = {
          rod: hit.rod,
          beadIndex: hit.bead,
          anchorStartX: state.beadPos[hit.rod][hit.bead],
          startX: x,
          lastX: x,
          lastMoveTime: performance.now(),
          velocityX: 0,
          deltaX: 0,
          moved: false
        };
        canvas.classList.add('is-grabbing');
      } else if (hit && hit.rod >= 0) {
        // Clicking empty horizontal rail steps the rod cleanly +1 or -1!
        state.selectedRod = hit.rod;
        const activeStart = BEADS_PER_ROD - state.rods[hit.rod];
        const gapMid = activeStart === 0
          ? layout.abacus.trackX
          : activeStart === BEADS_PER_ROD
            ? layout.abacus.trackRight
            : (beadTargetX(hit.rod, activeStart - 1) + layout.abacus.beadW + beadTargetX(hit.rod, activeStart)) / 2;
        if (x < gapMid) {
          setRodCount(hit.rod, state.rods[hit.rod] + 1, true);
        } else {
          setRodCount(hit.rod, state.rods[hit.rod] - 1, true);
        }
      }
    }
  }

  function handlePointerMove(e) {
    const { x, y } = toVirtualCoords(e.clientX, e.clientY);
    state.pointer.x = x;
    state.pointer.y = y;
    parallax.targetPan = ((x / Math.max(1, vw)) - 0.5) * 30;

    if (state.drag) {
      const d = state.drag;
      const now = performance.now();
      const dtMs = Math.max(4, now - d.lastMoveTime);
      d.velocityX = ((x - d.lastX) / dtMs) * 1000;
      d.deltaX = x - d.startX;
      d.lastX = x;
      d.lastMoveTime = now;
      if (Math.abs(d.deltaX) > 2.5) d.moved = true;
      return;
    }

    const btn = findButtonAt(x, y);
    hoveredButtonId = btn ? btn.id : null;
    const hitBead = state.screen === 'playing' ? findBeadAt(x, y) : null;
    state.hoveredBead = (hitBead && hitBead.bead >= 0) ? hitBead : null;
    canvas.classList.toggle('is-pointer', Boolean(btn || state.hoveredBead));
  }

  function handlePointerUp() {
    state.pointer.down = false;
    canvas.classList.remove('is-grabbing');
    if (!state.drag) return;

    const d = state.drag;
    state.drag = null;

    if (d.moved) {
      // High-friction stops quickly (minimal flick); smooth mode preserves momentum glide!
      const isHighFric = save.friction === 'high';
      const flickSec = isHighFric
        ? 0
        : Math.max(-0.085, Math.min(0.085, d.velocityX * 0.00028));
      const snapped = countActiveBeadsFromPositions(d.rod, flickSec);
      if (snapped !== state.rods[d.rod]) {
        setRodCount(d.rod, snapped, true);
      } else {
        // Gentle settle pulse even if snapping back to current slot
        state.rodPulse[d.rod] = Math.max(state.rodPulse[d.rod], 0.45);
      }
    } else {
      applyBeadClick(d.rod, d.beadIndex);
    }
  }

  function handleKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End', 'Space', ' '].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === 'm' || e.key === 'M') {
      save.muted = !save.muted;
      persistSave();
      if (!save.muted) Sound.playButton();
      return;
    }

    if (state.screen === 'title') {
      if (e.key === 'Enter' || e.key === ' ') startGame(state.mode, state.level);
      else if (e.key === 'l' || e.key === 'L') {
        state.screen = 'levels';
        Sound.playButton();
      } else if (e.key === 'i' || e.key === 'I') {
        state.screen = 'instructions';
        Sound.playButton();
      }
      return;
    }

    if (state.screen === 'levels') {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        state.screen = 'title';
        Sound.playButton();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        state.level = Number(e.key);
        save.level = state.level;
        persistSave();
        Sound.playClack(Math.min(2, state.level - 1), 1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        startGame(state.mode, state.level);
      }
      return;
    }

    if (state.screen === 'instructions') {
      if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'Enter' || e.key === ' ') {
        state.screen = 'title';
        Sound.playButton();
      }
      return;
    }

    if (state.screen === 'gameover') {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'r' || e.key === 'R') {
        startGame(state.mode, state.level);
      }
      return;
    }

    if (state.screen === 'levelcomplete') {
      if (e.key === 'Enter' || e.key === ' ') {
        const nextLvl = Math.min(LEVELS.length, state.level + 1);
        startGame(state.mode, nextLvl);
      } else if (e.key === 'r' || e.key === 'R') {
        startGame(state.mode, state.level);
      }
      return;
    }

    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
      state.screen = state.screen === 'paused' ? 'playing' : 'paused';
      Sound.playButton();
      return;
    }

    if (state.screen !== 'playing') return;

    state.inputMode = 'keyboard';
    state.hoveredBead = null;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        state.selectedRod = (state.selectedRod + 2) % 3;
        state.rodPulse[state.selectedRod] = 0.65;
        Sound.playButton();
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        state.selectedRod = (state.selectedRod + 1) % 3;
        state.rodPulse[state.selectedRod] = 0.65;
        Sound.playButton();
        break;
      case 'Tab':
        state.selectedRod = (state.selectedRod + (e.shiftKey ? 2 : 1)) % 3;
        state.rodPulse[state.selectedRod] = 0.65;
        Sound.playButton();
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (e.shiftKey) {
          setRodCount(state.selectedRod, BEADS_PER_ROD, true);
        } else {
          setRodCount(state.selectedRod, state.rods[state.selectedRod] + 1, true);
        }
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (e.shiftKey) {
          setRodCount(state.selectedRod, 0, true);
        } else {
          setRodCount(state.selectedRod, state.rods[state.selectedRod] - 1, true);
        }
        break;
      case 'Home':
        setRodCount(state.selectedRod, 0, true);
        break;
      case 'End':
        setRodCount(state.selectedRod, BEADS_PER_ROD, true);
        break;
      case '1':
        state.selectedRod = 0;
        state.rodPulse[0] = 0.65;
        Sound.playButton();
        break;
      case '2':
        state.selectedRod = 1;
        state.rodPulse[1] = 0.65;
        Sound.playButton();
        break;
      case '3':
        state.selectedRod = 2;
        state.rodPulse[2] = 0.65;
        Sound.playButton();
        break;
      case 'r':
      case 'R':
      case 'Backspace':
        resetAbacus(true);
        break;
      case 'Enter':
      case ' ':
        confirmSolve(true);
        break;
      case 'h':
      case 'H':
        save.showSum = !save.showSum;
        persistSave();
        Sound.playButton();
        break;
      case 'f':
      case 'F':
        toggleFrictionMode();
        break;
      case 'q':
      case 'Q':
        switchLane(0);
        break;
      case 'e':
      case 'E':
        switchLane(1);
        break;
    }
  }

  /* ------------------------------------------------------------------------
     13. MAIN RENDER & ANIMATION LOOP
     ------------------------------------------------------------------------ */
  let lastTimestamp = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
    lastTimestamp = now;
    const time = now / 1000;

    update(dt);
    buttons = [];

    ctx.save();
    if (state.shakeTime > 0) {
      const sx = Math.round((Math.random() * 2 - 1) * state.shakeMag);
      const sy = Math.round((Math.random() * 2 - 1) * state.shakeMag);
      ctx.translate(sx, sy);
    }

    renderAnimatedBackdrop(time, dt, state.auroraBoost);

    if (state.screen === 'playing' || state.screen === 'paused') {
      renderTargetLantern(time);
    }

    renderAbacus(time);
    renderParticlesAndPopups(dt);

    if (state.screen === 'title') {
      renderTitleOverlay(time);
    } else if (state.screen === 'levels') {
      renderLevelSelectOverlay();
    } else if (state.screen === 'instructions') {
      renderInstructionsOverlay();
    } else if (state.screen === 'playing') {
      renderHUD();
      if (state.tutorialActive) {
        renderInteractiveTutorialCard();
      }
    } else if (state.screen === 'paused') {
      renderHUD();
      const cardW = Math.min(vw - 20, 256);
      const cardH = 132;
      const cx = Math.round((vw - cardW) / 2);
      const cy = Math.round((vh - cardH) / 2);
      ctx.fillStyle = 'rgba(6, 18, 36, 0.62)';
      ctx.fillRect(0, 0, vw, vh);
      drawIcyPanel(cx, cy, cardW, cardH, 'rgba(11, 32, 56, 0.94)');
      drawSnowCaps(cx, cy, cardW);
      drawPixelText(ctx, 'PAUSED', vw / 2, cy + 12, '#f6fdff', 2, 'center', '#1c5373');
      [
        ['LEVEL', `${state.level} - ${getLevelConfig(state.level).name}`],
        ['TIME', formatClock(state.timeLeft)],
        ['SCORE', String(state.score)]
      ].forEach(([label, val], idx) => {
        const ry = cy + 38 + idx * 15;
        drawPixelText(ctx, label, cx + 18, ry, '#9ed8eb', 1, 'left');
        drawPixelText(ctx, val, cx + cardW - 18, ry, '#f4fcff', 1, 'right');
      });
      const btnY = cy + cardH - 30;
      const bGap = 6;
      const bw = Math.floor((cardW - 28 - bGap * 2) / 3);
      registerButton('resume', cx + 14, btnY, bw, 20, 'RESUME', () => {
        state.screen = 'playing';
        Sound.playButton();
      }, { accent: 'icePrimary', scale: 1 });
      registerButton('restart', cx + 14 + bw + bGap, btnY, bw, 20, 'RESTART', () => {
        startGame(state.mode, state.level);
      }, { accent: 'brass', scale: 1 });
      registerButton('title', cx + 14 + (bw + bGap) * 2, btnY, bw, 20, 'MENU', () => {
        state.screen = 'title';
        Sound.playButton();
      }, { accent: 'ice', scale: 1 });
    } else if (state.screen === 'levelcomplete') {
      const isVictory = state.level === 2;
      renderModal(
        isVictory ? 'VICTORY!' : 'LEVEL COMPLETE!',
        [
          ['LEVEL', `${state.level} - ${getLevelConfig(state.level).name}`],
          ['TIME', formatClock(state.completionTime)],
          ['SCORE', String(state.score)],
          ['BEST', String(save.bestScore)]
        ],
        isVictory
          ? {
              id: 'play-again',
              label: 'PLAY AGAIN',
              onClick: () => startGame(state.mode, 1)
            }
          : {
              id: 'next-level',
              label: 'NEXT LEVEL',
              onClick: () => startGame(state.mode, Math.min(LEVELS.length, state.level + 1))
            },
        isVictory
          ? {
              id: 'title',
              label: 'MAIN MENU',
              onClick: () => {
                state.screen = 'title';
                Sound.playButton();
              }
            }
          : {
              id: 'play-again',
              label: 'PLAY AGAIN',
              onClick: () => startGame(state.mode, state.level)
            }
      );
    } else if (state.screen === 'gameover') {
      renderModal(
        state.gameOverReason || 'FJORD RESTS',
        [
          ['SCORE', String(state.score)],
          ['BEST', String(save.bestScore)],
          ['SOLVED', String(state.solved)],
          ['MAX STREAK', `${state.maxStreak}X`]
        ],
        {
          id: 'retry',
          label: 'PLAY AGAIN',
          onClick: () => startGame(state.mode, state.level)
        },
        {
          id: 'title',
          label: 'MENU',
          onClick: () => {
            state.screen = 'title';
            Sound.playButton();
          }
        }
      );
    }

    // Draw registered pixel buttons on top
    for (let i = 0; i < buttons.length; i++) {
      const btn = buttons[i];
      if (btn.id === 'mute') {
        drawPixelButton({ ...btn, label: '' }, hoveredButtonId === btn.id);
        renderMuteGlyph(btn);
      } else if (btn.id === 'sound-toggle') {
        drawPixelButton(btn, hoveredButtonId === btn.id);
        renderMuteGlyph(btn, Math.round(btn.w / 2 - 34));
      } else {
        drawPixelButton(btn, hoveredButtonId === btn.id);
      }
    }

    // Foreground drifting snowflakes for rich parallax atmosphere
    renderSnow(time, dt);
    if (state.screenFade > 0) {
      ctx.fillStyle = `rgba(210, 242, 255, ${(state.screenFade * 0.45).toFixed(3)})`;
      ctx.fillRect(0, 0, vw, vh);
    }
    ctx.restore();

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     14. INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    loadSave();
    state.mode = save.mode === 'zen' ? 'zen' : 'voyage';
    state.level = Math.max(1, Math.min(LEVELS.length, Number(save.level) || 1));
    resizeCanvas();
    snapBeadsImmediate();

    window.addEventListener('resize', () => {
      resizeCanvas();
      snapBeadsImmediate();
    });

    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);
    canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (state.screen === 'playing') resetAbacus(true);
    });

    requestAnimationFrame(frame);
  }

  init();
})();
