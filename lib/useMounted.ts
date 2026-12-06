import { useSyncExternalStore } from 'react'

// False while rendering on the server and during hydration, true afterwards.
// For things that only exist in the browser (portals onto document.body).
const noop = () => () => {}
export function useMounted(): boolean {
  return useSyncExternalStore(noop, () => true, () => false)
}
