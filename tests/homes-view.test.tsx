// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { listings, type Listing } from "@/lib/content";

// ============================================================================
// /homes, rendered in a DOM and driven the way a visitor drives it: by the
// chip names a screen reader hears. The expectations are computed from the
// real seventeen listings, so the test checks the UI against the data rather
// than against numbers copied into it.
// ============================================================================

// ---- the boundary: animation and the Next runtime --------------------------

// GSAP has nothing to animate in jsdom (and matchMedia does not exist there).
// Every call is a chainable no-op; callbacks are never run.
vi.mock("gsap", () => {
  const chain: Record<string, unknown> = new Proxy(
    {},
    { get: (_t, k) => (k === "then" ? undefined : () => chain) },
  );
  return { default: chain, gsap: chain };
});
vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { refresh: vi.fn(), create: vi.fn() },
}));
vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

// next/navigation: the router records what it was asked for, and the search
// params are whatever the "address bar" (`url`) holds when a component reads.
const nav = vi.hoisted(() => ({
  url: "",
  replace: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace, push: vi.fn() }),
  usePathname: () => "/homes",
  useSearchParams: () => new URLSearchParams(nav.url),
}));

import HomesView from "@/components/HomesView";

beforeEach(() => {
  nav.url = "";
  // a real router updates the address and then the search params; this one
  // does the same, synchronously
  nav.replace.mockImplementation((href: string) => {
    nav.url = href.split("?")[1] ?? "";
    window.history.replaceState(null, "", href);
  });
  window.history.replaceState(null, "", "/homes");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  // jsdom has no matchMedia; answer as a reader with reduced motion would,
  // which is also the state in which no animation code runs
  window.matchMedia = ((q: string) => ({
    matches: q.includes("reduce"),
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  cleanup();
  nav.replace.mockReset();
});

// ---- helpers ----------------------------------------------------------------

const TOTAL = listings.length;
const shownText = () => screen.getByRole("status").textContent;
/** the ids of the cards on screen, in order */
const cardIds = () =>
  screen
    .getAllByRole("link")
    .map((a) => a.getAttribute("href") ?? "")
    .filter((h) => /^\/homes\/[^/]+$/.test(h))
    .map((h) => h.slice("/homes/".length));
const byId = (id: string) => listings.find((l) => l.id === id) as Listing;
const places = () => screen.getByRole("navigation", { name: "Places" });
const set = (name: string) => screen.getByRole("group", { name });
const chip = (scope: HTMLElement, name: string) =>
  within(scope).getByRole("button", { name });
const resetBtn = () =>
  screen.getByRole("button", { name: "Reset" }) as HTMLButtonElement;

// ---- the catalogue filters -------------------------------------------------

describe("/homes filters", () => {
  it("opens on all seventeen homes", () => {
    render(<HomesView />);
    expect(TOTAL).toBe(17);
    expect(shownText()).toBe(`${TOTAL} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(listings.map((l) => l.id));
    expect(resetBtn().disabled).toBe(true);
  });

  it("filters by place: the count and the cards follow", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    await user.click(chip(places(), "Dilijan"));

    const want = listings.filter((l) => l.place === "Dilijan");
    expect(want.length).toBeGreaterThan(0);
    expect(want.length).toBeLessThan(TOTAL);
    expect(shownText()).toBe(`${want.length} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(want.map((l) => l.id));
    expect(chip(places(), "Dilijan").getAttribute("aria-pressed")).toBe("true");
  });

  it("filters by typology and narrows further by bedrooms", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    await user.click(chip(set("Typology"), "Garden + lower level"));
    const typed = listings.filter((l) => l.typology === "Garden + lower level");
    expect(shownText()).toBe(`${typed.length} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(typed.map((l) => l.id));

    await user.click(chip(set("Bedrooms"), "3+"));
    const both = typed.filter((l) => (l.bedrooms ?? 0) >= 3);
    expect(both.length).toBeGreaterThan(0);
    expect(both.length).toBeLessThan(typed.length);
    expect(shownText()).toBe(`${both.length} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(both.map((l) => l.id));
  });

  it("sorts by area both ways, a home with no area last either way", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    const areas = () => cardIds().map((id) => byId(id).area);
    const numbered = listings.filter((l) => l.area !== null).length;

    await user.click(chip(set("Sort by"), "Smallest area"));
    const up = areas();
    expect(up).toHaveLength(TOTAL); // sorting never drops a home
    expect(up.slice(0, numbered)).toEqual(
      [...up.slice(0, numbered)].sort((a, b) => a! - b!),
    );
    expect(up.slice(numbered).every((a) => a === null)).toBe(true);

    await user.click(chip(set("Sort by"), "Largest area"));
    const down = areas();
    expect(down.slice(0, numbered)).toEqual(
      [...down.slice(0, numbered)].sort((a, b) => b! - a!),
    );
    expect(down.slice(numbered).every((a) => a === null)).toBe(true);
    expect(down[0]).toBe(Math.max(...listings.map((l) => l.area ?? 0)));
  });

  it("disables a chip that would empty the grid, and keeps it explained", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    await user.click(chip(places(), "Sevan"));
    // every bedroom chip says how many homes it would leave; a zero is not
    // offered as a dead end
    for (const b of within(set("Bedrooms")).getAllByRole("button")) {
      const n = Number(b.querySelector("i")?.textContent);
      if (n === 0) expect((b as HTMLButtonElement).disabled).toBe(true);
      else expect((b as HTMLButtonElement).disabled).toBe(false);
    }
  });

  it("reset brings back all seventeen in their curated order", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    await user.click(chip(places(), "Yerevan"));
    await user.click(chip(set("Bedrooms"), "1"));
    await user.click(chip(set("Sort by"), "Largest area"));
    expect(shownText()).not.toBe(`${TOTAL} of ${TOTAL} homes shown`);

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(shownText()).toBe(`${TOTAL} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(listings.map((l) => l.id));
    expect(resetBtn().disabled).toBe(true);
  });
});

// ---- the filters in the URL --------------------------------------------------

describe("/homes filters in the URL", () => {
  it("writes each tap to the URL with replace, no scroll, defaults left out", async () => {
    const user = userEvent.setup();
    render(<HomesView />);
    expect(nav.replace).not.toHaveBeenCalled(); // opening the page writes nothing

    await user.click(chip(places(), "Dilijan"));
    expect(nav.replace).toHaveBeenLastCalledWith("/homes?place=dilijan", {
      scroll: false,
    });
    await user.click(chip(set("Typology"), "Duplex"));
    await user.click(chip(set("Bedrooms"), "3+"));
    await user.click(chip(set("Sort by"), "Smallest area"));
    expect(nav.replace).toHaveBeenLastCalledWith(
      "/homes?place=dilijan&type=duplex&beds=3&sort=area-asc",
      { scroll: false },
    );
    expect(nav.replace).toHaveBeenCalledTimes(4);

    // and back to plain /homes, not "/homes?"
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(nav.replace).toHaveBeenLastCalledWith("/homes", { scroll: false });
  });

  it("restores the filters from a shared link without rewriting it", () => {
    nav.url = "place=sevan&beds=2&sort=area-desc";
    window.history.replaceState(null, "", `/homes?${nav.url}`);
    render(<HomesView />);

    const want = listings
      .filter((l) => l.place === "Sevan" && l.bedrooms === 2)
      .sort((a, b) => (b.area ?? -Infinity) - (a.area ?? -Infinity));
    expect(want.length).toBeGreaterThan(0);
    expect(shownText()).toBe(`${want.length} of ${TOTAL} homes shown`);
    expect(cardIds()).toEqual(want.map((l) => l.id));
    expect(chip(places(), "Sevan").getAttribute("aria-pressed")).toBe("true");
    expect(chip(set("Bedrooms"), "2").getAttribute("aria-pressed")).toBe("true");
    expect(chip(set("Sort by"), "Largest area").getAttribute("aria-pressed")).toBe("true");
    expect(nav.replace).not.toHaveBeenCalled();
  });

  it("follows the URL when it changes under the page (back / forward)", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<HomesView />);
    await user.click(chip(places(), "Yerevan"));
    expect(cardIds().every((id) => byId(id).place === "Yerevan")).toBe(true);

    // the history moves to another entry of this page
    nav.url = "place=dilijan";
    rerender(<HomesView />);
    const dil = listings.filter((l) => l.place === "Dilijan");
    expect(cardIds()).toEqual(dil.map((l) => l.id));
    expect(chip(places(), "Dilijan").getAttribute("aria-pressed")).toBe("true");

    // …and to the bare page: everything again
    nav.url = "";
    rerender(<HomesView />);
    expect(shownText()).toBe(`${TOTAL} of ${TOTAL} homes shown`);
    expect(nav.replace).toHaveBeenCalledTimes(1); // following is not writing
  });

  it("reads a value it does not know as its default instead of an empty grid", () => {
    nav.url = "place=gyumri&type=castle&beds=9&sort=price&utm_source=mail";
    window.history.replaceState(null, "", `/homes?${nav.url}`);
    render(<HomesView />);
    expect(shownText()).toBe(`${TOTAL} of ${TOTAL} homes shown`);
    expect(resetBtn().disabled).toBe(true);
  });
});
