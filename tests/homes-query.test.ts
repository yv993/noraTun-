import { describe, expect, it } from "vitest";
import { TYPOLOGIES } from "@/lib/content";
import {
  DEFAULT_FILTERS,
  filtersFromParams,
  filtersToQuery,
  type Filters,
} from "@/lib/homesQuery";

const read = (q: string) => filtersFromParams(new URLSearchParams(q));

describe("the /homes filters as search params", () => {
  it("writes nothing for the defaults, so the unfiltered list is plain /homes", () => {
    expect(filtersToQuery(DEFAULT_FILTERS)).toBe("");
    expect(read("")).toEqual(DEFAULT_FILTERS);
  });

  it("writes the documented shape, keys in a fixed order", () => {
    const f: Filters = {
      sort: "smallest",
      beds: "3plus",
      typology: "Duplex",
      place: "Dilijan",
    };
    expect(filtersToQuery(f)).toBe(
      "place=dilijan&type=duplex&beds=3&sort=area-asc",
    );
  });

  it("round-trips every typology, place, bedroom and sort value", () => {
    for (const typology of TYPOLOGIES)
      for (const place of ["all", "Yerevan", "Dilijan", "Sevan"] as const)
        for (const beds of ["any", "1", "2", "3plus"] as const)
          for (const sort of ["relevant", "smallest", "largest"] as const) {
            const f: Filters = { place, typology, beds, sort };
            expect(read(filtersToQuery(f))).toEqual(f);
          }
  });

  it("keeps a param that is not ours and replaces the ones that are", () => {
    expect(
      filtersToQuery(
        { ...DEFAULT_FILTERS, place: "Sevan" },
        "utm_source=mail&place=yerevan&sort=area-desc",
      ),
    ).toBe("utm_source=mail&place=sevan");
  });
});
