export const motionTokens = {
  duration: {
    micro: 0.18,
    standard: 0.3,
    entrance: 0.5,
  },
  distance: {
    enter: 16,
    hover: 2,
  },
  opacity: {
    start: 0.92,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1],
  },
  stagger: 0.08,
  maxStaggeredItems: 8,
  spring: {
    type: "spring",
    stiffness: 260,
    damping: 28,
    mass: 0.8,
  },
} as const;

export const fadeUpVariants = {
  hidden: {
    opacity: motionTokens.opacity.start,
    y: motionTokens.distance.enter,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.entrance,
      ease: motionTokens.easing.standard,
    },
  },
};

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.stagger,
    },
  },
};

export const staggerItemVariants = {
  hidden: {
    opacity: motionTokens.opacity.start,
    y: motionTokens.distance.enter,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.standard,
      ease: motionTokens.easing.standard,
      delay: Math.min(index, motionTokens.maxStaggeredItems - 1) * motionTokens.stagger,
    },
  }),
};

export const heroStaggerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: motionTokens.duration.micro,
      staggerChildren: motionTokens.stagger,
    },
  },
};
