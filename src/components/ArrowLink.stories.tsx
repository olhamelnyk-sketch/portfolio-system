import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowLink } from './ArrowLink';

const meta = {
  title: 'Components/ArrowLink',
  component: ArrowLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Посилання зі стрілкою вгору-вправо: «view all work», «read more». Менш важлива дія, ніж кнопка.

**Параметри.**
- \`children\`: текст посилання (рядок).
- \`back\`: стрілка вліво перед текстом (\`arrow-left\`) замість стрілки вгору-вправо; для повернення на сторінку вище («back»).
- \`iconOnly\`: показати лише стрілку, текст лишається для екранних читачів.
- \`history\`: разом із \`back\`; якщо на сторінку прийшли з іншої сторінки сайту, посилання повертає туди (по історії браузера, з тим самим місцем прокрутки), інакше веде на \`href\`.
- \`href\`: адреса (як у \`next/link\`).
- \`className\` та решта атрибутів посилання.

**Варіанти й стани.**
- Default: текст \`text\` (з \`back\` світліший, \`text-body\`), жирність 700, шрифт \`font-body\`, розмір \`text-button\`, стрілка \`Icon\` у кольорі тексту.
- Hover: текст і стрілка стають \`accent\`. З \`back\` ще й стрілка зсувається на 6px вліво (0,5 с); без руху при reduced motion.
- Focus (Tab): стандартний контур сайту \`accent\`.

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`font-body\`, \`text-button\`.

**Коли використовувати.** Для переходу до списку чи сторінки поруч із контентом. Головна дія блоку — це \`Button\`. Текст пиши малими літерами, 2–3 слова.

**Як брати в код.**
\`\`\`tsx
import { ArrowLink } from "@/components/ArrowLink";

<ArrowLink href="/work">view all work</ArrowLink>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: 'text', description: 'Текст' },
    href: { control: 'text' },
    back: { control: 'boolean', description: 'Стрілка вліво перед текстом' },
  },
  args: { children: 'view all work', href: '#' },
} satisfies Meta<typeof ArrowLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
