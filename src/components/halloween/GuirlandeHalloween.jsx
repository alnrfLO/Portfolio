const LARGEUR = 2560
const PAS = 40
const BOUCLE = 120

const elements = Array.from({ length: LARGEUR / PAS }, (_, i) => {
  const x = PAS / 2 + i * PAS
  const t = (x % BOUCLE) / BOUCLE
  const y = 3 + 20 * t * (1 - t)
  if (i % 3 === 1) return { type: 'citrouille', x, y }
  return { type: 'ampoule', x, y, couleur: Math.floor(i / 3) % 2 === 0 ? '#a855f7' : '#84cc16' }
})

const fil = `M0 3 ${Array.from({ length: LARGEUR / BOUCLE }, (_, i) => `Q${i * BOUCLE + BOUCLE / 2} 13 ${(i + 1) * BOUCLE} 3`).join(' ')}`

function GuirlandeHalloween() {
  return (
    <div aria-hidden="true" className="h-[22px] overflow-hidden bg-[#0b0f19]/85 backdrop-blur-md">
      <svg width="100%" height="22" viewBox={`0 0 ${LARGEUR} 22`} preserveAspectRatio="xMinYMid slice" focusable="false">
        <defs>
          <filter id="guirlande-halloween-halo" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <radialGradient id="guirlande-citrouille" cx="0.4" cy="0.35" r="0.7">
            <stop stopColor="#ffb347" />
            <stop offset="0.6" stopColor="#f97316" />
            <stop offset="1" stopColor="#c2410c" />
          </radialGradient>
        </defs>
        <path d={fil} fill="none" stroke="#3b4a5c" strokeWidth="1.2" />
        {elements.map((e, i) => (
          <g key={e.x} className="guirlande-ampoule" style={{ animationDelay: `${-(i * 0.37) % 2.6}s` }}>
            {e.type === 'citrouille' ? (
              <>
                <circle cx={e.x} cy={e.y + 8} r="7" fill="#f97316" opacity="0.4" filter="url(#guirlande-halloween-halo)" />
                <rect x={e.x - 0.8} y={e.y + 1} width="1.6" height="3" rx="0.5" fill="#4d6b2a" />
                <ellipse cx={e.x - 2.4} cy={e.y + 8.5} rx="3" ry="4.2" fill="url(#guirlande-citrouille)" />
                <ellipse cx={e.x + 2.4} cy={e.y + 8.5} rx="3" ry="4.2" fill="url(#guirlande-citrouille)" />
                <ellipse cx={e.x} cy={e.y + 8.5} rx="2.8" ry="4.6" fill="url(#guirlande-citrouille)" />
                <path d={`M${e.x - 2.2} ${e.y + 7.4}l1 -1.4 1 1.4z M${e.x + 0.2} ${e.y + 7.4}l1 -1.4 1 1.4z M${e.x - 2} ${e.y + 9.6}h4l-0.8 1.4h-2.4z`} fill="#fde68a" />
              </>
            ) : (
              <>
                <circle cx={e.x} cy={e.y + 9} r="6" fill={e.couleur} opacity="0.45" filter="url(#guirlande-halloween-halo)" />
                <rect x={e.x - 1.6} y={e.y + 1} width="3.2" height="3" rx="0.6" fill="#5b6b7d" />
                <ellipse cx={e.x} cy={e.y + 8.5} rx="3.3" ry="4.6" fill={e.couleur} />
                <ellipse cx={e.x - 1} cy={e.y + 7} rx="0.9" ry="1.6" fill="#fff" opacity="0.55" />
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}

export default GuirlandeHalloween
