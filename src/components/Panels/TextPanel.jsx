import useCoverStore, { TEXT_EFFECTS, TEXT_FONTS } from '../../store/useCoverStore'
import ColorSwatch from '../UI/ColorSwatch'
import SliderInput from '../UI/SliderInput'
import OptionGrid from '../UI/OptionGrid'
import SectionLabel from '../UI/SectionLabel'

export default function TextPanel() {
  const { text, updateText } = useCoverStore()

  const effectOptions = TEXT_EFFECTS.map((e) => ({ id: e.id, label: e.label }))
  const fontOptions = TEXT_FONTS.map((f) => ({ id: f.id, label: f.label }))

  return (
    <div className="space-y-1 px-1">
      {/* Enable toggle */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-300 font-montserrat">제목 텍스트</span>
        <div
          onClick={() => updateText({ enabled: !text.enabled })}
          style={{
            width: '36px', height: '20px',
            borderRadius: '10px',
            background: text.enabled ? '#D4AF37' : '#333',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '3px',
            left: text.enabled ? '18px' : '3px',
            width: '14px', height: '14px',
            borderRadius: '50%',
            background: '#fff',
            transition: 'left 0.2s',
          }} />
        </div>
      </div>

      {text.enabled && (
        <>
          <SectionLabel>텍스트 입력</SectionLabel>
          <input
            type="text"
            value={text.content}
            onChange={(e) => updateText({ content: e.target.value })}
            maxLength={40}
            placeholder="예: MY DIARY"
            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-yellow-600/50"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          />

          <div className="flex items-center gap-2 mt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-400">
              <input
                type="checkbox"
                checked={text.uppercase}
                onChange={(e) => updateText({ uppercase: e.target.checked })}
                className="accent-yellow-600"
              />
              대문자 변환
            </label>
          </div>

          <SectionLabel>폰트</SectionLabel>
          <OptionGrid
            options={fontOptions}
            value={text.font}
            onChange={(v) => updateText({ font: v })}
            cols={3}
          />

          <SectionLabel>효과</SectionLabel>
          <OptionGrid
            options={effectOptions}
            value={text.effect}
            onChange={(v) => updateText({ effect: v })}
            cols={2}
          />

          {text.effect === 'color' && (
            <>
              <SectionLabel>텍스트 색상</SectionLabel>
              <ColorSwatch
                value={text.color}
                onChange={(c) => updateText({ color: c })}
              />
            </>
          )}

          <SectionLabel>크기 및 위치</SectionLabel>
          <SliderInput
            label="폰트 크기"
            value={text.size}
            min={10} max={36} step={1}
            format={(v) => `${v}px`}
            onChange={(v) => updateText({ size: v })}
          />
          <SliderInput
            label="자간"
            value={text.letterSpacing}
            min={0} max={16} step={0.5}
            format={(v) => `${v}px`}
            onChange={(v) => updateText({ letterSpacing: v })}
          />
          <SliderInput
            label="좌우 위치"
            value={text.x}
            min={10} max={90} step={1}
            format={(v) => `${v}%`}
            onChange={(v) => updateText({ x: v })}
          />
          <SliderInput
            label="상하 위치"
            value={text.y}
            min={10} max={90} step={1}
            format={(v) => `${v}%`}
            onChange={(v) => updateText({ y: v })}
          />

          {/* Live preview of text style */}
          <div
            style={{
              marginTop: '12px',
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '48px',
            }}
          >
            <span
              style={{
                fontFamily: {
                  cormorant: "'Cormorant Garamond', serif",
                  playfair: "'Playfair Display', serif",
                  montserrat: "'Montserrat', sans-serif",
                }[text.font],
                fontSize: `${Math.min(text.size, 24)}px`,
                letterSpacing: `${text.letterSpacing}px`,
                color: text.effect === 'color' ? text.color : '#D4AF37',
              }}
            >
              {text.uppercase ? text.content.toUpperCase() : text.content}
            </span>
          </div>
        </>
      )}
    </div>
  )
}
