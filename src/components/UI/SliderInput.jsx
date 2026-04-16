export default function SliderInput({ label, value, min = 0, max = 1, step = 0.01, onChange, format }) {
  const display = format ? format(value) : (step < 1 ? value.toFixed(2) : Math.round(value))
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
        <span className="text-xs text-gray-300 font-mono">{display}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 appearance-none rounded-full cursor-pointer"
        style={{
          background: `linear-gradient(to right, #D4AF37 ${((value - min) / (max - min)) * 100}%, #333 0%)`,
          outline: 'none',
        }}
      />
    </div>
  )
}
