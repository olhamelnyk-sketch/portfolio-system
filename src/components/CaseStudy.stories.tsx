import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CaseStudy } from './CaseStudy';

const meta = {
  title: 'Sections/CaseStudy',
  component: CaseStudy,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Сторінка кейсу (\`/work/<slug>\`): мета-рядок, назва, опис, обкладинка, роль / інструменти / команда, текст і посилання на Behance та Figma (по правому краю під текстом).

**Параметри.** \`title\`, \`description\`, \`meta\`, \`metaEnd\`, \`role\`, \`tools\`, \`team\`, \`image\`, \`behanceUrl\`, \`figmaUrl\`; текст кейсу передається як \`children\`. На сайті все дає CMS (\`getCase\` у \`src/lib/work.ts\`).

\`metaEnd\`: позначка поруч із типом проєкту через «·», \`text-body\`.

**Варіанти й стани.** Без \`image\` обкладинки немає; без \`tools\`, \`team\`, \`behanceUrl\`, \`figmaUrl\` відповідні рядки не показуються. Обкладинка в пропорції \`cover\`; колонка тексту до 728px.

**Токени.** \`accent\`, \`line\`, \`surface\`, \`text\`, \`text-body\`, \`placeholder\`, \`aspect-cover\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Під кейсом.** Блок «more work» (три \`WorkCard\` і «view all work») та запрошення «contact me» додає сторінка кейсу через \`Section\`; у цей компонент він не входить.

**Коли використовувати.** Лише на сторінці кейсу.

**Як брати в код.**
\`\`\`tsx
import { CaseStudy } from "@/components/CaseStudy";

<CaseStudy {...work}>{content}</CaseStudy>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof CaseStudy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    title: 'Project title',
    description: 'One or two sentences about the project.',
    meta: 'Card label',
    metaEnd: 'Study project',
    role: 'UX/UI Designer',
    tools: ['Figma'],
    team: 'Team of 2',
    behanceUrl: 'https://www.behance.net/',
    children: (
      <>
        <h2>Heading</h2>
        <p>Case study text.</p>
        <ul>
          <li>List item</li>
        </ul>
      </>
    ),
  },
};
