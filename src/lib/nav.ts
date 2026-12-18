import type { NavLink } from "@/types/nav";

/**
 * Removes links whose `href` is in `hiddenHrefs`, including dropdown children.
 * A dropdown left with no children is removed too.
 */
export function filterNavLinks(
  navLinks: NavLink[],
  hiddenHrefs: ReadonlySet<string>,
): NavLink[] {
  return navLinks.flatMap((link) => {
    if (link.href && hiddenHrefs.has(link.href)) return [];
    if (!link.children) return [link];

    const children = link.children.filter(
      (child) => !hiddenHrefs.has(child.href),
    );
    return children.length > 0 ? [{ ...link, children }] : [];
  });
}
