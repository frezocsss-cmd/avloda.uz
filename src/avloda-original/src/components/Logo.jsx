// Two strokes (two generations) cross to form an A; the curve carries knowledge between them.
export function Mark({ size = 36, dark = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 43 L28 6" stroke={dark ? '#EDE5D5' : '#171714'} strokeWidth="5.5" />
      <path d="M40 43 L20 6" stroke="#A58B68" strokeWidth="5.5" />
      <path d="M14.5 31 C19 39 29 39 33.5 31" stroke={dark ? '#B8AFA0' : '#65715D'} strokeWidth="3.5" />
    </svg>
  )
}
export default function Logo({ dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark dark={dark} />
      <span className={`font-serif text-[22px] font-semibold tracking-[0.14em] ${dark ? 'text-ivory' : 'text-ink'}`}>AVLODA</span>
    </span>
  )
}
