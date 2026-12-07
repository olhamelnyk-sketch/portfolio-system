import Link from "next/link";
import { ContactNavLink } from "./ContactNavLink";
import { SmartHeader } from "./SmartHeader";
import { ThemeToggle } from "./ThemeToggle";

/** work і about — окремі сторінки; contact — плавний скрол до блоку Contact. */
const linkClass =
  "font-body text-button font-normal leading-[1.4] text-text transition-colors hover:text-accent";

/**
 * Хедер: логотип «olha melnyk» у два рядки ліворуч, праворуч меню і перемикач теми.
 * Фон `header-bg`, висота `--nav-height`, лінії під ним немає.
 * «Розумний»: ховається при прокрутці вниз, зʼявляється при прокрутці вгору (SmartHeader).
 */
export function Header() {
  return (
    <SmartHeader className="bg-header-bg px-gutter">
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[1200px] items-center justify-between">
        <Link
          href="/"
          aria-label="olha melnyk — на головну"
          className="font-logo text-[17px] leading-[0.995] tracking-[-0.1em] text-text transition-colors hover:text-accent min-[381px]:text-[20px] min-[641px]:text-[26px]"
        >
          <span className="block">olha</span>
          <span className="block">melnyk</span>
        </Link>

        <div className="flex items-center gap-[16px] min-[381px]:gap-[24px] lg:gap-[37px]">
          <nav aria-label="Основна навігація">
            <ul className="flex items-center gap-[16px] min-[381px]:gap-[24px] min-[641px]:gap-[36px] lg:gap-[40px]">
              <li>
                <Link href="/work" className={linkClass}>
                  work
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  about
                </Link>
              </li>
              <li>
                <ContactNavLink className={linkClass}>contact</ContactNavLink>
              </li>
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </SmartHeader>
  );
}
