/**
 * CoverStitch – dashed border simulating leather stitching.
 * Uses a fixed viewBox (0 0 300 400) that scales to the cover.
 */
export default function CoverStitch({ color = '#E8B8C8', opacity = 0.55 }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 400"
      preserveAspectRatio="none"
    >
      <rect
        x="11" y="11"
        width="278" height="378"
        rx="5"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray="9 5.5"
        strokeOpacity={opacity}
      />
    </svg>
  )
}
