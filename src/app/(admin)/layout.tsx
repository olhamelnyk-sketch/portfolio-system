import type { Metadata } from "next";
import { KeystaticApp } from "./keystatic/keystatic";

export const metadata: Metadata = {
  title: "Content admin — Olha Melnyk",
  robots: { index: false, follow: false },
};

// Окремий кореневий layout адмінки: без шапки, футера й стилів сайту.
// Keystatic малює весь інтерфейс сам; children (порожня сторінка) лишається, щоб Next.js не відкидав сегмент.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
