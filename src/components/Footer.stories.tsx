import { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Footer } from './Footer';

type Args = { theme: 'light' | 'dark' };

function Demo({ theme }: Args) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return <Footer />;
}

const meta: Meta<Args> = {
  title: 'Components/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Футер сайту: «© 2026 Olha Melnyk» ліворуч, «Tallinn, Estonia» праворуч. Пошту тут не дублюємо.

**Параметри.**
- Власних параметрів немає: текст вписаний у компонент.
- У Controls \`theme\` лише ставить тему для перегляду.

**Варіанти й стани.**
- Один вигляд: фон \`footer-bg\`, текст \`footer-text\`, шрифт \`font-body\`, розмір \`text-small\`.
- Не інтерактивний: наведення й фокусу немає.
- Адаптив: колонка \`max-w-page\` з бічними полями \`gutter\`; на вузькому екрані рядки переходять один під одним, від 641px мінімальна висота й вирівнювання по центру.

**Токени.** \`footer-bg\`, \`footer-text\`, \`font-body\`, \`text-small\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Один раз у \`layout\`, під усіма сторінками. Для контактів бери блок Contact, а не футер.

**Як брати в код.**
\`\`\`tsx
import { Footer } from "@/components/Footer";

<Footer />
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
