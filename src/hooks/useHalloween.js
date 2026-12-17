import { useSyncExternalStore } from 'react'

const sAbonner = () => () => {}

function estHalloween() {
  const force = new URLSearchParams(window.location.search).get('halloween')
  if (force === '1') return true
  if (force === '0') return false
  return new Date().getMonth() === 9
}

export function useHalloween() {
  return useSyncExternalStore(sAbonner, estHalloween, () => false)
}
