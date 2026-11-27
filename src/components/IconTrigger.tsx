import { useState, type ReactElement } from 'react'
import { AnimateIcon } from '@animate-ui/react/icons'

type IconTriggerProps = { children: ReactElement, speed?: number, animation?: string }

// Plays the icon inside its link or button while a mouse/pen hovers it or the keyboard focuses it.
// Touch never sets hover, so nothing sticks after a tap; AnimateIcon keeps icons still under reduced motion.
export function IconTrigger({ children, speed = 1.5, animation }: IconTriggerProps) {
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  return <AnimateIcon asChild animate={hover || focus} speed={speed} animation={animation}
    onPointerEnter={event => setHover(event.pointerType !== 'touch')}
    onPointerLeave={() => setHover(false)}
    onFocus={event => setFocus(event.currentTarget.matches(':focus-visible'))}
    onBlur={() => setFocus(false)}
  >{children}</AnimateIcon>
}
