import type { NavLink } from "@/types/nav";

const HOME_LABEL = "Home";

/** Strips a trailing slash so `/mission/` and `/mission` match; `/` is left as-is. */
function normalizePathname(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

/**
 * Derives the current page's breadcrumb label from its pathname by matching it
 * against the site nav (including dropdown children). Returns "Home" for `/`,
 * or `undefined` when the path isn't in the nav.
 */
export function getBreadcrumbLabel(
  pathname: string,
  navLinks: NavLink[],
): string | undefined {
  const path = normalizePathname(pathname);
  if (path === "/") return HOME_LABEL;

  const links = navLinks.flatMap((link) => [link, ...(link.children ?? [])]);
  return links.find((link) => link.href === path)?.label;
}
