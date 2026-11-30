const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Défilement animé (courbe douce, durée selon la distance) ; saut direct si « réduire les animations » est activé. */
export const smoothScrollTo = (to: number) =>
  new Promise<void>((resolve) => {
    const from = window.scrollY
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : Math.min(1100, 450 + Math.abs(to - from) * 0.35)
    const t0 = performance.now()
    const step = (now: number) => {
      const t = dur ? Math.min(1, (now - t0) / dur) : 1
      window.scrollTo(0, from + (to - from) * ease(t))
      if (t < 1) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  })
