/** Original decorative marks. Geometry only, no copied artwork. */

function snowflake(className) {
  return `<svg class="${className}" viewBox="0 0 64 64" aria-hidden="true">
    <g fill="none" stroke="#f7f1e4" stroke-width="2.2" stroke-linecap="round">
      <path d="M32 6v52M10 18l44 28M10 46l44-28"/>
      <path d="M32 14l-6 6M32 14l6 6M32 50l-6-6M32 50l6-6"/>
      <path d="M16 22l2 8M16 22l8-2M48 42l-2-8M48 42l-8 2"/>
      <path d="M16 42l8 2M16 42l2-8M48 22l-8-2M48 22l-2 8"/>
    </g>
  </svg>`;
}

function ornament(className, fill) {
  return `<svg class="${className}" viewBox="0 0 48 72" aria-hidden="true">
    <path d="M24 2v12" stroke="#e4c27a" stroke-width="2"/>
    <rect x="18" y="12" width="12" height="6" rx="1" fill="#e4c27a"/>
    <circle cx="24" cy="42" r="20" fill="${fill}"/>
    <path d="M12 36c6 4 18 4 24 0" fill="none" stroke="#e4c27a" stroke-width="2"/>
    <circle cx="18" cy="34" r="3" fill="rgba(255,255,255,0.45)"/>
  </svg>`;
}

function lantern(className) {
  return `<svg class="${className}" viewBox="0 0 90 160" aria-hidden="true">
    <path d="M45 0v16" stroke="#f0d48a" stroke-width="3"/>
    <rect x="28" y="16" width="34" height="10" rx="2" fill="#f0d48a"/>
    <ellipse cx="45" cy="78" rx="32" ry="42" fill="#9d1020" stroke="#f0d48a" stroke-width="3"/>
    <path d="M20 78h50M45 38v80" stroke="#f0d48a" stroke-width="2" opacity="0.85"/>
    <rect x="30" y="120" width="30" height="8" rx="2" fill="#f0d48a"/>
    <path d="M45 128v14" stroke="#f0d48a" stroke-width="2"/>
    <path d="M36 142h18l-4 12h-10z" fill="#f0d48a"/>
  </svg>`;
}

function blossom(className) {
  return `<svg class="${className}" viewBox="0 0 64 64" aria-hidden="true">
    <g fill="#f7d0d6">
      <circle cx="32" cy="16" r="10"/>
      <circle cx="48" cy="28" r="10"/>
      <circle cx="42" cy="46" r="10"/>
      <circle cx="22" cy="46" r="10"/>
      <circle cx="16" cy="28" r="10"/>
    </g>
    <circle cx="32" cy="32" r="6" fill="#f0d48a"/>
  </svg>`;
}

export function decorFor(styleId) {
  switch (styleId) {
    case "editorial":
      return `<div class="mark mark-rule"></div><div class="ed-index">12</div><div class="ed-bar"></div>`;
    case "swiss":
      return `<div class="swiss-block"></div><div class="swiss-index">04</div>`;
    case "impact":
      return `<div class="impact-bar"></div><div class="impact-slash"></div>`;
    case "tutorial":
      return `<div class="step-rail"><span>01</span><span>02</span><span>03</span></div>`;
    case "checklist":
      return `<div class="check-stamp">核对</div>`;
    case "review":
      return `<div class="score-ring"></div>`;
    case "howto":
      return `<div class="howto-band"></div>`;
    case "christmas":
      return `<div class="snow"></div>
        <div class="ribbon"></div>
        ${snowflake("flake f1")}
        ${snowflake("flake f2")}
        ${snowflake("flake f3")}
        ${snowflake("flake f4")}
        ${ornament("orn o1", "#b4232c")}
        ${ornament("orn o2", "#e4c27a")}
        ${ornament("orn o3", "#b4232c")}
        <svg class="xmas-tree" viewBox="0 0 220 300" aria-hidden="true">
          <polygon points="110,8 196,118 24,118" fill="#146b4a"/>
          <polygon points="110,62 208,188 12,188" fill="#0f5a3d"/>
          <polygon points="110,128 214,268 6,268" fill="#0c4a32"/>
          <rect x="96" y="268" width="28" height="28" fill="#6b3a22"/>
          <circle cx="78" cy="150" r="7" fill="#e4c27a"/>
          <circle cx="132" cy="176" r="7" fill="#b4232c"/>
          <circle cx="96" cy="214" r="7" fill="#f7f1e4"/>
          <circle cx="148" cy="230" r="6" fill="#e4c27a"/>
          <polygon points="110,8 118,24 102,24" fill="#e4c27a"/>
        </svg>
        <svg class="gift g1" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="8" y="28" width="64" height="44" rx="3" fill="#b4232c"/>
          <rect x="8" y="22" width="64" height="12" fill="#8e1b24"/>
          <rect x="36" y="22" width="8" height="50" fill="#e4c27a"/>
          <path d="M40 22c-10-16-24-8-16 2 6 6 16 2 16-2z" fill="#e4c27a"/>
          <path d="M40 22c10-16 24-8 16 2-6 6-16 2-16-2z" fill="#e4c27a"/>
        </svg>
        <svg class="gift g2" viewBox="0 0 70 70" aria-hidden="true">
          <rect x="8" y="24" width="54" height="38" rx="3" fill="#e4c27a"/>
          <rect x="8" y="18" width="54" height="10" fill="#c9a45e"/>
          <rect x="31" y="18" width="7" height="44" fill="#b4232c"/>
        </svg>`;
    case "newyear":
      return `<div class="year-mark">2027</div>
        <div class="gold-frame"></div>
        <svg class="burst b1" viewBox="0 0 120 120" aria-hidden="true">
          <g stroke="#e8c47a" stroke-width="3" stroke-linecap="round">
            <path d="M60 8v22M60 90v22M8 60h22M90 60h22"/>
            <path d="M24 24l16 16M80 80l16 16M96 24L80 40M40 80L24 96"/>
          </g>
          <circle cx="60" cy="60" r="8" fill="#e8c47a"/>
        </svg>
        <svg class="burst b2" viewBox="0 0 120 120" aria-hidden="true">
          <g stroke="#f0d7a2" stroke-width="2.5" stroke-linecap="round">
            <path d="M60 14v18M60 88v18M14 60h18M88 60h18"/>
            <path d="M28 28l12 12M80 80l12 12M92 28L80 40M40 80L28 92"/>
          </g>
        </svg>
        <div class="confetti"></div>
        <div class="spark s1"></div><div class="spark s2"></div><div class="spark s3"></div>`;
    case "spring":
      return `<div class="spring-frame"></div>
        ${lantern("lantern l1")}
        ${lantern("lantern l2")}
        <svg class="plum-branch" viewBox="0 0 280 180" aria-hidden="true">
          <path d="M8 150 C70 120, 90 70, 150 78 S230 40, 272 28" fill="none" stroke="#6b3a22" stroke-width="5"/>
          <path d="M150 78 C160 110, 190 120, 214 148" fill="none" stroke="#6b3a22" stroke-width="3.5"/>
        </svg>
        ${blossom("blossom m1")}
        ${blossom("blossom m2")}
        ${blossom("blossom m3")}
        ${blossom("blossom m4")}
        <svg class="crackers" viewBox="0 0 70 220" aria-hidden="true">
          <path d="M35 0v18" stroke="#f0d48a" stroke-width="3"/>
          <rect x="18" y="18" width="34" height="28" rx="4" fill="#9d1020" stroke="#f0d48a" stroke-width="2"/>
          <rect x="18" y="54" width="34" height="28" rx="4" fill="#c41628" stroke="#f0d48a" stroke-width="2"/>
          <rect x="18" y="90" width="34" height="28" rx="4" fill="#9d1020" stroke="#f0d48a" stroke-width="2"/>
          <rect x="18" y="126" width="34" height="28" rx="4" fill="#c41628" stroke="#f0d48a" stroke-width="2"/>
          <path d="M35 154v28" stroke="#f0d48a" stroke-width="3"/>
          <path d="M28 182h14l-3 16h-8z" fill="#f0d48a"/>
        </svg>
        <div class="seal">春</div>`;
    case "minimal":
      return `<div class="min-line"></div><div class="min-block"></div>`;
    case "magazine":
      return `<div class="mag-block"></div><div class="mag-mast">COVER</div>`;
    case "retro":
      return `<div class="halftone"></div><div class="retro-disc"></div>`;
    case "tech":
      return `<div class="tech-grid"></div>
        <div class="tech-scan"></div>
        <div class="tech-glow"></div>
        <svg class="hud h1" viewBox="0 0 80 80" aria-hidden="true"><path d="M8 28V8h20M52 8h20v20" fill="none" stroke="#3ddcc8" stroke-width="3"/></svg>
        <svg class="hud h2" viewBox="0 0 80 80" aria-hidden="true"><path d="M8 52v20h20M52 72h20V52" fill="none" stroke="#3ddcc8" stroke-width="3"/></svg>
        <svg class="circuit" viewBox="0 0 320 180" aria-hidden="true">
          <path d="M8 40h70l24 24h80l20-20h90" fill="none" stroke="#3ddcc8" stroke-width="2"/>
          <path d="M20 120h60l18-18h40l16 16h120" fill="none" stroke="#3ddcc8" stroke-width="2"/>
          <circle cx="78" cy="40" r="4" fill="#3ddcc8"/>
          <circle cx="182" cy="64" r="4" fill="#3ddcc8"/>
          <circle cx="98" cy="102" r="4" fill="#3ddcc8"/>
          <circle cx="274" cy="118" r="4" fill="#3ddcc8"/>
        </svg>
        <div class="tech-chip">LOCAL</div>`;
    case "cute":
      return `<div class="blob b1"></div><div class="blob b2"></div>
        <svg class="sticker st-heart" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="4" y="4" width="72" height="72" rx="18" fill="#fff" stroke="#ff8fab" stroke-width="3"/>
          <path d="M40 60 C18 44, 16 28, 28 22 c8-4 12 2 12 2 s4-6 12-2 c12 6 10 22-12 38z" fill="#ff8fab"/>
        </svg>
        <svg class="sticker st-star" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="4" y="4" width="72" height="72" rx="18" fill="#fff7d6" stroke="#f0b429" stroke-width="3"/>
          <polygon points="40,16 46,32 64,32 50,42 55,58 40,48 25,58 30,42 16,32 34,32" fill="#f0b429"/>
        </svg>
        <svg class="sticker st-face" viewBox="0 0 80 80" aria-hidden="true">
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#d9f3ea" stroke="#3aa88a" stroke-width="3"/>
          <circle cx="30" cy="36" r="4" fill="#3a5a4c"/>
          <circle cx="50" cy="36" r="4" fill="#3a5a4c"/>
          <path d="M28 50c6 8 18 8 24 0" fill="none" stroke="#3a5a4c" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <div class="tape-sticker"></div>
        <svg class="doodle" viewBox="0 0 140 80" aria-hidden="true">
          <path d="M8 50 C30 10, 70 70, 100 28" fill="none" stroke="#ff8fab" stroke-width="4" stroke-linecap="round"/>
          <path d="M92 22l16 4-10 12" fill="none" stroke="#ff8fab" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <div class="sparkle sp1"></div><div class="sparkle sp2"></div>`;
    case "neon":
      return `<div class="neon-line"></div>`;
    case "kraft":
      return `<div class="tape"></div><div class="kraft-lines"></div>`;
    case "duotone":
      return `<div class="duo-split"></div><div class="duo-label">对照</div>`;
    case "quote":
      return `<div class="quote-mark">“</div>`;
    case "brief":
      return `<div class="brief-bars"><i></i><i></i><i></i><i></i></div>`;
    case "film":
      return `<div class="film-bar top"></div><div class="film-bar bottom"></div><div class="film-grain"></div>`;
    case "memphis":
      return `<div class="memphis-circle"></div><div class="memphis-tri"></div><div class="memphis-squiggle"></div><div class="memphis-dot"></div>`;
    case "inkwash":
      return `<div class="ink i1"></div><div class="ink i2"></div><div class="ink i3"></div>`;
    case "brutal":
      return `<div class="brutal-frame"></div>`;
    case "aurora":
      return `<div class="aurora-glow"></div><div class="aurora-orb"></div><div class="aurora-ribbon"></div>`;
    case "newsprint":
      return `<div class="news-rule"></div>`;
    default:
      return "";
  }
}
