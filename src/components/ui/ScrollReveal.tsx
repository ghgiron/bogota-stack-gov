"use client";

import { useThemeAccessibility } from "@/components/providers/ThemeAccessibilityProvider";
import type React from "react";
import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const { settings } = useThemeAccessibility();
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return settings.reduceMotion || systemReduced;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setIsVisible(true);
      setArmed(false);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    // Si ya está dentro del viewport al cargar, no ocultarlo innecesariamente
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const hiddenState = armed && !isVisible && !reduceMotion;

  return (
    <div
      ref={ref}
      style={
        reduceMotion
          ? undefined
          : {
              transitionDelay: delayMs ? `${delayMs}ms` : undefined,
            }
      }
      className={`scroll-reveal min-w-0 max-w-full ${
        hiddenState ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
};
