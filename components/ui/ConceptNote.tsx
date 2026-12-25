import { conceptNote } from "@/lib/content";

// The honest line: NORATUN is a concept, and nothing on it is for sale.
export default function ConceptNote({ form = false }: { form?: boolean }) {
  return (
    <p className="n-honest">
      {form ? conceptNote.form : `${conceptNote.note} ${conceptNote.pictures}`}
    </p>
  );
}
