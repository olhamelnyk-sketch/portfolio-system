import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olha Melnyk — portfolio",
  description: "Портфоліо дизайнерки Ольги Мельник",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
