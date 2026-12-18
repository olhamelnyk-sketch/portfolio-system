import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";
import { Section } from "./Section";
import { BehanceIcon, LinkedInIcon } from "./SocialIcons";

const EMAIL = "olhamelnyk2@gmail.com";

const LINKEDIN_URL = "https://www.linkedin.com/in/olha-melnyk-designer/";
const BEHANCE_URL = "https://www.behance.net/olhamelnyk5";

const social =
  "inline-flex size-[48px] items-center justify-center rounded-control text-accent transition-colors " +
  "hover:outline hover:outline-1 hover:outline-offset-2 hover:outline-text active:outline active:outline-1 active:outline-offset-2 active:outline-text";

export function Contact() {
  return (
    <Section
      id="contact"
      label="contact"
      contentClassName="mt-8 min-[641px]:mt-12"
      bottomClassName="pb-[100px]"
    >
      <h3 className="font-display text-contact font-bold leading-[1.3] tracking-tight text-text">
        Open to Junior <br className="min-[641px]:hidden" />
        UX/UI{" "}
        <span className="font-accent font-normal text-accent">designer</span> roles.
      </h3>
      <p className="mt-4 max-w-(--measure-contact) font-body text-body font-normal leading-text text-text-body">
        Interested in opportunities with product companies and digital agencies.{" "}
        <br className="hidden lg:block" />
        Based in Tallinn, open to hybrid and remote roles.
      </p>

      {/* На всіх екранах: пошта, під нею значки й кругла кнопка CV. */}
      <div className="mt-8 flex w-fit flex-col gap-6">
        <CopyEmail email={EMAIL} />

        <div className="flex items-center gap-6">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener" aria-label="LinkedIn" className={social}>
            <LinkedInIcon width={48} height={48} />
          </a>
          <a href={BEHANCE_URL} target="_blank" rel="noopener" aria-label="Behance" className={social}>
            <BehanceIcon width={48} height={48} />
          </a>
          {/* Кругла кнопка «CV» без фону (лише тонка рамка), розміру значків (48px); підказка «download» над нею при наведенні й фокусі */}
          <span className="group relative inline-flex shrink-0">
            <a
              href="/cv.pdf"
              download
              aria-label="Download CV"
              className="inline-flex size-[48px] shrink-0 items-center justify-center rounded-control border border-text font-body text-small font-normal leading-label text-text transition-colors hover:border-accent hover:bg-accent-tint hover:text-accent active:border-accent active:bg-accent-tint active:text-accent"
            >
              CV
              <Icon name="download" size={14} strokeWidth={1.25} className="relative top-px" />
            </a>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap bg-text px-3 py-2 font-body text-small leading-label text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
              download
            </span>
          </span>
        </div>
      </div>

      <ContactForm className="mt-16 min-[641px]:mt-20" />
    </Section>
  );
}
