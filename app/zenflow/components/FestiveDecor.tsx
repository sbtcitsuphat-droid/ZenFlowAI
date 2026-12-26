import { CHRISTMAS_THEME_ENABLED } from "../content";

const SNOWFLAKES = [
  { left: "2%", delay: "0s", dur: "13s", size: "1.05rem", glyph: "❄", tier: "front" },
  { left: "6%", delay: "4.1s", dur: "18s", size: "0.55rem", glyph: "•", tier: "back" },
  { left: "11%", delay: "1.6s", dur: "15.5s", size: "0.85rem", glyph: "✻", tier: "mid" },
  { left: "15%", delay: "7.2s", dur: "21s", size: "0.6rem", glyph: "✦", tier: "back" },
  { left: "20%", delay: "2.8s", dur: "14s", size: "1.1rem", glyph: "❄", tier: "front" },
  { left: "25%", delay: "6.4s", dur: "19.5s", size: "0.5rem", glyph: "•", tier: "back" },
  { left: "30%", delay: "0.7s", dur: "16s", size: "0.8rem", glyph: "❄", tier: "mid" },
  { left: "35%", delay: "5.2s", dur: "22s", size: "0.65rem", glyph: "✦", tier: "back" },
  { left: "41%", delay: "3.4s", dur: "14.5s", size: "1.0rem", glyph: "✻", tier: "front" },
  { left: "46%", delay: "8.5s", dur: "18.5s", size: "0.55rem", glyph: "•", tier: "back" },
  { left: "51%", delay: "1.1s", dur: "16.5s", size: "0.85rem", glyph: "❄", tier: "mid" },
  { left: "57%", delay: "4.9s", dur: "20.5s", size: "0.6rem", glyph: "✦", tier: "back" },
  { left: "62%", delay: "2.3s", dur: "13.5s", size: "1.1rem", glyph: "❄", tier: "front" },
  { left: "68%", delay: "7.8s", dur: "19s", size: "0.55rem", glyph: "•", tier: "back" },
  { left: "73%", delay: "0.5s", dur: "15.5s", size: "0.9rem", glyph: "✻", tier: "mid" },
  { left: "79%", delay: "5.7s", dur: "21.5s", size: "0.6rem", glyph: "✦", tier: "back" },
  { left: "84%", delay: "3.1s", dur: "14s", size: "1.05rem", glyph: "❄", tier: "front" },
  { left: "89%", delay: "6.9s", dur: "18s", size: "0.55rem", glyph: "•", tier: "back" },
  { left: "93%", delay: "1.8s", dur: "16s", size: "0.85rem", glyph: "❄", tier: "mid" },
  { left: "97%", delay: "4.4s", dur: "20s", size: "0.65rem", glyph: "✦", tier: "back" },
];

const BULB_PALETTE = [
  { core: "#fef08a", glow: "#f59e0b" }, // champagne gold
  { core: "#fca5a5", glow: "#ef4444" }, // festive crimson
  { core: "#fed7aa", glow: "#f97316" }, // warm amber
  { core: "#86efac", glow: "#22c55e" }, // pine emerald
];

/** Multi-depth pure-CSS holiday snowfall overlay (never blocks clicks). */
export function FestiveSnowfall() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div aria-hidden="true" className="zf-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`zf-snowflake zf-snowflake-${flake.tier}`}
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.dur,
          }}
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}

/** Lush warm glowing scalloped Christmas fairy lights draped beneath the top navbar. */
export function FestiveLights() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  const count = 30;
  const bulbs = Array.from({ length: count }, (_, i) => {
    const x = 24 + i * (1552 / (count - 1));
    const phase = (i % 4) / 4;
    const sag = Math.sin(phase * Math.PI) * 11;
    const y = 6 + sag;
    const palette = BULB_PALETTE[i % BULB_PALETTE.length];
    return { x, y, ...palette, odd: i % 2 === 1 };
  });

  return (
    <div
      aria-hidden="true"
      className="zf-lights-garland pointer-events-none absolute inset-x-0 top-full -mt-0.5 h-9 overflow-hidden select-none"
    >
      <svg viewBox="0 0 1600 38" preserveAspectRatio="xMidYMin slice" className="h-full w-full" fill="none">
        <defs>
          <filter id="zf-bulb-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Scalloped holiday garland wire */}
        <path
          d="M0,5 Q80,20 160,5 T320,5 T480,5 T640,5 T800,5 T960,5 T1120,5 T1280,5 T1440,5 T1600,5"
          stroke="var(--zf-xmas-wire)"
          strokeWidth="1.6"
        />
        {bulbs.map((b, idx) => (
          <g key={idx} className={b.odd ? "zf-bulb-odd" : "zf-bulb-even"}>
            {/* Socket */}
            <rect x={b.x - 1.8} y={b.y - 1} width="3.6" height="3.2" rx="0.8" fill="var(--zf-xmas-wire)" />
            {/* Wide warm bokeh halo */}
            <circle cx={b.x} cy={b.y + 7} r="10.5" fill={b.glow} opacity="0.26" />
            {/* Glowing teardrop bulb */}
            <ellipse cx={b.x} cy={b.y + 7} rx="3.8" ry="5.5" fill={b.glow} filter="url(#zf-bulb-glow)" />
            {/* Specular bright filament core */}
            <ellipse cx={b.x - 0.7} cy={b.y + 5.6} rx="1.5" ry="2.4" fill={b.core} opacity="0.95" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Lush evergreen pine boughs with holly berries & swaying gold/crimson baubles framing the Hero. */
export function FestiveHeroCorners() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-60 overflow-hidden select-none">
      {/* Top-Left Frosted Pine Bough + Holly Berries */}
      <svg
        viewBox="0 0 280 96"
        className="absolute -top-1 -left-2 h-14 w-40 opacity-95 sm:h-16 sm:w-52 lg:h-20 lg:w-64"
        fill="none"
      >
        {/* Evergreen pine foliage */}
        <path d="M-12,0 Q90,34 225,8 Q140,46 18,58 Z" fill="#14532d" opacity="0.92" />
        <path d="M-10,6 Q72,56 172,34 Q102,68 0,84 Z" fill="#166534" opacity="0.88" />
        <path d="M26,0 Q118,22 258,4 Q166,32 72,38 Z" fill="#15803d" opacity="0.78" />
        {/* Pine needle accents */}
        <path d="M10,12 L42,24 M36,16 L76,28 M72,18 L118,26 M114,16 L160,20" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
        {/* Frosted snow highlights on pine tips */}
        <path d="M16,18 Q84,30 154,18" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
        <path d="M6,44 Q58,52 112,40" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" opacity="0.48" />
        {/* Red ribbon bow accent */}
        <path d="M66,26 Q52,18 48,29 Q56,34 66,28 Z" fill="#dc2626" />
        <path d="M68,26 Q82,18 86,29 Q78,34 68,28 Z" fill="#ef4444" />
        <circle cx="67" cy="27" r="3.4" fill="#b91c1c" />
        {/* Holly berries cluster */}
        <circle cx="118" cy="26" r="4.6" fill="#dc2626" />
        <circle cx="127" cy="30" r="4.2" fill="#ef4444" />
        <circle cx="121" cy="35" r="3.8" fill="#b91c1c" />
        <circle cx="116.5" cy="24.5" r="1.3" fill="#fecaca" />
        {/* Twinkling gold stars */}
        <path d="M196,26 L198.5,32 L204.5,34.5 L198.5,37 L196,43 L193.5,37 L187.5,34.5 L193.5,32 Z" fill="#fde68a" opacity="0.9" />
        <circle cx="164" cy="46" r="2" fill="#fcd34d" opacity="0.75" />
      </svg>

      {/* Top-Right Frosted Pine Bough (mirrored) */}
      <svg
        viewBox="0 0 280 96"
        className="absolute -top-1 -right-2 h-14 w-40 -scale-x-100 opacity-95 sm:h-16 sm:w-52 lg:h-20 lg:w-64"
        fill="none"
      >
        <path d="M-12,0 Q90,34 225,8 Q140,46 18,58 Z" fill="#14532d" opacity="0.92" />
        <path d="M-10,6 Q72,56 172,34 Q102,68 0,84 Z" fill="#166534" opacity="0.88" />
        <path d="M26,0 Q118,22 258,4 Q166,32 72,38 Z" fill="#15803d" opacity="0.78" />
        <path d="M10,12 L42,24 M36,16 L76,28 M72,18 L118,26 M114,16 L160,20" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
        <path d="M16,18 Q84,30 154,18" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
        <path d="M6,44 Q58,52 112,40" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" opacity="0.48" />
        <path d="M66,26 Q52,18 48,29 Q56,34 66,28 Z" fill="#dc2626" />
        <path d="M68,26 Q82,18 86,29 Q78,34 68,28 Z" fill="#ef4444" />
        <circle cx="67" cy="27" r="3.4" fill="#b91c1c" />
        <circle cx="118" cy="26" r="4.6" fill="#dc2626" />
        <circle cx="127" cy="30" r="4.2" fill="#ef4444" />
        <circle cx="121" cy="35" r="3.8" fill="#b91c1c" />
        <circle cx="116.5" cy="24.5" r="1.3" fill="#fecaca" />
        <path d="M196,26 L198.5,32 L204.5,34.5 L198.5,37 L196,43 L193.5,37 L187.5,34.5 L193.5,32 Z" fill="#fde68a" opacity="0.9" />
        <circle cx="164" cy="46" r="2" fill="#fcd34d" opacity="0.75" />
      </svg>

      {/* Center-Sky Hanging Gold & Crimson Ornaments (Desktop open sky between Headline & Video — zero overlap) */}
      <svg
        viewBox="0 0 220 210"
        className="hidden lg:block absolute top-0 left-[49%] h-52 w-52 -translate-x-1/2 opacity-95"
        fill="none"
      >
        <defs>
          <radialGradient id="zf-bauble-gold-c" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="48%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </radialGradient>
          <radialGradient id="zf-bauble-red-c" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fecaca" />
            <stop offset="45%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </radialGradient>
          <radialGradient id="zf-bauble-green-c" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#bbf7d0" />
            <stop offset="48%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </radialGradient>
        </defs>
        {/* Left hanging gold bauble */}
        <g className="zf-ornament-sway-a" style={{ transformOrigin: "54px 0px" }}>
          <line x1="54" y1="0" x2="54" y2="96" stroke="#fbbf24" strokeWidth="1.25" opacity="0.72" />
          <rect x="49" y="94" width="10" height="5" rx="1.5" fill="#fbbf24" />
          <circle cx="54" cy="117" r="20" fill="url(#zf-bauble-gold-c)" />
          <path d="M36,115 Q54,123 72,115" stroke="#fef3c7" strokeWidth="1.3" opacity="0.55" />
          <ellipse cx="47" cy="109" rx="4.5" ry="6.5" fill="#ffffff" opacity="0.34" transform="rotate(-22 47 109)" />
        </g>
        {/* Center longer crimson bauble */}
        <g className="zf-ornament-sway-b" style={{ transformOrigin: "114px 0px" }}>
          <line x1="114" y1="0" x2="114" y2="132" stroke="#fbbf24" strokeWidth="1.25" opacity="0.72" />
          <rect x="108.5" y="130" width="11" height="5.5" rx="1.5" fill="#fbbf24" />
          <circle cx="114" cy="155" r="23" fill="url(#zf-bauble-red-c)" />
          {/* Decorative gold snowflake band on bauble */}
          <path d="M93,153 Q114,162 135,153" stroke="#fde68a" strokeWidth="1.4" opacity="0.6" />
          <circle cx="114" cy="157" r="2.2" fill="#fde68a" opacity="0.85" />
          <ellipse cx="106" cy="146" rx="5.2" ry="7.2" fill="#ffffff" opacity="0.32" transform="rotate(-22 106 146)" />
        </g>
        {/* Right higher emerald mini bauble */}
        <g className="zf-ornament-sway-a" style={{ transformOrigin: "172px 0px" }}>
          <line x1="172" y1="0" x2="172" y2="66" stroke="#fbbf24" strokeWidth="1.15" opacity="0.7" />
          <rect x="168" y="64" width="8" height="4.5" rx="1.4" fill="#fbbf24" />
          <circle cx="172" cy="83" r="15.5" fill="url(#zf-bauble-green-c)" />
          <ellipse cx="166.5" cy="77" rx="3.5" ry="5" fill="#ffffff" opacity="0.32" transform="rotate(-22 166.5 77)" />
        </g>
        {/* Delicate gold sparkle stars */}
        <path d="M22,64 L24,69 L29,71 L24,73 L22,78 L20,73 L15,71 L20,69 Z" fill="#fde68a" opacity="0.85" />
        <path d="M196,120 L197.8,124.5 L202,126.2 L197.8,128 L196,132.5 L194.2,128 L190,126.2 L194.2,124.5 Z" fill="#fde68a" opacity="0.8" />
        <circle cx="84" cy="52" r="2" fill="#fef08a" opacity="0.65" />
        <circle cx="148" cy="108" r="1.8" fill="#fca5a5" opacity="0.6" />
      </svg>
    </div>
  );
}

/** Cozy snowy winter pine horizon gently capping the top of the footer. */
export function FestiveFooterBorder() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none relative -mt-px w-full overflow-hidden leading-none select-none">
      <svg viewBox="0 0 1440 64" preserveAspectRatio="xMidYMax slice" className="block h-12 w-full sm:h-16" fill="none">
        {/* Back rolling snow hills */}
        <path
          d="M0,42 Q220,16 440,36 T880,32 T1320,38 L1440,30 L1440,64 L0,64 Z"
          fill="var(--zf-xmas-drift)"
          opacity="0.65"
        />
        {/* Stylized winter pine silhouettes with mini festive star tops */}
        <g fill="var(--zf-xmas-pine)" opacity="0.42">
          {/* Left grove */}
          <polygon points="108,16 90,48 126,48" />
          <polygon points="138,24 123,50 153,50" />
          <polygon points="78,28 65,50 91,50" />
          {/* Center grove */}
          <polygon points="688,22 672,48 704,48" />
          <polygon points="718,12 698,48 738,48" />
          <polygon points="748,26 734,50 762,50" />
          {/* Right grove */}
          <polygon points="1296,24 1281,48 1311,48" />
          <polygon points="1326,14 1306,48 1346,48" />
          <polygon points="1356,28 1343,50 1369,50" />
        </g>
        {/* Foreground bright snow bank wave */}
        <path
          d="M0,48 Q180,32 360,46 T720,44 T1080,48 T1440,38 L1440,64 L0,64 Z"
          fill="var(--zf-xmas-drift)"
        />
        {/* Golden tree-top stars & glowing mini fairy dots */}
        <g fill="var(--zf-xmas-gold)">
          <circle cx="108" cy="14" r="2.6" opacity="0.9" />
          <circle cx="718" cy="10" r="3" opacity="0.95" />
          <circle cx="1326" cy="12" r="2.6" opacity="0.9" />
          <circle cx="380" cy="22" r="1.7" opacity="0.65" />
          <circle cx="1020" cy="20" r="1.9" opacity="0.7" />
          <circle cx="520" cy="16" r="1.4" opacity="0.55" />
          <circle cx="890" cy="14" r="1.5" opacity="0.6" />
        </g>
        {/* Tiny red & warm ornament sparkles inside the trees */}
        <g opacity="0.85">
          <circle cx="104" cy="34" r="1.8" fill="#ef4444" />
          <circle cx="114" cy="40" r="1.6" fill="#fbbf24" />
          <circle cx="712" cy="30" r="1.9" fill="#ef4444" />
          <circle cx="724" cy="38" r="1.7" fill="#fbbf24" />
          <circle cx="716" cy="42" r="1.6" fill="#f97316" />
          <circle cx="1321" cy="32" r="1.8" fill="#ef4444" />
          <circle cx="1332" cy="39" r="1.6" fill="#fbbf24" />
        </g>
      </svg>
    </div>
  );
}

/** Small festive Santa hat SVG accent perched on the top-left corner of the brand logo. */
export function SantaHatBadge() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      className="pointer-events-none absolute -top-2.5 -left-2 h-6 w-7 -rotate-12 drop-shadow-sm"
    >
      <path d="M5 17 C7 6, 17 2, 26 8 C21 9, 19 13, 20 17 Z" fill="#dc2626" />
      <rect x="3.5" y="15.5" width="18" height="4.2" rx="2.1" fill="#ffffff" />
      <circle cx="27" cy="9.2" r="2.7" fill="#ffffff" />
    </svg>
  );
}
