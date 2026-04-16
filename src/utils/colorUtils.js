/** Convert hex to { r, g, b } */
export function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

/** Convert { r, g, b } to hex */
export function rgbToHex({ r, g, b }) {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  )
}

/** Convert RGB to HSL */
export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 }
}

/** Convert HSL to RGB hex */
function hslToHex(h, s, l) {
  s /= 100; l /= 100
  const k = (n) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return rgbToHex({ r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 })
}

/** Lighten a hex color by `amount` (0-100) */
export function lighten(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const { h, s, l } = rgbToHsl(r, g, b)
  return hslToHex(h, s, Math.min(100, l + amount))
}

/** Darken a hex color by `amount` (0-100) */
export function darken(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const { h, s, l } = rgbToHsl(r, g, b)
  return hslToHex(h, s, Math.max(0, l - amount))
}

/** Desaturate a hex color by `amount` (0-100) */
export function desaturate(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const { h, s, l } = rgbToHsl(r, g, b)
  return hslToHex(h, Math.max(0, s - amount), l)
}

/**
 * Given a base metal color, return a set of shades for SVG rendering:
 * base, light (highlight), dark (shadow), veryLight (inner glow)
 */
export function getMetalShades(hex) {
  return {
    base:       hex,
    light:      lighten(hex, 22),
    veryLight:  lighten(hex, 40),
    dark:       darken(hex, 18),
    veryDark:   darken(hex, 32),
    muted:      desaturate(hex, 20),
  }
}

/** Make a color semi-transparent (returns rgba string) */
export function withAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex)
  return `rgba(${r},${g},${b},${alpha})`
}
