import useCoverStore, { MATERIALS, PATTERNS } from '../../store/useCoverStore'
import ColorSwatch from '../UI/ColorSwatch'
import SliderInput from '../UI/SliderInput'
import OptionGrid from '../UI/OptionGrid'
import SectionLabel from '../UI/SectionLabel'

export default function MaterialPanel() {
  const { cover, updateCover } = useCoverStore()

  const materialOptions = MATERIALS.map((m) => ({ id: m.id, label: m.label }))
  const finishOptions = [
    { id: 'matte',   label: '무광 (Matte)' },
    { id: 'glossy',  label: '유광 (Glossy)' },
  ]
  const patternOptions = PATTERNS.map((p) => ({
    id: p.id,
    label: p.label,
  }))

  return (
    <div className="space-y-1 px-1">
      <SectionLabel>커버 색상</SectionLabel>
      <ColorSwatch
        value={cover.color}
        onChange={(c) => updateCover({ color: c })}
      />

      <SectionLabel>재질</SectionLabel>
      <OptionGrid
        options={materialOptions}
        value={cover.material}
        onChange={(v) => updateCover({ material: v })}
        cols={3}
      />

      <SectionLabel>마감</SectionLabel>
      <OptionGrid
        options={finishOptions}
        value={cover.finish}
        onChange={(v) => updateCover({ finish: v })}
        cols={2}
      />

      <SectionLabel>박음질 (스티치)</SectionLabel>
      <div className="flex items-center gap-3 mb-1">
        <label className="flex items-center gap-2 cursor-pointer">
          <div
            onClick={() => updateCover({ stitch: !cover.stitch })}
            style={{
              width: '36px', height: '20px',
              borderRadius: '10px',
              background: cover.stitch ? '#D4AF37' : '#333',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            <div style={{
              position: 'absolute',
              top: '3px',
              left: cover.stitch ? '18px' : '3px',
              width: '14px', height: '14px',
              borderRadius: '50%',
              background: '#fff',
              transition: 'left 0.2s',
            }} />
          </div>
          <span className="text-xs text-gray-400">
            {cover.stitch ? '표시' : '숨김'}
          </span>
        </label>
      </div>

      {cover.stitch && (
        <>
          <ColorSwatch
            label="스티치 색상"
            value={cover.stitchColor}
            onChange={(c) => updateCover({ stitchColor: c })}
          />
          <SliderInput
            label="스티치 불투명도"
            value={cover.stitchOpacity}
            min={0.1} max={1} step={0.05}
            onChange={(v) => updateCover({ stitchOpacity: v })}
          />
        </>
      )}

      <SectionLabel>패턴 오버레이</SectionLabel>
      <OptionGrid
        options={patternOptions}
        value={cover.pattern}
        onChange={(v) => updateCover({ pattern: v })}
        cols={3}
      />

      {cover.pattern && (
        <>
          <ColorSwatch
            label="패턴 색상"
            value={cover.patternColor}
            onChange={(c) => updateCover({ patternColor: c })}
          />
          <SliderInput
            label="패턴 불투명도"
            value={cover.patternOpacity}
            min={0.05} max={1} step={0.05}
            onChange={(v) => updateCover({ patternOpacity: v })}
          />
        </>
      )}
    </div>
  )
}
