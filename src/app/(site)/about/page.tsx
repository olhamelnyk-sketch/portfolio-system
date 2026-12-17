import type { Metadata } from "next";
import { AboutTeaser } from "@/components/AboutTeaser";

export const metadata: Metadata = {
  title: "About me — Olha Melnyk",
  description: "Junior UX/UI дизайнерка з бекграундом в архітектурі",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutTeaser divider={false} actions />
    </main>
  );
}
