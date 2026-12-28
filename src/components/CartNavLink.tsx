"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartNavLink() {
  const { totalCount } = useCart();

  return (
    <Link
      href="/cart"
      className="nav-cart"
      aria-label={
        totalCount > 0 ? `Cart, ${totalCount} items` : "View shopping cart"
      }
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h9.8a1.5 1.5 0 0 0 1.5-1.2L22 7H6" />
      </svg>
      <span>Cart</span>
      {totalCount > 0 && (
        <span className="nav-cart-badge">{totalCount}</span>
      )}
    </Link>
  );
}
