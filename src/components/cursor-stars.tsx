"use client";

import { useEffect, useRef } from "react";

export function CursorStars() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = layer.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastX = -100;
    let lastY = -100;
    let lastTime = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      const now = performance.now();
      if (
        now - lastTime < 35 ||
        Math.hypot(event.clientX - lastX, event.clientY - lastY) < 12
      )
        return;
      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = now;

      const star = document.createElement("span");
      star.className = "cursor-star";
      star.textContent = Math.random() > 0.35 ? "★" : "☆";
      star.style.left = `${event.clientX}px`;
      star.style.top = `${event.clientY}px`;
      star.style.setProperty("--star-size", `${8 + Math.random() * 12}px`);
      star.style.setProperty("--star-drift", `${Math.random() * 24 - 12}px`);
      star.addEventListener("animationend", () => star.remove(), {
        once: true,
      });
      host.appendChild(star);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      host.replaceChildren();
    };
  }, []);

  return <div ref={layer} className="cursor-stars" aria-hidden="true" />;
}
