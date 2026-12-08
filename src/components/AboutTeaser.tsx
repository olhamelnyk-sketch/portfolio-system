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
      <div className="grid gap-x-[80px] gap-y-8 min-[641px]:grid-cols-[235px_minmax(0,1fr)] min-[641px]:grid-rows-[auto_1fr] min-[641px]:gap-y-4">
        <div className="relative aspect-portrait w-full max-w-[260px] min-[641px]:col-start-1 min-[641px]:row-start-1 min-[641px]:max-w-none">
          <div
            role="img"
            aria-label="Line drawing portrait of Olha Melnyk"
            className="absolute inset-0 bg-text [mask-image:url(/images/portrait-line.png)] [mask-position:left_top] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url(/images/portrait-line.png)] [-webkit-mask-position:left_top] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
          />
        </div>

        <div className="flex flex-col min-[641px]:col-start-2 min-[641px]:row-span-2 min-[641px]:row-start-1">
          <p className="max-w-[407px] font-display text-about-lead font-medium leading-text tracking-tight text-text">
            I’m a Junior UX/UI Designer with a background in architecture
          </p>
          <p className="mt-4 max-w-[572px] font-body text-body font-normal leading-text text-text-body">
            My architectural background shaped the way I approach design — thinking
            in systems, understanding structure and paying attention to detail.
            <br />
            Today, I apply this perspective to creating clear, intuitive digital
            products.
          </p>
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
