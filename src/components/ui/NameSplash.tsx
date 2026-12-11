import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'

type NameSplashProps = {
  name: string
  descriptor: string
  onComplete: () => void
}

export function NameSplash({ name, descriptor, onComplete }: NameSplashProps) {
  const prefersReducedMotion = useReducedMotion()
  const [filled, setFilled] = useState(false)
  const [leaving, setLeaving] = useState(false)

  const complete = () => setLeaving(true)

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete()
      return
    }

    const fillTimer = window.setTimeout(() => setFilled(true), 650)
    const exitTimer = window.setTimeout(complete, 1550)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') complete()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(fillTimer)
      window.clearTimeout(exitTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onComplete, prefersReducedMotion])

  useEffect(() => {
    if (!leaving) return

    const timer = window.setTimeout(onComplete, 650)

    return () => window.clearTimeout(timer)
  }, [leaving, onComplete])

  if (prefersReducedMotion) return null

  return (
    <m.div
      className="name-splash"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={leaving ? { clipPath: 'circle(0% at 50% 50%)' } : { clipPath: 'circle(150% at 50% 50%)' }}
      transition={leaving ? { duration: 0.65, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
    >
      <div className="name-splash-content">
        <h1 className="name-splash-title" aria-label={`${name} ${descriptor}`}>
          <span className="name-splash-line"><m.span className={filled ? 'is-filled' : ''} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>{name}</m.span></span>
          <span className="name-splash-line"><m.span className={filled ? 'is-filled' : ''} initial={{ y: '-105%' }} animate={{ y: 0 }} transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>{descriptor}</m.span></span>
        </h1>
      </div>
    </m.div>
  )
}
