import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { Section } from "./Section";
import { BehanceIcon, LinkedInIcon } from "./SocialIcons";

const EMAIL = "olhamelnyk2@gmail.com";

const LINKEDIN_URL = "https://www.linkedin.com/in/olha-melnyk-designer/";
const BEHANCE_URL = "https://www.behance.net/olhamelnyk5";

const social =
  "inline-flex size-[40px] items-center justify-center rounded-control text-accent transition-colors " +
  "hover:outline hover:outline-1 hover:outline-offset-2 hover:outline-text dark:hover:outline-none dark:hover:text-accent-hover";

export function Contact() {
  return (
    <Section
      id="contact"
      label="contact"
      divider={false}
      contentClassName="mt-8 min-[641px]:mt-12"
      bottomClassName="pb-[100px]"
    >
      <h3 className="font-display text-contact font-bold leading-[1.3] tracking-tight text-text">
        Open to Junior <br className="min-[641px]:hidden" />
        UX/UI{" "}
        <span className="font-accent font-normal text-accent">designer</span> roles.
      </h3>
      <p className="mt-4 max-w-[728px] font-body text-body font-normal leading-text text-text-body">
        Interested in opportunities with product companies and digital agencies.{" "}
        <br className="hidden lg:block" />
        Based in Tallinn, open to hybrid and remote roles.
      </p>

      {/* На всіх екранах: пошта, під нею значки (колонка шириною пошти). */}
      <div className="mt-8 flex w-fit flex-col gap-6">
        <CopyEmail email={EMAIL} />

        <div className="flex items-center gap-6">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener" aria-label="LinkedIn" className={social}>
            <LinkedInIcon />
          </a>
          <a href={BEHANCE_URL} target="_blank" rel="noopener" aria-label="Behance" className={social}>
            <BehanceIcon />
          </a>
        </div>
      </div>

      <ContactForm className="mt-12 min-[641px]:mt-16" />
    </Section>
  );
}
