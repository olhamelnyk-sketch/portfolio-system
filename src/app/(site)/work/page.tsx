import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ArrowLink } from "@/components/ArrowLink";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WorkCard } from "@/components/WorkCard";
import { WorkTabs } from "@/components/WorkTabs";
import { getAllWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work — Olha Melnyk",
};

export default async function WorkPage() {
  const groups = await getAllWork();

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className="flex-1">
        <Section
          id="work"
          label="all work"
          hideLabel
          contentClassName=""
          headingAs="h1"
          revealContent={false}
          topClassName="pt-10"
          above={
            <ArrowLink back href="/">
              back
            </ArrowLink>
          }
        >
          {groups.length > 0 ? (
            <WorkTabs
              tabs={groups.map(({ value, title, description, projects }) => ({
                value,
                title,
                description,
                content: (
                  <>
                    <h2 className="sr-only">{title}</h2>
                    <div className="grid gap-12 min-[641px]:grid-cols-2">
                      {projects.map((p, i) => (
                        // Дві картки в ряд входять по черзі.
                        <Reveal key={p.href} step={i % 2} className="flex">
                          <WorkCard {...p} className="flex-1" />
                        </Reveal>
                      ))}
                    </div>
                  </>
                ),
              }))}
            />
          ) : (
            <p className="font-body text-body leading-text text-text-body">Case studies are coming soon.</p>
          )}
        </Section>
      </main>
    </ViewTransition>
  );
}
