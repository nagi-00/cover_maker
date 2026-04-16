import { useState } from 'react'
import { Rnd } from 'react-rnd'
import useCoverStore from '../../store/useCoverStore'

/* ── Individual sticker shapes ── */

function PolaroidSticker({ sticker }) {
  return (
    <div style={{
      background: '#fff',
      padding: '6px 6px 18px 6px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
      width: '64px',
    }}>
      <div style={{
        width: '100%',
        height: '48px',
        background: 'linear-gradient(135deg, #e8e0d8 0%, #d8d0c8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
      }}>🌸</div>
      {sticker.text && (
        <p style={{
          margin: '4px 0 0',
          fontSize: '7px',
          textAlign: 'center',
          fontFamily: 'Montserrat, sans-serif',
          color: '#555',
          letterSpacing: '1px',
        }}>{sticker.text}</p>
      )}
    </div>
  )
}

function NamettagSticker({ sticker }) {
  return (
    <div style={{
      background: sticker.color || '#fff',
      border: '1.5px solid rgba(0,0,0,0.12)',
      borderRadius: '4px',
      padding: '6px 10px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.14)',
      minWidth: '64px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2px',
    }}>
      <span style={{ fontSize: '7px', color: '#888', letterSpacing: '1.5px', fontFamily: 'Montserrat,sans-serif' }}>HELLO</span>
      <span style={{ fontSize: '10px', color: '#333', fontFamily: "'Cormorant Garamond', serif", letterSpacing: '1px' }}>
        {sticker.text || 'My Name'}
      </span>
    </div>
  )
}

function TapeSticker({ sticker, diagonal }) {
  return (
    <div style={{
      background: sticker.color
        ? `${sticker.color}88`
        : 'rgba(210,190,170,0.55)',
      width: diagonal ? '10px' : '56px',
      height: diagonal ? '56px' : '10px',
      borderLeft: '0.5px solid rgba(255,255,255,0.4)',
      borderRight: '0.5px solid rgba(255,255,255,0.4)',
    }} />
  )
}

function StampSticker() {
  return (
    <div style={{
      border: '2px solid rgba(180,100,80,0.7)',
      padding: '4px',
      width: '40px',
      height: '48px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2px',
      background: 'rgba(255,255,255,0.85)',
    }}>
      <span style={{ fontSize: '14px' }}>✉</span>
      <span style={{ fontSize: '5px', color: '#c06040', letterSpacing: '0.5px', fontFamily: 'Montserrat,sans-serif' }}>AIRMAIL</span>
    </div>
  )
}

function FlowerSticker() {
  return (
    <div style={{ fontSize: '28px', lineHeight: 1, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.15))' }}>
      🌸
    </div>
  )
}

function StickerContent({ sticker }) {
  switch (sticker.type) {
    case 'polaroid':  return <PolaroidSticker sticker={sticker} />
    case 'nametag':   return <NamettagSticker sticker={sticker} />
    case 'tape-h':    return <TapeSticker sticker={sticker} diagonal={false} />
    case 'tape-d':    return <TapeSticker sticker={sticker} diagonal={true} />
    case 'stamp':     return <StampSticker />
    case 'flower':    return <FlowerSticker />
    default:          return null
  }
}

/* ── Sticker item with drag + rotate ── */
function StickerItem({ sticker, coverRef }) {
  const updateSticker = useCoverStore((s) => s.updateSticker)
  const removeSticker = useCoverStore((s) => s.removeSticker)
  const [selected, setSelected] = useState(false)

  const handleRotate = (e) => {
    e.stopPropagation()
    updateSticker(sticker.id, { rotation: (sticker.rotation + 15) % 360 })
  }

  return (
    <Rnd
      position={{ x: sticker.x, y: sticker.y }}
      onDragStop={(_, d) => updateSticker(sticker.id, { x: d.x, y: d.y })}
      enableResizing={false}
      bounds="parent"
      style={{ zIndex: 10 }}
    >
      <div
        className={selected ? 'sticker-selected' : ''}
        onClick={() => setSelected(!selected)}
        style={{
          transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
          transformOrigin: 'center',
          cursor: 'grab',
          userSelect: 'none',
          position: 'relative',
          display: 'inline-block',
        }}
      >
        <StickerContent sticker={sticker} />

        {selected && (
          <div style={{
            position: 'absolute',
            top: '-18px',
            right: '-18px',
            display: 'flex',
            gap: '4px',
          }}>
            <button
              onClick={handleRotate}
              style={{
                width: '16px', height: '16px',
                borderRadius: '50%',
                background: 'rgba(212,175,55,0.85)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '9px',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              title="회전"
            >↻</button>
            <button
              onClick={(e) => { e.stopPropagation(); removeSticker(sticker.id) }}
              style={{
                width: '16px', height: '16px',
                borderRadius: '50%',
                background: 'rgba(200,80,80,0.85)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '9px',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              title="삭제"
            >×</button>
          </div>
        )}
      </div>
    </Rnd>
  )
}

export default function StickerLayer({ stickers, coverRef }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 5 }}>
      {stickers.map((s) => (
        <StickerItem key={s.id} sticker={s} coverRef={coverRef} />
      ))}
    </div>
  )
}
