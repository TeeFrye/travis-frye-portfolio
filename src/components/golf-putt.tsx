// The hero putt, seen from above: a ball rolls along the dotted line and drops in the cup.
// Pure SVG + CSS (keyframes live in globals.css); respects prefers-reduced-motion.
// On narrow screens the left end is cropped, so the ball rolls in and the cup stays in view.
export function GolfPutt() {
  return (
    <svg
      viewBox="0 0 1200 104"
      preserveAspectRatio="xMaxYMid slice"
      className="block h-26 w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      {/* Keep this curve in step with offset-path on .putt-ball */}
      <path
        d="M20 44C240 4 420 22 610 58S960 108 1130 66"
        fill="none"
        stroke="var(--turf-foreground)"
        strokeWidth="2"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <ellipse cx="1130" cy="68" rx="13" ry="6.5" fill="#06150c" />
      <path d="M1130 68V6" stroke="var(--turf-foreground)" strokeWidth="2.5" />
      <path d="M1131 6l34 11-34 11z" fill="var(--flag)" />
      <g className="putt-ball">
        <circle className="putt-drop" cx="20" cy="44" r="7" fill="#fff" />
      </g>
    </svg>
  );
}
