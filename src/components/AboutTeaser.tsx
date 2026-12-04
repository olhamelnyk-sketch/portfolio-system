import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";

/**
 * About me (тизер на головній): лінійний портрет-маска (900 / 972, колір `text`,
 * файл public/images/portrait-line.png уже віддзеркалений), лід, текст і «read more».
 */
export function AboutTeaser() {
  return (
    <Section id="about" label="about me">
      <div className="grid items-center gap-x-[76px] gap-y-32 min-[641px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div
          role="img"
          aria-label="Line drawing portrait of Olha Melnyk"
          className="aspect-[900/972] w-full max-w-[260px] bg-text [mask-image:url(/images/portrait-line.png)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url(/images/portrait-line.png)] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain] min-[641px]:max-w-none"
        />

        <div className="flex flex-col items-start gap-24">
          <p className="font-display text-about-lead font-semibold leading-[1.4] tracking-tight text-text">
            I’m a Junior UX/UI Designer with a background in architecture.
          </p>
          <p className="font-body text-about font-normal leading-[1.4] text-text">
            My architectural background shaped the way I approach design — thinking
            in systems, understanding structure and paying attention to detail.
            <br />
            Today, I apply this perspective to creating clear, intuitive digital
            products.
          </p>
          <ArrowLink href="/about">read more</ArrowLink>
        </div>
      </div>
    </Section>
  );
}
