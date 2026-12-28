import Image from "next/image";
import Link from "next/link";
import { CartNavLink } from "@/components/CartNavLink";

const NAV_LINKS = [
  { href: "/#problem", label: "Problem" },
  { href: "/#how", label: "How it works" },
  { href: "/#product", label: "Product" },
  { href: "/#about", label: "About" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#team", label: "Team" },
  { href: "/#internship", label: "Internship" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="w nav" aria-label="Main">
        <Link className="logo" href="/">
          <Image
            src="/images/logo.webp"
            alt="BMNP, Bihar Multinational Product"
            width={420}
            height={208}
            priority
          />
        </Link>
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <CartNavLink />
      </nav>
    </header>
  );
}
