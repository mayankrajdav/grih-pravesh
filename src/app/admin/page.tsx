import type { Metadata } from "next";
import { ToranBanner } from "@/components/FestiveDecor";
import { Navbar } from "@/components/Navbar";
import { AdminUploader } from "@/components/AdminUploader";

export const metadata: Metadata = {
  title: "Host Photo Upload | Grih Pravesh Ceremony",
  description:
    "PIN-protected upload studio for sharing live Grih Pravesh photos to the gallery.",
};

export default function AdminPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ToranBanner />
      <Navbar />
      <main className="flex-1">
        <AdminUploader />
      </main>
    </div>
  );
}
