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

    const watch = (root: ParentNode) => {
      for (const element of root.querySelectorAll("[data-reveal]:not([data-state])")) {
        if (element.getBoundingClientRect().top < innerHeight) continue;
        element.setAttribute("data-state", "hidden");
        observer.observe(element);
      }
    };
    watch(document);

    // Los servicios llegan de la base un instante después que el resto.
    const additions = new MutationObserver((records) => {
      const added = records.some(({ addedNodes }) =>
        [...addedNodes].some((node) => node instanceof Element),
      );
      if (added) watch(document);
    });
    additions.observe(document.body, { childList: true, subtree: true });

    return () => {
      additions.disconnect();
      observer.disconnect();
      for (const element of document.querySelectorAll("[data-state]")) {
        element.removeAttribute("data-state");
      }
    };
  }, []);

  return null;
}
