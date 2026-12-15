import { useEffect } from 'react'

const FOCUSABLES = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'

// Modales ouvertes, de la plus ancienne à la plus récente : seule la dernière
// réagit au clavier, celles du dessous sont rendues inertes.
const pile = []
let overflowInitial = ''

// Comportement commun des modales : focus initial, piège du focus, Échap,
// page et modales du dessous inertes, retour du focus à la fermeture.
export function useModale({ overlayRef, dialogRef, initialFocusRef, onClose, returnFocusRef }) {
  useEffect(() => {
    const overlay = overlayRef.current
    const precedent = returnFocusRef?.current ?? document.activeElement
    const root = document.getElementById('root')
    const dessous = pile.at(-1)

    if (dessous) {
      dessous.setAttribute('inert', '')
    } else {
      root?.setAttribute('inert', '')
      overflowInitial = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    pile.push(overlay)
    initialFocusRef.current?.focus()

    const handleKeyDown = (e) => {
      if (pile.at(-1) !== overlay) return
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(FOCUSABLES)
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      pile.splice(pile.indexOf(overlay), 1)
      const sommet = pile.at(-1)
      if (sommet) {
        sommet.removeAttribute('inert')
      } else {
        root?.removeAttribute('inert')
        document.body.style.overflow = overflowInitial
      }
      precedent?.focus?.()
    }
  }, [overlayRef, dialogRef, initialFocusRef, onClose, returnFocusRef])
}
