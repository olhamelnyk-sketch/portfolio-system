import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WorkTabs } from './WorkTabs';

const meta = {
  title: 'Components/WorkTabs',
  component: WorkTabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Вкладки груп робіт на \`/work\`.

**Параметри.** \`tabs\`: \`{ value, title, description, content }\`. \`value\` потрапляє в адресу (\`#concept\`), тож повернення з кейсу відкриває ту саму вкладку.

**Варіанти й стани.** Активна вкладка: \`accent\` з рискою; інші: \`text\`, при наведенні на комп'ютері й натисканні \`accent\`. Клавіатура: стрілки, Home, End.

**Токени.** \`accent\`, \`text\`, \`text-body\`, \`line\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-body\`.

**Коли використовувати.** Коли список робіт поділений на групи.

**Як брати в код.**
\`\`\`tsx
import { WorkTabs } from "@/components/WorkTabs";

<WorkTabs tabs={[{ value: "selected", title: "Case studies", description: "…", content: <Cards /> }]} />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof WorkTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    tabs: [
      { value: 'selected', title: 'Case studies', description: 'First group.', content: 'Cards' },
      { value: 'concept', title: 'Redesigns', description: 'Second group.', content: 'Other cards' },
    ],
  },
};
