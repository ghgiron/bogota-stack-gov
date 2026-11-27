"use client";

import { useThemeAccessibility } from "@/components/providers/ThemeAccessibilityProvider";
import React, { useEffect, useState } from "react";

const HERO_PHRASE = "Diseña, Construye, Integra";

const ROTATING_TERMS = [
  "trámites",
  "servicios",
  "credenciales CV",
  "pagos",
  "autenticación",
  "lenguaje claro",
] as const;

const LONGEST_TERM = "credenciales CV";

export const HeroAnimatedTitle: React.FC = () => {
  const { settings } = useThemeAccessibility();
  const [prefersSystemReduced, setPrefersSystemReduced] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Escuchar cambios en la preferencia del sistema (prefers-reduced-motion)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersSystemReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersSystemReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const reduceMotion = settings.reduceMotion || prefersSystemReduced;

  // Si se activa movimiento reducido, mostrar siempre el primer término sin rotación
  useEffect(() => {
    if (reduceMotion) {
      setActiveIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROTATING_TERMS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const currentTerm = reduceMotion ? ROTATING_TERMS[0] : ROTATING_TERMS[activeIndex];
  const words = HERO_PHRASE.split(" ");
  let charOffset = 0;

  return (
    <div className="min-w-0 max-w-full">
      <h1 className="max-w-4xl font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-5xl sm:leading-[1.16] dark:text-[#F9FAFB]">
        <span className="hc-accent text-[#CC0E35] dark:text-[#F43F5E]">Bogotá Stack:</span>{" "}
        {/* Texto completo estable para tecnologías de asistencia */}
        <span className="sr-only">
          {HERO_PHRASE} {ROTATING_TERMS[0]} y servicios digitales
        </span>
        {/* Aparición progresiva suave por carácter, agrupada por palabra para evitar cortes irregulares */}
        <span aria-hidden="true">
          {words.map((word, wordIdx) => {
            const startIdx = charOffset;
            charOffset += word.length + 1;
            return (
              <React.Fragment key={word}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((char, cIdx) => {
                    const idx = startIdx + cIdx;
                    return (
                      <span
                        key={`${word}-${cIdx}`}
                        className={reduceMotion ? undefined : "hero-char-reveal"}
                        style={reduceMotion ? undefined : { animationDelay: `${idx * 20}ms` }}
                      >
                        {char}
                      </span>
                    );
                  })}
                </span>
                {wordIdx < words.length - 1 ? " " : ""}
              </React.Fragment>
            );
          })}
        </span>{" "}
        {/* Término dinámico limpio (sin recuadro ni botón de pausa), en escala display con ancho reservado */}
        <span className="inline-grid max-w-full align-bottom overflow-x-clip pb-1 -mb-1 text-[#CC0E35] dark:text-[#F43F5E]">
          {/* Espaciador invisible con el término más largo para reservar ancho exacto */}
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-nowrap"
          >
            {LONGEST_TERM}
          </span>
          {/* Término activo con transición suave fade + translateY */}
          <span
            key={reduceMotion ? "static" : currentTerm}
            aria-hidden="true"
            className={`hc-accent col-start-1 row-start-1 whitespace-nowrap ${
              reduceMotion ? "" : "hero-word-enter"
            }`}
          >
            {currentTerm}
          </span>
        </span>
      </h1>
    </div>
  );
};
