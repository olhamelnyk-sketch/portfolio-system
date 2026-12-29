@AGENTS.md

# Портфоліо Olha Melnyk (portfolio-system)

## Стек

- Next.js (App Router), TypeScript, Tailwind CSS v4.
- Код у `src/`: сторінки в `src/app`, компоненти в `src/components`.
- Два окремі кореневі layout (route groups, адреси від них не залежать): сайт у `src/app/(site)/layout.tsx` (сторінки лежать поруч, нові додавай туди), адмінка в `src/app/(admin)/layout.tsx`. Спільного `src/app/layout.tsx` немає. 404 для невідомих адрес: `src/app/global-not-found.tsx`.
- Токени дизайн-системи оголошені в `src/app/globals.css`.

## CMS (Keystatic)

- Зібраний сайт: GitHub-режим (репозиторій `olhamelnyk-sketch/portfolio-system`), збереження з адмінки комітяться одразу в `main`, і Vercel деплоїть сайт. Гілки в адмінці не створюй. Перед локальною роботою роби `git pull`.
- Локально за замовчуванням локальний режим: http://localhost:3000/keystatic (англійською). GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`, адреса http://127.0.0.1:3000/keystatic.
- Змінні GitHub App: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Локально їх у `.env` записує екран налаштування Keystatic, на сайті вони в Environment Variables на Vercel (після зміни потрібен redeploy). Без них збірка проходить, а API адмінки на сайті відповідає 503.
- Конфіг: `keystatic.config.ts` у корені. API адмінки: `src/app/api/keystatic/[...params]/route.ts`.
- Кейси: `content/work/<slug>.mdoc` (поля у frontmatter, текст кейсу в Markdoc).
- Картинки кейсів: `public/images/work/<slug>/`. Теку зі slug Keystatic додає сам, тож `{slug}` у шляхах конфігу не пиши.
- «Selected Work» на головній читає кейси через `getFeaturedWork()` у `src/lib/work.ts`: без чернеток (`draft`), з прапорцем `featured`, за `order`. Доки таких немає, `SelectedWork` показує запасні картки з коду.
- Мета-рядок картки: `cardLabel` / `teamLabel`, а якщо порожні, то категорія й тип проєкту.
- Список усіх опублікованих кейсів: `/work` (`src/app/(site)/work/page.tsx`); доки їх немає, там напис «Case studies are coming soon.».
- Сторінка кейсу: `/work/<slug>` (`src/app/(site)/work/[slug]/page.tsx`, оформлення в `CaseStudy`). Чернетки дають 404. Під кейсом блок «more work»: два наступні за `order` кейси (`getMoreWork`) і «view all work», нижче запрошення написати з кнопкою «contact me». Картки з CMS ведуть на ці сторінки, запасні картки не клікабельні.
- Версія `@markdoc/markdoc` має збігатися з тією, що використовує `@keystatic/core`, інакше не проходить перевірка типів.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш), тому перед пушем питай мене.

## Токени

Усі значення оголошені в `src/app/globals.css`, опис і таблиці контрастів у [docs/design-system.md](docs/design-system.md). Кольори, шрифти, радіуси, пропорції й відступи бери тільки з токенів, hex і rgb не пиши ніколи. Розміри з макета (висота, ширина, розмір іконки, `max-w` блоку, розмір шрифту логотипа, висота рядка, трекінг, незвичні зазори) можна писати значенням у квадратних дужках, якщо токена для них немає. Такі значення перелічені в `docs/design-system.md` («Значення в коді поза токенами»); нове додавай туди.

- Кольори (`--color-*`, стандартну палітру скинуто): `bg`, `surface`, `header-bg`, `line`, `status-border`, `text` (заголовки), `text-body` (описи), `accent`, `accent-tint`, `on-accent`, `btn-bg`, `btn-text`, `btn-hover-bg`, `btn-hover-text`, `accent-hover`, `danger` (помилка), `success` (успіх), `placeholder`, `footer-bg`, `footer-text`, `status-dot`, `status-ring`. Темна тема описана двічі (системна й ручна), правити треба в обох місцях.
- Розміри тексту (`--text-*`, стандартні скинуто; кожен має висоту рядка, частина й трекінг): `display`, `contact`, `section`, `title`, `about-lead`, `email`, `lead`, `button`, `body`, `small`. Висоти рядка: `leading-heading`, `leading-label`, `leading-text`, `leading-loose`. Трекінг: `tracking-tight`. Усі описи Jura мають 18px (`text-body`).
- Шрифти (`--font-*`, підключені в `src/app/fonts.ts`): `display` (Inter), `body` (Jura), `accent` (Instrument Serif), `logo` (Major Mono Display).
- Радіуси (`--radius-*`, стандартні скинуто): `control` (пігулка, 100px: перемикач теми, статус), `card` (прямі кути, 0: кнопки, картки, поле форми).
- Пропорції (`--aspect-*`): `cover`, `portrait`, `brain`.
- Тіні (`--shadow-*`): `header` (ледь помітна синя тінь хедера).
- Відступи: стандартна шкала Tailwind, крок 4px: `2` = 8px, `3` = 12px, `4` = 16px, `6` = 24px, `8` = 32px, `12` = 48px, `16` = 64px, `20` = 80px (`p-4`, `mt-6`, `gap-8`). У нових компонентах беремо лише 8, 12, 16, 24, 32px (`2`, `3`, `4`, `6`, `8`). Лише для сторінок: `py-section`, `px-gutter`, `max-w-page` (1200px); у компонентах їх не бери.
- Нове значення спершу додай у `globals.css` і в `docs/design-system.md`.

## Компоненти

Лежать у `src/components`: `Button` (`primary`, `outline`, `compact`, `thin`), `FormField` (+ `ContactForm`), `Navigation`, `ArrowLink`, `Icon`, `StatusBadge`, `ThemeToggle`, `WorkCard`, `Section`, `Header` + `SmartHeader` + `SectionNavLink` + `LogoLink`, `Footer`, `BrainDrawing`, `CopyEmail`, `SocialIcons`, `CaseStudy`, `WorkTabs` (вкладки на `/work`); секції головної: `Hero`, `SelectedWork`, `AboutTeaser`, `Contact`. Перш ніж робити нове, перевір, чи немає вже такого.

- `FormField`: одне поле на всі форми, нового не створюй. Підпис над полем (`label`), однорядкове або багаторядкове (`multiline`), підказка під полем (`hint`), лічильник символів справа (`counter`: `{ value, max }`, «237 / 1000»), помилка (`error`: межа й текст `danger`, `aria-invalid`, `aria-describedby`, прихований префікс «Помилка:»). Приймає атрибути поля, зокрема `autoComplete` і власний `id` (за ним форма ставить фокус на перше поле з помилкою).

## Форма заявки

- Форма в секції `contact`: `src/components/ContactForm.tsx`. Тексти, поля й правила перевірки лежать у `src/lib/contact.ts`; нових текстів не вигадуй, питай мене.
- Серверна функція (Server Action): `submitContact` у `src/app/actions.ts`. Вона перевіряє поля й пастку для ботів, потім надсилає лист через Resend (`resend.emails.send()`, клієнт створюється всередині функції). Будь-який збій (немає ключа, виняток, `error` у відповіді) не показується як успіх: форма лишається з введеним, над нею повідомлення про збій; причина йде в `console.error` на сервері (без ключа).
- Ключ Resend у змінній `RESEND_API_KEY`: у `.env.local` локально і в Environment Variables на Vercel. Ключ не пиши в код, історії, docs і відповіді.
- Файли `.env*` не відкривай і не читай (`.env*` в `.gitignore`, `.env.local` Git не відстежує). Перевіряти можна лише без читання вмісту: `git check-ignore -v .env.local`.

## Storybook

- Запуск: `npm run storybook` (http://localhost:6006). Історії лежать поруч із компонентами: `src/components/<Компонент>.stories.tsx`; сторінка токенів: `src/stories/Tokens.mdx` (Foundations/Tokens).
- Одна історія на компонент (`Playground`) з перемикачами в Controls і docs: опис, параметри, варіанти й стани, токени за іменами, коли використовувати, як брати в код. `title` латиницею: `Components/Button`.
- Змінив компонент чи токен: оновлюй його історію, docs і `docs/design-system.md`.
- У історіях тільки токени з `@theme`: без hex, класів зі стандартної палітри (`text-white`, `bg-black`, `text-sm`) і без значень у квадратних дужках для кольорів, шрифтів, відступів і радіусів. Розміри з макета в дужках допустимі (див. «Токени»).
- Нова історія іноді не підхоплює стилі Tailwind: якщо клас «не працює», перезапусти Storybook.

## Правила

- Товщини: описи Jura 400, кнопки й посилання зі стрілкою 700, мітки секцій 300, меню 400. Тонкі лінії 1–1,5px.
- Розділювачі секцій йдуть по сітці колонки 1200px, а не на всю ширину екрана.
- Після зміни токена чи компонента онови `docs/design-system.md`.
- Перед пушем запусти `npm run build`: пуш у `main` публікує сайт, і збірка має проходити.
- Нового компонента не створюй, якщо схожий уже є: розшир наявний або зроби для нього історію.

## Посилання

- План сайту: [docs/План сайту-портфоліо — чернетка.md](docs/План%20сайту-портфоліо%20—%20чернетка.md)
- Дизайн-система: [docs/design-system.md](docs/design-system.md)
