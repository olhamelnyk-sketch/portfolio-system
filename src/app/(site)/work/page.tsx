import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { WorkCard } from "@/components/WorkCard";
import { getAllWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work — Olha Melnyk",
};

export default async function WorkPage() {
  const projects = await getAllWork();

  return (
    <main className="flex-1">
      <Section id="work" label="work" headingAs="h1" divider={false}>
        {projects.length > 0 ? (
          <div className="grid gap-x-[min(76px,var(--gutter))] gap-y-12 min-[641px]:grid-cols-2">
            {projects.map((p) => (
              <WorkCard key={p.href} {...p} />
            ))}
          </div>
        ) : (
          <p className="font-body text-body leading-text text-text-body">Case studies are coming soon.</p>
        )}
      </Section>
    </main>
  );
}
