import { gsap, prefersReducedMotion, defaultEase } from './gsapConfig'

export function animateHeroEntrance(textEl, visualEl) {
  if (prefersReducedMotion()) return

  if (textEl && textEl.children) {
    gsap.from(textEl.children, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: defaultEase,
    })
  }

  if (visualEl) {
    gsap.from(visualEl, {
      opacity: 0,
      scale: 0.94,
      duration: 1,
      delay: 0.2,
      ease: defaultEase,
    })
  }
}

export function animateFloatingElements(selector = '.gift-float') {
  if (prefersReducedMotion()) return

  gsap.utils.toArray(selector).forEach((el, index) => {
    gsap.to(el, {
      y: index % 2 === 0 ? -12 : -9,
      duration: 2.5 + index * 0.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: index * 0.28,
    })
  })
}
