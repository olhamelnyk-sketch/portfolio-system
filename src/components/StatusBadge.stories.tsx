import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StatusBadge } from './StatusBadge';

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Плашка статусу з крапкою, що пульсує: «open to work». Показує, що доступно зараз.

**Параметри.**
- \`children\`: текст плашки (за замовчуванням «open to work»).
- \`className\`.

**Варіанти й стани.**
- Один вигляд: рамка \`status-border\`, текст \`text-body\`, шрифт \`font-body\`, розмір \`text-small\`.
- Крапка \`status-dot\` з кільцем \`status-ring\`, що пульсує; це фіксований статусний колір, він не залежить від теми. При \`prefers-reduced-motion\` пульсація вимкнена.
- Не інтерактивна: наведення й фокусу немає.

**Токени.** \`status-border\`, \`status-dot\`, \`status-ring\`, \`text-body\`, \`font-body\`, \`text-small\`, \`rounded-control\`.

**Коли використовувати.** Для короткого статусу поруч із містом у Hero. Не використовуй як кнопку чи тег: вона нічого не робить при кліку.

**Як брати в код.**
\`\`\`tsx
import { StatusBadge } from "@/components/StatusBadge";

<StatusBadge />
<StatusBadge>available from May</StatusBadge>
\`\`\`
`,
      },
    },
  },
  argTypes: { children: { control: 'text', description: 'Текст' } },
  args: { children: 'open to work' },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
