import { CHRISTMAS_THEME_ENABLED } from "../content";

/**
 * Pictures of the Christmas look. Everything here carries .zf-season, so it only shows (and only
 * downloads) while <html data-season="christmas"> is on. Styles and pictures are in app/season.
 */

/** Falling snow and the fir garland that hangs under the menu bar. */
export function HeroSky() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div aria-hidden="true" className="zf-season zf-sky">
      <div className="zf-snowfall">
        <div className="zf-snow zf-snow-far" />
        <div className="zf-snow" />
      </div>
      <div className="zf-garland">
        <div className="zf-garland-glow" />
        <div className="zf-garland-glow zf-garland-glow-b" />
      </div>
    </div>
  );
}

/** The lit tree that stands behind the clip on wide screens. */
export function HeroTree() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div aria-hidden="true" className="zf-season zf-tree">
      <div className="zf-tree-glow" />
    </div>
  );
}

/** Snow resting on the top edge of the clip. */
export function ClipSnowCap() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return <div aria-hidden="true" className="zf-season zf-snowcap" />;
}

function Drift() {
  return (
    <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="zf-drift">
      <path d="M0,30 C160,6 330,8 520,24 S 860,44 1060,22 S 1340,6 1440,18 V48 H0 Z" />
    </svg>
  );
}

/** A row of firs standing on the snow where the figures are written. */
export function HeroSnowGround() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div aria-hidden="true" className="zf-season zf-ground">
      <Drift />
    </div>
  );
}

export function FooterForest() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <div aria-hidden="true" className="zf-season zf-ground zf-ground-footer">
      <Drift />
    </div>
  );
}

/** Small Santa hat on the logo in the menu bar. */
export function SantaHatBadge() {
  if (!CHRISTMAS_THEME_ENABLED) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      className="zf-season pointer-events-none absolute -top-2.5 -left-2 h-6 w-7 -rotate-12 drop-shadow-sm"
    >
      <path d="M5 17 C7 6, 17 2, 26 8 C21 9, 19 13, 20 17 Z" fill="#c21f2f" />
      <rect x="3.5" y="15.5" width="18" height="4.2" rx="2.1" fill="#ffffff" />
      <circle cx="27" cy="9.2" r="2.7" fill="#ffffff" />
    </svg>
  );
}
