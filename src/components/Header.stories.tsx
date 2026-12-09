import { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Header } from './Header';

type Args = { theme: 'light' | 'dark' };

function Demo({ theme }: Args) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return (
    <div>
      <Header />
      <main className="px-gutter">
        <div className="mx-auto h-screen max-w-page pt-12 font-body text-body leading-text text-text-body">
          Прокрутіть сторінку вниз: шапка ховається. Прокрутіть вгору: шапка повертається.
        </div>
        <div className="mx-auto h-screen max-w-page font-body text-body leading-text text-text-body">
          Ще контент для прокрутки.
        </div>
      </main>
    </div>
  );
}

const meta: Meta<Args> = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Шапка сайту: логотип «olha melnyk» у два рядки ліворуч, праворуч меню (work, about, contact) і перемикач теми. Складається з \`SmartHeader\` (поведінка при прокрутці), \`Navigation\` (меню; усередині \`SectionNavLink\` для плавного скролу до секцій), \`LogoLink\` (логотип), \`ThemeToggle\`.

**Параметри.**
- Власних параметрів немає: пункти меню вписані в компонент.
- У Controls \`theme\` лише ставить тему для перегляду.

**Варіанти й стани.**
- «Розумна» шапка: прилипає до верху, ховається при прокрутці вниз, з'являється при прокрутці вгору. Завжди видна на самому верху й коли фокус усередині шапки. При \`prefers-reduced-motion\` анімації немає.
- Фон \`header-bg\`, висота \`--nav-height\`, бічні поля \`gutter\`, колонка \`max-w-page\`. Лінії під шапкою немає, замість неї ледь помітна синя тінь \`shadow-header\` (токен \`--header-shadow\`), яка зникає, коли шапку сховано.
- Логотип і пункти меню: default \`text\`, hover \`accent\`, focus (Tab) контур \`accent\`.
- «about» і «contact» плавно скролять до секцій головної й тримають шапку видимою на час скролу; на інших сторінках ведуть на \`/#секція\`. «work» веде на окрему сторінку \`/work\`. Скрол плавний і трохи повільніший за стандартний (0,7–1,4 с залежно від відстані); колесо, дотик чи клавіша його перериває; при \`prefers-reduced-motion\` стрибок без анімації.
- Логотип на головній плавно скролить нагору й прибирає \`#секція\` з адреси; на інших сторінках веде на головну.
- Адаптив: від 370px пункти меню в рядок (проміжок 16px, від 381px 24px, від 641px 36px, від 1024px 40px); вужче 370px меню згортається в бургер-кнопку, а перемикач теми переїжджає всередину відкритого меню; меню лежить поверх контенту й закривається Escape. Розмір логотипа росте з шириною. Перевіряйте через Viewport у тулбарі.

**Токени.** \`header-bg\`, \`shadow-header\`, \`text\`, \`accent\`, \`font-logo\`, \`font-body\`, \`text-button\`, \`px-gutter\`, \`max-w-page\`, \`--nav-height\`.

**Коли використовувати.** Один раз у \`layout\`, над усіма сторінками. Не дублюй шапку в секціях.

**Як брати в код.**
\`\`\`tsx
import { Header } from "@/components/Header";

<Header />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    theme: { control: 'inline-radio', options: ['light', 'dark'], description: 'Тема' },
  },
  args: { theme: 'light' },
  render: (args) => <Demo {...args} />,
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
