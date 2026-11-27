import { useEffect, useState, type ReactElement } from 'react'
import { AnimateIcon } from '@animate-ui/react/icons'

type IconTriggerProps = { children: ReactElement, speed?: number, animation?: string }

// Plays the icon inside its link or button while a mouse/pen hovers it, the keyboard focuses it, or briefly after a tap.
// Touch never sets hover, so nothing sticks after a tap; AnimateIcon keeps icons still under reduced motion.
export function IconTrigger({ children, speed = 1.5, animation }: IconTriggerProps) {
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [tap, setTap] = useState(0)
  useEffect(() => {
    if (!tap) return
    const timer = window.setTimeout(() => setTap(0), 600)
    return () => clearTimeout(timer)
  }, [tap])
  return <AnimateIcon asChild animate={hover || focus || tap > 0} speed={speed} animation={animation}
    onPointerEnter={event => setHover(event.pointerType !== 'touch')}
    onPointerLeave={() => setHover(false)}
    onPointerDown={event => { if (event.pointerType === 'touch') setTap(count => count + 1) }}
    onFocus={event => setFocus(event.currentTarget.matches(':focus-visible'))}
    onBlur={() => setFocus(false)}
  >{children}</AnimateIcon>
}
