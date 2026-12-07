@AGENTS.md

# Портфоліо Olha Melnyk (portfolio-system)

## Стек

- Next.js (App Router), TypeScript, Tailwind CSS v4.
- Код у `src/`: сторінки в `src/app`, компоненти в `src/components`.
- Токени дизайн-системи оголошені в `src/app/globals.css`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш), тому перед пушем питай мене.

## Токени

Усі значення оголошені в `src/app/globals.css`, опис і таблиці контрастів у [docs/design-system.md](docs/design-system.md). У компонентах не пиши числа й hex напряму, а бери токен.

- Кольори за ролями: `bg`, `surface`, `line`, `text` (заголовки), `text-body` (описи), `accent`, `btn-bg`, `status-border` та інші. Темна тема описана двічі (системна й ручна), правити треба в обох місцях.
- Розміри шрифтів: `--fs-*`, плавні через `clamp()`. Усі описи Jura мають 18px (`text-body`).
- Відступи: `--space-8…32`, `--section-pad`, `--gutter`, `--container`; утиліти названі за px (`p-16` = 16px).
- Нове значення спершу додай у `globals.css` і в `docs/design-system.md`.

## Компоненти

Лежать у `src/components`: `Button` (`primary`, `outline`, `compact`, `thin`), `ArrowLink`, `Icon`, `StatusBadge`, `ThemeToggle`, `WorkCard`, `Section`, `Header` + `SmartHeader` + `ContactNavLink`, `Footer`, `BrainDrawing`, `CopyEmail`, `SocialIcons`; секції головної: `Hero`, `SelectedWork`, `AboutTeaser`, `Contact`. Перш ніж робити нове, перевір, чи немає вже такого.

## Правила

- Товщини: описи Jura 400, кнопки й посилання зі стрілкою 700, мітки секцій 300, меню 400. Тонкі лінії 1–1,5px.
- Розділювачі секцій йдуть по сітці колонки 1200px, а не на всю ширину екрана.
- Після зміни токена чи компонента онови `docs/design-system.md`.

## Посилання

- План сайту: [docs/План сайту-портфоліо — чернетка.md](docs/План%20сайту-портфоліо%20—%20чернетка.md)
- Дизайн-система: [docs/design-system.md](docs/design-system.md)
