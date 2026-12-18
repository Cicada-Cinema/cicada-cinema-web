import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer, type FooterLink } from "./Footer";
import { Banner } from "./Banner";
import { PageBreadcrumb } from "./PageBreadcrumb";
import { getBreadcrumbLabel } from "@/lib/breadcrumb";
import type { NavLink } from "@/types/nav";

/** Props for the root layout wrapper that composes Header, Banner, breadcrumb, main content, and Footer. */
interface LayoutShellProps {
  /** Page content rendered inside the main element, below the banner and breadcrumb. */
  children?: ReactNode;
  /** Navigation links rendered in the Header; also used to derive the breadcrumb label. */
  navLinks: NavLink[];
  /** Text links rendered in the Footer. Omit to use the Footer's defaults. */
  footerLinks?: FooterLink[];
  /** Current page path (e.g. `Astro.url.pathname`), used to derive the breadcrumb label. */
  pathname: string;
  /** Overrides the derived breadcrumb label, e.g. for pages not in the nav. */
  breadcrumbLabel?: string;
}

export function LayoutShell({
  children,
  navLinks,
  footerLinks,
  pathname,
  breadcrumbLabel,
}: LayoutShellProps) {
  const label = breadcrumbLabel ?? getBreadcrumbLabel(pathname, navLinks);

  return (
    <div className="flex flex-col min-h-screen">
      <Header navLinks={navLinks} />
      <main className="flex-1">
        <Banner />
        {label && (
          <div className="page-container pt-6">
            <PageBreadcrumb items={[{ label }]} />
          </div>
        )}
        {children}
      </main>
      <Footer links={footerLinks} />
    </div>
  );
}
