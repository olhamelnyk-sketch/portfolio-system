import type { WorkPreview } from "@/lib/work";
import { ArrowLink } from "./ArrowLink";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { WorkCard } from "./WorkCard";

// Показуються, доки в CMS немає жодного кейсу з прапорцем «Show on the home page».
const placeholders: WorkPreview[] = [
  {
    title: "WellMedic+",
    meta: "Healthcare SaaS platform",
    metaEnd: "Team of 3",
    group: "selected",
    description:
      "Study project. My contribution focused on the patient experience, from registration and doctor search to appointment booking and payment.",
  },
  {
    title: "DigiDiary",
    meta: "Mobile school app",
    metaEnd: "Team of 2",
    group: "selected",
    description:
      "Study project. My contribution included designing most of the student-facing app screens, focusing on navigation and everyday usability.",
  },
];

export function SelectedWork({ projects = [] }: { projects?: WorkPreview[] }) {
  const cards = projects.length > 0 ? projects : placeholders;

  return (
    <Section
      id="work"
      label="selected work"
      // Посилання «view all work» і так додає висоти під картками, тож нижній відступ менший за повний: відстань від карток до «about me» ≈ 210px.
      bottomClassName="pb-12"
      revealContent={false}
    >
      <div className="grid gap-12 min-[641px]:grid-cols-2">
        {cards.map((p, i) => (
          <Reveal key={p.title} step={i % 2} className="flex">
            <WorkCard {...p} className="flex-1" />
          </Reveal>
        ))}
      </div>
      {/* Та сама адреса, що й пункт «work» у меню. */}
      <Reveal className="mt-8 flex justify-end min-[641px]:mt-12">
        <ArrowLink href="/work">view all work</ArrowLink>
      </Reveal>
    </Section>
  );
}
