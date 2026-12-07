import { Button } from "./Button";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";
import { Section } from "./Section";
import { BehanceIcon, LinkedInIcon } from "./SocialIcons";

const EMAIL = "olhamelnyk2@gmail.com";

const LINKEDIN_URL = "https://www.linkedin.com/in/olha-melnyk-designer/";
const BEHANCE_URL = "https://www.behance.net/olhamelnyk5";

const social =
  "inline-flex size-[40px] items-center justify-center text-accent transition-opacity hover:opacity-70";

export function Contact() {
  return (
    <Section
      id="contact"
      label="contact"
      divider={false}
      contentClassName="mt-32 min-[641px]:mt-[45px]"
    >
      <h3 className="font-display text-contact font-bold leading-[1.3] tracking-tight text-text">
        Open to Junior <br className="min-[641px]:hidden" />
        UX/UI{" "}
        <span className="font-accent font-normal text-accent">designer</span> roles.
      </h3>
      <p className="mt-16 max-w-[728px] font-body text-body font-normal leading-[1.4] text-text-body">
        Interested in opportunities with product companies and digital agencies.
        Based in Tallinn, open to hybrid and remote roles.
      </p>

      <div className="mt-32 flex flex-col gap-24 min-[861px]:mt-16 min-[861px]:min-h-[110px] min-[861px]:max-w-[839px] min-[861px]:flex-row min-[861px]:items-center min-[861px]:justify-between">
        {/* Мобільна: колонка шириною пошти, «CV» притиснута до правого краю кнопки копіювання. */}
        <div className="flex w-fit flex-col gap-24 min-[861px]:contents">
          <CopyEmail email={EMAIL} />

          <div className="flex items-center gap-24">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" aria-label="LinkedIn" className={social}>
              <LinkedInIcon />
            </a>
            <a href={BEHANCE_URL} target="_blank" rel="noopener" aria-label="Behance" className={social}>
              <BehanceIcon />
            </a>
            <Button href="/cv.pdf" download variant="outline" compact thin className="ml-auto min-[861px]:ml-0">
              CV <Icon name="download" size={16} strokeWidth={1.25} />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
