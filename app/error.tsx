"use client";

import { useEffect } from "react";
import ConceptNote from "@/components/ui/ConceptNote";
import { reportError } from "@/lib/report";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[noratun] route error", error);
    // the console is nobody's inbox — send it somewhere a person will see
    reportError(error, "route");
  }, [error]);

  return (
    <div className="n-stop">
      <span className="code">Error</span>
      <h1>
        SOMETHING
        <br />
        CAME LOOSE
      </h1>
      <p>The page failed to draw. Trying again usually fixes it; what you typed may need typing again.</p>
      <nav aria-label="Recover">
        <button className="n-pill" type="button" onClick={() => reset()}>
          Try again <span aria-hidden>↻</span>
        </button>
        <a href="/">The homes</a>
        <a href="/contact">Contact</a>
      </nav>
      {error.digest && (
        <p style={{ fontSize: 12 }}>
          Reference <code>{error.digest}</code>
        </p>
      )}
      <ConceptNote />
    </div>
  );
}
