"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="btn-shine group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF7]/12 hover:bg-[#FFFDF7]/22 text-[#F7DC6F] border border-[#D4AF37]/70 text-xs font-semibold tracking-wide transition-all shadow-sm"
    >
      <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      Back to Top
    </button>
  );
}
