/**
 * ZehnUp — framer-motion presets for the UI (owner: animator).
 * Each preset is a plain props bundle you can spread on a motion component:
 *   <motion.main {...pageTransition}>      <motion.aside {...panelSlide}>
 *   <motion.ul {...listStagger.container}> + <motion.li {...listStagger.item}>
 *   <motion.div {...cardHover}>            <motion.div {...toastIn}> (inside <AnimatePresence>)
 *   <motion.div key={doneCount} {...successPulse}>   <motion.div key={warnCount} {...shake}>
 * `successPulse.animate` / `shake.animate` can also be passed to `controls.start(...)`.
 * Reduced motion: wrap the app in <MotionConfig reducedMotion="user"> — framer then drops the
 * transform parts (x / y / scale) and keeps the opacity fades.
 */
import type { MotionProps, Transition } from 'framer-motion'

/** Smooth "ease-out-quint"-like curve used across the app. */
export const easeOut = [0.22, 1, 0.36, 1] as const
const springSoft: Transition = { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: easeOut } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } },
} satisfies MotionProps

/** Side panel / drawer entering from the right. Use panelSlideFrom('left' | 'bottom' | 'top') for others. */
export function panelSlideFrom(side: 'right' | 'left' | 'bottom' | 'top' = 'right', distance = 28) {
  const horizontal = side === 'left' || side === 'right'
  const d = side === 'left' || side === 'top' ? -distance : distance
  const off = horizontal ? { x: d } : { y: d }
  const on = horizontal ? { x: 0 } : { y: 0 }
  return {
    initial: { opacity: 0, ...off },
    animate: { opacity: 1, ...on, transition: springSoft },
    exit: { opacity: 0, ...off, transition: { duration: 0.18, ease: 'easeIn' } },
  } satisfies MotionProps
}
export const panelSlide = panelSlideFrom('right')

/** Staggered list: container orchestrates, items fade/slide up one after another. */
export const listStagger = {
  container: {
    initial: 'hidden',
    animate: 'show',
    exit: 'hidden',
    variants: {
      hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
      show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
    },
  },
  item: {
    variants: {
      hidden: { opacity: 0, y: 8 },
      show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: easeOut } },
    },
  },
} satisfies Record<'container' | 'item', MotionProps>

/** Interactive card: small lift on hover, gentle press. (Put the shadow change in CSS :hover.) */
export const cardHover = {
  whileHover: { y: -3, transition: { type: 'spring', stiffness: 400, damping: 26 } },
  whileTap: { scale: 0.985, y: -1 },
  transition: { type: 'spring', stiffness: 400, damping: 30 },
} satisfies MotionProps

/** Toast / notification: drops in from above with a soft spring; use inside <AnimatePresence>. */
export const toastIn = {
  initial: { opacity: 0, y: -14, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 520, damping: 32 } },
  exit: { opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.18, ease: 'easeIn' } },
} satisfies MotionProps

/** Success: one soft pulse with a green halo (re-key the element to replay). */
export const successPulse = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.06, 1],
    boxShadow: ['0 0 0 0 rgba(47,138,76,0.45)', '0 0 0 10px rgba(47,138,76,0)', '0 0 0 0 rgba(47,138,76,0)'],
    transition: { duration: 0.55, ease: 'easeOut' },
  },
} satisfies MotionProps

/** Warning: short horizontal shake (re-key the element or controls.start(shake.animate) to replay). */
export const shake = {
  animate: { x: [0, -7, 7, -5, 5, -2, 2, 0], transition: { duration: 0.42, ease: 'easeInOut' } },
} satisfies MotionProps
