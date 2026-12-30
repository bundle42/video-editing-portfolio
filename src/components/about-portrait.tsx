"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const frames = [
  "/images/man_left60.png",
  "/images/man_left30.png",
  "/images/man_front.png",
  "/images/man_right30.png",
  "/images/man_right60.png",
];

export function AboutPortrait() {
  const [frame, setFrame] = useState(2);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastMouseX: number | null = null;

    function updateDirection() {
      const portrait = portraitRef.current;
      if (!portrait || lastMouseX === null) return;
      const bounds = portrait.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const angle = Math.atan2(lastMouseX - centerX, bounds.width * 1.2) * (180 / Math.PI);
      setFrame(angle < -45 ? 0 : angle < -15 ? 1 : angle <= 15 ? 2 : angle <= 45 ? 3 : 4);
    }

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      lastMouseX = event.clientX;
      updateDirection();
    }

    function reset() {
      lastMouseX = null;
      setFrame(2);
    }

    function handlePointerOut(event: PointerEvent) {
      if (!event.relatedTarget) reset();
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", updateDirection, { passive: true });
    window.addEventListener("resize", updateDirection);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", updateDirection);
      window.removeEventListener("resize", updateDirection);
    };
  }, []);

  return (
    <div ref={portraitRef} className="about-portrait" role="img" aria-label="자기소개 인물 이미지">
      {frames.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={895}
          height={1152}
          sizes="(max-width: 600px) 38vw, 280px"
          loading="eager"
          className={index === frame ? "is-visible" : undefined}
        />
      ))}
    </div>
  );
}
