// Decided once at module load so React Strict Mode's double effects can't replay the intro.
function shouldPlayIntro() {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash
      || (nav && nav.type !== 'navigate') || sessionStorage.getItem('2dot0-intro')) return false
    sessionStorage.setItem('2dot0-intro', '1')
    return true
  } catch {
    return false
  }
}

export const introActive = shouldPlayIntro()

let release = () => {}
/** Resolves when the intro overlay starts clearing (immediately if there is no intro). */
export const introCleared = new Promise<void>(resolve => { release = resolve })
export const clearIntro = () => release()
if (!introActive) clearIntro()
