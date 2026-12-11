"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Camera,
  Check,
  Heart,
  Home,
  Lock,
  MapPin,
  Menu,
  Palette,
  X,
} from "lucide-react";
import { EVENT_CONFIG } from "@/lib/event-config";
import { DESIGN_THEMES, useDesignTheme } from "@/components/DesignThemeProvider";

const NAV_ITEMS = [
  { href: "/#invitation", label: "Invitation", icon: Home },
  { href: "/#schedule", label: "Schedule", icon: Calendar },
  { href: "/#venue", label: "Venue", icon: MapPin },
  { href: "/#gallery", label: "Gallery", icon: Camera },
  { href: "/#blessings", label: "Blessings", icon: Heart },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);
  const { theme, themeOption, setTheme } = useDesignTheme();

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(e.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/90 backdrop-blur-xl border-b border-[#D4AF37]/50 shadow-[0_8px_28px_-12px_var(--theme-glow)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="group flex items-center gap-3 theme-primary-text hover:opacity-95 transition-opacity shrink-0"
        >
          <span
            style={{ backgroundColor: "var(--maroon)" }}
            className="w-9 h-9 rounded-full text-[#F7DC6F] flex items-center justify-center border border-[#D4AF37] shadow-sm text-sm font-devanagari transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6"
          >
            ॐ
          </span>
          <div className="leading-tight">
            <p className="font-heading font-semibold text-base sm:text-lg tracking-tight">
              {EVENT_CONFIG.title}
            </p>
            <p className="text-[11px] opacity-75 hidden sm:block">
              {EVENT_CONFIG.familyName}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-[#2C1810]/85 hover:text-[var(--maroon)] hover:bg-[#E67E22]/10 transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5 text-[#E67E22] transition-transform duration-200 group-hover:scale-110" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Design Switcher + Host Admin + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Design Switcher Dropdown */}
          <div ref={themeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-label="Switch invitation design theme"
              aria-expanded={themeMenuOpen}
              className="btn-shine inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-semibold bg-[#FAF4E4] text-[var(--maroon)] border border-[#D4AF37]/80 hover:border-[var(--saffron)] shadow-2xs"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--saffron)]" />
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/80 shadow-2xs"
                style={{ backgroundColor: themeOption.swatch }}
              />
              <span className="hidden sm:inline">Design:</span>
              <span>{themeOption.shortLabel}</span>
            </button>

            {themeMenuOpen && (
              <div className="animate-modal-pop absolute right-0 mt-2 w-60 rounded-2xl bg-[#FFFDF7] border border-[#D4AF37]/75 shadow-xl p-2 z-50">
                <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#2C1810]/55">
                  Switch Invitation Design
                </p>
                <div className="space-y-1">
                  {DESIGN_THEMES.map((option) => {
                    const active = theme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setTheme(option.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          active
                            ? "bg-[#FAF4E4] text-[var(--maroon)] border border-[#D4AF37]/60"
                            : "text-[#2C1810]/85 hover:bg-[#FAF4E4]/65"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex -space-x-1">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                              style={{ backgroundColor: option.swatch }}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                              style={{ backgroundColor: option.accentSwatch }}
                            />
                          </span>
                          <span>{option.name}</span>
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-[var(--maroon)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/admin"
            style={{ backgroundColor: "var(--maroon)" }}
            className="btn-shine hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#FFFDF7] border border-[#D4AF37]/80 shadow-xs"
          >
            <Lock className="w-3.5 h-3.5 text-[#F7DC6F]" />
            Host Admin
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg theme-primary-text border border-[#D4AF37]/45 hover:bg-[#E67E22]/10 transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="lg:hidden border-t border-[#D4AF37]/30 bg-[#FFFDF7]/98 backdrop-blur-lg px-4 py-3 space-y-1 shadow-lg animate-modal-pop">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#2C1810] hover:bg-[#E67E22]/10 hover:text-[var(--maroon)] transition-colors"
              >
                <Icon className="w-4 h-4 text-[#E67E22]" />
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold theme-primary-text bg-[#FAF4E4] border border-[#D4AF37]/50"
          >
            <Lock className="w-4 h-4" />
            Host Admin (/admin)
          </Link>
        </div>
      )}
    </header>
  );
}
