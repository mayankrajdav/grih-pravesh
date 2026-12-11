"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Images,
  Maximize2,
  Play,
  RefreshCw,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { EVENT_CONFIG } from "@/lib/event-config";
import type { GalleryPhoto } from "@/lib/cloudinary";
import { RevealOnScroll } from "@/components/MotionEffects";

interface PhotoGalleryProps {
  mode?: "preview" | "full";
  previewLimit?: number;
}

export function PhotoGallery({
  mode = "preview",
  previewLimit = 9,
}: PhotoGalleryProps) {
  const isFullPage = mode === "full";

  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const fetchPhotosData = useCallback(async () => {
    const res = await fetch("/api/photos", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Could not load gallery photos.");
    }
    return (await res.json()) as {
      configured: boolean;
      photos: GalleryPhoto[];
      error?: string;
    };
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const data = await fetchPhotosData();
      setConfigured(data.configured);
      setPhotos(data.photos ?? []);
      if (data.error) setError(data.error);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load photos.");
    } finally {
      setRefreshing(false);
    }
  }, [fetchPhotosData]);

  useEffect(() => {
    let active = true;
    fetchPhotosData()
      .then((data) => {
        if (!active) return;
        setConfigured(data.configured);
        setPhotos(data.photos ?? []);
        if (data.error) setError(data.error);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load photos.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchPhotosData]);

  const sortedPhotos = useMemo(() => {
    return [...photos].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [photos]);

  const categories = EVENT_CONFIG.photoCategories;

  const displayedPhotos = useMemo(() => {
    if (!isFullPage) {
      return sortedPhotos.slice(0, previewLimit);
    }
    if (selectedCategory === "All") return sortedPhotos;
    return sortedPhotos.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [isFullPage, previewLimit, selectedCategory, sortedPhotos]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: sortedPhotos.length };
    for (const cat of categories) {
      if (cat !== "All") {
        counts[cat] = sortedPhotos.filter(
          (p) => p.category.toLowerCase() === cat.toLowerCase()
        ).length;
      }
    }
    return counts;
  }, [sortedPhotos, categories]);

  const activePhoto =
    lightboxIndex !== null && displayedPhotos[lightboxIndex]
      ? displayedPhotos[lightboxIndex]
      : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedPhotos.length === 0) return null;
      return (prev + 1) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedPhotos.length === 0) return null;
      return (prev - 1 + displayedPhotos.length) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section
      id="gallery"
      className="relative z-10 px-4 sm:px-6 py-8 sm:py-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {isFullPage && (
          <div className="mb-6">
            <Link
              href="/"
              className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#FAF4E4] text-[var(--maroon)] border border-[#D4AF37]/75 hover:border-[var(--saffron)] shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--saffron)]" />
              Back to Invitation
            </Link>
          </div>
        )}

        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                <Camera className="w-3.5 h-3.5" />
                Live Celebration Album
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold theme-primary-text mt-1">
                {isFullPage
                  ? "Full Grih Pravesh Gallery"
                  : "Grih Pravesh Photo Gallery"}
              </h2>
              <p className="text-sm text-[#2C1810]/75 mt-1.5 max-w-2xl">
                {isFullPage
                  ? "Browse every captured ritual, family portrait, and celebration clip. Click any item to view full screen or download."
                  : "Latest highlights from the celebration. Click any moment to view full screen, or open the full album to filter by ritual."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#FFFDF7] text-[#7A1C1C] border border-[#D4AF37]/70 hover:bg-[#FAF4E4] transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#E67E22] ${
                    refreshing ? "animate-spin" : ""
                  }`}
                />
                {refreshing ? "Refreshing..." : "Refresh Photos"}
              </button>

              <Link
                href="/admin"
                style={{ backgroundColor: "var(--maroon)" }}
                className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-[#FFFDF7] border border-[#D4AF37]/60"
              >
                <Upload className="w-3.5 h-3.5 text-[#F7DC6F]" />
                Host Upload
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Demo Mode Notice if Cloudinary is not yet configured */}
        {configured === false && (
          <div className="mb-6 rounded-2xl bg-[#FAF4E4] border border-[#D4AF37]/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#7A1C1C]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#E67E22] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong>Preview Mode:</strong> Showing sample festive cards. Add your Cloudinary keys in{" "}
                <code className="px-1.5 py-0.5 rounded bg-[#7A1C1C]/10 font-mono text-xs">
                  .env.local
                </code>{" "}
                to sync live photos tagged{" "}
                <code className="px-1.5 py-0.5 rounded bg-[#7A1C1C]/10 font-mono text-xs">
                  {EVENT_CONFIG.cloudinaryTag}
                </code>
                .
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Category Filters (Dedicated /gallery page) */}
        {isFullPage && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                    active
                      ? "bg-[#7A1C1C] text-[#FFFDF7] border-[#D4AF37] shadow-xs"
                      : "bg-[#FFFDF7] text-[#2C1810]/80 border-[#D4AF37]/45 hover:border-[#E67E22] hover:text-[#7A1C1C]"
                  }`}
                >
                  {cat}
                  <span
                    className={`ml-1.5 text-[11px] ${
                      active ? "text-[#F7DC6F]" : "text-[#7A1C1C]/60"
                    }`}
                  >
                    ({categoryCounts[cat] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="aspect-square rounded-2xl bg-[#FAF4E4] border border-[#D4AF37]/30 animate-pulse"
              />
            ))}
          </div>
        ) : displayedPhotos.length === 0 ? (
          <div className="rounded-3xl bg-[#FFFDF7] border border-dashed border-[#D4AF37] py-14 px-6 text-center">
            <Camera className="w-10 h-10 text-[#E67E22]/70 mx-auto mb-3" />
            <h3 className="font-heading text-xl font-semibold text-[#7A1C1C]">
              {isFullPage
                ? `No photos in "${selectedCategory}" yet`
                : "No celebration photos uploaded yet"}
            </h3>
            <p className="text-sm text-[#2C1810]/70 mt-1.5 max-w-md mx-auto">
              Photos uploaded by the family on the Admin Upload page with the{" "}
              <code className="font-mono text-xs bg-[#FAF4E4] px-1.5 py-0.5 rounded">
                {EVENT_CONFIG.cloudinaryTag}
              </code>{" "}
              tag will appear here automatically.
            </p>
          </div>
        ) : (
          /* Uniform Equal Height & Width Square Grid (both homepage preview & /gallery) */
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {displayedPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="festive-card group relative aspect-square rounded-2xl overflow-hidden bg-[#FAF4E4] border border-[#D4AF37]/60 shadow-xs"
                >
                  {photo.resourceType === "video" ? (
                    <div className="relative w-full h-full bg-black">
                      <video
                        src={photo.src}
                        poster={photo.posterUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover bg-black block"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#7A1C1C]/90 text-[#F7DC6F] border border-[#D4AF37]/70 shadow-sm"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Video
                      </span>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Open video in lightbox: ${photo.caption}`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFFDF7]/90 hover:bg-[#FFFDF7] text-[#7A1C1C] flex items-center justify-center shadow-sm transition-colors"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="block w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E67E22]"
                      aria-label={`View photo: ${photo.caption}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        width={800}
                        height={800}
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                        unoptimized
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-[#2C1810]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                        <div className="flex justify-between items-start">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#7A1C1C]/90 text-[#F7DC6F] border border-[#D4AF37]/60">
                            {photo.category}
                          </span>
                          <span className="w-8 h-8 rounded-full bg-[#FFFDF7]/90 text-[#7A1C1C] flex items-center justify-center shadow-sm">
                            <Maximize2 className="w-4 h-4" />
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#FFFDF7] line-clamp-2 drop-shadow">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Prominent "See More Photos" Button on Homepage */}
            {!isFullPage && (
              <div className="mt-8 flex justify-center">
                <Link
                  href="/gallery"
                  style={{ backgroundColor: "var(--maroon)" }}
                  className="btn-shine inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[#FFFDF7] font-semibold text-sm sm:text-base border-2 border-[#D4AF37] shadow-md"
                >
                  <Images className="w-4 h-4 text-[#F7DC6F]" />
                  See More Photos
                  {sortedPhotos.length > previewLimit && (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-[#F7DC6F] text-[#2C1810] font-bold">
                      {sortedPhotos.length}
                    </span>
                  )}
                  <ArrowRight className="w-4 h-4 text-[#F7DC6F]" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {/* Full-Screen Lightbox Viewer (Portaled to document.body above sticky header) */}
      {activePhoto &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox Viewer"
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Prominent Fixed Top-Right Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label="Close lightbox"
              className="fixed top-4 right-4 z-[110] w-11 h-11 rounded-full bg-[#7A1C1C] hover:bg-[#E67E22] text-[#FFFDF7] border-2 border-[#D4AF37] shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 text-[#FFFDF7] pr-14"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#7A1C1C] text-[#F7DC6F] border border-[#D4AF37]/60 shrink-0">
                  {activePhoto.category}
                </span>
                <span className="text-xs sm:text-sm text-white/75 truncate">
                  {lightboxIndex + 1} / {displayedPhotos.length}
                </span>
              </div>

              <a
                href={activePhoto.downloadUrl}
                download
                target={activePhoto.isDemo ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E67E22] hover:bg-[#cf6d17] text-[#FFFDF7] text-xs sm:text-sm font-semibold transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            </div>

            {/* Main Image / Video Area (clicking dark backdrop outside media closes lightbox) */}
            <div className="animate-modal-pop relative flex-1 flex items-center justify-center my-3 min-h-0">
              {displayedPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-1 sm:left-4 z-10 p-2.5 sm:p-3 rounded-full bg-black/65 hover:bg-[#7A1C1C] text-white border border-white/25 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}

              {activePhoto.resourceType === "video" ? (
                <video
                  key={activePhoto.id}
                  src={activePhoto.fullUrl}
                  poster={activePhoto.posterUrl}
                  controls
                  playsInline
                  autoPlay
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[76vh] max-w-[90vw] w-auto h-auto rounded-xl shadow-2xl border border-[#D4AF37]/40 bg-black"
                />
              ) : (
                <Image
                  src={activePhoto.fullUrl}
                  alt={activePhoto.caption}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  unoptimized
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[76vh] max-w-[90vw] w-auto h-auto object-contain rounded-xl shadow-2xl border border-[#D4AF37]/40"
                />
              )}

              {displayedPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-1 sm:right-4 z-10 p-2.5 sm:p-3 rounded-full bg-black/65 hover:bg-[#7A1C1C] text-white border border-white/25 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}
            </div>

            {/* Caption Footer */}
            <div
              className="text-center text-[#FFFDF7] max-w-2xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-heading text-base sm:text-lg font-medium">
                {activePhoto.caption}
              </p>
              <p className="text-xs text-white/60 mt-1">
                {new Date(activePhoto.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
