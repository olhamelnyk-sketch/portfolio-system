import { Inter, Jura, Instrument_Serif, Major_Mono_Display } from "next/font/google";

/*
 * Шрифти сайту. Змінні (--font-inter тощо) підключаються до токенів
 * --font-display / --font-body / --font-accent / --font-logo у globals.css (@theme).
 * Кирилиця є лише в Inter і Jura; Instrument Serif і Major Mono Display її не мають
 * (у Google Fonts для них тільки латиниця), тому там subsets: ["latin"].
 */
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const jura = Jura({
  variable: "--font-jura",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const majorMono = Major_Mono_Display({
  variable: "--font-major-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
