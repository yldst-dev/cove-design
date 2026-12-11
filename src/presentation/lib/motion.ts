import type { Transition, Variants } from "motion/react"

export const pillSpring: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 34,
  mass: 0.85,
}

export const panelEase: Transition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1],
}

export const sheetEase: Transition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1],
}

export const chartBarSpring: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
}

export const staggerList: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: panelEase,
  },
}
