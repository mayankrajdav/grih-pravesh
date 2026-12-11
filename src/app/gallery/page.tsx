import type { Metadata } from "next";
import { ToranBanner } from "@/components/FestiveDecor";
import { FloatingPetals } from "@/components/MotionEffects";
import { Navbar } from "@/components/Navbar";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Footer } from "@/components/Footer";
import { EVENT_CONFIG } from "@/lib/event-config";

export const metadata: Metadata = {
  title: `Photo Gallery | ${EVENT_CONFIG.title}`,
  description: `Browse all photos and videos from the ${EVENT_CONFIG.title} of ${EVENT_CONFIG.familyName}.`,
};

export default function FullGalleryPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingPetals />
      <ToranBanner />
      <Navbar />

      <main className="relative z-10 flex-1">
        <PhotoGallery mode="full" />
      </main>

      <Footer />
    </div>
  );
}
