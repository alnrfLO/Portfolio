import { useSyncExternalStore } from 'react'

const sAbonner = () => () => {}

// Décembre (date locale), ou forcé avec ?noel=1 / ?noel=0 pour tester
function estNoel() {
  const force = new URLSearchParams(window.location.search).get('noel')
  if (force === '1') return true
  if (force === '0') return false
  return new Date().getMonth() === 11
}

// Toujours faux au rendu serveur et à l'hydratation : les décors de Noël
// n'apparaissent qu'ensuite, côté client, sans écart d'hydratation.
export function useNoel() {
  return useSyncExternalStore(sAbonner, estNoel, () => false)
}
