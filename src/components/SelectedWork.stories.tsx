import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SelectedWork } from './SelectedWork';

const meta = {
  title: 'Sections/SelectedWork',
  component: SelectedWork,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Блок «selected work»: сітка карток робіт і посилання «view all projects» праворуч під ними.

**Параметри.** \`projects\`: список карток (\`title\`, \`meta\`, \`metaEnd\`, \`description\`, \`image\`). На головній його дає CMS (\`getFeaturedWork\` у \`src/lib/work.ts\`); порожній список показує запасні картки WellMedic+ і DigiDiary. Складається з \`Section\`, \`WorkCard\`, \`ArrowLink\`.

**Варіанти й стани.**
- До 641px картки в одну колонку, від 641px у дві. Проміжок між колонками 76px або менше, якщо бічне поле менше.
- Картки клікабельні, коли в них є \`href\` (поки сторінок кейсів немає, \`href\` не передається; без обкладинки сіра заглушка \`placeholder\`).
- «view all projects» вирівняне по правому краю; поки веде на \`#\`.

**Токени.** \`accent\`, \`line\`, \`text\`, \`text-body\`, \`placeholder\`, \`aspect-cover\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Один раз на головній після Hero. Нові роботи додавай в адмінці Keystatic, а не в код.

**Як брати в код.**
\`\`\`tsx
import { SelectedWork } from "@/components/SelectedWork";

<SelectedWork projects={await getFeaturedWork()} />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof SelectedWork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { projects: [] },
};
