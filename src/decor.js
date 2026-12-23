/** Original decorative marks. Geometry only, no copied artwork. */

export function decorFor(styleId) {
  switch (styleId) {
    case "editorial":
      return `<div class="mark mark-rule"></div>`;
    case "swiss":
      return `<div class="swiss-block"></div><div class="swiss-index">04</div>`;
    case "impact":
      return `<div class="impact-bar"></div>`;
    case "tutorial":
      return `<div class="step-rail"><span>01</span><span>02</span><span>03</span></div>`;
    case "checklist":
      return `<div class="check-stamp">核对</div>`;
    case "review":
      return `<div class="score-ring"></div>`;
    case "howto":
      return `<div class="howto-band"></div>`;
    case "christmas":
      return `<div class="snow"></div><div class="ribbon"></div><div class="star s1"></div><div class="star s2"></div><div class="star s3"></div>`;
    case "newyear":
      return `<div class="year-mark">2027</div><div class="gold-frame"></div>`;
    case "spring":
      return `<div class="spring-frame"></div><div class="cloud c1"></div><div class="cloud c2"></div><div class="seal">春</div>`;
    case "minimal":
      return `<div class="min-line"></div>`;
    case "magazine":
      return `<div class="mag-block"></div><div class="mag-mast">COVER</div>`;
    case "retro":
      return `<div class="halftone"></div><div class="retro-disc"></div>`;
    case "tech":
      return `<div class="tech-grid"></div><div class="tech-scan"></div>`;
    case "cute":
      return `<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>`;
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
      return `<div class="aurora-glow"></div>`;
    case "newsprint":
      return `<div class="news-rule"></div>`;
    default:
      return "";
  }
}
