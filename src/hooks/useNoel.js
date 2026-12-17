import { useSyncExternalStore } from 'react'

const sAbonner = () => () => {}

function estNoel() {
  const params = new URLSearchParams(window.location.search)
  if (params.get('halloween') === '1') return false
  const force = params.get('noel')
  if (force === '1') return true
  if (force === '0') return false
  return new Date().getMonth() === 11
}

export function useNoel() {
  return useSyncExternalStore(sAbonner, estNoel, () => false)
}
