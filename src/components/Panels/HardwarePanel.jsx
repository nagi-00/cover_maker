import useCoverStore, { HARDWARE_TYPES } from '../../store/useCoverStore'
import ColorSwatch from '../UI/ColorSwatch'
import OptionGrid from '../UI/OptionGrid'
import SectionLabel from '../UI/SectionLabel'

// Preset metal colors
const METAL_PRESETS = [
  { label: '골드',      color: '#D4AF37' },
  { label: '옐로우골드', color: '#FFD700' },
  { label: '로즈골드',  color: '#C8906A' },
  { label: '실버',     color: '#C0C0C0' },
  { label: '건메탈',   color: '#4A4A52' },
  { label: '코퍼',     color: '#B87333' },
  { label: '화이트',   color: '#F0F0F0' },
  { label: '블랙',     color: '#2A2A2A' },
]

export default function HardwarePanel() {
  const { hardware, cover, updateHardware } = useCoverStore()

  const hardwareOptions = HARDWARE_TYPES.map((h) => ({ id: h.id, label: h.label }))

  return (
    <div className="space-y-1 px-1">
      <SectionLabel>하드웨어 종류</SectionLabel>
      <OptionGrid
        options={hardwareOptions}
        value={hardware.type}
        onChange={(v) => updateHardware({ type: v })}
        cols={2}
      />

      <SectionLabel>금속 색상</SectionLabel>

      {/* Quick preset buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
        {METAL_PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => updateHardware({ metalColor: p.color })}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 8px',
              borderRadius: '20px',
              border: hardware.metalColor === p.color
                ? '1.5px solid #D4AF37'
                : '1.5px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
              cursor: 'pointer',
              fontSize: '10px',
              color: hardware.metalColor === p.color ? '#D4AF37' : '#999',
              fontFamily: 'Montserrat, sans-serif',
            }}
          >
            <span style={{
              width: '10px', height: '10px',
              borderRadius: '50%',
              background: p.color,
              border: '0.5px solid rgba(255,255,255,0.2)',
              flexShrink: 0,
            }} />
            {p.label}
          </button>
        ))}
      </div>

      {/* Match cover color shortcut */}
      <button
        onClick={() => updateHardware({ metalColor: cover.color })}
        style={{
          width: '100%',
          padding: '7px',
          borderRadius: '6px',
          border: '1px dashed rgba(255,255,255,0.15)',
          background: 'transparent',
          color: '#888',
          fontSize: '11px',
          cursor: 'pointer',
          fontFamily: 'Montserrat, sans-serif',
          marginBottom: '6px',
        }}
      >
        커버 색상과 맞추기
      </button>

      <ColorSwatch
        label="커스텀 금속 색상"
        value={hardware.metalColor}
        onChange={(c) => updateHardware({ metalColor: c })}
      />

      <SectionLabel>탭/스트랩 색상</SectionLabel>
      <p className="text-xs text-gray-500 mb-2">비워두면 커버 색상을 자동으로 사용합니다.</p>
      <div className="flex items-center gap-2 mb-2">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-400">
          <input
            type="checkbox"
            checked={hardware.tabColor !== null}
            onChange={(e) =>
              updateHardware({ tabColor: e.target.checked ? cover.color : null })
            }
            className="accent-yellow-600"
          />
          커스텀 탭 색상 사용
        </label>
      </div>
      {hardware.tabColor !== null && (
        <ColorSwatch
          value={hardware.tabColor}
          onChange={(c) => updateHardware({ tabColor: c })}
        />
      )}
    </div>
  )
}
