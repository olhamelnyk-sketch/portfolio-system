import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";
import { WorkCard } from "./WorkCard";

const projects = [
  {
    title: "WellMedic+",
    meta: "Health care SaaS platform",
    metaEnd: "Team of 3",
    description:
      "Study project. My contribution focused on the patient experience, from registration and doctor search to appointment booking and payment.",
  },
  {
    title: "DigiDiary",
    meta: "Mobile school app",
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
    >
      <div className="grid gap-x-[min(76px,var(--gutter))] gap-y-12 min-[641px]:grid-cols-2">
        {projects.map((p) => (
          <WorkCard key={p.title} {...p} />
        ))}
      </div>
      {/* TODO: посилання «view all projects» додамо пізніше */}
      <div className="mt-8 flex justify-end min-[641px]:mt-12">
        <ArrowLink href="#">view all projects</ArrowLink>
      </div>
    </Section>
  );
}
