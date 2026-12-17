import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

// 404 для невідомих адрес: та сама шапка, футер і стилі, що й на сайті.
export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <main className="flex flex-1 items-center justify-center gap-4 font-body text-body text-text-body">
        <h1 className="text-title text-text">404</h1>
        <p>This page could not be found.</p>
      </main>
    </SiteLayout>
  );
}
