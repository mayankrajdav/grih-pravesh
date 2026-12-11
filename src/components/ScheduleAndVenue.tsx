import React from "react";
import {
  Droplets,
  Flame,
  MapPin,
  Music,
  Navigation,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { EVENT_CONFIG, type RitualItem } from "@/lib/event-config";
import { RevealOnScroll } from "@/components/MotionEffects";

function RitualIcon({ type }: { type: RitualItem["icon"] }) {
  switch (type) {
    case "kalash":
      return <Droplets className="w-5 h-5" />;
    case "puja":
      return <Sparkles className="w-5 h-5" />;
    case "flame":
      return <Flame className="w-5 h-5" />;
    case "feast":
      return <UtensilsCrossed className="w-5 h-5" />;
    case "music":
      return <Music className="w-5 h-5" />;
  }
}

export function ScheduleAndVenue() {
  const landmark =
    "landmark" in EVENT_CONFIG &&
    typeof (EVENT_CONFIG as { landmark?: string }).landmark === "string"
      ? (EVENT_CONFIG as { landmark?: string }).landmark
      : null;

  return (
    <section className="relative z-10 px-4 sm:px-6 py-6 sm:py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Ritual Schedule Timeline */}
        <div id="schedule" className="lg:col-span-7 scroll-mt-24">
          <RevealOnScroll>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                Auspicious Program
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold theme-primary-text mt-1">
                Event Schedule &amp; Rituals
              </h2>
              <p className="text-sm text-[#2C1810]/75 mt-2">
                Each sacred ceremony marks a step of gratitude, peace, and celebration in our new abode.
              </p>
            </div>
          </RevealOnScroll>

          <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#D4AF37] before:via-[#E67E22] before:to-[#7A1C1C]/40">
            {EVENT_CONFIG.schedule.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 85}>
                <div className="relative group">
                  {/* Timeline node */}
                  <div className="absolute -left-6 sm:-left-8 top-4 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FFFDF7] border-2 border-[#D4AF37] theme-primary-text flex items-center justify-center shadow-[0_0_0_4px_rgba(212,175,55,0.16)] group-hover:bg-[var(--maroon)] group-hover:text-[#F7DC6F] group-hover:scale-110 transition-all duration-300">
                    <RitualIcon type={item.icon} />
                  </div>

                  <div className="festive-card ml-4 sm:ml-5 rounded-2xl bg-[#FFFDF7]/95 border border-[#D4AF37]/50 p-5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#E67E22]/12 theme-primary-text border border-[#E67E22]/30">
                        {item.time}
                      </span>
                      <span className="font-devanagari text-xs sm:text-sm theme-primary-text opacity-80 font-medium">
                        {item.hindiSubtitle}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold theme-primary-text mt-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#2C1810]/80 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* Right: Venue Details + Google Maps */}
        <div id="venue" className="lg:col-span-5 scroll-mt-24">
          <RevealOnScroll delayMs={120}>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                Location &amp; Directions
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold theme-primary-text mt-1">
                Celebration Venue
              </h2>
              <p className="text-sm text-[#2C1810]/75 mt-2">
                We look forward to welcoming you at our doorstep.
              </p>
            </div>

            <div className="festive-card rounded-3xl bg-[#FFFDF7]/95 border border-[#D4AF37]/65 p-5 sm:p-6 shadow-md space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="theme-primary-bg w-11 h-11 rounded-2xl text-[#FFFDF7] flex items-center justify-center shrink-0 border border-[#D4AF37]/80 shadow-xs">
                  <MapPin className="w-5 h-5 text-[#F7DC6F]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold theme-primary-text">
                    {EVENT_CONFIG.venueTitle}
                  </h3>
                  <address className="not-italic text-sm text-[#2C1810]/85 mt-1 space-y-0.5 leading-relaxed">
                    {EVENT_CONFIG.venueAddressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                  {landmark && (
                    <p className="mt-2.5 text-xs text-[#7A1C1C]/85 bg-[#FAF4E4] border border-[#D4AF37]/40 rounded-lg px-3 py-2">
                      <strong>Landmark:</strong> {landmark}
                    </p>
                  )}
                </div>
              </div>

              {/* Embedded Google Maps */}
              <div className="overflow-hidden rounded-2xl border-2 border-[#D4AF37]/65 bg-[#FAF4E4] shadow-inner">
                <iframe
                  title="Grih Pravesh Venue Location Map"
                  src={EVENT_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-64 sm:h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Prominent Navigate CTA */}
              <a
                href={EVENT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine theme-primary-bg w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[#FFFDF7] font-semibold text-sm sm:text-base shadow-md border border-[#D4AF37]"
              >
                <Navigation className="w-4 h-4 text-[#F7DC6F]" />
                Navigate via Google Maps
              </a>

              <div className="flex items-center gap-2.5 pt-1 text-xs text-[#2C1810]/75 border-t border-[#D4AF37]/30">
                <Phone className="w-4 h-4 text-[#E67E22] shrink-0" />
                <span>{EVENT_CONFIG.contactNote}</span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
