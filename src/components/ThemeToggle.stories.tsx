import { useEffect } from 'react';
import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ThemeToggle } from './ThemeToggle';

type Args = ComponentProps<typeof ThemeToggle> & { theme: 'light' | 'dark' };

function Demo({ theme, ...props }: Args) {
  // Ставить тему так само, як це робить сайт: атрибут data-theme на <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return <ThemeToggle {...props} />;
}

const meta: Meta<Args> = {
  title: 'Components/ThemeToggle',
  component: ThemeToggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Перемикач світлої й темної теми: квадратна кнопка з іконкою (місяць у світлій, сонце в темній; штрих іконки 1,25px).

**Параметри.**
- \`className\`.
- Тема береться з атрибута \`data-theme\` на \`<html>\`; вибір зберігається в \`localStorage["theme"]\`. У Controls перемикач \`theme\` лише ставить стартову тему для перегляду.

**Варіанти й стани.**
- Default: рамка й іконка \`text\`, фон прозорий. Розмір менший на телефоні.
- Hover: рамка й іконка стають \`accent\`, фон \`accent-tint\` (так само, як у другорядної кнопки \`outline\`).
- Focus (Tab): стандартний контур сайту \`accent\`.
- Перемикання: кольори сайту плавно переходять (\`--motion-theme-duration\`), місяць і сонце повертаються й згасають; при \`prefers-reduced-motion\` миттєво.
- Іконки перемикаються CSS-варіантом \`dark:\`, тому сервер і клієнт малюють однакову розмітку.
- \`aria-label\`: «Змінити тему».

**Токени.** \`text\`, \`accent\`, \`accent-tint\`, \`rounded-control\`, \`Icon\` (\`moon\`, \`sun\`).

**Коли використовувати.** Один раз у шапці сайту. Не став кілька перемикачів теми на сторінці.

**Як брати в код.**
\`\`\`tsx
import { ThemeToggle } from "@/components/ThemeToggle";

<ThemeToggle />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    theme: { control: 'inline-radio', options: ['light', 'dark'], description: 'Стартова тема' },
    className: { table: { disable: true } },
  },
  args: { theme: 'light' },
  render: (args) => <Demo {...args} />,
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
