import ChauveSouris from './ChauveSouris'
import Toile from './Toile'

const autourDeLaLune = [
  { left: '-8%', top: '18%', width: '30%', rot: -8, delai: 0 },
  { left: '62%', top: '44%', width: '22%', rot: 10, delai: -1.4 },
  { left: '30%', top: '76%', width: '17%', rot: 4, delai: -2.1 },
  { left: '-55%', top: '-6%', width: '24%', rot: -12, delai: -0.7 },
  { left: '-80%', top: '28%', width: '18%', rot: 6, delai: -2.8 },
]

const cieLibre = [
  { left: '15%', top: '13%', width: '64px', rot: 10, delai: -0.5 },
  { left: '21%', top: '20%', width: '46px', rot: -6, delai: -1.9 },
  { left: '9%', top: '26%', width: '40px', rot: 8, delai: -3.1 },
]

function CielHalloween() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Toile className="absolute top-0 left-0 w-[150px] sm:w-[240px]" miroir opacite={0.32} />
      <Toile className="absolute top-0 right-0 w-[120px] sm:w-[190px]" opacite={0.28} />

      <div className="absolute top-[3%] right-[6%] w-[clamp(130px,19vw,270px)] sm:right-[11%]">
        <div className="absolute -inset-[60%] rounded-full bg-[radial-gradient(circle,rgba(207,230,255,0.28)_0%,rgba(207,230,255,0.1)_30%,transparent_68%)]" />
        <img src="/assets/halloween/lune.webp" alt="" width="400" height="400" className="relative h-auto w-full" />
        {autourDeLaLune.map((b, i) => (
          <ChauveSouris
            key={i}
            className={i > 2 ? 'hidden md:block' : ''}
            style={{ left: b.left, top: b.top, width: b.width, '--rot': `${b.rot}deg`, animationDelay: `${b.delai}s` }}
          />
        ))}
      </div>

      {cieLibre.map((b, i) => (
        <ChauveSouris
          key={i}
          className="hidden md:block"
          style={{ left: b.left, top: b.top, width: b.width, '--rot': `${b.rot}deg`, animationDelay: `${b.delai}s` }}
        />
      ))}

      <div className="araignee-descend absolute top-0 right-[2.5%] hidden sm:block">
        <svg viewBox="-24 0 48 280" className="h-[280px] w-12" focusable="false">
          <path d="M0 0V252" stroke="#dbe9f5" strokeOpacity="0.3" strokeWidth="0.8" />
          <g transform="translate(0 250) scale(1.15)">
            {[-1, 1].flatMap(c => [[9, -8, 15, -2], [11, -3, 18, 6], [11, 2, 17, 13], [9, 6, 13, 19]].map(([kx, ky, fx, fy], i) => (
              <path key={`${c}${i}`} d={`M0 5L${c * kx} ${ky + 3}L${c * fx} ${fy + 3}`} stroke="#03070d" strokeWidth="1.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            )))}
            <ellipse cx="0" cy="13" rx="6.5" ry="8.5" fill="#03070d" />
            <ellipse cx="0" cy="3" rx="4" ry="4.5" fill="#03070d" />
          </g>
        </svg>
      </div>

      <img src="/assets/halloween/brume-2.webp" alt="" className="absolute inset-x-0 bottom-0 h-[180px] w-full object-cover opacity-35" />
    </div>
  )
}

export default CielHalloween
