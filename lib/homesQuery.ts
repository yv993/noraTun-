import { TYPOLOGIES, type Typology } from "@/lib/content";

// ============================================================================
// The /homes filters as a URL. The four controls are search params, so a
// filtered list can be linked, reloaded and come back to with the back button:
//
//   /homes?place=dilijan&type=duplex&beds=3&sort=area-asc
//
// A default is never written (an unfiltered list is plain /homes), the keys
// always come out in the same order, and a value nobody recognises is read
// as its default instead of emptying the grid. Params that are not ours
// (a campaign tag, say) are left where they are.
// ============================================================================

export const PLACES = ["Yerevan", "Dilijan", "Sevan"] as const;
export type Place = (typeof PLACES)[number] | "all";
export type Beds = "any" | "1" | "2" | "3plus";
export type Sort = "relevant" | "smallest" | "largest";

export type Filters = {
  place: Place;
  typology: Typology | "all";
  beds: Beds;
  sort: Sort;
};

export const DEFAULT_FILTERS: Filters = {
  place: "all",
  typology: "all",
  beds: "any",
  sort: "relevant",
};

/** the search-param names, in the order they are written */
export const FILTER_KEYS = ["place", "type", "beds", "sort"] as const;

/** "Garden + lower level" → "garden-lower-level" */
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const BEDS_OUT: Record<Exclude<Beds, "any">, string> = {
  "1": "1",
  "2": "2",
  "3plus": "3", // "3" in the URL means three or more, as the chip says 3+
};
const SORT_OUT: Record<Exclude<Sort, "relevant">, string> = {
  smallest: "area-asc",
  largest: "area-desc",
};

type ParamsLike = { get(key: string): string | null };

export function filtersFromParams(sp: ParamsLike): Filters {
  const raw = (k: string) => (sp.get(k) ?? "").trim().toLowerCase();

  const p = raw("place");
  const place = PLACES.find((x) => x.toLowerCase() === p) ?? "all";

  const t = raw("type");
  const typology = TYPOLOGIES.find((x) => slug(x) === t) ?? "all";

  const b = raw("beds");
  const beds: Beds =
    b === "1" || b === "2"
      ? b
      : b === "3" || b === "3plus" || b === "3+"
        ? "3plus"
        : "any";

  const s = raw("sort");
  const sort: Sort =
    s === "area-asc" || s === "smallest"
      ? "smallest"
      : s === "area-desc" || s === "largest"
        ? "largest"
        : "relevant";

  return { place, typology, beds, sort };
}

/** The query string (no leading "?") for these filters. `base` is the
 *  current query: any param of someone else's in it is kept, ours are
 *  rewritten. Empty string = nothing to say = plain /homes. */
export function filtersToQuery(f: Filters, base = ""): string {
  const out = new URLSearchParams(base);
  for (const k of FILTER_KEYS) out.delete(k);
  if (f.place !== "all") out.set("place", f.place.toLowerCase());
  if (f.typology !== "all") out.set("type", slug(f.typology));
  if (f.beds !== "any") out.set("beds", BEDS_OUT[f.beds]);
  if (f.sort !== "relevant") out.set("sort", SORT_OUT[f.sort]);
  return out.toString();
}

export const sameFilters = (a: Filters, b: Filters) =>
  a.place === b.place &&
  a.typology === b.typology &&
  a.beds === b.beds &&
  a.sort === b.sort;
