import { describe, it, expect } from "vitest";
import { getBreadcrumbLabel } from "../breadcrumb";
import type { NavLink } from "@/types/nav";

const navLinks: NavLink[] = [
  { href: "/showtimes", label: "Showtimes" },
  {
    label: "About Us",
    children: [
      { href: "/mission", label: "Our Mission" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

describe("getBreadcrumbLabel", () => {
  it("returns Home for the root path", () => {
    expect(getBreadcrumbLabel("/", navLinks)).toBe("Home");
  });

  it("matches a top-level nav link", () => {
    expect(getBreadcrumbLabel("/showtimes", navLinks)).toBe("Showtimes");
  });

  it("matches a nested dropdown link", () => {
    expect(getBreadcrumbLabel("/contact", navLinks)).toBe("Contact Us");
  });

  it("ignores a trailing slash", () => {
    expect(getBreadcrumbLabel("/mission/", navLinks)).toBe("Our Mission");
  });

  it("returns undefined for a path not in the nav", () => {
    expect(getBreadcrumbLabel("/unknown", navLinks)).toBeUndefined();
  });

  it("does not match a dropdown trigger without an href", () => {
    expect(getBreadcrumbLabel("/about-us", navLinks)).toBeUndefined();
  });
});
