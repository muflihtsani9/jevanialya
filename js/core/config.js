/**
 * BUCIN — Cinematic Love Experience
 * Core Configuration System
 */

const CONFIG = {
  version: '2.0.0',
  debug: false,

  // ─── TIMING ───────────────────────────────────────────────────────
  timing: {
    preloaderMin: 2800,
    fadeIn: 1200,
    sectionTransition: 800,
    hoverDelay: 60,
    scrollThrottle: 16,
  },

  // ─── EASING ───────────────────────────────────────────────────────
  easing: {
    cinematic:   'power4.inOut',
    soft:        'power2.out',
    elastic:     'elastic.out(1, 0.4)',
    bounce:      'back.out(1.7)',
    silk:        'expo.out',
    brutal:      'power4.out',
    romantic:    'sine.inOut',
  },

  // ─── PARTICLES ────────────────────────────────────────────────────
  particles: {
    desktop: { count: 180, speed: 0.28, size: [0.8, 2.4] },
    tablet:  { count: 90,  speed: 0.22, size: [0.6, 1.8] },
    mobile:  { count: 45,  speed: 0.16, size: [0.5, 1.4] },
  },

  // ─── THREE.JS ─────────────────────────────────────────────────────
  three: {
    fov: 75,
    near: 0.1,
    far: 1000,
    cameraZ: 5,
    orbs: {
      desktop: 12,
      mobile: 6,
    },
    mouseInfluence: 0.035,
    scrollInfluence: 0.001,
  },

  // ─── BREAKPOINTS ──────────────────────────────────────────────────
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },

  // ─── PERFORMANCE ──────────────────────────────────────────────────
  performance: {
    fpsTarget: 60,
    fpsLow: 30,
    adaptiveQuality: true,
    maxDegradationLevel: 3,
  },

  // ─── QUOTES ───────────────────────────────────────────────────────
  loadingQuotes: [
    "Happy Anniversary, Jevani Alya.",
    "Every year with you is a blessing.",
    "You are my favorite adventure.",
    "Forever with you feels like home.",
    "Another year of loving you — thank you.",
    "Here's to us, and all our beautiful moments.",
  ],

  // ─── LOVE STORY DATA ──────────────────────────────────────────────
  timeline: [
    {
      date: "Day One",
      title: "The Beginning of Everything",
      quote: "Every moment that led here was worth it. You are the best decision I have ever made.",
      icon: "✦",
    },
    {
      date: "Our Firsts",
      title: "You Changed Everything",
      quote: "From that first moment, you became my favorite person. The one I didn't know I was waiting for.",
      icon: "◈",
    },
    {
      date: "Growing Together",
      title: "Learning You, Loving You",
      quote: "Every day with you teaches me something new about what it means to truly care for someone.",
      icon: "◉",
    },
    {
      date: "Building Us",
      title: "Our Little Universe",
      quote: "We created something beautiful — a space where I am seen, loved, and completely myself.",
      icon: "✧",
    },
    {
      date: "Today & Always",
      title: "Happy Anniversary",
      quote: "Here's to another year of choosing you, loving you, and building this beautiful life together.",
      icon: "♡",
    },
  ],

  // ─── GALLERY CAPTIONS ─────────────────────────────────────────────
  //
  // CARA TAMBAH FOTO:
  //   1. Taruh file foto di folder:  assets/images/
  //   2. Isi field "img" dengan path-nya, contoh:
  //        img: 'assets/images/foto1.jpg'
  //   3. Kalau "img" dikosongkan (''), kartu tampil sebagai gradient placeholder
  //
  // Rasio foto ideal: 3:4 (portrait) — misal 600x800px atau 900x1200px
  //
  gallery: [
    { img: '', caption: "The moment I knew you were my favorite.", tag: "us"   },
    { img: '', caption: "A year of memories, a lifetime of moments.", tag: "together"  },
    { img: '', caption: "Your smile is my favorite thing to see.", tag: "always"   },
    { img: '', caption: "Growing old with you sounds perfect.", tag: "forever"},
    { img: '', caption: "Every moment with you is golden.", tag: "ours"    },
    { img: '', caption: "Happy Anniversary, my love.", tag: "celebrate"},
  ],
};

// Freeze to prevent accidental mutations
Object.freeze(CONFIG);
Object.freeze(CONFIG.timing);
Object.freeze(CONFIG.easing);
Object.freeze(CONFIG.particles);
Object.freeze(CONFIG.three);
Object.freeze(CONFIG.breakpoints);
Object.freeze(CONFIG.performance);

window.CONFIG = CONFIG;
