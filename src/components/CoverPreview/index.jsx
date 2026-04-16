import { useRef } from 'react'
import useCoverStore from '../../store/useCoverStore'
import CoverStitch from './CoverStitch'
import CoverHardware from './CoverHardware'
import CoverText from './CoverText'
import StickerLayer from './StickerLayer'

// Map material ID → CSS class for texture overlay
const MATERIAL_CLASS = {
  smooth:    'mat-smooth',
  saffiano:  'mat-saffiano',
  linen:     'mat-linen',
  velvet:    'mat-velvet',
  metallic:  'mat-metallic',
}

// Map pattern ID → CSS class
const PATTERN_CLASS = {
  'dots-sm':  'pat-dots-sm',
  'dots-lg':  'pat-dots-lg',
  'check':    'pat-check',
  'stripes':  'pat-stripes',
}

export default function CoverPreview({ exportRef }) {
  const { cover, hardware, text, stickers } = useCoverStore()
  const innerRef = useRef(null)

  const matClass = MATERIAL_CLASS[cover.material] || 'mat-smooth'
  const patClass = cover.pattern ? PATTERN_CLASS[cover.pattern] : null

  // Box-shadow for matte/glossy finish depth
  const depthShadow =
    cover.finish === 'glossy'
      ? 'inset 0 0 40px rgba(255,255,255,0.08), inset 0 -30px 60px rgba(0,0,0,0.12)'
      : 'inset 0 0 50px rgba(0,0,0,0.09)'

  return (
    <div
      ref={exportRef}
      className="cover-root relative select-none"
      style={{
        /* 3:4 ratio via aspect-ratio */
        aspectRatio: '3 / 4',
        width: '100%',
        maxWidth: '320px',
        borderRadius: '6px',
        overflow: 'visible',
        /* Outer drop shadow */
        filter: 'drop-shadow(0 12px 40px rgba(0,0,0,0.55))',
      }}
    >
      {/* ── Layer 1: Cover body ── */}
      <div
        ref={innerRef}
        className={`absolute inset-0 rounded-md ${matClass} ${cover.finish === 'glossy' ? 'finish-glossy' : ''}`}
        style={{
          backgroundColor: cover.color,
          boxShadow: depthShadow,
          borderRadius: '6px',
          overflow: 'hidden',
        }}
      >
        {/* ── Layer 2: Pattern overlay ── */}
        {patClass && (
          <div
            className={`absolute inset-0 ${patClass}`}
            style={{
              '--pat-color': cover.patternColor,
              opacity: cover.patternOpacity,
            }}
          />
        )}

        {/* ── Layer 3: Stitch ── */}
        {cover.stitch && (
          <CoverStitch
            color={cover.stitchColor}
            opacity={cover.stitchOpacity}
          />
        )}

        {/* ── Layer 4: Text ── */}
        {text.enabled && <CoverText {...text} />}

        {/* ── Layer 5: Stickers ── */}
        <StickerLayer stickers={stickers} />
      </div>

      {/* ── Layer 6: Hardware (outside overflow) ── */}
      <CoverHardware
        type={hardware.type}
        metalColor={hardware.metalColor}
        coverColor={hardware.tabColor || cover.color}
      />
    </div>
  )
}
