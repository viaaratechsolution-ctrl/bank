import React, { useEffect, useRef, useState } from 'react';
import { useMotionProfile } from '../utils/motion';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: 'section' | 'card';
  className?: string;
}

export const Reveal: React.FC<RevealProps> = React.memo(
  ({ children, delayMs = 0, variant = 'section', className = '' }) => {
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(prefersReducedMotion);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
        setVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [prefersReducedMotion]);

    const baseClass = variant === 'card' ? 'reveal-card' : 'reveal-item';
    const effectiveDelay = isLiteMode || prefersReducedMotion ? 0 : delayMs;

    return (
      <div
        ref={ref}
        data-visible={visible ? 'true' : 'false'}
        style={effectiveDelay > 0 ? { transitionDelay: `${effectiveDelay}ms` } : undefined}
        className={`${baseClass} ${className}`}
      >
        {children}
      </div>
    );
  }
);
