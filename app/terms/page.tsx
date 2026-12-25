import type { Metadata } from "next";
import ConceptNote from "@/components/ui/ConceptNote";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms",
  description: "What this site is and is not.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="n-legal">
      <h1>Terms of use</h1>
      <p>
        This site is a concept project by Vardan Sahakyan. NORATUN is not a real agency. The homes,
        their areas, availability and completion dates are made up, and nothing here is for sale.
      </p>

      <h2>Accuracy</h2>
      <p>
        Do not rely on anything here when you buy, sell or rent a home. The towns are real; the
        addresses, the phone number and the email address are not.
      </p>

      <h2>Imagery</h2>
      <p>
        The pictures are stock photographs and computer-made images, and the plans are computer-made
        study sheets. None of them shows a home for sale.
      </p>

      <div className="foot">
        <span>
          {brand.full} · {brand.year}
        </span>
        <a href="/">Back to the site</a>
      </div>
      <ConceptNote />
    </article>
  );
}
