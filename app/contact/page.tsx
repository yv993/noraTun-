import type { Metadata } from "next";
import ContactView from "@/components/ContactView";
import { brand } from "@/lib/content";
import { abs, ogImages } from "@/lib/site";

const description =
  "The contact page of NORATUN, a concept site by Vardan Sahakyan. NORATUN is not a real agency; the phone, email and address are made up.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: abs("/contact") },
  openGraph: {
    title: `Contact — ${brand.full}`,
    description,
    url: abs("/contact"),
    images: ogImages,
  },
};

export default function ContactPage() {
  // no business in the structured data: the contacts on this page are made up
  return <ContactView />;
}
