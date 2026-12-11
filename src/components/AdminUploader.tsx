"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  MessageSquareHeart,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import { EVENT_CONFIG } from "@/lib/event-config";
import type { GalleryPhoto, GuestBlessing } from "@/lib/cloudinary";

interface CloudinaryUploadResult {
  event: string;
  info?: {
    public_id: string;
    secure_url: string;
    resource_type?: "image" | "video" | "raw";
    original_filename?: string;
    thumbnail_url?: string;
  };
}

interface CloudinaryWidgetInstance {
  open: () => void;
  destroy?: () => void;
}

declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: Record<string, unknown>,
        callback: (error: unknown, result: CloudinaryUploadResult) => void
      ) => CloudinaryWidgetInstance;
    };
  }
}

interface UploadedPreview {
  publicId: string;
  url: string;
  resourceType: "image" | "video";
  filename: string;
  category: string;
  caption: string;
}

const UPLOAD_CATEGORIES = ["Puja", "Family", "Decor", "Feast", "General"] as const;
const SESSION_KEY = "grih_pravesh_admin_unlocked";

export function AdminUploader() {
  const expectedPin = process.env.NEXT_PUBLIC_ADMIN_PIN?.trim() || "";
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "";
  const uploadPreset =
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET?.trim() || "";

  const isCloudinaryClientReady =
    Boolean(cloudName) &&
    Boolean(uploadPreset) &&
    cloudName !== "your_cloud_name" &&
    uploadPreset !== "your_unsigned_upload_preset";

  const [pinInput, setPinInput] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Puja");
  const [caption, setCaption] = useState("");
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPreview[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Moderation state
  const [mediaItems, setMediaItems] = useState<GalleryPhoto[]>([]);
  const [mediaLoading, setMediaLoading] = useState(true);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [confirmMediaId, setConfirmMediaId] = useState<string | null>(null);
  const [deletingMediaId, setDeletingMediaId] = useState<string | null>(null);

  const [blessings, setBlessings] = useState<GuestBlessing[]>([]);
  const [blessingsLoading, setBlessingsLoading] = useState(true);
  const [blessingsError, setBlessingsError] = useState<string | null>(null);
  const [confirmBlessingId, setConfirmBlessingId] = useState<string | null>(null);
  const [deletingBlessingId, setDeletingBlessingId] = useState<string | null>(null);

  const widgetRef = useRef<CloudinaryWidgetInstance | null>(null);

  const verifiedPin = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("admin-auth-change", onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener("admin-auth-change", onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    () => {
      if (!expectedPin) return null;
      try {
        const stored = sessionStorage.getItem(SESSION_KEY);
        return stored === expectedPin ? stored : null;
      } catch {
        return null;
      }
    },
    () => null
  );

  const unlocked = Boolean(verifiedPin);

  const fetchMediaList = async () => {
    const res = await fetch("/api/photos", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load gallery media.");
    return (await res.json()) as { photos?: GalleryPhoto[]; error?: string };
  };

  const fetchBlessingsList = async () => {
    const res = await fetch("/api/blessings", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load guest blessings.");
    return (await res.json()) as { blessings?: GuestBlessing[]; error?: string };
  };

  const refreshMedia = async () => {
    setMediaLoading(true);
    setMediaError(null);
    try {
      const data = await fetchMediaList();
      setMediaItems(data.photos ?? []);
      if (data.error) setMediaError(data.error);
    } catch (err) {
      setMediaError(err instanceof Error ? err.message : "Failed to load media.");
    } finally {
      setMediaLoading(false);
    }
  };

  const refreshBlessings = async () => {
    setBlessingsLoading(true);
    setBlessingsError(null);
    try {
      const data = await fetchBlessingsList();
      setBlessings(data.blessings ?? []);
    } catch (err) {
      setBlessingsError(
        err instanceof Error ? err.message : "Failed to load blessings."
      );
    } finally {
      setBlessingsLoading(false);
    }
  };

  useEffect(() => {
    if (!unlocked) return;
    let active = true;

    fetchMediaList()
      .then((data) => {
        if (!active) return;
        setMediaItems(data.photos ?? []);
        if (data.error) setMediaError(data.error);
      })
      .catch((err) => {
        if (!active) return;
        setMediaError(err instanceof Error ? err.message : "Failed to load media.");
      })
      .finally(() => {
        if (active) setMediaLoading(false);
      });

    fetchBlessingsList()
      .then((data) => {
        if (!active) return;
        setBlessings(data.blessings ?? []);
      })
      .catch((err) => {
        if (!active) return;
        setBlessingsError(
          err instanceof Error ? err.message : "Failed to load blessings."
        );
      })
      .finally(() => {
        if (active) setBlessingsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [unlocked]);

  useEffect(() => {
    return () => {
      widgetRef.current?.destroy?.();
    };
  }, []);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);

    if (!expectedPin) {
      setPinError(
        "Admin PIN is not configured. Set NEXT_PUBLIC_ADMIN_PIN in .env.local."
      );
      return;
    }

    if (pinInput.trim() === expectedPin) {
      setPinInput("");
      try {
        sessionStorage.setItem(SESSION_KEY, expectedPin);
        window.dispatchEvent(new Event("admin-auth-change"));
      } catch {
        // Ignore storage errors
      }
    } else {
      setPinError("Incorrect PIN. Please check with the host family and try again.");
    }
  };

  const handleLock = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      window.dispatchEvent(new Event("admin-auth-change"));
    } catch {
      // Ignore storage errors
    }
  };

  const openUploadWidget = () => {
    setUploadError(null);

    if (!isCloudinaryClientReady) {
      setUploadError(
        "Cloudinary upload configuration is missing. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET to .env.local."
      );
      return;
    }

    if (!window.cloudinary) {
      setUploadError(
        "Cloudinary Upload Widget is still loading. Please wait a moment and try again."
      );
      return;
    }

    widgetRef.current?.destroy?.();

    const activeCategory = selectedCategory;
    const activeCaption = caption.trim();
    const tags = [EVENT_CONFIG.cloudinaryTag, activeCategory.toLowerCase()];

    const context: Record<string, string> = {
      category: activeCategory,
    };
    if (activeCaption) {
      context.caption = activeCaption;
      context.alt = activeCaption;
    }

    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName,
        uploadPreset,
        multiple: true,
        maxFiles: 25,
        sources: ["local", "camera", "url"],
        resourceType: "auto",
        clientAllowedFormats: [
          "jpg",
          "jpeg",
          "png",
          "webp",
          "heic",
          "mp4",
          "mov",
          "webm",
        ],
        tags,
        context,
        folder: "grih-pravesh-gallery",
        styles: {
          palette: {
            window: "#FFFDF7",
            windowBorder: "#D4AF37",
            tabIcon: "#7A1C1C",
            menuIcons: "#7A1C1C",
            textDark: "#2C1810",
            textLight: "#FFFDF7",
            link: "#E67E22",
            action: "#7A1C1C",
            inactiveTabIcon: "#8B5E3C",
            error: "#B91C1C",
            inProgress: "#E67E22",
            complete: "#15803D",
            sourceBg: "#FAF4E4",
          },
        },
      },
      (error, result) => {
        if (error) {
          setUploadError("An error occurred during upload. Please verify your unsigned preset.");
          return;
        }
        if (result && result.event === "success" && result.info) {
          const info = result.info;
          const mediaType: "image" | "video" =
            info.resource_type === "video" ? "video" : "image";
          setUploadedPhotos((prev) => [
            {
              publicId: info.public_id,
              url: info.secure_url,
              resourceType: mediaType,
              filename: info.original_filename || "Uploaded media",
              category: activeCategory,
              caption: activeCaption || info.original_filename || "Grih Pravesh Moment",
            },
            ...prev,
          ]);
          void refreshMedia();
        }
      }
    );

    widgetRef.current = widget;
    widget.open();
  };

  const handleDeleteMedia = async (item: GalleryPhoto) => {
    if (!verifiedPin || item.isDemo) return;
    setDeletingMediaId(item.id);
    setMediaError(null);

    try {
      const res = await fetch("/api/photos", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": verifiedPin,
        },
        body: JSON.stringify({
          publicId: item.publicId,
          resourceType: item.resourceType,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setMediaError(data.error || "Failed to delete media.");
        return;
      }

      setMediaItems((prev) => prev.filter((m) => m.id !== item.id));
      setUploadedPhotos((prev) =>
        prev.filter((u) => u.publicId !== item.publicId)
      );
      setConfirmMediaId(null);
    } catch {
      setMediaError("Network error while deleting media.");
    } finally {
      setDeletingMediaId(null);
    }
  };

  const handleDeleteBlessing = async (item: GuestBlessing) => {
    if (!verifiedPin) return;
    setDeletingBlessingId(item.id);
    setBlessingsError(null);

    try {
      const res = await fetch("/api/blessings", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": verifiedPin,
        },
        body: JSON.stringify({
          id: item.id,
          publicId: item.publicId,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setBlessingsError(data.error || "Failed to delete blessing.");
        return;
      }

      setBlessings((prev) => prev.filter((b) => b.id !== item.id));
      setConfirmBlessingId(null);
    } catch {
      setBlessingsError("Network error while deleting blessing.");
    } finally {
      setDeletingBlessingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Script
        src="https://upload-widget.cloudinary.com/global/all.js"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />

      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#7A1C1C] hover:text-[#E67E22] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Invitation & Gallery
        </Link>

        {unlocked && (
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#FAF4E4] text-[#7A1C1C] border border-[#D4AF37]/60 hover:bg-[#7A1C1C] hover:text-[#FFFDF7] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Lock Admin
          </button>
        )}
      </div>

      {!unlocked ? (
        /* PIN Lock Screen */
        <div className="festive-frame rounded-3xl bg-[#FFFDF7] p-6 sm:p-10 max-w-md mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#7A1C1C] text-[#F7DC6F] border border-[#D4AF37] flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#7A1C1C]">
            Host Photo Upload
          </h1>
          <p className="text-sm text-[#2C1810]/75 mt-2">
            Enter the event Admin PIN to upload Grih Pravesh celebration photos directly to the live gallery.
          </p>

          {!expectedPin && (
            <div className="mt-4 rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-xs text-amber-900 text-left flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Setup needed:</strong> Add{" "}
                <code className="font-mono bg-amber-100 px-1 rounded">
                  NEXT_PUBLIC_ADMIN_PIN
                </code>{" "}
                in your <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code>{" "}
                file to enable host login.
              </span>
            </div>
          )}

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4 text-left">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-1.5"
              >
                Admin PIN
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#E67E22] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-pin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter host PIN"
                  className="w-full rounded-xl border border-[#D4AF37]/70 bg-[#FFFDF7] pl-10 pr-10 py-3 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22]"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  aria-label={showPin ? "Hide PIN" : "Show PIN"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A1C1C]/60 hover:text-[#7A1C1C]"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {pinError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {pinError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#7A1C1C] hover:bg-[#571212] text-[#FFFDF7] font-semibold text-sm transition-colors border border-[#D4AF37]"
            >
              Unlock Upload Studio
            </button>
          </form>
        </div>
      ) : (
        /* Unlocked Upload Studio */
        <div className="space-y-6">
          <div className="festive-frame rounded-3xl bg-[#FFFDF7] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D4AF37]/35 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live Gallery Uploader
                </span>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#7A1C1C] mt-1">
                  Upload Celebration Photos &amp; Videos
                </h1>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FAF4E4] text-[#7A1C1C] border border-[#D4AF37]/60 self-start sm:self-auto">
                <Tag className="w-3.5 h-3.5 text-[#E67E22]" />
                Auto-tag:{" "}
                <code className="font-mono font-semibold">
                  {EVENT_CONFIG.cloudinaryTag}
                </code>
              </span>
            </div>

            {!isCloudinaryClientReady && (
              <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 text-xs sm:text-sm text-amber-900 space-y-1">
                <p className="font-semibold">Cloudinary Environment Variables Required</p>
                <p>
                  Set{" "}
                  <code className="font-mono bg-amber-100 px-1 rounded">
                    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
                  </code>{" "}
                  and{" "}
                  <code className="font-mono bg-amber-100 px-1 rounded">
                    NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
                  </code>{" "}
                  in <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code>{" "}
                  to activate multi-photo uploads.
                </p>
              </div>
            )}

            {/* Category Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-2.5">
                1. Choose Photo Category (Optional)
              </p>
              <div className="flex flex-wrap gap-2">
                {UPLOAD_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                        active
                          ? "bg-[#7A1C1C] text-[#FFFDF7] border-[#D4AF37] shadow-xs"
                          : "bg-[#FAF4E4] text-[#2C1810] border-[#D4AF37]/50 hover:border-[#E67E22]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Caption Input */}
            <div>
              <label
                htmlFor="batch-caption"
                className="block text-xs font-semibold uppercase tracking-wide text-[#7A1C1C] mb-1.5"
              >
                2. Caption for This Batch (Optional)
              </label>
              <input
                id="batch-caption"
                type="text"
                maxLength={120}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g., Morning Kalash Yatra with elders"
                className="w-full rounded-xl border border-[#D4AF37]/60 bg-[#FFFDF7] px-4 py-2.5 text-sm text-[#2C1810] placeholder:text-[#2C1810]/40 focus:outline-none focus:ring-2 focus:ring-[#E67E22]/50 focus:border-[#E67E22]"
              />
              <p className="text-[11px] text-[#2C1810]/60 mt-1">
                All photos selected in the next step will be tagged{" "}
                <code className="font-mono">{EVENT_CONFIG.cloudinaryTag}</code> and{" "}
                <code className="font-mono">{selectedCategory.toLowerCase()}</code>.
              </p>
            </div>

            {uploadError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-800">
                {uploadError}
              </div>
            )}

            {/* Open Widget Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={openUploadWidget}
                disabled={!scriptLoaded && isCloudinaryClientReady}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#7A1C1C] to-[#9A2727] hover:from-[#571212] hover:to-[#7A1C1C] text-[#FFFDF7] font-semibold text-base shadow-md border border-[#D4AF37] transition-all disabled:opacity-60"
              >
                <ImagePlus className="w-5 h-5 text-[#F7DC6F]" />
                Select &amp; Upload Photos / Videos
              </button>

              <Link
                href="/#gallery"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-[#FAF4E4] text-[#7A1C1C] font-semibold text-sm border border-[#D4AF37]/70 hover:bg-[#E67E22]/15 transition-colors"
              >
                <Camera className="w-4 h-4 text-[#E67E22]" />
                View Live Gallery
              </Link>
            </div>
          </div>

          {/* Uploaded Session Preview */}
          {uploadedPhotos.length > 0 && (
            <div className="rounded-3xl bg-[#FFFDF7] border border-[#D4AF37]/60 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-[#7A1C1C] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Uploaded in This Session ({uploadedPhotos.length})
                </h2>
                <Link
                  href="/#gallery"
                  className="text-xs sm:text-sm font-semibold text-[#E67E22] hover:underline"
                >
                  Open Public Gallery &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {uploadedPhotos.map((item) => (
                  <div
                    key={item.publicId}
                    className="rounded-xl overflow-hidden border border-[#D4AF37]/45 bg-[#FAF4E4]"
                  >
                    {item.resourceType === "video" ? (
                      <video
                        src={item.url}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-36 object-cover bg-black"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.caption}
                        width={400}
                        height={300}
                        unoptimized
                        className="w-full h-36 object-cover"
                      />
                    )}
                    <div className="p-2.5">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#7A1C1C] text-[#F7DC6F]">
                        {item.category}
                      </span>
                      <p className="text-xs text-[#2C1810] mt-1 line-clamp-1 font-medium">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manage Gallery Media */}
          <div className="rounded-3xl bg-[#FFFDF7] border border-[#D4AF37]/60 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/35 pb-4">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7A1C1C] flex items-center gap-2">
                  <Camera className="w-5 h-5 text-[#E67E22]" />
                  Manage Gallery Media ({mediaItems.length})
                </h2>
                <p className="text-xs sm:text-sm text-[#2C1810]/70 mt-0.5">
                  Permanently remove uploaded photos or videos from Cloudinary and the live gallery.
                </p>
              </div>

              <button
                type="button"
                onClick={refreshMedia}
                disabled={mediaLoading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#FAF4E4] text-[#7A1C1C] border border-[#D4AF37]/60 hover:bg-[#E67E22]/15 transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#E67E22] ${
                    mediaLoading ? "animate-spin" : ""
                  }`}
                />
                Refresh Media
              </button>
            </div>

            {mediaError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-800">
                {mediaError}
              </div>
            )}

            {mediaLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-52 rounded-2xl bg-[#FAF4E4] border border-[#D4AF37]/30 animate-pulse"
                  />
                ))}
              </div>
            ) : mediaItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D4AF37] py-10 text-center text-sm text-[#2C1810]/70">
                No uploaded photos or videos found in Cloudinary yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaItems.map((item) => {
                  const isConfirming = confirmMediaId === item.id;
                  const isDeleting = deletingMediaId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl overflow-hidden border border-[#D4AF37]/50 bg-[#FAF4E4] flex flex-col justify-between"
                    >
                      <div className="relative bg-black/5">
                        {item.resourceType === "video" ? (
                          <div className="relative bg-black">
                            <video
                              src={item.src}
                              poster={item.posterUrl}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full h-44 object-cover bg-black block"
                            />
                            <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#7A1C1C]/90 text-[#F7DC6F] border border-[#D4AF37]/60">
                              <Play className="w-2.5 h-2.5 fill-current" />
                              Video
                            </span>
                          </div>
                        ) : (
                          <Image
                            src={item.src}
                            alt={item.caption}
                            width={400}
                            height={300}
                            unoptimized
                            className="w-full h-44 object-cover"
                          />
                        )}
                      </div>

                      <div className="p-3.5 bg-[#FFFDF7] flex-1 flex flex-col justify-between gap-3 border-t border-[#D4AF37]/30">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#7A1C1C] text-[#F7DC6F]">
                              {item.category}
                            </span>
                            <span className="text-[11px] text-[#2C1810]/55">
                              {new Date(item.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-[#2C1810] mt-1.5 line-clamp-2">
                            {item.caption}
                          </p>
                        </div>

                        {item.isDemo ? (
                          <span className="text-[11px] text-[#2C1810]/55 italic">
                            Sample preview item
                          </span>
                        ) : isConfirming ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteMedia(item)}
                              disabled={isDeleting}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-60"
                            >
                              {isDeleting ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                              {isDeleting ? "Deleting..." : "Confirm Delete"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmMediaId(null)}
                              disabled={isDeleting}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FAF4E4] text-[#2C1810] border border-[#D4AF37]/50 hover:bg-[#E67E22]/10"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmMediaId(item.id)}
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Manage Guest Blessings */}
          <div className="rounded-3xl bg-[#FFFDF7] border border-[#D4AF37]/60 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/35 pb-4">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7A1C1C] flex items-center gap-2">
                  <MessageSquareHeart className="w-5 h-5 text-[#E67E22]" />
                  Manage Guest Blessings ({blessings.length})
                </h2>
                <p className="text-xs sm:text-sm text-[#2C1810]/70 mt-0.5">
                  Review and remove comments from the Guest Blessings wall.
                </p>
              </div>

              <button
                type="button"
                onClick={refreshBlessings}
                disabled={blessingsLoading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#FAF4E4] text-[#7A1C1C] border border-[#D4AF37]/60 hover:bg-[#E67E22]/15 transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#E67E22] ${
                    blessingsLoading ? "animate-spin" : ""
                  }`}
                />
                Refresh Blessings
              </button>
            </div>

            {blessingsError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-800">
                {blessingsError}
              </div>
            )}

            {blessingsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-24 rounded-2xl bg-[#FAF4E4] border border-[#D4AF37]/30 animate-pulse"
                  />
                ))}
              </div>
            ) : blessings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D4AF37] py-10 text-center text-sm text-[#2C1810]/70">
                No guest blessings found.
              </div>
            ) : (
              <div className="space-y-3">
                {blessings.map((item) => {
                  const isConfirming = confirmBlessingId === item.id;
                  const isDeleting = deletingBlessingId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#D4AF37]/45 bg-[#FAF4E4]/55 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-heading font-bold text-base text-[#7A1C1C]">
                            {item.name}
                          </p>
                          {item.relation && (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#FFFDF7] text-[#7A1C1C]/80 border border-[#D4AF37]/45">
                              {item.relation}
                            </span>
                          )}
                          <span className="text-[11px] text-[#2C1810]/55">
                            {new Date(item.createdAt).toLocaleString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-[#2C1810]/85 leading-relaxed">
                          {item.message}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {isConfirming ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDeleteBlessing(item)}
                              disabled={isDeleting}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-60"
                            >
                              {isDeleting ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                              {isDeleting ? "Deleting..." : "Confirm Delete"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmBlessingId(null)}
                              disabled={isDeleting}
                              className="px-3 py-2 rounded-lg text-xs font-medium bg-[#FFFDF7] text-[#2C1810] border border-[#D4AF37]/50 hover:bg-[#FAF4E4]"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmBlessingId(item.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
