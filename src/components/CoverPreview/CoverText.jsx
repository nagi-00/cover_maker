/**
 * CoverText – renders title text on the cover with effect.
 * Positioned as absolute within the cover (percentage coords).
 */
export default function CoverText({ content, font, effect, color, x, y, size, letterSpacing, uppercase }) {
  const fontFamilyMap = {
    cormorant: "'Cormorant Garamond', serif",
    playfair:  "'Playfair Display', serif",
    montserrat:"'Montserrat', sans-serif",
  }

  const displayText = uppercase ? content.toUpperCase() : content

  // Effect-specific styles
  let effectStyle = {}
  let className = ''

  if (effect === 'emboss') {
    className = 'text-emboss'
    effectStyle = {
      color: 'transparent',
      textShadow: `0px 1px 1.5px rgba(255,255,255,0.5), 0px -1px 1px rgba(0,0,0,0.22)`,
      WebkitTextStroke: '0.4px rgba(0,0,0,0.12)',
    }
  } else if (effect === 'foil-gold') {
    className = 'text-foil-gold'
  } else if (effect === 'foil-silver') {
    className = 'text-foil-silver'
  } else {
    effectStyle = { color }
  }

  return (
    <div
      className="absolute pointer-events-none select-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        fontFamily: fontFamilyMap[font] || fontFamilyMap.cormorant,
        fontSize: `${size}px`,
        letterSpacing: `${letterSpacing}px`,
        whiteSpace: 'nowrap',
        ...effectStyle,
      }}
    >
      <span className={className}>{displayText}</span>
    </div>
  )
}
