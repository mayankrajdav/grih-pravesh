import React from "react";
import { ToranBanner, MandalaDivider } from "@/components/FestiveDecor";
import { FloatingPetals } from "@/components/MotionEffects";
import { Navbar } from "@/components/Navbar";
import { HeroInvitation } from "@/components/HeroInvitation";
import { ScheduleAndVenue } from "@/components/ScheduleAndVenue";
import { PhotoGallery } from "@/components/PhotoGallery";
import { BlessingsWall } from "@/components/BlessingsWall";
import { Footer } from "@/components/Footer";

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

      <Footer />
    </div>
  );
}
