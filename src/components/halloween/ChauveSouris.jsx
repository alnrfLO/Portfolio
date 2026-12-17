const AILE = 'M5 -3C14 -10 24 -17 31 -17C42 -17 54 -12 63 -8C57 -5 54 -1 52 3C48 0 45 1 42 10C38 5 34 6 30 16C26 8 21 8 16 11C12 6 9 6 5 8Z'
const OS = 'M6 -3L31 -17M31 -17L52 3M31 -17L42 10M31 -17L30 16M22 -11L16 11'

function ChauveSouris({ className = '', style }) {
  return (
    <span aria-hidden="true" className={`chauve-souris pointer-events-none absolute ${className}`} style={style}>
      <svg viewBox="-66 -20 132 40" className="chauve-souris-ailes block h-auto w-full" focusable="false">
        <path d={AILE} fill="#03070d" />
        <path d={AILE} transform="scale(-1 1)" fill="#03070d" />
        <path d={OS} stroke="#1c2836" strokeWidth="0.8" fill="none" />
        <path d={OS} transform="scale(-1 1)" stroke="#1c2836" strokeWidth="0.8" fill="none" />
        <ellipse cx="0" cy="3" rx="5.5" ry="10" fill="#03070d" />
        <circle cx="0" cy="-7" r="5" fill="#03070d" />
        <path d="M-4 -9L-4.5 -16L-1 -11Z M4 -9L4.5 -16L1 -11Z" fill="#03070d" />
      </svg>
    </span>
  )
}

export default ChauveSouris
