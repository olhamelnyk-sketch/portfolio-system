import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Hero } from './Hero';

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Перший екран: місто й статус «open to work», заголовок з мозком, роль «Junior UX/UI Designer», опис і дві дії.

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`StatusBadge\`, \`BrainDrawing\`, \`Button\` (\`primary\` і \`outline\`).

**Варіанти й стани.**
- Заголовок \`font-display\` (\`text-display\`) з акцентним словом «clear» (\`font-accent\`, \`accent\`).
- Вхід: при завантаженні блоки з'являються по черзі (клас \`enter\`, \`--motion-stagger\`); щоб побачити знову, перезавантажте історію. При \`prefers-reduced-motion\` без руху.
- Роль на плашці \`accent-tint\`, опис \`text-body\`, мозок кольору \`text\`.
- Адаптив (перевіряйте через Viewport): до 641px усе в колонку й кнопки на всю ширину; 641–1024px мозок під заголовком, «to clear» разом на другому рядку; від 1024px заголовок і мозок в один рядок, опис і кнопки теж в один рядок. У темній темі до 1024px кнопка «see work» одразу \`accent\`.

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`accent-tint\`, \`line\`, \`font-display\`, \`font-body\`, \`font-accent\`, \`text-display\`, \`text-title\`, \`text-body\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Один раз на початку головної сторінки.

**Як брати в код.**
\`\`\`tsx
import { Hero } from "@/components/Hero";

<Hero />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
