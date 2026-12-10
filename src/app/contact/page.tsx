import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Olha Melnyk",
  description: "Контакти Ольги Мельник: пошта, LinkedIn, Behance, CV і форма заявки",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <Contact />
    </main>
  );
}
