import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";
import { Section } from "./Section";
import { BehanceIcon, LinkedInIcon } from "./SocialIcons";

const EMAIL = "olhamelnyk2@gmail.com";

// TODO: підставити справжні посилання на LinkedIn і Behance
const LINKEDIN_URL = "#";
const BEHANCE_URL = "#";

const social =
  "inline-flex size-[40px] items-center justify-center text-accent transition-opacity hover:opacity-70";

export function Contact() {
  return (
    <Section id="contact" label="contact" divider={false}>
      <h3 className="font-display text-contact font-bold leading-[1.3] tracking-tight text-text">
        Open to Junior <br className="min-[641px]:hidden" />
        UX/UI{" "}
        <span className="font-accent font-normal text-accent">designer</span> roles.
      </h3>
      <p className="mt-16 max-w-[640px] font-body text-lead font-medium leading-[1.5] text-text">
        Interested in opportunities with product companies and digital agencies.
        Based in Tallinn, open to hybrid and remote roles
      </p>

      <div className="mt-32 flex flex-col gap-24 min-[861px]:flex-row min-[861px]:items-center min-[861px]:justify-between">
        <CopyEmail email={EMAIL} />

        <div className="flex items-center gap-24">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener" aria-label="LinkedIn" className={social}>
            <LinkedInIcon />
          </a>
          <a href={BEHANCE_URL} target="_blank" rel="noopener" aria-label="Behance" className={social}>
            <BehanceIcon />
          </a>
          <a
            href="/cv.pdf"
            download
            className="inline-flex h-[40px] items-center gap-8 font-body text-button font-semibold text-text transition-colors hover:text-accent"
          >
            CV <Icon name="download" size={16} />
          </a>
        </div>
      </div>
    </Section>
  );
}
