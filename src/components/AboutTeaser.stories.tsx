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
**Що це.** Тизер «about me»: чорно-біле фото, лід, текст про вас і кнопка CV.

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`Section\` (до 1280px кнопка CV передана в слот \`action\`, праворуч від мітки) і внутрішнього посилання «CV» з іконкою завантаження.

**Варіанти й стани.**
- Телефон: портрет на всю ширину колонки, під ним текст.
- Від 641px: фото ліворуч (235px завширшки, заввишки з текст), текст праворуч.
- Кнопка CV: до 1280px (телефон, планшет) у рядку мітки «about me», по правому краю колонки; від 1280px поруч із заголовком, праворуч від тексту, верх на рівні заголовка. Вигляд як у кнопки копіювання в Contact (рамка \`text\` 1px, висота 40px, прямі кути): напис «CV» тонким шрифтом (Jura 300, як у тонкої кнопки) і іконка завантаження зі штрихом 1,25px. При наведенні рамка й текст стають \`accent\` з фоном \`accent-tint\`, над кнопкою з'являється підказка «download» (також при фокусі з клавіатури). \`aria-label\`: «Download CV».
- Фото: \`src/assets/portrait.jpg\`, на телефоні з пропорцією \`aspect-portrait\`, далі за висотою тексту (\`object-cover\`, обрізається знизу, обличчя лишається). Поки зображення вантажиться, видно сірий фон \`placeholder\`.
- Кнопка веде на \`/cv.pdf\` (файлу поки немає) і завантажує його (\`download\`).

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`accent-tint\`, \`bg\`, \`placeholder\`, \`line\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-body\`, \`aspect-portrait\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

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
