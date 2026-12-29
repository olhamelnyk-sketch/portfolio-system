// Плавний скрол із власною швидкістю: рідна `behavior: "smooth"` не дає керувати тривалістю.
// Тривалість росте з відстанню (від 700 до 1400 мс), рух повільний на початку й наприкінці.
// Користувач може перервати його колесом, дотиком або клавішею. При prefers-reduced-motion стрибок без анімації.

let stopCurrent: (() => void) | undefined;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Скролить сторінку до позиції `top` (px від верху документа). */
export function smoothScrollTo(top: number) {
  stopCurrent?.();

  const start = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.min(Math.max(top, 0), Math.max(max, 0));
  const distance = Math.abs(to - start);

  if (distance < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: to, behavior: "instant" });
    return;
  }

  const duration = Math.min(1400, 700 + distance * 0.25);
  const startTime = performance.now();
  let frame = 0;
  // Запобіжник: у прихованій вкладці браузер зупиняє кадри, тож у кінці стрибаємо до цілі самі.
  const timer = setTimeout(() => {
    window.scrollTo({ top: to, behavior: "instant" });
    stop();
  }, duration + 150);

  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    stopCurrent = undefined;
  }

  function step(now: number) {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo({ top: start + (to - start) * easeInOutCubic(progress), behavior: "instant" });
    // Розумний хедер на час скролу лишається видимим (див. SmartHeader).
    window.dispatchEvent(new Event("header:keep-visible"));
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  }

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  stopCurrent = stop;
  frame = requestAnimationFrame(step);
}

/** Відступ зверху під розумний хедер (`scroll-padding-top` з globals.css). */
export function scrollOffset() {
  return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
}

/**
 * Клік по посиланню на секцію головної: на головній плавно скролить до секції (з тією ж швидкістю, що меню)
 * й тримає хедер видимим; на інших сторінках лише тримає хедер видимим, а перехід за `/#section` звичайний.
 */
export function scrollToSectionOnClick(
  e: { preventDefault: () => void },
  section: string,
  pathname: string,
) {
  if (pathname !== "/") {
    // Перехід на головну сам прокручує до секції: хедер не має сховатися від цього скролу.
    window.dispatchEvent(new Event("header:keep-visible"));
    return;
  }
  const target = document.getElementById(section);
  if (!target) return;

  e.preventDefault();
  window.dispatchEvent(new Event("header:keep-visible"));
  smoothScrollTo(target.getBoundingClientRect().top + window.scrollY - scrollOffset());
  history.replaceState(null, "", `/#${section}`);
}
