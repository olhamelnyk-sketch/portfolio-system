import type { Metadata } from "next";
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
    <main className="flex-1">
      <Section
        id="work"
        label="work"
        headingAs="h1"
        divider={false}
        topClassName="pt-12"
        contentClassName="mt-12"
        before={
          <ArrowLink back iconOnly href="/">
            back
          </ArrowLink>
        }
      >
        {projects.length > 0 ? (
          <div className="grid gap-4 min-[641px]:grid-cols-2 min-[641px]:gap-8">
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
