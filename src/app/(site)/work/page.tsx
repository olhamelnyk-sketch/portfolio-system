import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ArrowLink } from "@/components/ArrowLink";
import { Section } from "@/components/Section";
import { WorkCard } from "@/components/WorkCard";
import { getAllWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work — Olha Melnyk",
};

export default async function WorkPage() {
  const projects = await getAllWork();

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className="flex-1">
        <Section
          id="work"
          label="work"
          headingAs="h1"
          marker={false}
          topClassName="pt-12"
          before={
            <ArrowLink back iconOnly href="/">
              back
            </ArrowLink>
          }
        >
          {projects.length > 0 ? (
            <div className="grid gap-12 min-[641px]:grid-cols-2">
              {projects.map((p) => (
                <WorkCard key={p.href} {...p} />
              ))}
            </div>
          ) : (
            <p className="font-body text-body leading-text text-text-body">Case studies are coming soon.</p>
          )}
        </Section>
      </main>
    </ViewTransition>
  );
}
