/**
 * Футер: «© 2026 Olha Melnyk» ліворуч, «Tallinn, Estonia» праворуч.
 * Фон `footer-bg`, текст `footer-text`, 16px Jura. Пошту тут не дублюємо.
 */
export function Footer() {
  return (
    <footer className="bg-footer-bg px-gutter py-24 text-footer-text min-[641px]:min-h-[88px] min-[641px]:py-0 flex items-center">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-24 gap-y-8 w-full font-body text-[16px] leading-[1.2]">
        <p>© 2026 Olha Melnyk</p>
        <p>Tallinn, Estonia</p>
      </div>
    </footer>
  );
}
