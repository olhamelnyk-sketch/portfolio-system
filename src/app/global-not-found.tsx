import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import NotFound from "./(site)/not-found";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

// 404 для невідомих адрес: та сама шапка, футер і стилі, що й на сайті.
export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
}
