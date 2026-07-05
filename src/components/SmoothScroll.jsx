import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/**
 * SmoothScroll Component
 * Integrates Lenis for ultra-smooth, premium scrolling across the entire application.
 * Utilizes requestAnimationFrame and a custom lerp factor for fluid motion.
 */
const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    // 1. Initialize Lenis with premium defaults and requested lerp factor
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: true, // Enable for fluid touch experience on mobile/trackpads
      touchMultiplier: 1.5,
      infinite: false,
      lerp: 0.08, // Custom lerp factor as requested (0.08)
    });

    lenisRef.current = lenis;

    // 2. Setup the requestAnimationFrame loop to sync Lenis with the browser refresh rate
    function raf(time) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    // 3. Optional enhancement: Support smooth scroll for anchor links
    // This ensures that clicking #links uses Lenis's smooth transiton instead of native jump
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href.startsWith('#') && href.length > 1) {
          e.preventDefault();
          const targetElement = document.querySelector(href);
          if (targetElement) {
            lenis.scrollTo(targetElement);
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // 4. Cleanup on unmount
    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
