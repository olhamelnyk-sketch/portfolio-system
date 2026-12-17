import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { inter, instrumentSerif, jura, majorMono } from "../fonts";
import "../globals.css";

// Виконується до малювання сторінки: ставить data-theme зі збереженого
// вибору (localStorage "theme") або з системної теми — щоб не було миготіння.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Olha Melnyk — portfolio",
  description: "Портфоліо дизайнерки Ольги Мельник",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uk"
      suppressHydrationWarning
      className={`${inter.variable} ${jura.variable} ${instrumentSerif.variable} ${majorMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
