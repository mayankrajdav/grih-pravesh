"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Camera, Clock, Heart, Sparkles, UtensilsCrossed } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/event-config";
import {
  CornerFiligree,
  HeroArchCrownTrim,
  HeroMandalaWatermark,
  SacredEmblemMotif,
} from "@/components/FestiveDecor";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: "upcoming" | "today" | "celebrated";
}

function computeCountdown(targetIso: string): CountdownState {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= -1000 * 60 * 60 * 14) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: "celebrated" };
  }
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: "today" };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, status: "upcoming" };
}

export function HeroInvitation() {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setCountdown(computeCountdown(EVENT_CONFIG.isoStartDate));
    }, 0);
    const intervalId = setInterval(() => {
      setCountdown(computeCountdown(EVENT_CONFIG.isoStartDate));
    }, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, []);

  const mealSummary =
    "mealSummary" in EVENT_CONFIG &&
    typeof (EVENT_CONFIG as { mealSummary?: string }).mealSummary === "string"
      ? (EVENT_CONFIG as { mealSummary?: string }).mealSummary
      : null;

  return (
    <section
      id="invitation"
      className="relative z-10 pt-5 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="festive-frame animate-frame-aura rounded-3xl bg-[#FFFDF7] overflow-hidden">
          {/* Ornate Royal Arch Crown Header */}
          <div className="theme-primary-bg relative px-5 pt-8 pb-4 sm:px-10 sm:pt-10 sm:pb-5 text-center text-[#FFFDF7] overflow-hidden">
            {/* Subtle twinkling golden stars inside the royal crown */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
            >
              <span className="animate-twinkle absolute top-5 left-[12%] w-1.5 h-1.5 rounded-full bg-[#F7DC6F]" />
              <span
                className="animate-twinkle absolute top-10 right-[14%] w-2 h-2 rounded-full bg-[#F7DC6F]"
                style={{ animationDelay: "0.9s" }}
              />
              <span
                className="animate-twinkle absolute bottom-12 left-[22%] w-1.5 h-1.5 rounded-full bg-[#F9E79F]"
                style={{ animationDelay: "1.6s" }}
              />
              <span
                className="animate-twinkle absolute bottom-14 right-[24%] w-1.5 h-1.5 rounded-full bg-[#F9E79F]"
                style={{ animationDelay: "2.1s" }}
              />
            </div>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-[#D4AF37]/70 text-[#F7DC6F] text-[11px] sm:text-xs font-semibold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#F7DC6F]" />
                Shubh Grih Pravesh Nimantran
              </span>

              <p className="font-devanagari text-2xl sm:text-3xl font-bold text-[#F7DC6F] tracking-wide mt-4 drop-shadow-xs">
                {EVENT_CONFIG.sacredHeader}
              </p>
              <p className="font-devanagari text-xs sm:text-sm text-[#FFFDF7]/85 mt-1.5 max-w-xl mx-auto">
                {EVENT_CONFIG.mantraSubtext}
              </p>

              <div className="mt-4 mb-1 flex justify-center">
                <SacredEmblemMotif />
              </div>
            </div>
          </div>

          {/* Scalloped Gold-Rimmed Arch Transition */}
          <div className="theme-primary-bg">
            <HeroArchCrownTrim />
          </div>

          {/* Main Parchment Body with Silk Lattice Texture */}
          <div className="bg-jali-pattern relative px-5 pt-5 pb-10 sm:px-10 sm:pb-12 md:px-14 md:pb-14 text-center overflow-hidden">
            <HeroMandalaWatermark />

            {/* Intricate Corner Medallions */}
            <CornerFiligree className="hidden sm:block absolute top-2 left-3" />
            <CornerFiligree className="hidden sm:block absolute top-2 right-3 -scale-x-100" />
            <CornerFiligree className="hidden sm:block absolute bottom-3 left-3 -scale-y-100" />
            <CornerFiligree className="hidden sm:block absolute bottom-3 right-3 scale-x-[-1] scale-y-[-1]" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E67E22]/12 border border-[#D4AF37]/75 theme-primary-text text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
                Auspicious Housewarming Invitation
              </span>

              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold mt-4 tracking-tight leading-tight text-gold-shimmer">
                {EVENT_CONFIG.title}
              </h1>

              <p className="mt-2.5 font-heading text-xl sm:text-2xl theme-accent-text font-semibold">
                {EVENT_CONFIG.residenceName}
              </p>

              {/* Golden-framed Family Crest Pill */}
              <div className="mt-5 inline-block px-6 py-3 rounded-2xl bg-gradient-to-r from-[#FAF4E4] via-[#FFFDF7] to-[#FAF4E4] border border-[#D4AF37]/75 shadow-sm">
                <p className="text-sm sm:text-base font-bold theme-primary-text">
                  {EVENT_CONFIG.familyName}
                </p>
                <p className="text-xs sm:text-sm text-[#2C1810]/80 mt-0.5">
                  {EVENT_CONFIG.hostsLine}
                </p>
              </div>

              <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-[#2C1810]/85">
                {EVENT_CONFIG.invitationMessage}
              </p>

              {/* Live Sculpted Countdown Tiles */}
              {countdown && (
                <div className="mt-7 flex flex-col items-center">
                  {countdown.status === "upcoming" && (
                    <div className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
                      {[
                        { label: "Days", value: countdown.days },
                        { label: "Hours", value: countdown.hours },
                        { label: "Mins", value: countdown.minutes },
                        { label: "Secs", value: countdown.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="theme-primary-bg w-16 sm:w-20 py-2.5 rounded-2xl text-[#FFFDF7] border border-[#D4AF37] shadow-[0_10px_22px_-10px_var(--theme-glow)]"
                        >
                          <p className="font-heading text-xl sm:text-2xl font-bold text-[#F7DC6F] tabular-nums">
                            {String(unit.value).padStart(2, "0")}
                          </p>
                          <p className="text-[10px] uppercase tracking-widest text-[#FFFDF7]/80">
                            {unit.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {countdown.status === "today" && (
                    <div className="theme-primary-bg inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[#FFFDF7] text-xs sm:text-sm font-medium border border-[#D4AF37] shadow-md">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F39C12] animate-ping" />
                      <span>Shubh Grih Pravesh Day is Today — Live Moments Below!</span>
                    </div>
                  )}

                  {countdown.status === "celebrated" && (
                    <div className="theme-primary-bg inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[#FFFDF7] text-xs sm:text-sm font-medium border border-[#D4AF37] shadow-md">
                      <span>Thank you for blessing our new home! Relive the moments below.</span>
                    </div>
                  )}
                </div>
              )}

              {/* Key Timings Grid: Date, Muhurat/Puja, Lunch/Dinner */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="festive-card rounded-2xl bg-[#FFFDF7]/95 border border-[#D4AF37]/65 p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ color: "var(--maroon)" }}
                      className="w-10 h-10 rounded-xl bg-[#FAF4E4] flex items-center justify-center shrink-0 border border-[#D4AF37]/50"
                    >
                      <CalendarDays className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold theme-accent-text">
                        Event Date
                      </p>
                      <p className="font-heading text-lg font-bold theme-primary-text">
                        {EVENT_CONFIG.dateDisplay}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#2C1810]/75 leading-relaxed">
                    {EVENT_CONFIG.panchangDetail}
                  </p>
                </div>

                <div className="festive-card rounded-2xl bg-[#FFFDF7]/95 border border-[#D4AF37]/65 p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E67E22]/15 text-[#E67E22] flex items-center justify-center shrink-0 border border-[#E67E22]/30">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold theme-accent-text">
                        Shubh Muhurat &amp; Puja
                      </p>
                      <p className="font-heading text-lg font-bold theme-primary-text">
                        {EVENT_CONFIG.muhuratTime}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#2C1810]/75 leading-relaxed">
                    {EVENT_CONFIG.pujaSummary}
                  </p>
                </div>

                <div className="festive-card rounded-2xl bg-[#FFFDF7]/95 border border-[#D4AF37]/65 p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ color: "var(--maroon)" }}
                      className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center shrink-0 border border-[#D4AF37]/45"
                    >
                      <UtensilsCrossed className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold theme-accent-text">
                        Maha Prasad &amp; Dinner
                      </p>
                      <p className="font-heading text-base font-bold theme-primary-text">
                        Lunch: {EVENT_CONFIG.lunchTime}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs text-[#2C1810]/80 leading-relaxed">
                    <strong>Dinner:</strong> {EVENT_CONFIG.dinnerTime}
                    {mealSummary && (
                      <>
                        <br />
                        <span className="text-[#2C1810]/70">{mealSummary}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="#schedule"
                  style={{ backgroundColor: "var(--maroon)" }}
                  className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#FFFDF7] font-semibold text-sm shadow-md border border-[#D4AF37]/80"
                >
                  <CalendarDays className="w-4 h-4 text-[#F7DC6F]" />
                  View Ritual Schedule
                </Link>
                <Link
                  href="#gallery"
                  className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#E67E22] to-[#D35400] text-[#FFFDF7] font-semibold text-sm shadow-md border border-[#F5E6B3]/45"
                >
                  <Camera className="w-4 h-4" />
                  Live Photo Gallery
                </Link>
                <Link
                  href="#blessings"
                  className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFDF7] theme-primary-text font-semibold text-sm border border-[#D4AF37] hover:bg-[#FAF4E4]"
                >
                  <Heart className="w-4 h-4 text-[#E67E22]" />
                  Send Blessings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
