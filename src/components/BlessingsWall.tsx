"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Heart, Loader2, MessageSquareHeart, Send } from "lucide-react";
import type { GuestBlessing } from "@/lib/cloudinary";
import { RevealOnScroll } from "@/components/MotionEffects";

export function BlessingsWall() {
  const [blessings, setBlessings] = useState<GuestBlessing[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/blessings", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { blessings?: GuestBlessing[] }) => {
        if (active && Array.isArray(data.blessings)) {
          setBlessings(data.blessings);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/blessings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, relation, message }),
      });

      const data = (await res.json()) as {
        blessing?: GuestBlessing;
        error?: string;
      };

      if (!res.ok || !data.blessing) {
        setFeedback({
          type: "error",
          text: data.error || "Could not submit your blessing.",
        });
        return;
      }

      setBlessings((prev) => [data.blessing!, ...prev]);
      setName("");
      setRelation("");
      setMessage("");
      setFeedback({
        type: "success",
        text: "Thank you! Your warm blessings have been added to our wall.",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while saving your blessing. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="blessings" className="relative z-10 px-4 sm:px-6 py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
              <MessageSquareHeart className="w-3.5 h-3.5" />
              Ashirwad &amp; Wishes
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold theme-primary-text mt-1">
              Guest Blessings Wall
            </h2>
            <p className="text-sm text-[#2C1810]/75 mt-2">
              Leave a heartfelt wish, prayer, or memory for our new home. Your blessings mean the world to us.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-3xl bg-[#FFFDF7] border border-[#D4AF37]/65 p-6 shadow-sm space-y-4"
          >
            <h3 className="font-heading text-xl font-bold text-[#7A1C1C] flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#E67E22]" />
              Share Your Blessings
            </h3>

            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-1.5"
              >
                Your Name *
              </label>
              <input
                id="guest-name"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Anjali & Suresh Mehta"
                className="w-full rounded-xl border border-[#D4AF37]/60 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#2C1810]/40 focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22]"
              />
            </div>

            <div>
              <label
                htmlFor="guest-relation"
                className="block text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-1.5"
              >
                City or Relation (Optional)
              </label>
              <input
                id="guest-relation"
                type="text"
                maxLength={50}
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="e.g., Jaipur • Uncle & Aunt"
                className="w-full rounded-xl border border-[#D4AF37]/60 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#2C1810]/40 focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22]"
              />
            </div>

            <div>
              <label
                htmlFor="guest-message"
                className="block text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-1.5"
              >
                Blessing / Message *
              </label>
              <textarea
                id="guest-message"
                required
                rows={4}
                maxLength={320}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your warm wishes for our new home..."
                className="w-full rounded-xl border border-[#D4AF37]/60 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#2C1810]/40 focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22] resize-none"
              />
              <p className="text-[11px] text-[#2C1810]/55 text-right mt-1">
                {message.length}/320
              </p>
            </div>

            {feedback && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm flex items-start gap-2 ${
                  feedback.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {feedback.type === "success" && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{ backgroundColor: "var(--maroon)" }}
              className="btn-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[#FFFDF7] font-semibold text-sm border border-[#D4AF37]/75 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending Blessings...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#F7DC6F]" />
                  Post Blessing
                </>
              )}
            </button>
          </form>

          {/* Blessings Grid */}
          <div className="lg:col-span-7">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-36 rounded-2xl bg-[#FAF4E4] border border-[#D4AF37]/30 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {blessings.map((item) => (
                  <article
                    key={item.id}
                    className="festive-card rounded-2xl bg-[#FFFDF7]/95 border border-[#D4AF37]/55 p-5 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-2xl leading-none font-heading text-[#D4AF37]">
                          &ldquo;
                        </span>
                        <Heart className="w-4 h-4 text-[#E67E22]/75 shrink-0" />
                      </div>
                      <p className="text-sm text-[#2C1810]/85 leading-relaxed mt-1">
                        {item.message}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-heading font-bold text-sm text-[#7A1C1C]">
                          {item.name}
                        </p>
                        {item.relation && (
                          <p className="text-xs text-[#2C1810]/60">
                            {item.relation}
                          </p>
                        )}
                      </div>
                      <span className="text-[11px] text-[#2C1810]/50">
                        {new Date(item.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
