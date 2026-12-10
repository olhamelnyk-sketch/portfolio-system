import Image from "next/image";
import portrait from "../assets/portrait.jpg";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Section } from "./Section";

/**
 * About me (тизер на головній): чорно-біле фото (src/assets/portrait.jpg), лід і текст.
 * Від 641px фото завширшки 235px і заввишки з текст (обрізається знизу, обличчя лишається).
 */
export function AboutTeaser({ divider = true, actions = false }: { divider?: boolean; actions?: boolean }) {
  return (
    <Section id="about" label="about me" divider={divider}>
      {/* Телефон: фото (пропорція aspect-portrait), потім текст. Від 641px: фото ліворуч на висоту тексту, текст праворуч. */}
      <div className="grid gap-x-20 gap-y-8 min-[641px]:grid-cols-[var(--size-portrait)_minmax(0,1fr)]">
        <div className="relative aspect-portrait w-full min-[641px]:aspect-auto">
          <Image
            src={portrait}
            alt="Portrait of Olha Melnyk"
            fill
            sizes="(max-width: 640px) 100vw, 282px"
            className="rounded-card bg-placeholder object-cover object-top"
          />
        </div>

        <div>
          {/* Ширину блоку задає заголовок (w-fit, до 572px); абзаци не розширюють блок (w-0) і
              тягнуться на всю його ширину (min-w-full), тож правий край у них спільний із заголовком. */}
          <div className="flex w-fit max-w-(--measure-about) flex-col">
            <p className="font-display text-about-lead font-medium leading-text tracking-tight text-text">
              {/* «a background» не розривається (телефон); з lg «in architecture» з нового рядка. */}
              I’m a Junior UX/UI Designer with a{"\u00a0"}background{" "}
              <br className="hidden lg:block" />
              in architecture
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              My experience in architecture taught me to look beyond individual elements
              and understand how everything works together. I developed a structured
              approach to problem-solving, a strong sense of visual balance, and attention
              to detail.
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              Now, I bring these skills into digital design, focusing on creating intuitive
              experiences where functionality and visual clarity work hand in hand.
            </p>
          </div>

          {/* Кнопки лише на сторінці /about (actions): «contact me» → /contact, «download CV» → /cv.pdf. */}
          {actions && (
            <div className="mt-8 flex flex-col gap-5 min-[641px]:flex-row">
              <Button href="/contact" fullWidth className="min-[641px]:w-auto">
                contact me
              </Button>
              <Button href="/cv.pdf" download variant="outline" fullWidth className="min-[641px]:w-auto">
                download CV <Icon name="download" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
