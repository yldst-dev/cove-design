# Cove Design Guide: Motion & Loading Sheet

## 1. Motion Primitives (`src/presentation/lib/motion.ts`)

```ts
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
```

## 2. Choreography Rules
- **Root Wrapper:** Always wrap the app root with `<MotionConfig reducedMotion="user">`.
- **Shared Pill Transitions:** Use `LayoutGroup` + `motion.span layoutId="..."` with `pillSpring` for segmented tabs, theme switchers, billing toggles, and filter bars.
- **Panel Transitions:** Use `AnimatePresence mode="wait" initial={false}` with subtle `y: 10 -> 0` and `panelEase` (`0.22s`).
- **Hover Discipline:** Never animate hover scale or vertical lift; use crisp `transition-colors duration-200` on surface and border tokens only.
- **Feathered Skeleton Shimmer:** Use CSS `.skeleton-shimmer` linear-gradient sweep (`1.45s ease-in-out infinite`) rather than clipped sliding child elements so there is never a hard seam or `overflow-hidden` audit hit.
- **Active Loading Feedback:** Pair `.skeleton-shimmer` placeholders with a rotating `LoaderCircleIcon` (`animate-spin`) during active async fetches.
