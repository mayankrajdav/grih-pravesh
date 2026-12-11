"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const PETALS = [
  { left: "6%", delay: "0s", duration: "13s", size: 12, color: "#E67E22" },
  { left: "18%", delay: "3.5s", duration: "16s", size: 9, color: "#D4AF37" },
  { left: "34%", delay: "1.8s", duration: "14s", size: 11, color: "#F39C12" },
  { left: "58%", delay: "4.2s", duration: "17s", size: 10, color: "#D4AF37" },
  { left: "76%", delay: "2.1s", duration: "15s", size: 12, color: "#E67E22" },
  { left: "91%", delay: "5.5s", duration: "13.5s", size: 9, color: "#F39C12" },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size * 1.3,
            background: `radial-gradient(circle at 30% 30%, #F9E79F, ${petal.color})`,
          }}
          className="animate-petal absolute -top-6 rounded-full opacity-0 blur-[0.2px]"
        />
      ))}
    </div>
  );
}
