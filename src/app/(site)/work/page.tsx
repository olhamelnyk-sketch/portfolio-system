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
              {/* Перша група головна: на всю ширину, картки в два стовпчики. Решта групи стоять поруч у тих самих двох стовпчиках. */}
              {[groups.slice(0, 1), groups.slice(1)].map((row, r) =>
                row.length === 0 ? null : (
                  <div key={r} className="grid gap-16 min-[641px]:grid-cols-2 min-[641px]:gap-12">
                    {row.map((g) => (
                      <section key={g.value} aria-labelledby={`work-${g.value}`} className={r === 0 ? "min-[641px]:col-span-2" : "flex flex-col"}>
                        <h2
                          id={`work-${g.value}`}
                          className={`font-display font-medium leading-heading tracking-tight text-text ${r === 0 ? "text-contact" : "text-about-lead"}`}
                        >
                          {g.title}
                        </h2>
                        <p className={`mt-2 max-w-[640px] font-body text-body whitespace-pre-line font-normal leading-text text-text-body ${r === 0 ? "" : "min-[641px]:min-h-[2lh] min-[1280px]:min-h-0"}`}>{g.description}</p>
                        <div className={`mt-8 min-[641px]:mt-12 ${r === 0 ? "grid gap-12 min-[641px]:grid-cols-2" : "flex flex-1 flex-col gap-12"}`}>
                          {g.projects.map((p) => (
                            <WorkCard key={p.href} {...p} className={r === 0 ? undefined : "flex-1"} />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ),
              )}
            </div>
          ) : (
            <p className="font-body text-body leading-text text-text-body">Case studies are coming soon.</p>
          )}
        </Section>
      </main>
    </ViewTransition>
  );
}
