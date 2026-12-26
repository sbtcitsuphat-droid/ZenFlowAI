import { CHRISTMAS_THEME_ENABLED } from "../content";

const SNOWFLAKES = [
  { left: "3%", delay: "0s", dur: "14s", size: "0.75rem", glyph: "❄" },
  { left: "9%", delay: "3.2s", dur: "18s", size: "0.55rem", glyph: "•" },
  { left: "16%", delay: "1.4s", dur: "15s", size: "0.85rem", glyph: "❄" },
  { left: "23%", delay: "5.5s", dur: "19s", size: "0.6rem", glyph: "✦" },
  { left: "31%", delay: "2.1s", dur: "16s", size: "0.7rem", glyph: "❄" },
  { left: "39%", delay: "7.0s", dur: "21s", size: "0.55rem", glyph: "•" },
  { left: "47%", delay: "0.8s", dur: "17s", size: "0.8rem", glyph: "❄" },
  { left: "54%", delay: "4.6s", dur: "14.5s", size: "0.6rem", glyph: "✦" },
  { left: "62%", delay: "6.2s", dur: "20s", size: "0.75rem", glyph: "❄" },
  { left: "70%", delay: "1.9s", dur: "15.5s", size: "0.55rem", glyph: "•" },
  { left: "77%", delay: "8.1s", dur: "18.5s", size: "0.85rem", glyph: "❄" },
  { left: "84%", delay: "3.7s", dur: "16.5s", size: "0.6rem", glyph: "✦" },
  { left: "91%", delay: "0.4s", dur: "15s", size: "0.75rem", glyph: "❄" },
  { left: "96%", delay: "5.0s", dur: "19.5s", size: "0.55rem", glyph: "•" },
];

const BULB_COLORS = ["#f97316", "#ef4444", "#fbbf24", "#22c55e"];

/** Lightweight pure-CSS holiday snowfall overlay. Pointer-events disabled so clicks are never blocked. */
export function FestiveSnowfall() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div aria-hidden="true" className="zf-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="zf-snowflake"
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

/** Delicate twinkling Christmas fairy lights draped cleanly below the top header. */
export function FestiveLights() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  const bulbs = Array.from({ length: 24 }, (_, i) => {
    const x = 25 + i * 50;
    const y = 7 + (i % 2 === 0 ? 4 : 1);
    return { x, y, color: BULB_COLORS[i % BULB_COLORS.length], odd: i % 2 === 1 };
  });

  return (
    <div
      aria-hidden="true"
      className="zf-lights-garland pointer-events-none absolute inset-x-0 top-full -mt-px h-5 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1200 22"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <path
          d="M0,3 Q150,15 300,4 T600,4 T900,4 T1200,3"
          stroke="var(--zf-xmas-wire)"
          strokeWidth="1.4"
        />
        {bulbs.map((b, idx) => (
          <g key={idx} className={b.odd ? "zf-bulb-odd" : "zf-bulb-even"}>
            <circle cx={b.x} cy={b.y + 4} r="5.5" fill={b.color} opacity="0.22" />
            <ellipse cx={b.x} cy={b.y + 4} rx="2.6" ry="3.8" fill={b.color} />
          </g>
        ))}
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
