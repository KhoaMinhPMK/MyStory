/**
 * 🚀 Performance Optimization Hooks for Animations
 * Optimized for MyStory Header Component
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * 🎯 Optimized Scroll Hook
 * Uses RAF for smooth scroll handling with throttling
 */
export function useOptimizedScroll() {
  const scrollY = useMotionValue(0);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  
  useEffect(() => {
    const updateScrollY = () => {
      const currentScrollY = window.scrollY;
      
      // Only update if scroll delta is significant (reduces rerenders)
      if (Math.abs(currentScrollY - lastScrollY.current) > 2) {
        scrollY.set(currentScrollY);
        lastScrollY.current = currentScrollY;
      }
      
      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(updateScrollY);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollY]);

  return scrollY;
}

/**
 * 🎯 Debounced State Hook
 * Prevents rapid state changes that can cause animation jank
 */
export function useDebouncedState<T>(
  initialValue: T,
  delay: number = 150
): [T, (value: T) => void] {
  const [state, setState] = useState(initialValue);
  const timeoutRef = useRef<NodeJS.Timeout>(null);

  const debouncedSetState = useCallback((value: T) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setState(value);
    }, delay);
  }, [delay]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return [state, debouncedSetState];
}

/**
 * 🎯 Smart Motion Value Hook
 * Creates motion values with spring physics optimization
 */
export function useSmartMotionValue(initialValue: number = 0) {
  const value = useMotionValue(initialValue);
  const spring = useSpring(value, {
    stiffness: 300,
    damping: 30,
    mass: 1,
  });
  
  return { value, spring };
}

/**
 * 🎯 Viewport Intersection Hook
 * Only animate when element is visible (performance boost)
 */
export function useViewportIntersection(
  threshold: number = 0.1,
  rootMargin: string = '0px'
) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [ref, setRef] = useState<Element | null>(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(ref);

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, rootMargin]);

  return [setRef, isIntersecting] as const;
}

/**
 * 🎯 Reduced Motion Hook
 * Respects user's motion preferences
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    // Set initial value
    handleChange();

    // Listen for changes
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * 🎯 Lazy Motion Hook
 * Only loads motion components when needed
 */
export function useLazyMotion() {
  const [isMotionLoaded, setIsMotionLoaded] = useState(false);

  useEffect(() => {
    // Lazy load motion components after initial render
    const timer = setTimeout(() => {
      setIsMotionLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return isMotionLoaded;
}

/**
 * 🎯 Smart Transform Hook
 * Creates optimized transform values with caching
 */
export function useSmartTransform(
  input: number[],
  output: number[],
  scrollY: any
) {
  const transform = useTransform(scrollY, input, output);
  const cachedValue = useRef(output[0]);
  const [value, setValue] = useState(output[0]);

  useEffect(() => {
    const unsubscribe = transform.onChange((latest) => {
      // Only update if change is significant (reduces rerenders)
      if (Math.abs(latest - cachedValue.current) > 0.01) {
        setValue(latest);
        cachedValue.current = latest;
      }
    });

    return unsubscribe;
  }, [transform]);

  return value;
}

/**
 * 🎯 Animation Frame Hook
 * Uses requestAnimationFrame for smooth animations
 */
export function useAnimationFrame(callback: () => void, deps: any[] = []) {
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);
  
  const animate = useCallback((time: number) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current;
      
      // Only execute if enough time has passed (60fps throttling)
      if (deltaTime >= 16.67) {
        callback();
        previousTimeRef.current = time;
      }
    } else {
      previousTimeRef.current = time;
    }
    
    requestRef.current = requestAnimationFrame(animate);
  }, deps);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [animate]);
}

/**
 * 🎯 Memory Optimization Hook
 * Cleans up unused motion values and event listeners
 */
export function useMemoryOptimization() {
  const motionValuesRef = useRef<Set<any>>(new Set());
  const eventListenersRef = useRef<Set<() => void>>(new Set());

  const registerMotionValue = useCallback((motionValue: any) => {
    motionValuesRef.current.add(motionValue);
  }, []);

  const registerEventListener = useCallback((cleanup: () => void) => {
    eventListenersRef.current.add(cleanup);
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup motion values
      motionValuesRef.current.forEach((motionValue) => {
        if (motionValue.destroy) {
          motionValue.destroy();
        }
      });

      // Cleanup event listeners
      eventListenersRef.current.forEach((cleanup) => {
        cleanup();
      });

      // Clear sets
      motionValuesRef.current.clear();
      eventListenersRef.current.clear();
    };
  }, []);

  return { registerMotionValue, registerEventListener };
}

/**
 * 🎯 Performance Monitor Hook
 * Monitors frame rate and adjusts animations accordingly
 */
export function usePerformanceMonitor() {
  const [fps, setFps] = useState(60);
  const [isLowPerf, setIsLowPerf] = useState(false);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    const monitor = () => {
      frameCount.current++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime.current >= 1000) {
        const currentFps = Math.round(
          (frameCount.current * 1000) / (currentTime - lastTime.current)
        );
        
        setFps(currentFps);
        setIsLowPerf(currentFps < 45); // Consider low perf if under 45fps
        
        frameCount.current = 0;
        lastTime.current = currentTime;
      }
      
      requestAnimationFrame(monitor);
    };

    requestAnimationFrame(monitor);
  }, []);

  return { fps, isLowPerf };
}

/**
 * 🎯 GPU Acceleration Hook
 * Ensures elements use GPU acceleration
 */
export function useGPUAcceleration(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (ref.current) {
      // Force GPU acceleration
      ref.current.style.willChange = 'transform, opacity';
      ref.current.style.transform = 'translateZ(0)';
      ref.current.style.backfaceVisibility = 'hidden';
      ref.current.style.perspective = '1000px';
      
      return () => {
        if (ref.current) {
          ref.current.style.willChange = 'auto';
          ref.current.style.transform = '';
          ref.current.style.backfaceVisibility = '';
          ref.current.style.perspective = '';
        }
      };
    }
  }, [ref]);
}

/**
 * 🚀 All-in-One Performance Hook
 * Combines all optimizations for header component
 */
export function useHeaderPerformance() {
  const scrollY = useOptimizedScroll();
  const reduceMotion = useReducedMotion();
  const { fps, isLowPerf } = usePerformanceMonitor();
  const { registerMotionValue, registerEventListener } = useMemoryOptimization();
  
  return {
    scrollY,
    reduceMotion: reduceMotion || isLowPerf, // Auto-reduce motion on low perf
    fps,
    isLowPerf,
    registerMotionValue,
    registerEventListener
  };
}