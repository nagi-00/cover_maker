import { useState } from 'react'
import MaterialPanel from './MaterialPanel'
import HardwarePanel from './HardwarePanel'
import TextPanel from './TextPanel'
import StickerPanel from './StickerPanel'
import ExportPanel from './ExportPanel'

const TABS = [
  { id: 'material', label: '커버',     icon: '◻' },
  { id: 'hardware', label: '잠금장치', icon: '🔘' },
  { id: 'text',     label: '텍스트',  icon: 'A' },
  { id: 'sticker',  label: '스티커',  icon: '✦' },
  { id: 'export',   label: '저장',    icon: '↓' },
]

export default function Panels({ exportRef }) {
  const [active, setActive] = useState('material')

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: '#161616',
        borderLeft: '1px solid #222',
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid #222',
          flexShrink: 0,
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            style={{
              flex: 1,
              padding: '10px 4px 8px',
              background: 'transparent',
              border: 'none',
              borderBottom: active === tab.id ? '2px solid #D4AF37' : '2px solid transparent',
              color: active === tab.id ? '#D4AF37' : '#555',
              fontSize: '10px',
              fontFamily: 'Montserrat, sans-serif',
              letterSpacing: '0.3px',
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '3px',
            }}
          >
            <span style={{ fontSize: '14px', lineHeight: 1 }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 12px 24px',
        }}
      >
        {active === 'material' && <MaterialPanel />}
        {active === 'hardware' && <HardwarePanel />}
        {active === 'text'     && <TextPanel />}
        {active === 'sticker'  && <StickerPanel />}
        {active === 'export'   && <ExportPanel exportRef={exportRef} />}
      </div>
    </div>
  )
}
