import { gsap, prefersReducedMotion, defaultEase } from './gsapConfig'

export function revealOnScroll(targets, triggerEl, options = {}) {
  if (prefersReducedMotion() || !targets) return

  return gsap.from(targets, {
    y: options.y ?? 32,
    opacity: 0,
    duration: options.duration ?? 0.75,
    stagger: options.stagger ?? 0.1,
    ease: defaultEase,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: triggerEl,
      start: options.start ?? 'top 84%',
      once: true,
    },
  })
}
