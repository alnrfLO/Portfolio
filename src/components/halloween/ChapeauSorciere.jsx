function ChapeauSorciere({ className = '' }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 96" className={className}>
      <path d="M36 74C44 52 50 34 62 20C68 13 78 6 92 4C84 10 80 16 78 24C76 36 80 56 86 74Z" fill="#2e1065" />
      <path d="M62 20C68 13 78 6 92 4C84 10 80 16 78 24C76 36 80 56 86 74H72C70 56 66 36 62 20Z" fill="#1e0b45" />
      <path d="M40 64H84L86 74H37Z" fill="#f97316" />
      <rect x="55" y="63" width="12" height="11" rx="2" fill="none" stroke="#fde68a" strokeWidth="2.4" />
      <ellipse cx="60" cy="78" rx="56" ry="11" fill="#3b0764" />
      <ellipse cx="60" cy="76" rx="40" ry="5" fill="#2e1065" />
    </svg>
  )
}

export default ChapeauSorciere
