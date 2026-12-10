import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Contact } from './Contact';

const meta = {
  title: 'Sections/Contact',
  component: Contact,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Блок «contact»: заклик, короткий опис, пошта з кнопкою копіювання, значки LinkedIn та Behance з кнопкою CV і форма заявки \`ContactForm\`. Остання секція перед футером.

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`Section\` (без розділювача), \`CopyEmail\`, \`LinkedInIcon\`, \`BehanceIcon\`, \`ContactForm\` (відступ над формою 64px, від 641px — 80px).

**Варіанти й стани.**
- Заголовок \`font-display\` (\`text-contact\`) з акцентним словом «designer» (\`font-accent\`, \`accent\`).
- Значки соцмереж 48px, кольору \`accent\`; при наведенні напівпрозорі; мають \`aria-label\`.
- Кнопка завантаження CV: у рядку зі значками, останньою. Вигляд як у кнопки копіювання біля пошти (коло 48px як значки в Contact, але без заливки: лише рамка \`text\` 1px; напис «CV» тонким шрифтом Jura 300, \`text-small\`, а поруч (в один рядок) іконка завантаження 14px зі штрихом 1,25px); при наведенні й фокусі рамка й іконка \`accent\` з фоном \`accent-tint\`, над кнопкою підказка «download». \`aria-label\`: «Download CV». Веде на \`/cv.pdf\` (файлу поки немає) і завантажує його.
- Адаптив (перевіряйте через Viewport): на всіх екранах пошта, а під нею значки (колонка шириною пошти); з 1024px опис іде у два рядки.
- Розділювача внизу немає: далі йде футер.

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`accent-tint\`, \`bg\`, \`font-display\`, \`font-accent\`, \`font-body\`, \`text-contact\`, \`text-body\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Один раз наприкінці головної. Форма заявки вже всередині (\`ContactForm\`, див. Components/ContactForm).

**Як брати в код.**
\`\`\`tsx
import { Contact } from "@/components/Contact";

<Contact />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
