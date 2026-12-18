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
  const groups = await getAllWork();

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
          {groups.length > 0 ? (
            <div className="flex flex-col gap-16 min-[641px]:gap-20">
              {groups.map((g, i) => (
                <section key={g.value} aria-labelledby={`work-${g.value}`}>
                  {/* Перша група головна: більші картки в два стовпчики. Решта тихіші: менші картки в три. */}
                  <h2
                    id={`work-${g.value}`}
                    className={`font-display font-medium leading-heading tracking-tight text-text ${i === 0 ? "text-contact" : "text-about-lead"}`}
                  >
                    {g.title}
                  </h2>
                  <p className="mt-2 max-w-[640px] font-body text-body font-normal leading-text text-text-body">{g.description}</p>
                  <div
                    className={`mt-8 grid gap-12 min-[641px]:mt-12 ${i === 0 ? "min-[641px]:grid-cols-2" : "min-[641px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-8"}`}
                  >
                    {g.projects.map((p) => (
                      <WorkCard key={p.href} {...p} />
                    ))}
                  </div>
                </section>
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
