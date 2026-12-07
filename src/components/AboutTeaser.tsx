import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";

/**
 * About me (тизер на головній): лінійний портрет-маска (колір `text`, по висоті тексту,
 * файл public/images/portrait-line.png уже віддзеркалений), лід, текст і «read more».
 */
export function AboutTeaser() {
  return (
    <Section id="about" label="about me">
      <div className="grid gap-x-[79px] gap-y-32 min-[641px]:grid-cols-[235px_minmax(0,1fr)]">
        {/* Висоту ряду задає текст; портрет розтягується до неї (на мобільному — за пропорцією). */}
        <div className="relative aspect-[900/972] w-full max-w-[260px] min-[641px]:aspect-auto min-[641px]:max-w-none">
          <div
            role="img"
            aria-label="Line drawing portrait of Olha Melnyk"
            className="absolute inset-0 bg-text [mask-image:url(/images/portrait-line.png)] [mask-position:left_top] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url(/images/portrait-line.png)] [-webkit-mask-position:left_top] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
          />
        </div>

        <div className="flex flex-col">
          <p className="max-w-[407px] font-display text-about-lead font-medium leading-[1.4] tracking-tight text-text">
            I’m a Junior UX/UI Designer with a background in architecture
          </p>
          <div className="mt-16 flex flex-col items-start gap-24 min-[861px]:flex-row min-[861px]:items-end min-[861px]:justify-between">
            <p className="max-w-[572px] font-body text-body font-normal leading-[1.4] text-text-body">
              My architectural background shaped the way I approach design — thinking
              in systems, understanding structure and paying attention to detail.
              <br />
              Today, I apply this perspective to creating clear, intuitive digital
              products.
            </p>
            <ArrowLink href="/about" className="shrink-0">read more</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
