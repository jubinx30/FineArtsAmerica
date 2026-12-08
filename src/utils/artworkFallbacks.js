/**
 * Generates bespoke painterly SVG data-URI fallbacks tailored to each artwork's
 * palette and motif so every screen looks cohesive even offline.
 */
function encodeSvg(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

export const ARTWORK_FALLBACKS = {
  'splash-sculpture': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f2ebe0"/>
          <stop offset="55%" stop-color="#dfd2bf"/>
          <stop offset="100%" stop-color="#c3b199"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="#fffaf2" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#d2c1ab" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="700" fill="url(#bg)"/>
      <circle cx="200" cy="260" r="190" fill="url(#glow)"/>
      <path d="M125 560 C135 450, 155 410, 175 385 L178 320 C145 305, 136 250, 148 205 C160 155, 240 150, 254 205 C266 255, 250 302, 222 320 L226 385 C252 412, 270 458, 278 560 Z" fill="#efe6d8" stroke="#cbb89f" stroke-width="2"/>
      <path d="M148 202 C145 162, 180 132, 214 140 C248 148, 265 178, 254 212 C238 186, 176 184, 148 202 Z" fill="#e2d4c1"/>
      <ellipse cx="200" cy="480" rx="180" ry="120" fill="#f7f1e7" opacity="0.55"/>
    </svg>
  `),
  'hero-coastal': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dfcbb2"/>
          <stop offset="50%" stop-color="#f4dfbe"/>
          <stop offset="100%" stop-color="#9cb5bc"/>
        </linearGradient>
      </defs>
      <rect width="600" height="380" fill="url(#sky)"/>
      <path d="M0 245 Q180 220 350 245 T600 235 L600 380 L0 380 Z" fill="#6f939a"/>
      <path d="M0 280 Q150 265 300 285 T600 275 L600 380 L0 380 Z" fill="#597c84" opacity="0.65"/>
      <path d="M310 248 L390 125 L520 95 L600 135 L600 260 Z" fill="#a89477"/>
      <rect x="370" y="165" width="44" height="38" fill="#f1e4d0"/>
      <polygon points="365,165 392,145 419,165" fill="#b76f50"/>
      <rect x="425" y="148" width="52" height="46" fill="#ebd9c0"/>
      <polygon points="420,148 451,126 482,148" fill="#c27a57"/>
      <rect x="488" y="176" width="40" height="34" fill="#f4e8d6"/>
      <polygon points="484,176 508,160 532,176" fill="#ad6346"/>
      <ellipse cx="145" cy="120" rx="110" ry="40" fill="#fff7e8" opacity="0.45"/>
    </svg>
  `),
  'water-lilies': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 420">
      <defs>
        <linearGradient id="pond" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#849b94"/>
          <stop offset="50%" stop-color="#6b847d"/>
          <stop offset="100%" stop-color="#96a89c"/>
        </linearGradient>
      </defs>
      <rect width="480" height="420" fill="url(#pond)"/>
      <ellipse cx="135" cy="145" rx="68" ry="26" fill="#687f62" opacity="0.85"/>
      <ellipse cx="320" cy="190" rx="74" ry="28" fill="#5f7759" opacity="0.85"/>
      <ellipse cx="215" cy="295" rx="86" ry="30" fill="#6f8769" opacity="0.88"/>
      <g transform="translate(215,275)">
        <ellipse cx="0" cy="0" rx="34" ry="18" fill="#f4d4d8"/>
        <ellipse cx="-12" cy="-8" rx="18" ry="12" fill="#fae6e8"/>
        <ellipse cx="12" cy="-8" rx="18" ry="12" fill="#f7dce0"/>
        <circle cx="0" cy="-6" r="7" fill="#e6b86a"/>
      </g>
      <g transform="translate(320,172)">
        <ellipse cx="0" cy="0" rx="26" ry="14" fill="#f6dde0"/>
        <circle cx="0" cy="-4" r="5" fill="#e6b86a"/>
      </g>
      <g transform="translate(135,130)">
        <ellipse cx="0" cy="0" rx="22" ry="12" fill="#f5d5d9"/>
        <circle cx="0" cy="-4" r="4" fill="#e6b86a"/>
      </g>
    </svg>
  `),
  'sunset-coast': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">
      <defs>
        <linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8fa3b0"/>
          <stop offset="48%" stop-color="#e8c39e"/>
          <stop offset="100%" stop-color="#7c8f99"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#s)"/>
      <circle cx="240" cy="138" r="32" fill="#fff0cf" opacity="0.9"/>
      <path d="M0 175 L130 140 L215 178 L0 185 Z" fill="#6e655c"/>
      <path d="M0 180 Q180 172 400 182 L400 320 L0 320 Z" fill="#697d87"/>
      <path d="M160 198 Q240 195 310 202" stroke="#f7dfb9" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    </svg>
  `),
  'riverside-bloom': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">
      <rect width="400" height="320" fill="#e6d8c5"/>
      <circle cx="140" cy="140" r="56" fill="#e5a79b" opacity="0.88"/>
      <circle cx="235" cy="115" r="48" fill="#f4dfd2" opacity="0.92"/>
      <circle cx="275" cy="180" r="44" fill="#dca194" opacity="0.88"/>
      <circle cx="170" cy="215" r="50" fill="#f1d3c4" opacity="0.9"/>
      <ellipse cx="95" cy="195" rx="35" ry="18" fill="#7c8b70" opacity="0.75"/>
      <ellipse cx="310" cy="125" rx="32" ry="16" fill="#7c8b70" opacity="0.75"/>
    </svg>
  `),
  'golden-hour': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d7c29f"/>
          <stop offset="55%" stop-color="#f2d59d"/>
          <stop offset="100%" stop-color="#6b6e52"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <circle cx="200" cy="150" r="46" fill="#fff5d6" opacity="0.85"/>
      <path d="M0 230 Q140 190 260 220 T400 205 L400 400 L0 400 Z" fill="#777957"/>
      <path d="M165 400 Q210 310 195 245 Q225 310 260 400 Z" fill="#ebd29e" opacity="0.85"/>
    </svg>
  `),
  'serene-lake': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#cdd6cf"/>
      <polygon points="0,210 120,115 240,210" fill="#7b8f8b"/>
      <polygon points="150,210 290,95 400,210" fill="#647975"/>
      <rect x="0" y="210" width="400" height="190" fill="#8ca29e"/>
      <path d="M40 265 Q200 250 360 270" stroke="#e9efea" stroke-width="4" opacity="0.6" fill="none"/>
    </svg>
  `),
  'abstract-harmony': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#efe5d6"/>
      <circle cx="150" cy="160" r="115" fill="#d99a5b" opacity="0.72"/>
      <circle cx="265" cy="235" r="105" fill="#6a8592" opacity="0.65"/>
      <path d="M60 320 Q190 210 340 280" stroke="#3b2f26" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.45"/>
    </svg>
  `),
  'winter-bliss': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#e6dfd4"/>
      <rect x="0" y="250" width="400" height="150" fill="#f3efe9"/>
      <polygon points="85,260 120,120 155,260" fill="#4f645a"/>
      <polygon points="245,270 285,105 325,270" fill="#43574e"/>
      <path d="M170 400 Q210 320 190 250 Q220 320 250 400 Z" fill="#8da4ac"/>
    </svg>
  `),
  'almond-blossoms': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#7aa4b0"/>
      <path d="M40 360 Q140 240 260 140 T370 60" stroke="#5c493b" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="150" cy="220" r="24" fill="#fbf6ef"/>
      <circle cx="220" cy="165" r="28" fill="#fdf8f2"/>
      <circle cx="290" cy="115" r="22" fill="#f7e6e4"/>
      <circle cx="195" cy="115" r="18" fill="#fbf6ef"/>
    </svg>
  `),
  'starry-night': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#1e325c"/>
      <circle cx="315" cy="95" r="32" fill="#f2c96d"/>
      <path d="M60 160 Q150 95 230 165 T360 140" stroke="#7ea6d6" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.6"/>
      <path d="M75 395 C85 270, 95 200, 112 130 C128 200, 136 270, 148 395 Z" fill="#1b262c"/>
      <circle cx="140" cy="80" r="12" fill="#f7df8c"/>
    </svg>
  `),
  'great-wave': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#e9dec9"/>
      <path d="M0 280 Q130 140 250 220 Q190 250 290 310 L0 360 Z" fill="#2f5675"/>
      <path d="M120 185 Q175 150 235 190" stroke="#faf5eb" stroke-width="14" fill="none" stroke-linecap="round"/>
      <polygon points="270,310 325,250 380,310" fill="#7c8f9e"/>
    </svg>
  `),
  'artist-studio': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
      <rect width="600" height="360" fill="#dccbb5"/>
      <rect x="370" y="30" width="160" height="220" fill="#f6ecdc" opacity="0.8"/>
      <rect x="160" y="95" width="130" height="165" fill="#f7efe2" stroke="#8b6f56" stroke-width="6"/>
      <circle cx="225" cy="175" r="34" fill="#d9a679" opacity="0.7"/>
      <rect x="0" y="290" width="600" height="70" fill="#b79b7e"/>
    </svg>
  `),
  'artist-avatar': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#d8c6b0"/>
      <circle cx="100" cy="78" r="34" fill="#c99c7c"/>
      <path d="M52 185 C58 135, 142 135, 148 185 Z" fill="#4e3d31"/>
      <path d="M64 76 C64 36, 136 36, 136 76 C125 56, 75 56, 64 76 Z" fill="#2e221b"/>
    </svg>
  `),
  'collection-archway': encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700">
      <defs>
        <linearGradient id="arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2e6d3"/>
          <stop offset="100%" stop-color="#8c9273"/>
        </linearGradient>
      </defs>
      <rect width="400" height="700" fill="url(#arch)"/>
      <path d="M0 0 H400 V700 H0 Z M80 700 V280 A120 120 0 0 1 320 280 V700 Z" fill="#cfc0ab" fill-rule="evenodd"/>
      <circle cx="100" cy="210" r="24" fill="#e8c9bf" opacity="0.85"/>
      <circle cx="305" cy="240" r="20" fill="#f2ddd4" opacity="0.85"/>
    </svg>
  `),
};

export function getArtworkFallback(key) {
  return ARTWORK_FALLBACKS[key] || ARTWORK_FALLBACKS['golden-hour'];
}
