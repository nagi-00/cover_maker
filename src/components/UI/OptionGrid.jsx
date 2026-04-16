/**
 * A grid of selectable option cards.
 * options: [{ id, label, icon? }]
 */
export default function OptionGrid({ options, value, onChange, cols = 2 }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '6px',
      }}
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          style={{
            padding: '8px 6px',
            borderRadius: '6px',
            border: value === opt.id
              ? '1.5px solid #D4AF37'
              : '1.5px solid rgba(255,255,255,0.08)',
            background: value === opt.id
              ? 'rgba(212,175,55,0.12)'
              : 'rgba(255,255,255,0.03)',
            color: value === opt.id ? '#D4AF37' : '#aaa',
            fontSize: '11px',
            fontFamily: 'Montserrat, sans-serif',
            letterSpacing: '0.5px',
            cursor: 'pointer',
            transition: 'all 0.15s',
            textAlign: 'center',
            lineHeight: 1.3,
          }}
        >
          {opt.icon && <div style={{ fontSize: '16px', marginBottom: '3px' }}>{opt.icon}</div>}
          {opt.label}
        </button>
      ))}
    </div>
  )
}
