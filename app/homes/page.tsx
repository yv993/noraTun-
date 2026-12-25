import type { Metadata } from "next";
import HomesView from "@/components/HomesView";
import { brand, listings } from "@/lib/content";
import { abs, ogImages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Available homes",
  description:
    "Seventeen made-up homes with plans, bedrooms and areas: town houses in Yerevan, forest houses in Dilijan, lake houses at Sevan. A concept site by Vardan Sahakyan.",
  alternates: { canonical: abs("/homes") },
  openGraph: {
    title: `Available homes — ${brand.full}`,
    description:
      "Town houses in Yerevan, forest houses in Dilijan, lake houses at Sevan. A concept site; the homes are made up.",
    url: abs("/homes"),
    images: ogImages,
  },
};

export default function HomesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    description: "Made-up homes on a concept site",
    name: `Available homes — ${brand.full}`,
    numberOfItems: listings.length,
    itemListElement: listings.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${l.name} — ${l.kind}, ${l.place}`,
    })),
  };
  return (
    <>
      <HomesView />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
