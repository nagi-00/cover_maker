import { getMetalShades, withAlpha, darken } from '../../utils/colorUtils'

/* ─────────────────────────────────────────
   All hardware SVGs share a 300×400 viewBox.
   Hardware is anchored to the right side.
───────────────────────────────────────── */

function MetalGradients({ id, shades }) {
  return (
    <defs>
      {/* Radial highlight for round buttons */}
      <radialGradient id={`mg-radial-${id}`} cx="35%" cy="30%" r="65%">
        <stop offset="0%"   stopColor={shades.veryLight} stopOpacity="0.9" />
        <stop offset="40%"  stopColor={shades.light} stopOpacity="0.6" />
        <stop offset="100%" stopColor={shades.veryDark} stopOpacity="0.9" />
      </radialGradient>
      {/* Linear for straps / tabs */}
      <linearGradient id={`mg-linear-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%"   stopColor={shades.light} />
        <stop offset="40%"  stopColor={shades.base} />
        <stop offset="100%" stopColor={shades.dark} />
      </linearGradient>
      {/* Subtle sheen on top of shapes */}
      <linearGradient id={`mg-sheen-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="rgba(255,255,255,0.22)" />
        <stop offset="50%"  stopColor="rgba(255,255,255,0)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.12)" />
      </linearGradient>
    </defs>
  )
}

/* ── Round Clasp (most common) ── */
function RoundClasp({ coverColor, metalColor }) {
  const s = getMetalShades(metalColor)
  const tabColor = darken(coverColor, 8)
  const id = 'rc'

  return (
    <g>
      <MetalGradients id={id} shades={s} />

      {/* Strap / tab body (leather) */}
      <rect
        x="262" y="183" width="48" height="34" rx="17"
        fill={tabColor}
        filter="drop-shadow(1px 1px 2px rgba(0,0,0,0.25))"
      />
      {/* Stitching on tab */}
      <rect
        x="265" y="186" width="42" height="28" rx="14"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.9"
        strokeDasharray="4 2.5"
      />

      {/* Button outer ring (shadow) */}
      <circle cx="290" cy="200" r="14.5" fill={s.veryDark} opacity="0.4" />
      {/* Button base */}
      <circle cx="290" cy="200" r="13.5" fill={`url(#mg-radial-${id})`} />
      {/* Button sheen */}
      <circle cx="290" cy="200" r="13.5" fill={`url(#mg-sheen-${id})`} />
      {/* Button inner ring */}
      <circle cx="290" cy="200" r="9.5"
        fill="none" stroke={withAlpha(s.veryDark, 0.35)} strokeWidth="1" />
      {/* Center dot */}
      <circle cx="290" cy="200" r="3"
        fill={s.veryDark} opacity="0.6" />
    </g>
  )
}

/* ── Heart Lock ── */
function HeartLock({ coverColor, metalColor }) {
  const s = getMetalShades(metalColor)
  const strapColor = darken(coverColor, 10)
  const id = 'hl'

  // Heart path centered at (0,0), ~18px tall
  const heartPath = `
    M0,-7
    C0,-7 -10,-14 -10,-6
    C-10,0 -5,6 0,12
    C5,6 10,0 10,-6
    C10,-14 0,-7 0,-7 Z
  `

  return (
    <g>
      <MetalGradients id={id} shades={s} />

      {/* Horizontal strap across cover */}
      <rect
        x="0" y="238" width="300" height="24" rx="12"
        fill={strapColor}
        filter="drop-shadow(0px 2px 3px rgba(0,0,0,0.2))"
      />
      {/* Stitching on strap */}
      <rect
        x="4" y="241" width="292" height="18" rx="9"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.9"
        strokeDasharray="6 3.5"
      />

      {/* Heart lock body */}
      <g transform="translate(150,242)">
        {/* Shackle / loop */}
        <path
          d="M-5,-14 Q-5,-22 0,-22 Q5,-22 5,-14"
          fill="none"
          stroke={`url(#mg-linear-${id})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Heart body */}
        <path
          d={heartPath}
          fill={`url(#mg-radial-${id})`}
          transform="translate(0,2)"
          filter="drop-shadow(0px 1px 2px rgba(0,0,0,0.3))"
        />
        <path d={heartPath} fill={`url(#mg-sheen-${id})`} transform="translate(0,2)" />
        {/* Keyhole */}
        <circle cx="0" cy="7" r="2.5" fill={s.veryDark} opacity="0.55" />
      </g>
    </g>
  )
}

/* ── Vertical Strap ── */
function VerticalStrap({ coverColor, metalColor }) {
  const s = getMetalShades(metalColor)
  const strapColor = darken(coverColor, 8)
  const id = 'vs'

  return (
    <g>
      <MetalGradients id={id} shades={s} />

      {/* Vertical strap body */}
      <rect
        x="266" y="20" width="24" height="360" rx="12"
        fill={strapColor}
        filter="drop-shadow(-1px 0px 3px rgba(0,0,0,0.2))"
      />
      {/* Stitching on strap */}
      <rect
        x="268.5" y="23" width="19" height="354" rx="9.5"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.9"
        strokeDasharray="6 3.5"
      />

      {/* Round button at center */}
      <circle cx="278" cy="200" r="14.5" fill={s.veryDark} opacity="0.35" />
      <circle cx="278" cy="200" r="13.5" fill={`url(#mg-radial-${id})`} />
      <circle cx="278" cy="200" r="13.5" fill={`url(#mg-sheen-${id})`} />
      <circle cx="278" cy="200" r="9"
        fill="none" stroke={withAlpha(s.veryDark, 0.3)} strokeWidth="1" />
      <circle cx="278" cy="200" r="3" fill={s.veryDark} opacity="0.5" />
    </g>
  )
}

/* ── Charm Clasp (like image 2 with hanging charm) ── */
function CharmClasp({ coverColor, metalColor }) {
  const s = getMetalShades(metalColor)
  const tabColor = darken(coverColor, 8)
  const id = 'cc'

  return (
    <g>
      <MetalGradients id={id} shades={s} />

      {/* Tab */}
      <rect
        x="262" y="183" width="48" height="34" rx="17"
        fill={tabColor}
        filter="drop-shadow(1px 1px 2px rgba(0,0,0,0.25))"
      />
      <rect
        x="265" y="186" width="42" height="28" rx="14"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.9"
        strokeDasharray="4 2.5"
      />

      {/* Main button with sunburst ring */}
      <circle cx="290" cy="200" r="14.5" fill={s.veryDark} opacity="0.35" />
      <circle cx="290" cy="200" r="13.5" fill={`url(#mg-radial-${id})`} />
      <circle cx="290" cy="200" r="13.5" fill={`url(#mg-sheen-${id})`} />
      {/* Sunburst ticks */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 290 + Math.cos(angle) * 9.5
        const y1 = 200 + Math.sin(angle) * 9.5
        const x2 = 290 + Math.cos(angle) * 11.5
        const y2 = 200 + Math.sin(angle) * 11.5
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={withAlpha(s.veryDark, 0.35)} strokeWidth="1" />
        )
      })}
      <circle cx="290" cy="200" r="4" fill={s.veryDark} opacity="0.5" />

      {/* Chain */}
      <line x1="290" y1="214" x2="290" y2="238"
        stroke={s.base} strokeWidth="1.5" strokeDasharray="3 2" />

      {/* Charm tag */}
      <rect x="278" y="238" width="24" height="18" rx="3"
        fill={`url(#mg-linear-${id})`}
        filter="drop-shadow(0px 1px 2px rgba(0,0,0,0.3))"
      />
      <rect x="278" y="238" width="24" height="18" rx="3"
        fill={`url(#mg-sheen-${id})`} />
      <text
        x="290" y="250"
        textAnchor="middle"
        fontSize="6"
        fill={s.veryDark}
        fontFamily="serif"
        opacity="0.7"
      >
        ✦
      </text>
    </g>
  )
}

/* ── Main export ── */
export default function CoverHardware({ type, metalColor, coverColor }) {
  const props = { coverColor, metalColor }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 400"
      overflow="visible"
    >
      {type === 'round-clasp'  && <RoundClasp  {...props} />}
      {type === 'heart-lock'   && <HeartLock   {...props} />}
      {type === 'strap'        && <VerticalStrap {...props} />}
      {type === 'charm-clasp'  && <CharmClasp  {...props} />}
    </svg>
  )
}
