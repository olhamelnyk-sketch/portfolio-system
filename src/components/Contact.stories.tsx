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
**Що це.** Блок «contact»: заклик, короткий опис, пошта з кнопкою копіювання, значки LinkedIn та Behance і під ними форма заявки \`ContactForm\`. Остання секція перед футером.

**Параметри.** Власних параметрів немає: вміст вписаний у секцію. Складається з \`Section\` (без розділювача), \`CopyEmail\`, \`LinkedInIcon\`, \`BehanceIcon\`, \`ContactForm\` (відступ над формою 48px, від 641px — 64px).

**Варіанти й стани.**
- Заголовок \`font-display\` (\`text-contact\`) з акцентним словом «designer» (\`font-accent\`, \`accent\`).
- Значки соцмереж кольору \`accent\`; при наведенні напівпрозорі; мають \`aria-label\`.
- Адаптив (перевіряйте через Viewport): до 861px пошта й значки в колонку, від 861px в один рядок; з 1024px опис іде у два рядки, а значки вирівняні по правому краю його тексту.
- Розділювача внизу немає: далі йде футер.

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`font-display\`, \`font-accent\`, \`font-body\`, \`text-contact\`, \`text-body\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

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
