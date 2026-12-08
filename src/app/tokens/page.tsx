import { ArrowLink } from "@/components/ArrowLink";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { WorkCard } from "@/components/WorkCard";
import { Button } from "@/components/Button";

const colors = [
  ["bg", "bg-bg"],
  ["surface", "bg-surface"],
  ["header-bg", "bg-header-bg"],
  ["line", "bg-line"],
  ["text", "bg-text"],
  ["text-muted", "bg-text-muted"],
  ["text-body", "bg-text-body"],
  ["accent", "bg-accent"],
  ["on-accent", "bg-on-accent"],
  ["btn-bg", "bg-btn-bg"],
  ["btn-text", "bg-btn-text"],
  ["placeholder", "bg-placeholder"],
  ["footer-bg", "bg-footer-bg"],
  ["footer-text", "bg-footer-text"],
  ["danger", "bg-danger"],
];

export const metadata = { title: "Design tokens" };

export default function Tokens() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-[1200px] px-gutter py-section">
        <p className="font-body text-section font-semibold uppercase text-accent">
          design tokens
        </p>
        <h1 className="mt-16 font-display text-display font-bold leading-[1.185] tracking-tight">
          Make it <em className="font-accent font-normal text-accent">clear</em>
        </h1>
        <p className="mt-24 font-display text-title font-semibold tracking-tight">
          Inter — заголовки
        </p>
        <p className="mt-8 font-body text-lead font-medium text-text-muted">
          Jura — основний текст, меню, кнопки.
        </p>
        <p className="mt-8 font-logo text-[26px] tracking-[-0.1em]">
          olha melnyk
        </p>

        <div className="mt-32 flex flex-wrap gap-[20px]">
          <Button>View work</Button>
          <Button variant="outline">Download CV</Button>
          <Button href="#contact">As link</Button>
          <Button disabled>Disabled</Button>
        </div>

        <div className="mt-24 flex gap-[36px]">
          <ArrowLink href="#work">view all projects</ArrowLink>
          <ArrowLink href="#about">read more</ArrowLink>
        </div>

        <div className="mt-24 flex items-center gap-24">
            <StatusBadge />
        </div>

        <ul className="mt-32 grid grid-cols-2 gap-16 sm:grid-cols-4">
          {colors.map(([name, cls]) => (
            <li key={name} className="text-[14px]">
              <div className={`h-[64px] border border-text/30 ${cls}`} />
              <span className="mt-8 block">{name}</span>
            </li>
          ))}
        </ul>
      </div>

      <Section id="work" label="selected work">
        <div className="grid gap-x-[76px] gap-y-32 sm:grid-cols-2">
          <WorkCard
            href="#work-1"
            title="Project name"
            meta="Product design · 2024"
            description="Короткий опис роботи: що за проєкт і яка була моя роль."
          />
          <WorkCard
            title="Without link"
            meta="Branding · 2023"
            description="Картка без посилання, з заглушкою замість обкладинки."
          />
        </div>
      </Section>

      <Section id="about" label="about me">
        <p className="max-w-[640px] font-body text-lead font-medium">
          Остання секція без лінії: вміст секції йде під міткою.
        </p>
      </Section>

      <Section id="contact" label="contact" divider={false}>
        <p className="font-body text-lead font-medium">Якір для пункту меню contact.</p>
      </Section>
    </main>
  );
}
