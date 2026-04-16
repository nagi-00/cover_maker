/**
 * Reusable color swatch grid + custom hex input.
 */

const PRESETS = [
  // Pinks & reds
  '#F2D0DC', '#F5B8C8', '#E88FA0', '#D46478', '#C23A52',
  '#FFE4EC', '#FFC0CB', '#FF8FAB',
  // Purples
  '#E8D0F0', '#C8A0D8', '#9B59B6', '#6C3483',
  // Blues
  '#D0E8F8', '#A8D0F0', '#5BA3E0', '#2471A3', '#1A5276',
  '#C8E6F8', '#85C1E9',
  // Greens
  '#D0F0D8', '#A8D8B0', '#52BE80', '#1E8449', '#145A32',
  '#D5F5E3',
  // Yellows / golds
  '#FFF3CD', '#FFE08C', '#F4C430', '#D4AF37', '#B8860B',
  // Oranges
  '#FFE0C0', '#FFB870', '#E0873A',
  // Browns / tans
  '#F0E0C8', '#D2B48C', '#A0724A', '#6B4423',
  // Neutrals
  '#FAFAFA', '#F0F0F0', '#D8D8D8', '#A8A8A8', '#585858', '#1A1A1A',
  // Creams / ivories
  '#FEFCF0', '#FAF0DC', '#F5E6C8', '#EDD9A3',
  // Teals / aquas
  '#B8EAE8', '#68D4D0', '#2EA8A4', '#1A7A78',
  // Rose golds / metallics
  '#F4C5B8', '#E8A898', '#D48878',
]

export default function ColorSwatch({ value, onChange, label }) {
  return (
    <div className="space-y-2">
      {label && <p className="text-xs text-gray-400 font-montserrat uppercase tracking-widest">{label}</p>}

      {/* Preset swatches */}
      <div className="swatch-grid">
        {PRESETS.map((c) => (
          <button
            key={c}
            title={c}
            onClick={() => onChange(c)}
            style={{
              background: c,
              width: '100%',
              aspectRatio: '1',
              borderRadius: '4px',
              border: value === c
                ? '2px solid #D4AF37'
                : '1.5px solid rgba(255,255,255,0.08)',
              cursor: 'pointer',
              transition: 'transform 0.1s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.2)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          />
        ))}
      </div>

      {/* Custom hex input */}
      <div className="flex items-center gap-2 mt-1">
        <div
          style={{
            width: '28px', height: '28px',
            borderRadius: '4px',
            background: value,
            border: '1px solid rgba(255,255,255,0.15)',
            flexShrink: 0,
          }}
        />
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '28px', height: '28px',
            padding: 0,
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            opacity: 0,
            position: 'absolute',
          }}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            const v = e.target.value
            if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) onChange(v)
          }}
          maxLength={7}
          className="flex-1 bg-transparent border border-white/10 rounded px-2 py-1 text-xs text-gray-300 font-mono focus:outline-none focus:border-yellow-600/50"
          placeholder="#RRGGBB"
        />
        {/* Native color picker trigger */}
        <label style={{ cursor: 'pointer', position: 'relative' }}>
          <span className="text-xs text-gray-400 hover:text-gray-200">🎨</span>
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
              position: 'absolute',
              opacity: 0,
              width: '100%', height: '100%',
              top: 0, left: 0,
              cursor: 'pointer',
            }}
          />
        </label>
      </div>
    </div>
  )
}
