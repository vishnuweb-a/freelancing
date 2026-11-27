import { animate, createScope, stagger } from 'animejs'
import { useEffect, useRef, useState } from 'react'
import { clearIntro, introActive } from '../intro'

const MIN_CYCLE = 650 // let one petal cycle read even when the poster is cached
const HARD_TIMEOUT = 1200

export function IntroOverlay() {
  const [active, setActive] = useState(introActive)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let live = true
    let revealed = false
    const timers: number[] = []
    const scope = createScope({ root })
    const finish = () => { live = false; clearIntro(); setActive(false) }

    scope.add(() => {
      animate('.intro-petal', { opacity: [0, 1], scale: [0.4, 1.14, 1], duration: 640, delay: stagger(55), ease: 'outCubic' })
      animate('.intro-mark', { rotate: [-30, 0], duration: 900, ease: 'outQuart' })
    })

    const reveal = () => {
      if (!live || revealed) return
      revealed = true
      root.style.pointerEvents = 'none'
      clearIntro()
      scope.add(() => {
        animate('.intro-mark', { scale: 1.25, opacity: 0, duration: 260, ease: 'inOutSine' })
        animate('.intro-wordmark', { opacity: 0, duration: 200, ease: 'outSine' })
        // Wipe right-to-left so the last off-white settles into the hero's left mist.
        const wipe = { edge: 145 }
        animate(wipe, {
          edge: 0, duration: 380, delay: 60, ease: 'inOutSine',
          onUpdate: () => root.style.setProperty('--edge', `${wipe.edge}%`),
          onComplete: () => { if (live) finish() },
        })
        animate(root, { opacity: 0, duration: 380, delay: 60, ease: 'inQuad' })
      })
    }

    const img = document.querySelector<HTMLImageElement>('.hero-landscape img')
    const cycle = new Promise(resolve => timers.push(window.setTimeout(resolve, MIN_CYCLE)))
    // decode() waits for load and rejects on error; either way the poster stops blocking.
    Promise.all([img?.decode().catch(() => {}), cycle]).then(reveal)
    timers.push(window.setTimeout(reveal, HARD_TIMEOUT))

    // Never let keyboard focus land behind the overlay.
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Tab' && live) finish() }
    window.addEventListener('keydown', onKey)

    return () => {
      live = false
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', onKey)
      scope.revert()
    }
  }, [])

  if (!active) return null
  return <div className="intro" ref={ref} aria-hidden="true">
    <div className="intro-mark">
      {Array.from({ length: 8 }, (_, i) => <span className="intro-slot" key={i} style={{ rotate: `${i * 45}deg` }}><span className="intro-petal" /></span>)}
    </div>
    <div className="brand intro-wordmark"><span>Beyond<span className="brand-sub">Sustainability</span></span></div>
  </div>
}
