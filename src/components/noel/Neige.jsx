// Neige légère sur toute la page : 50 flocons en CSS (points et quelques ❄).
// Tirage pseudo-aléatoire à graine fixe : les flocons restent les mêmes d'un rendu à l'autre.
function aleatoire(graine) {
  let a = graine
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hasard = aleatoire(1225)
const entre = (min, max) => min + hasard() * (max - min)

const flocons = Array.from({ length: 50 }, (_, i) => {
  const etoile = i % 7 === 0
  const duree = entre(14, 26)
  return {
    etoile,
    taille: etoile ? entre(11, 16) : entre(3, 7),
    gauche: entre(0, 100),
    opacite: entre(0.4, 0.85),
    duree,
    delai: -entre(0, duree),
    oscillation: entre(3, 6),
    yFige: entre(4, 96),
  }
})

function Neige() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] overflow-hidden">
      {flocons.map((f, i) => (
        <span
          key={i}
          className="neige-flocon"
          style={{
            left: `${f.gauche}%`,
            opacity: f.opacite,
            animationDuration: `${f.duree}s`,
            animationDelay: `${f.delai}s`,
            '--y-fige': `${f.yFige}vh`,
          }}
        >
          <span className="neige-oscille" style={{ animationDuration: `${f.oscillation}s` }}>
            {f.etoile ? (
              <span className="block leading-none text-white" style={{ fontSize: f.taille }}>{'\u2744\uFE0E'}</span>
            ) : (
              <span className="block rounded-full bg-white" style={{ width: f.taille, height: f.taille }} />
            )}
          </span>
        </span>
      ))}
    </div>
  )
}

export default Neige
