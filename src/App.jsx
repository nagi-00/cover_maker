import { useRef } from 'react'
import CoverPreview from './components/CoverPreview'
import Panels from './components/Panels'

export default function App() {
  const exportRef = useRef(null)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100dvh',
        overflow: 'hidden',
        background: '#111',
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          borderBottom: '1px solid #222',
          background: '#141414',
          flexShrink: 0,
          gap: '12px',
        }}
      >
        {/* Logo / wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="20" height="26" viewBox="0 0 20 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="14" height="24" rx="2" fill="#F2D0DC" opacity="0.9"/>
            <rect x="2.5" y="2.5" width="11" height="21" rx="1.5" fill="none" stroke="#D4AF37" strokeWidth="0.7" strokeDasharray="3 2" opacity="0.7"/>
            <circle cx="16.5" cy="13" r="3" fill="#D4AF37"/>
          </svg>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '18px',
              fontWeight: 400,
              letterSpacing: '2px',
              color: '#e8e8e8',
            }}
          >
            COVER MAKER
          </span>
        </div>

        <div style={{ flex: 1 }} />

        <span
          style={{
            fontSize: '10px',
            color: '#444',
            fontFamily: 'Montserrat, sans-serif',
            letterSpacing: '1px',
          }}
        >
          Beta
        </span>
      </header>

      {/* ── Main layout ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* Left: Preview pane */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(ellipse at center, #1e1e1e 0%, #111 100%)',
            padding: '24px',
            minWidth: 0,
            position: 'relative',
          }}
        >
          {/* Grid dots background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(circle, #2a2a2a 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              opacity: 0.5,
              pointerEvents: 'none',
            }}
          />

          {/* Cover preview — constrained to available height */}
          <div
            style={{
              height: 'min(calc(100% - 0px), 520px)',
              aspectRatio: '3 / 4',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <CoverPreview exportRef={exportRef} />
          </div>
        </div>

        {/* Right: Control panels */}
        <div
          style={{
            width: '320px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <Panels exportRef={exportRef} />
        </div>
      </div>
    </div>
  )
}
