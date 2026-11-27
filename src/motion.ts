import { animate, createScope, createTimeline, stagger, utils } from 'animejs'
import { useEffect, useRef } from 'react'
import { introActive, introCleared } from './intro'

// Pins the Services section on desktop and scrubs the card entrances with scroll progress.
export function useServicesSequence() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pin = root.current
    const track = pin?.parentElement
    const grid = track?.querySelector<HTMLElement>('[data-sequence]')
    if (!track || !pin || !grid) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 1100px)')
    let stop = () => {}
    let resizeFrame = 0
    let width = window.innerWidth
    let height = window.innerHeight

    function configure() {
      stop()
      if (!track || !pin || !grid || preference.matches || !desktop.matches) return
      track.classList.add('is-sequenced')
      const pinHeight = pin.offsetHeight
      // Never pin content taller than the viewport: it would be unreachable while stuck.
      if (pinHeight > window.innerHeight) { track.classList.remove('is-sequenced'); return }
      const top = Math.max(0, (window.innerHeight - pinHeight) / 2)
      // Scroll length of the pinned sequence: larger = slower card motion.
      const distance = Math.round(window.innerHeight * 2)
      pin.style.top = `${top}px`
      track.style.height = `${pinHeight + distance}px`

      const cards = [...grid.querySelectorAll<HTMLElement>('.offering')]
      const edge = grid.getBoundingClientRect().right
      const offsets = cards.map(card => Math.ceil(edge - card.getBoundingClientRect().left))
      const step = 600, travel = 900
      const total = step * (cards.length - 1) + travel
      const settle = cards.map((_, i) => (i * step + travel) / total)
      const progress = () => Math.min(1, Math.max(0, (top - track.getBoundingClientRect().top) / distance))

      const scope = createScope({ root: track })
      let tl: ReturnType<typeof createTimeline> | undefined
      scope.add(() => {
        tl = createTimeline({ autoplay: false, defaults: { duration: travel, ease: 'outCubic' } })
        cards.forEach((card, i) => {
          const media = card.querySelector('[data-parallax]')
          // A paused timeline doesn't render a tween's start value until the playhead reaches it.
          utils.set(card, { x: offsets[i] })
          tl!.add(card, { x: [offsets[i], 0] }, i * step)
          if (media) {
            utils.set(media, { x: 10 })
            tl!.add(media, { x: [10, -8], duration: total - i * step, ease: 'linear' }, i * step)
          }
        })
      })

      let frame = 0
      const update = () => { frame = 0; if (tl) tl.progress = progress() }
      const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
      // Jump the playhead (via scroll, so the visitor keeps control) to where card i has settled.
      const reveal = (i: number, always = false) => requestAnimationFrame(() => {
        if (!always && progress() >= settle[i]) return
        const start = window.scrollY + track.getBoundingClientRect().top - top
        window.scrollTo({ top: start + settle[i] * distance, behavior: 'instant' })
        update()
      })
      const onFocus = (event: FocusEvent) => {
        const i = cards.findIndex(card => card.contains(event.target as Node))
        if (i >= 0) reveal(i)
      }
      const onClick = (event: MouseEvent) => {
        const link = (event.target as Element | null)?.closest?.('a[href^="#"]')
        const i = cards.findIndex(card => link?.getAttribute('href') === `#${card.id}`)
        if (i >= 0) reveal(i, true)
      }

      update()
      const hashed = cards.findIndex(card => location.hash === `#${card.id}`)
      if (hashed >= 0) reveal(hashed, true)
      window.addEventListener('scroll', schedule, { passive: true })
      grid.addEventListener('focusin', onFocus)
      document.addEventListener('click', onClick)
      stop = () => {
        window.removeEventListener('scroll', schedule)
        grid.removeEventListener('focusin', onFocus)
        document.removeEventListener('click', onClick)
        cancelAnimationFrame(frame)
        scope.revert()
        cards.forEach(card => {
          card.style.removeProperty('transform')
          card.querySelector<HTMLElement>('[data-parallax]')?.style.removeProperty('transform')
        })
        track.classList.remove('is-sequenced')
        track.style.removeProperty('height')
        pin.style.removeProperty('top')
        stop = () => {}
      }
    }

    const onResize = () => {
      if (window.innerWidth === width && window.innerHeight === height) return
      width = window.innerWidth
      height = window.innerHeight
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(configure)
    }
    let active = true
    configure()
    document.fonts?.ready.then(() => { if (active) configure() })
    window.addEventListener('resize', onResize)
    preference.addEventListener('change', configure)
    desktop.addEventListener('change', configure)
    return () => {
      active = false
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', onResize)
      preference.removeEventListener('change', configure)
      desktop.removeEventListener('change', configure)
      stop()
    }
  }, [])

  return root
}

/**
 * One-shot "sheet rising" reveal: the [data-reveal] wrapper wipes open bottom-to-top while its
 * children settle just behind the edge. Only the wrapper and its children move, so the section,
 * its anchor and the sticky Services pin keep their layout. Returns a cleanup.
 */
function revealSection(section: HTMLElement, sheet: HTMLElement, scope: ReturnType<typeof createScope>) {
  const content = [...sheet.children] as HTMLElement[]
  const mobile = window.matchMedia('(max-width: 700px)').matches
  const travel = mobile ? 12 : 20
  const closed = 'inset(100% 0% 0% 0%)'
  let done = false
  let observer: IntersectionObserver | undefined
  let tl: ReturnType<typeof createTimeline> | undefined

  const clear = () => {
    sheet.style.removeProperty('transform')
    sheet.style.removeProperty('clip-path')
    content.forEach(child => { child.style.removeProperty('transform'); child.style.removeProperty('opacity') })
  }
  // Services pins at its sticky top: the reveal must be over by then.
  const pinned = () => section.getBoundingClientRect().top
    <= (parseFloat(section.querySelector<HTMLElement>('.services-pin')?.style.top ?? '') || 0)
  // Also settles a sheet a fast scroll skipped past between observer frames.
  const onScroll = () => { if (pinned() || sheet.getBoundingClientRect().bottom < 0) finish() }
  const onHash = () => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (target && section.contains(target)) finish()
  }
  function finish() {
    if (done) return
    done = true
    observer?.disconnect()
    tl?.cancel()
    clear()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('hashchange', onHash)
    section.removeEventListener('focusin', finish)
  }
  function play() {
    scope.execute(() => {
      tl = createTimeline({ defaults: { ease: 'outCubic' }, onComplete: finish })
        .add(sheet, { y: [travel, 0], clipPath: [closed, 'inset(0% 0% 0% 0%)'], duration: mobile ? 400 : 520 }, 0)
        .add(content, { y: [travel * 0.7, 0], opacity: [0, 1], duration: mobile ? 340 : 440, delay: stagger(mobile ? [0, 50] : [0, 80]) }, mobile ? 50 : 80)
    })
  }

  let live = true
  // Start after the startup splash clears so nothing plays (or hides) behind it.
  introCleared.then(() => {
    if (!live) return
    onHash()
    // Already on screen, above it, or the hash target: stay as is (sections are visible by default).
    // A blank sliver peeking under the fold may still reveal on approach; real visible content may not.
    if (done || sheet.getBoundingClientRect().top < window.innerHeight - 24) { done = true; return }
    utils.set(sheet, { y: travel, clipPath: closed })
    utils.set(content, { y: travel * 0.7, opacity: 0 })
    window.addEventListener('hashchange', onHash)
    window.addEventListener('scroll', onScroll, { passive: true })
    section.addEventListener('focusin', finish)
    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer!.disconnect()
      // Jumped or fast-scrolled into the middle of it (or entering from above): show it settled.
      if (entry.boundingClientRect.top < window.innerHeight * 0.5) finish()
      else play()
    }, { rootMargin: '0px 0px -10% 0px' })
    observer.observe(sheet)
  })

  return () => { live = false; finish() }
}

export function usePageMotion(hero = false) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 1100px)')
    let stop = () => {}

    function configure() {
      stop()
      if (!element || preference.matches) return
      const scope = createScope({ root: element })
      const cleanups: (() => void)[] = []
      let live = true
      cleanups.push(() => { live = false })
      scope.add(() => {
        if (hero) {
          // Wait for the intro overlay to start clearing so the entrance plays where the visitor sees it.
          const enter = () => { if (live) scope.execute(() => animate(element.querySelectorAll('[data-enter]'), {
            y: [18, 0], opacity: [0, 1], duration: 490, delay: stagger(78), ease: 'outCubic',
          })) }
          if (introActive) introCleared.then(enter)
          else enter()
          const layer = element.querySelector<HTMLElement>('[data-drift]')
          if (layer) {
            const setY = utils.set
            let frame = 0
            const update = () => {
              frame = 0
              const y = desktop.matches ? Math.min(16, Math.max(0, -element.getBoundingClientRect().top) * 0.075) : 0
              setY(layer, { y })
            }
            const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
            window.addEventListener('scroll', schedule, { passive: true })
            desktop.addEventListener('change', schedule)
            cleanups.push(() => {
              window.removeEventListener('scroll', schedule)
              desktop.removeEventListener('change', schedule)
              cancelAnimationFrame(frame)
              layer.style.removeProperty('transform')
            })
          }
        } else {
          const sheet = element.querySelector<HTMLElement>('[data-reveal]')
          if (sheet) cleanups.push(revealSection(element, sheet, scope))
        }

        element.querySelectorAll<HTMLElement>('[data-hover]').forEach(card => {
          // Card arrows are animated by Animate UI (IconTrigger); this only zooms the photo.
          const photo = card.querySelector('img')
          let timeline: ReturnType<typeof animate>[] = []
          function update() {
            const active = card.matches(':hover, :focus-visible')
            timeline.forEach(animation => animation.cancel())
            timeline = []
            scope.execute(() => {
              if (photo) timeline.push(animate(photo, { scale: active ? 1.045 : 1, duration: 380, ease: 'outCubic' }))
            })
          }
          const events = ['pointerenter', 'pointerleave', 'focus', 'blur'] as const
          events.forEach(event => card.addEventListener(event, update))
          cleanups.push(() => {
            events.forEach(event => card.removeEventListener(event, update))
            timeline.forEach(animation => animation.cancel())
            photo?.style.removeProperty('transform')
          })
        })
      })
      stop = () => { scope.revert(); cleanups.forEach(cleanup => cleanup()) }
    }

    configure()
    preference.addEventListener('change', configure)
    return () => { preference.removeEventListener('change', configure); stop() }
  }, [hero])

  return root
}
