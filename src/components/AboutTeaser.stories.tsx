import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AboutTeaser } from './AboutTeaser';

const meta = {
  title: 'Sections/AboutTeaser',
  component: AboutTeaser,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Тизер «about me»: портрет (поки сіра заглушка), лід, текст про вас і кнопка «download CV».

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`Section\` і \`Button\` (\`outline\`) з іконкою завантаження.

**Варіанти й стани.**
- Телефон: портрет на всю ширину колонки, під ним текст, далі кнопка «download CV» на всю ширину.
- Від 641px: портрет і кнопка в лівій колонці (ширина портрета), текст праворуч.
- Портрет: заглушка \`placeholder\` з пропорцією \`aspect-portrait\`; коли з'явиться файл \`portrait-line.png\`, малюється лінійний портрет кольору \`text\`.
- Кнопка веде на \`/cv.pdf\` (файлу поки немає) і завантажує його (\`download\`).

**Токени.** \`text\`, \`text-body\`, \`placeholder\`, \`line\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-body\`, \`aspect-portrait\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Один раз на головній після Selected work.

**Як брати в код.**
\`\`\`tsx
import { AboutTeaser } from "@/components/AboutTeaser";

<AboutTeaser />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof AboutTeaser>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
