import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CopyEmail } from './CopyEmail';

const meta = {
  title: 'Components/CopyEmail',
  component: CopyEmail,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Адреса пошти великим текстом з підкресленням і кнопкою копіювання в буфер обміну. Використовується в блоці Contact.

**Параметри.**
- \`email\`: адреса пошти.

**Варіанти й стани.**
- Default: адреса \`text\`, підкреслена, \`font-body\`, розмір \`text-email\`; кнопка з іконкою \`copy\`, рамка \`text\`, кути \`rounded-card\`.
- Hover: адреса й рамка кнопки стають \`accent\`, фон кнопки \`accent-tint\`.
- Підказка над кнопкою: «copy» при наведенні й при фокусі з клавіатури; фон \`text\`, текст \`bg\`, шрифт \`font-body\` \`text-small\`, прямі кути, відступ від кнопки 8px. Для скрінрідерів вона прихована (\`aria-hidden\`), їм слугує \`aria-label\`.
- Скопійовано: іконка змінюється на \`check\`, а підказка на «copied»; обидва лишаються 2 секунди; для скрінрідерів з'являється повідомлення «Email address copied».
- Focus (Tab): стандартний контур сайту \`accent\`.
- Якщо буфер обміну недоступний, адреса лишається працювати як посилання \`mailto\`.

**Токени.** \`text\`, \`bg\`, \`accent\`, \`accent-tint\`, \`font-body\`, \`text-email\`, \`rounded-card\`, \`Icon\` (\`copy\`, \`check\`).

**Коли використовувати.** Для головної контактної пошти. Для довгих списку контактів бери звичайні посилання.

**Як брати в код.**
\`\`\`tsx
import { CopyEmail } from "@/components/CopyEmail";

<CopyEmail email="name@mail.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: { email: { control: 'text' } },
  args: { email: 'name@mail.com' },
} satisfies Meta<typeof CopyEmail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
