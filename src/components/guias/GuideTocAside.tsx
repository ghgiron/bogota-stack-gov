"use client";

import type React from "react";
import { useEffect, useRef } from "react";

export interface TocItem {
  id: string;
  label: string;
}

interface GuideTocAsideProps {
  items: TocItem[];
  title?: string;
}

export const GuideTocAside: React.FC<GuideTocAsideProps> = ({
  items,
  title = "En esta página",
}) => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || items.length === 0) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
    const supportsNativeScrollSpy =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("scroll-target-group: auto");

    if (supportsNativeScrollSpy) {
      const syncAriaCurrent = () => {
        const currentLink = nav.querySelector("a:target-current");
        for (const link of links) {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        }
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
      return () => {
        document.removeEventListener("scrollend", syncAriaCurrent);
      };
    }

    // Fallback con IntersectionObserver cuando scroll-target-group no está disponible
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const setActive = (activeId: string) => {
      for (const link of links) {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("target-current", isActive);
        link.setAttribute("aria-current", isActive ? "true" : "false");
      }
    };

    // Marcar la primera sección inicialmente
    setActive(sections[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label="Índice de secciones de la página"
      className="hidden xl:block xl:w-52 xl:shrink-0 xl:sticky xl:top-28 xl:self-start"
    >
      <p className="mb-3 font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
        {title}
      </p>
      <nav ref={navRef} aria-label={title} className="toc-scrollspy flex flex-col">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="border-l-2 border-[#E5E7EB] py-1.5 pl-3 text-xs leading-snug text-gray-600 transition-colors hover:text-[#1E1E1E] dark:border-gray-800 dark:text-gray-400 dark:hover:text-gray-50"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
};
