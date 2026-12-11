import React from "react";
import Link from "next/link";
import { ExternalLink, Globe, Heart, MapPin, Phone, Sparkles } from "lucide-react";
import { ToranBanner, MandalaDivider } from "@/components/FestiveDecor";
import { FloatingPetals } from "@/components/MotionEffects";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Navbar } from "@/components/Navbar";
import { HeroInvitation } from "@/components/HeroInvitation";
import { ScheduleAndVenue } from "@/components/ScheduleAndVenue";
import { PhotoGallery } from "@/components/PhotoGallery";
import { BlessingsWall } from "@/components/BlessingsWall";
import { EVENT_CONFIG } from "@/lib/event-config";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingPetals />
      <ToranBanner />
      <Navbar />

      <main className="relative z-10 flex-1">
        <HeroInvitation />

        <MandalaDivider />

        <ScheduleAndVenue />

        <MandalaDivider />

        <PhotoGallery />

        <MandalaDivider />

        <BlessingsWall />
      </main>

      <footer className="theme-primary-bg relative z-10 mt-14 text-[#FFFDF7] border-t-4 border-[#D4AF37]">
        {/* Top subtle gold shimmer strip */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#7A1C1C] via-[#F7DC6F] to-[#7A1C1C]"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-[#D4AF37]/30">
            {/* Family & Event Summary */}
            <div className="md:col-span-5 space-y-2.5 text-center md:text-left">
              <p className="font-devanagari text-lg text-[#F7DC6F]">
                {EVENT_CONFIG.sacredHeader}
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#FFFDF7]">
                {EVENT_CONFIG.familyName}
              </h2>
              <p className="text-sm text-[#F5E6B3] font-medium">
                {EVENT_CONFIG.residenceName} • {EVENT_CONFIG.dateDisplay}
              </p>
              <p className="text-xs text-[#FFFDF7]/75 flex items-start justify-center md:justify-start gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#E67E22] shrink-0 mt-0.5" />
                <span>
                  {EVENT_CONFIG.venueTitle}, {EVENT_CONFIG.venueAddressLines.join(", ")}
                </span>
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3 text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F7DC6F] mb-3">
                Quick Links
              </p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-xs sm:text-sm text-[#FFFDF7]/85">
                <li>
                  <Link href="#invitation" className="hover:text-[#F7DC6F] transition-colors">
                    Invitation
                  </Link>
                </li>
                <li>
                  <Link href="#schedule" className="hover:text-[#F7DC6F] transition-colors">
                    Event Schedule
                  </Link>
                </li>
                <li>
                  <Link href="#venue" className="hover:text-[#F7DC6F] transition-colors">
                    Venue &amp; Map
                  </Link>
                </li>
                <li>
                  <Link href="#gallery" className="hover:text-[#F7DC6F] transition-colors">
                    Photo Gallery
                  </Link>
                </li>
                <li>
                  <Link href="#blessings" className="hover:text-[#F7DC6F] transition-colors">
                    Guest Blessings
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#F7DC6F] transition-colors">
                    Host Admin
                  </Link>
                </li>
              </ul>
            </div>

            {/* Creator / Host Details & Portfolio Card */}
            <div className="md:col-span-4">
              <div className="rounded-2xl bg-[#FFFDF7]/8 backdrop-blur-sm border border-[#D4AF37]/50 p-5 space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#F7DC6F]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
                    Crafted &amp; Hosted By
                  </span>
                </div>

                <div>
                  <p className="font-heading text-xl font-bold text-[#FFFDF7]">
                    Mayank Raj
                  </p>
                  <p className="text-xs text-[#F5E6B3]/85 mt-0.5">
                    Software Developer • Mishra Family
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-[#FFFDF7]/85">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#F7DC6F]" />
                    <a
                      href="tel:+919608774243"
                      className="hover:text-[#F7DC6F] transition-colors"
                    >
                      +91 9608774243
                    </a>
                  </p>
                  <p className="flex items-center gap-2 break-all">
                    <Globe className="w-3.5 h-3.5 text-[#F7DC6F] shrink-0" />
                    <a
                      href="https://mayankrajportfolio.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F7DC6F] underline underline-offset-2 transition-colors"
                    >
                      mayankrajportfolio.vercel.app
                    </a>
                  </p>
                </div>

                <a
                  href="https://mayankrajportfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#E67E22] to-[#D4AF37] text-[#2C1810] font-semibold text-xs sm:text-sm shadow-sm"
                >
                  Visit Mayank Raj&apos;s Portfolio
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5E6B3]/80">
            <p className="flex items-center gap-1.5">
              Made with <Heart className="w-3.5 h-3.5 text-[#E67E22] fill-current" /> for{" "}
              {EVENT_CONFIG.familyName}
            </p>

            <BackToTopButton />

            <p>
              © {new Date().getFullYear()} Mayank Raj •{" "}
              <a
                href="https://mayankrajportfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFDF7] underline underline-offset-2"
              >
                Portfolio
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
