import scene from './cimetiere.svg?raw'

function Cimetiere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-24 -z-10 lg:bottom-0 h-[260px] sm:h-[360px]"
      dangerouslySetInnerHTML={{ __html: scene }}
    />
  )
}

export default Cimetiere
