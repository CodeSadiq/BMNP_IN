"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CartNavLink } from "@/components/CartNavLink";

const NAV_LINKS = [
  { href: "/#problem", label: "Problem" },
  { href: "/#how", label: "How it works" },
  { href: "/#product", label: "Product" },
  { href: "/#about", label: "About" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#team", label: "Team" },
  { href: "/#internship", label: "Internship" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <>
      <header className="site-header">
        <nav className="w nav" aria-label="Main">
          <Link className="logo" href="/" onClick={() => setMenuOpen(false)}>
            <Image
              src="/images/logo.webp"
              alt="BMNP, Bihar Multinational Product"
              width={420}
              height={208}
              priority
            />
          </Link>

          <div className="nav-desktop">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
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
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-drawer-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="nav-mobile-arrow" aria-hidden="true">
                    ›
                  </span>
                </Link>
              ))}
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
