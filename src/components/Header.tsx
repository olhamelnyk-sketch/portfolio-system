import { LogoLink } from "./LogoLink";
import { Navigation } from "./Navigation";
import { SmartHeader } from "./SmartHeader";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Хедер: логотип «olha melnyk» у два рядки ліворуч, праворуч меню і перемикач теми.
 * Фон `header-bg`, висота `--nav-height`, лінії під ним немає.
 * «Розумний»: ховається при прокрутці вниз, зʼявляється при прокрутці вгору (SmartHeader).
 * Клік на логотип на головній плавно скролить нагору (LogoLink).
 */
export function Header() {
  return (
    <SmartHeader className="bg-header-bg px-gutter shadow-header">
      <div className="mx-auto flex h-[var(--nav-height)] max-w-page items-center justify-between">
        <LogoLink
          className="font-logo text-[17px] leading-[0.995] tracking-[-0.1em] text-text transition-colors hover:text-accent min-[381px]:text-[20px] min-[641px]:text-[26px]"
        >
          <span className="block">olha</span>
          <span className="block">melnyk</span>
        </LogoLink>

        <div className="flex items-center gap-4 min-[381px]:gap-6 lg:gap-10">
          <Navigation
            menuExtra={
              <ThemeToggle className="border-transparent! hover:border-transparent!" />
            }
          />
          {/* Вужче 370px перемикач теми лежить усередині бургер-меню */}
          <div className="hidden min-[370px]:flex">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </SmartHeader>
  );
}
