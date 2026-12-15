// Guirlande lumineuse sous la navbar : fil qui ondule et ampoules qui scintillent.
// Dessinée sur 2560 px puis rognée à la largeur de l'écran.
const LARGEUR = 2560
const PAS = 64
const couleurs = ['#ef4444', '#22c55e', '#facc15', '#61dafb', '#f472b6']

const ampoules = Array.from({ length: LARGEUR / PAS }, (_, i) => ({
  x: PAS / 2 + i * PAS,
  couleur: couleurs[i % couleurs.length],
}))

// Le fil retombe entre deux accroches ; une ampoule pend au creux de chaque arc
const fil = `M0 3 ${ampoules.map(({ x }) => `Q${x} 13 ${x + PAS / 2} 3`).join(' ')}`

function Guirlande() {
  return (
    <div aria-hidden="true" className="h-[22px] overflow-hidden bg-[#0b0f19]/85 backdrop-blur-md">
      <svg width="100%" height="22" viewBox={`0 0 ${LARGEUR} 22`} preserveAspectRatio="xMinYMid slice" focusable="false">
        <defs>
          <filter id="guirlande-halo" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        <path d={fil} fill="none" stroke="#3b4a5c" strokeWidth="1.2" />
        {ampoules.map(({ x, couleur }, i) => (
          <g key={x} className="guirlande-ampoule" style={{ animationDelay: `${-(i * 0.37) % 2.6}s` }}>
            <circle cx={x} cy="15" r="6" fill={couleur} opacity="0.45" filter="url(#guirlande-halo)" />
            <rect x={x - 1.6} y="7" width="3.2" height="3" rx="0.6" fill="#5b6b7d" />
            <ellipse cx={x} cy="14.5" rx="3.3" ry="4.6" fill={couleur} />
            <ellipse cx={x - 1} cy="13" rx="0.9" ry="1.6" fill="#fff" opacity="0.55" />
          </g>
        ))}
      </svg>
    </div>
  )
}

export default Guirlande
