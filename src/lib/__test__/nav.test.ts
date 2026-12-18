import { describe, it, expect } from "vitest";
import { filterNavLinks } from "../nav";
import type { NavLink } from "@/types/nav";

const navLinks: NavLink[] = [
  { href: "/showtimes", label: "Showtimes" },
  { href: "/archive", label: "Archive" },
  {
    label: "About Us",
    children: [
      { href: "/mission", label: "Our Mission" },
      { href: "/get-involved", label: "Get Involved" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

describe("filterNavLinks", () => {
  it("returns every link when nothing is hidden", () => {
    expect(filterNavLinks(navLinks, new Set())).toEqual(navLinks);
  });

  it("removes a top-level link", () => {
    const result = filterNavLinks(navLinks, new Set(["/archive"]));
    expect(result.map((link) => link.label)).toEqual(["Showtimes", "About Us"]);
  });

  it("removes dropdown children", () => {
    const result = filterNavLinks(
      navLinks,
      new Set(["/get-involved", "/contact"]),
    );
    expect(result[2].children).toEqual([
      { href: "/mission", label: "Our Mission" },
    ]);
  });

  it("removes a dropdown left with no children", () => {
    const result = filterNavLinks(
      navLinks,
      new Set(["/mission", "/get-involved", "/contact"]),
    );
    expect(result.map((link) => link.label)).toEqual(["Showtimes", "Archive"]);
  });

  it("does not mutate the input", () => {
    const copy = structuredClone(navLinks);
    filterNavLinks(navLinks, new Set(["/contact"]));
    expect(navLinks).toEqual(copy);
  });
});
