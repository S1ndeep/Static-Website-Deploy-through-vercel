import type { Transition } from "framer-motion";

// Animation configuration constants for Framer Motion
export const easeCustom = [0.16, 1, 0.3, 1] as const;

export const transitionSmooth: Transition = {
  duration: 0.7,
  ease: [0.16, 1, 0.3, 1],
};

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: transitionSmooth,
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 } as Transition,
};

export const slideInLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition: transitionSmooth,
};

export const slideInRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition: transitionSmooth,
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } as Transition,
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } as Transition,
};

// Viewport settings for Framer Motion
export const viewportOnce = { once: true, margin: "-100px" as const };
export const viewportOnceSmall = { once: true, margin: "-50px" as const };
