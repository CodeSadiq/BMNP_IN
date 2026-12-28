import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { href: "/#problem", label: "Why it matters" },
  { href: "/#how", label: "How it works" },
  { href: "/#product", label: "Product" },
  { href: "/cart", label: "Pre-launch cart" },
] as const;

const COMPANY_LINKS = [
  { href: "/#about", label: "About BMNP" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#team", label: "Founders & team" },
  { href: "/#internship", label: "Internships & careers" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="w">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                src="/images/logo.webp"
                alt="BMNP, Bihar Multinational Product"
                width={420}
                height={208}
              />
            </Link>
            <p className="footer-tagline">
              Practical, non-electric water conservation hardware built to stop
              overhead tank overflow before a single drop is wasted.
            </p>
            <span className="footer-location">Bihar, India</span>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul className="footer-links">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul className="footer-links">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Bihar Multinational Product (BMNP) · Bihar, India</span>
          <span>
            Concept diagrams illustrate the working principle and are not the
            final product design.
          </span>
        </div>
      </div>
    </footer>
  );
}
