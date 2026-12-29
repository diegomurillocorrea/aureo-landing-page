"use client";

import { useLayoutEffect } from "react";

/**
 * Anima al entrar en pantalla todo lo que tenga `data-reveal`.
 * Solo esconde lo que está más abajo: sin JavaScript, todo se ve igual.
 */
export function ScrollReveal() {
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-state", "shown");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const elements = document.querySelectorAll("[data-reveal]");
    for (const element of elements) {
      if (element.getBoundingClientRect().top < innerHeight) continue;
      element.setAttribute("data-state", "hidden");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) element.removeAttribute("data-state");
    };
  }, []);

  return null;
}
