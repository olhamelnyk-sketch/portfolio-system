import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/app/globals.css';
import { inter, jura, instrumentSerif, majorMono } from '../src/app/fonts';

// Змінні шрифтів, як на <html> у layout (next/font у Storybook layout не бачить).
const fontClasses = [inter, jura, instrumentSerif, majorMono]
  .map((f) => f.variable)
  .join(' ');

// Як у layout: змінні шрифтів стоять на <html>, тому їх бачать і історії, і сторінки docs (MDX).
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(...fontClasses.split(' '));
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className="bg-bg font-body text-text-body">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
