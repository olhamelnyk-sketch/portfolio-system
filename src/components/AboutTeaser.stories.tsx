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
**Що це.** Тизер «about me»: чорно-біле фото, лід, текст про вас.

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`Section\` з фото й текстом.

**Варіанти й стани.**
- Телефон: портрет на всю ширину колонки, під ним текст.
- Від 641px: фото ліворуч (235px завширшки, заввишки з текст), текст праворуч.
- Фото: \`src/assets/portrait.jpg\`, на телефоні з пропорцією \`aspect-portrait\`, далі за висотою тексту (\`object-cover\`, обрізається знизу, обличчя лишається). Поки зображення вантажиться, видно сірий фон \`placeholder\`.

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
