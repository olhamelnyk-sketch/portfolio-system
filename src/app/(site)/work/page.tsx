import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ArrowLink } from "@/components/ArrowLink";
import { Reveal } from "@/components/Reveal";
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
          revealContent={false}
          topClassName="pt-12"
          before={
            <ArrowLink back iconOnly href="/">
              back
            </ArrowLink>
          }
        >
          {groups.length > 0 ? (
            <div className="flex flex-col gap-16 min-[641px]:gap-20">
              {/* Кожна група на всю ширину, картки в два стовпчики; у першої (головної) більший заголовок. */}
              {groups.map((g, n) => (
                <section key={g.value} aria-labelledby={`work-${g.value}`}>
                  <Reveal>
                    <h2
                      id={`work-${g.value}`}
                      className={`font-display font-medium leading-heading tracking-tight text-text ${n === 0 ? "text-contact" : "text-about-lead"}`}
                    >
                      {g.title}
                    </h2>
                    <p className="mt-2 max-w-[640px] font-body text-body whitespace-pre-line font-normal leading-text text-text-body">
                      {g.description}
                    </p>
                  </Reveal>
                  <div className="mt-8 grid gap-12 min-[641px]:mt-12 min-[641px]:grid-cols-2">
                    {g.projects.map((p, i) => (
                      // Дві картки в ряд входять по черзі.
                      <Reveal key={p.href} step={i % 2} className="flex">
                        <WorkCard {...p} className="flex-1" />
                      </Reveal>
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
