import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'

export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  const containerRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })

    if (prefersReducedMotion() || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0.92, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [pathname])

  return (
    <div ref={containerRef} className="min-h-screen">
      {children}
    </div>
  )
}
