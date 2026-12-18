import { ViewTransition } from "react";
import { AboutTeaser } from "@/components/AboutTeaser";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { getFeaturedWork } from "@/lib/work";

// Читання CMS в окремому компоненті без props, щоб сама сторінка лишалась синхронною.
async function FeaturedWork() {
  return <SelectedWork projects={await getFeaturedWork()} />;
}

export default function Home() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className="flex-1">
        <Hero />
        <FeaturedWork />
        <AboutTeaser />
        <Contact />
      </main>
    </ViewTransition>
  );
}
