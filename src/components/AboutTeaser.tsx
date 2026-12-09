import { Button } from "./Button";
import { Icon } from "./Icon";
import { Section } from "./Section";

/**
 * About me (тизер на головній): лінійний портрет-маска (колір `text`, по висоті тексту,
 * файл public/images/portrait-line.png уже віддзеркалений), лід, текст і кнопка CV під портретом.
 */
export function AboutTeaser() {
  return (
    <Section id="about" label="about me">
      {/* Телефон: портрет, текст, кнопка CV на всю ширину. Від 641px: портрет і CV в лівій колонці, текст праворуч. */}
      <div className="grid gap-x-20 gap-y-8 min-[641px]:grid-cols-[235px_minmax(0,1fr)] min-[641px]:grid-rows-[auto_1fr] min-[641px]:gap-y-4">
        <div className="relative aspect-portrait w-full min-[641px]:col-start-1 min-[641px]:row-start-1">
          {/* Поки фото немає: сіра заглушка `placeholder`, як в обкладинок робіт. Коли з'явиться
              public/images/portrait-line.png, тут знову малюється лінійний портрет (маска bg-text). */}
          <div
            role="img"
            aria-label="Portrait of Olha Melnyk (placeholder)"
            className="absolute inset-0 bg-placeholder"
          />
        </div>

        <div className="min-[641px]:col-start-2 min-[641px]:row-span-2 min-[641px]:row-start-1">
          {/* Ширину блоку задає заголовок (w-fit, до 572px); абзаци не розширюють блок (w-0) і
              тягнуться на всю його ширину (min-w-full), тож правий край у них спільний із заголовком. */}
          <div className="flex w-fit max-w-[572px] flex-col">
            <p className="font-display text-about-lead font-medium leading-text tracking-tight text-text">
              {/* «a background» не розривається (телефон); з lg «in architecture» з нового рядка. */}
              I’m a Junior UX/UI Designer with a{"\u00a0"}background{" "}
              <br className="hidden lg:block" />
              in architecture
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              My experience in architecture taught me to look beyond individual elements
              and understand how everything works together. I developed a structured
              approach to problem-solving, a strong sense of visual balance and attention
              to detail.
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              Now, I bring these skills into digital design, focusing on creating intuitive
              experiences where functionality and visual clarity work hand in hand.
            </p>
          </div>
        </div>

        <Button
          href="/cv.pdf"
          download
          variant="outline"
          fullWidth
          className="min-[641px]:col-start-1 min-[641px]:row-start-2 min-[641px]:self-start"
        >
          download CV <Icon name="download" size={16} strokeWidth={1.875} />
        </Button>
      </div>
    </Section>
  );
}
