/**
 * 🎨 Animation Configuration for MyStory Header
 * Professional animation configs using Framer Motion
 * Based on modern design principles and performance best practices
 */

import { Variants, Transition } from 'framer-motion';

// ===== SPRING PHYSICS CONFIGURATIONS =====
export const springConfigs = {
  default: {
    type: "spring" as const,
    stiffness: 400,
    damping: 30,
    mass: 1
  },
  gentle: {
    type: "spring" as const,
    stiffness: 300,
    damping: 35,
    mass: 1
  },
  bouncy: {
    type: "spring" as const,
    stiffness: 500,
    damping: 25,
    mass: 0.8
  },
  smooth: {
    type: "spring" as const,
    stiffness: 200,
    damping: 40,
    mass: 1.2
  }
};

// ===== CUSTOM EASING CURVES =====
export const easingCurves = {
  smooth: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
  snappy: [0.4, 0, 0.2, 1] as [number, number, number, number],
  gentle: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  bounce: [0.68, -0.55, 0.265, 1.55] as [number, number, number, number]
};

// ===== NAVBAR CONTAINER ANIMATIONS =====
export const navbarVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    backdropFilter: "blur(0px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    backdropFilter: "blur(12px)",
    transition: {
      duration: 0.6,
      ease: easingCurves.smooth,
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// ===== LOGO ANIMATIONS =====
export const logoVariants: Variants = {
  initial: {
    scale: 1,
    rotate: 0
  },
  hover: {
    scale: 1.05,
    rotate: 1,
    transition: springConfigs.gentle
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
      ease: "easeInOut"
    }
  }
};

// ===== NAVIGATION ITEMS ANIMATIONS =====
export const navItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easingCurves.gentle
    }
  },
  hover: {
    y: -2,
    scale: 1.02,
    transition: springConfigs.gentle
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1
    }
  }
};

// ===== SEARCH BAR ANIMATIONS =====
export const searchBarVariants: Variants = {
  initial: {
    scale: 1,
    boxShadow: "0 0 0 0 rgba(168, 177, 252, 0)"
  },
  focus: {
    scale: 1.02,
    boxShadow: "0 8px 32px 0 rgba(168, 177, 252, 0.2)",
    transition: {
      duration: 0.3,
      ease: easingCurves.smooth
    }
  },
  blur: {
    scale: 1,
    boxShadow: "0 0 0 0 rgba(168, 177, 252, 0)",
    transition: {
      duration: 0.3,
      ease: easingCurves.smooth
    }
  },
  compact: {
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: easingCurves.smooth
    }
  }
};

// ===== SEARCH RESPONSIVE ANIMATIONS =====
export const searchResponsiveConfig = {
  // Smooth width transition on scroll
  widthTransition: {
    type: "spring" as const,
    stiffness: 200,
    damping: 25,
    mass: 1.2
  },
  
  // Opacity transition for search elements
  opacityTransition: {
    duration: 0.4,
    ease: easingCurves.smooth
  },
  
  // Scale transition for icons
  scaleTransition: {
    type: "spring" as const,
    stiffness: 300,
    damping: 20
  }
};

// ===== BUTTON ANIMATIONS =====
export const buttonVariants: Variants = {
  initial: {
    scale: 1,
    boxShadow: "0 4px 12px rgba(214, 192, 254, 0.3)"
  },
  hover: {
    scale: 1.05,
    boxShadow: "0 8px 24px rgba(243, 201, 249, 0.4)",
    transition: springConfigs.gentle
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
      ease: "easeInOut"
    }
  }
};

// ===== MOBILE MENU ANIMATIONS =====
export const mobileMenuVariants: Variants = {
  closed: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: easingCurves.snappy,
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  },
  open: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: easingCurves.smooth,
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

export const mobileMenuItemVariants: Variants = {
  closed: {
    y: 30,
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.2,
      ease: easingCurves.snappy
    }
  },
  open: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: easingCurves.gentle
    }
  }
};

// ===== HAMBURGER BUTTON ANIMATIONS =====
export const hamburgerVariants = {
  line1: {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 6 }
  },
  line2: {
    closed: { opacity: 1 },
    open: { opacity: 0 }
  },
  line3: {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -6 }
  }
};

// ===== UNDERLINE ANIMATION FOR NAV ITEMS =====
export const underlineVariants: Variants = {
  initial: {
    width: 0,
    opacity: 0
  },
  hover: {
    width: "100%",
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: easingCurves.smooth
    }
  }
};

// ===== GLOW EFFECT ANIMATIONS =====
export const glowVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8,
    background: "linear-gradient(45deg, rgba(168, 221, 253, 0.1), rgba(214, 192, 254, 0.1))"
  },
  hover: {
    opacity: 1,
    scale: 1,
    background: "linear-gradient(45deg, rgba(168, 221, 253, 0.2), rgba(214, 192, 254, 0.2))",
    transition: {
      duration: 0.2,
      ease: "easeInOut"
    }
  }
};

// ===== STAGGER CONTAINER ANIMATIONS =====
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// ===== LOADING SPINNER ANIMATION =====
export const spinnerVariants: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// ===== SCROLL-BASED ANIMATIONS =====
export const scrollBasedTransition = (scrollProgress: number): Transition => ({
  duration: 0.5,
  ease: easingCurves.smooth,
  delay: scrollProgress * 0.1
});

// ===== PERFORMANCE OPTIMIZATION CONFIGS =====
export const performanceConfig = {
  // GPU-accelerated properties
  gpuAccelerated: {
    transform: true,
    opacity: true,
    filter: true
  },
  
  // Layout properties to avoid (causes reflow)
  avoidProperties: ['width', 'height', 'top', 'left', 'right', 'bottom'],
  
  // Preferred alternatives
  preferredAlternatives: {
    width: 'scaleX',
    height: 'scaleY',
    position: 'translate'
  }
};

// ===== ACCESSIBILITY PRESETS =====
export const a11yPresets = {
  // Respect user's motion preferences
  respectMotionPreference: {
    initial: false,
    animate: false,
    transition: { duration: 0 }
  },
  
  // Reduced motion alternative
  reducedMotion: {
    transition: { duration: 0.1 }
  }
};

// ===== UTILITY FUNCTIONS =====
export const getRandomDelay = (min: number = 0, max: number = 0.3): number => {
  return Math.random() * (max - min) + min;
};

export const createStaggerDelay = (index: number, baseDelay: number = 0.1): number => {
  return index * baseDelay;
};

export const isReducedMotion = (): boolean => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
};

/**
 * 🎯 Animation Best Practices Applied:
 * 
 * 1. ✅ GPU Acceleration - Using transform, opacity, filter
 * 2. ✅ Spring Physics - Natural, bouncy animations
 * 3. ✅ Stagger Effects - Elements animate in sequence
 * 4. ✅ Custom Easing - Smooth, professional curves
 * 5. ✅ Performance First - Avoid layout-triggering properties
 * 6. ✅ Accessibility Ready - Respect motion preferences
 * 7. ✅ Mobile Optimized - Smooth on all devices
 * 8. ✅ Consistent Timing - Unified animation system
 */