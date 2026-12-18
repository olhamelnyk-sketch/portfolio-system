import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Navigation } from './Navigation';
import { ThemeToggle } from './ThemeToggle';

type Args = ComponentProps<typeof Navigation> & { themeInMenu: boolean };

const meta: Meta<Args> = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Меню сайту: «work», «about», «contact». Від 370px пункти стоять у рядок, на вужчому екрані меню згортається в бургер.

**Параметри.**
- \`items\`: пункти \`{ label, href }\`. За замовчуванням три пункти сайту. Адреса виду \`/#секція\` плавно скролить до секції головної (повільніше за стандартний скрол браузера, тривалість 0,7–1,4 с).
- \`active\`: \`label\` активного пункту; він отримує \`aria-current="page"\`.
- \`menuExtra\`: додатковий вміст у бургер-меню під пунктами (на сайті там перемикач теми).
- \`className\`.

**Варіанти й стани.**
- Default: текст \`text\`, шрифт \`font-body\`, розмір \`text-button\`.
- Hover: текст \`accent\`.
- Бургер (вужче 370px): панель плавно проявляється й виїжджає на 8px, бургер і хрестик перетікають з поворотом (\`--motion-fast-duration\`); при \`prefers-reduced-motion\` миттєво.
- Focus: контур \`accent\` з відступом (видно при Tab).
- Активний пункт: текст \`accent\` і підкреслення.
- Від 370px: пункти в рядок. Проміжок між ними 16px, від 381px 24px, від 641px 36px, від 1024px 40px.
- Вужче 370px: бургер-кнопка без рамки (три лінії, при відкритті хрестик) з \`aria-expanded\` і \`aria-label\`. Відкрите меню лежить поверх контенту (не зсуває сторінку), фон \`header-bg\`, рамка \`line\`. Закривається клавішею Escape (фокус повертається на кнопку), кліком поза меню або вибором пункту.

**Токени.** \`text\`, \`accent\`, \`line\`, \`header-bg\`, \`font-body\`, \`text-button\`, \`rounded-card\`.

**Коли використовувати.** Для головного меню сайту в шапці. Для посилання зі стрілкою в тексті бери \`ArrowLink\`, для дії — \`Button\`. Більше чотирьох-п'яти пунктів у рядок не вміщається.

**Як брати в код.**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation active="about" />
<Navigation items={[{ label: "work", href: "/work" }]} />
\`\`\`
Вужчий екран перевіряйте через Viewport у тулбарі Storybook.
`,
      },
    },
  },
  argTypes: {
    active: { control: 'select', options: ['', 'work', 'about', 'contact'], description: 'Активний пункт' },
    items: { table: { disable: true } },
    menuExtra: { table: { disable: true } },
    themeInMenu: { control: 'boolean', description: 'Перемикач теми всередині бургер-меню' },
  },
  args: { active: 'about', themeInMenu: true },
  decorators: [
    (Story) => (
      <div className="flex justify-end bg-header-bg p-4">
        <Story />
      </div>
    ),
  ],
  render: ({ themeInMenu, ...args }) => (
    <Navigation
      {...args}
      menuExtra={
        themeInMenu ? (
          <ThemeToggle className="border-transparent! hover:border-transparent!" />
        ) : undefined
      }
    />
  ),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
