import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";
import { WorkCard } from "./WorkCard";

const projects = [
  {
    title: "WellMedic+",
    meta: "01 - Health care SaaS platform",
    metaEnd: "Team of 3",
    description:
      "Study project. My contribution focused on the patient experience, from registration and doctor search to appointment booking and payment.",
  },
  {
    title: "DigiDiary",
    meta: "02 - Mobile school app",
    metaEnd: "Team of 2",
    description:
      "Study project. My contribution included designing most of the student-facing app screens, focusing on navigation and everyday usability.",
  },
];

export function SelectedWork() {
  return (
    <Section
      id="work"
      label="selected work"
      action={
        // TODO: підставити посилання на профіль Behance
        <ArrowLink href="#" target="_blank" rel="noopener">
          see all
        </ArrowLink>
      }
    >
      <div className="grid gap-x-[76px] gap-y-32 min-[641px]:grid-cols-2">
        {projects.map((p) => (
          <WorkCard key={p.title} {...p} />
        ))}
      </div>
    </Section>
  );
}
