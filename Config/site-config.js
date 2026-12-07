// ================================================
// WEBSITE CONFIGURATION
// Edit the values in this file to customize the site.
// Keep quotation marks around text and URLs.
// ================================================

window.SITE_CONFIG = {
  // BRANDING
  siteName: "Freeverr",
  brandFirstPart: "SB ",
  brandSecondPart: "Corp.",
  pageTitle: "Freeverr",

  // HERO SECTION
  eyebrow: "Hand Locomotion battle royal style shooter.",
  mainTitleTop: "FUN!",
  mainTitleBottom: "Have fun and subscribe and join our discord",
  description: "Welcome to Freeverr. Join the chaos in shooting, and join your squad and take down the infectious virus in either multiplayer Zemboys, or play single player against hordes of Zemboys",
  hint: "Move your cursor • Explore the glow",

  // SOCIAL LINKS
  discord: {
    text: "Join our Discord",
    url: "https://discord.gg/YOUR_INVITE"
  },
  youtube: {
    text: "YouTube channel",
    url: "https://www.youtube.com/@YOUR_CHANNEL"
  },

  // NAVIGATION
  navigation: [
    { text: "Home", url: "#home" },
    { text: "Games", url: "#games" },
    { text: "Community", url: "#community" }
  ],

  // FOOTER
  footerText: "MADE WITH PASSION",
  copyrightYear: "auto", // Use "auto" or enter a year, e.g. "2026"

  // COLORS
  colors: {
    background: "#080a12",
    text: "#f4f6ff",
    muted: "#a8afc4",
    accent: "#8b5cf6",
    accent2: "#22d3ee",
    gradientStart: "#ffffff",
    gradientMiddle: "#b9a4ff",
    gradientEnd: "#66e8ff"
  },

  // REACTIVE BACKGROUND
  // The particles now settle into the shape of a knife silhouette
  // (blade, crossguard, ridged grip, pommel) instead of scattering
  // randomly, and the whole shape slowly spins in place.
  background: {
    particleCount: 1500,       // Maximum number of particles
    particleDensity: 1000,    // Lower number = more particles
    interactionRadius: 130,   // How far the mouse affects particles
    interactionStrength: 0.48,
    particleSizeMin: 0.5,
    particleSizeMax: 2.8,
    glowOpacity: 0.25,
    particleGlow: 15,
    animate: true,
    shapeHeightRatio: 0.55,   // knife height as a fraction of min(width, height)
    rotationSpeed: 0.0015     // radians per frame — lower = slower spin
  }
};
