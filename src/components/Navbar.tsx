"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CartNavLink } from "@/components/CartNavLink";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#problem", label: "Problem" },
  { href: "/#how", label: "How it works" },
  { href: "/#product", label: "Product" },
  { href: "/#about", label: "About" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#team", label: "Team" },
  { href: "/#internship", label: "Internship" },
  { href: "/contact", label: "Contact" },
] as const;

const SECTION_IDS = [
  "problem",
  "how",
  "product",
  "about",
  "recognition",
  "team",
  "internship",
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollHref, setScrollHref] = useState("/");

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const triggerY = 160;
      let nextHref = "/";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          nextHref = `/#${id}`;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        const lastId = SECTION_IDS[SECTION_IDS.length - 1];
        if (document.getElementById(lastId)) {
          nextHref = `/#${lastId}`;
        }
      }

      setScrollHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  const activeHref = pathname === "/" ? scrollHref : pathname;

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (pathname === "/" && (href === "/" || href.startsWith("/#"))) {
      setScrollHref(href);
    }
  };

  return (
    <>
      <header className="site-header">
        <nav className="w nav" aria-label="Main">
          <Link
            className="logo"
            href="/"
            onClick={() => handleLinkClick("/")}
          >
            <Image
              src="/images/logo.webp"
              alt="BMNP, Bihar Multinational Product"
              width={420}
              height={208}
              priority
            />
          </Link>

          <div className="nav-desktop">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={
                    isActive
                      ? link.href.startsWith("/#")
                        ? "location"
                        : "page"
                      : undefined
                  }
                  onClick={() => handleLinkClick(link.href)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-right">
            <CartNavLink />
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <>
          <div
            className="nav-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            id="mobile-nav-drawer"
            className="nav-drawer"
            aria-label="Mobile navigation"
          >
            <div className="nav-drawer-head">
              <span className="nav-drawer-title">Menu</span>
              <button
                type="button"
                className="nav-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="nav-drawer-links" aria-label="Mobile links">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`nav-drawer-link${isActive ? " is-active" : ""}`}
                    aria-current={
                      isActive
                        ? link.href.startsWith("/#")
                          ? "location"
                          : "page"
                        : undefined
                    }
                    onClick={() => handleLinkClick(link.href)}
                  >
                    <span>{link.label}</span>
                    <span className="nav-mobile-arrow" aria-hidden="true">
                      ›
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="nav-drawer-footer">
              <Link
                href="/cart"
                className="btn"
                onClick={() => setMenuOpen(false)}
              >
                View cart
              </Link>
              <span className="nav-drawer-note">
                Bihar Multinational Product
              </span>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
