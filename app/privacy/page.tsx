import type { Metadata } from "next";
import ConceptNote from "@/components/ui/ConceptNote";
import { brand } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${site.name} does and does not collect on this site.`,
  alternates: { canonical: "/privacy" },
};

// True of THIS build. If analytics or a CRM arrive, this page changes in the
// same commit.
export default function PrivacyPage() {
  return (
    <article className="n-legal">
      <h1>What we collect</h1>
      <p>
        Short version: almost nothing. NORATUN is a concept project, not an agency. This site sets no cookies and runs no
        analytics or advertising scripts — which is why nothing asked for your consent when you
        arrived.
      </p>

      <h2>The call-back form</h2>
      <p>
        The form checks what you type and then tells you what happened. If it says that nothing was
        sent, nothing was sent and nothing was saved. If it says that your message was sent, it went
        to Vardan Sahakyan with the name, phone number, email address and text you typed, the date
        and your browser&rsquo;s user-agent string, and it is used only to answer you.
      </p>
      <p>
        To stop floods, the server remembers your IP address in its memory for about ten minutes. It
        is not written to a file or a database.
      </p>
      <p>
        If a page breaks, your browser sends a short error report — the page, the error text and the
        browser&rsquo;s name — so it can be fixed.
      </p>

      <h2>Photographs and fonts</h2>
      <p>
        Fonts and pictures are served from this site itself, so no other host sees your visit through
        us. The pictures are stock photographs and computer-made images. None of them shows a home
        for sale.
      </p>

      <h2>Changes</h2>
      <p>
        If this site ever gains analytics, a booking system or any other data collection, this page
        changes first.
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
