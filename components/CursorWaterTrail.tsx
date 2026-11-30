"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

type Ripple = {
  id: number;
  left: number;
  top: number;
};

const MAX_RIPPLES = 8;
const RIPPLE_INTERVAL = 75;

export default function CursorWaterTrail() {
  const { isDarkMode } = useTheme();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);
  const lastRippleTime = useRef(Number.NEGATIVE_INFINITY);

  useEffect(() => {
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        event.timeStamp - lastRippleTime.current < RIPPLE_INTERVAL
      ) {
        return;
      }

      lastRippleTime.current = event.timeStamp;
      setRipples((current) => [
        ...current.slice(-(MAX_RIPPLES - 1)),
        {
          id: nextId.current++,
          left: event.clientX - 8,
          top: event.clientY - 8,
        },
      ]);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  const removeRipple = (id: number) => {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  };

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ opacity: 0.6, scale: 0 }}
          animate={{ opacity: 0, scale: 4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          onAnimationComplete={() => removeRipple(ripple.id)}
          className="absolute h-4 w-4 rounded-full border"
          style={{
            left: ripple.left,
            top: ripple.top,
            borderColor: isDarkMode
              ? "rgba(147, 197, 253, 0.38)"
              : "rgba(255, 255, 255, 0.55)",
          }}
        />
      ))}
    </div>
  );
}
