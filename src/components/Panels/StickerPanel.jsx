import useCoverStore, { STICKER_TYPES } from '../../store/useCoverStore'
import SectionLabel from '../UI/SectionLabel'

export default function StickerPanel() {
  const { stickers, addSticker, removeSticker, clearStickers } = useCoverStore()

  return (
    <div className="space-y-1 px-1">
      <SectionLabel>스티커 추가</SectionLabel>
      <p className="text-xs text-gray-500 mb-3">
        클릭하면 커버에 추가됩니다. 커버 위에서 드래그해 위치를 조정하고, 클릭하면 회전·삭제 버튼이 나타납니다.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px',
        }}
      >
        {STICKER_TYPES.map((s) => (
          <button
            key={s.id}
            onClick={() => addSticker(s.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '10px 6px',
              borderRadius: '8px',
              border: '1.5px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
              cursor: 'pointer',
              transition: 'all 0.15s',
              color: '#bbb',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'
              e.currentTarget.style.background = 'rgba(212,175,55,0.06)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
            }}
          >
            <span style={{ fontSize: '22px' }}>{s.emoji}</span>
            <span style={{ fontSize: '10px', fontFamily: 'Montserrat, sans-serif' }}>{s.label}</span>
          </button>
        ))}
      </div>

      {stickers.length > 0 && (
        <>
          <SectionLabel>현재 스티커 ({stickers.length}개)</SectionLabel>
          <div className="space-y-2">
            {stickers.map((s) => {
              const type = STICKER_TYPES.find((t) => t.id === s.type)
              return (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 8px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span style={{ fontSize: '16px' }}>{type?.emoji}</span>
                  <span style={{ fontSize: '11px', color: '#aaa', fontFamily: 'Montserrat, sans-serif', flex: 1, marginLeft: '8px' }}>
                    {type?.label}
                  </span>
                  <button
                    onClick={() => removeSticker(s.id)}
                    style={{
                      padding: '2px 7px',
                      borderRadius: '4px',
                      border: '1px solid rgba(200,80,80,0.3)',
                      background: 'transparent',
                      color: '#c05050',
                      fontSize: '10px',
                      cursor: 'pointer',
                      fontFamily: 'Montserrat, sans-serif',
                    }}
                  >
                    삭제
                  </button>
                </div>
              )
            })}

            <button
              onClick={clearStickers}
              style={{
                width: '100%',
                padding: '6px',
                borderRadius: '6px',
                border: '1px dashed rgba(200,80,80,0.25)',
                background: 'transparent',
                color: '#c05050',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'Montserrat, sans-serif',
                marginTop: '4px',
              }}
            >
              전체 삭제
            </button>
          </div>
        </>
      )}
    </div>
  )
}
