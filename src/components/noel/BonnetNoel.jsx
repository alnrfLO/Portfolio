// Bonnet de Père Noël posé sur la rose du hero (120 × 96 à l'échelle desktop)
function BonnetNoel({ className = '' }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 96" className={className}>
      <defs>
        <linearGradient id="bonnet-rouge" x1="20" y1="20" x2="100" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D02A3D" />
          <stop offset="1" stopColor="#B11E2F" />
        </linearGradient>
        <radialGradient id="bonnet-blanc" cx="0.4" cy="0.35" r="0.75">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DCE3EA" />
        </radialGradient>
      </defs>

      {/* Corps du bonnet, dont la pointe retombe vers la droite */}
      <path d="M17 74C23 47 41 19 74 13c17-3 31 6 33 21l-8 1c-7 6-6 22 0 39z" fill="url(#bonnet-rouge)" />
      {/* Pli de la pointe, plus sombre */}
      <path d="M74 13c17-3 31 6 33 21l-8 1c-6-9-15-14-25-22z" fill="#8E1525" />

      {/* Bordure en fourrure */}
      <rect x="8" y="66" width="100" height="22" rx="11" fill="url(#bonnet-blanc)" />
      <path d="M19 70c6 3 12-2 18 1s12-2 18 1 12-2 18 1 12-2 18 1" fill="none" stroke="#C9D2DC" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Pompon */}
      <circle cx="104" cy="36" r="11" fill="url(#bonnet-blanc)" />
      <circle cx="100.5" cy="32.5" r="3" fill="#fff" opacity="0.8" />
    </svg>
  )
}

export default BonnetNoel
