"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart, type CartItem } from "@/lib/cart";
import {
  formatPriceInr,
  getSwitchVariant,
  PRODUCT_NAME,
  PRODUCT_PRICE_INR,
} from "@/lib/products";

interface SubmittedOrder {
  name: string;
  contact: string;
  city: string;
  items: CartItem[];
  totalCount: number;
  totalAmount: number;
}

export function CartView() {
  const { items, totalCount, updateCartQuantity, removeFromCart, clearCart } =
    useCart();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;

    setSubmitted({
      name: name.trim(),
      contact: contact.trim(),
      city: city.trim(),
      items: items.map((item) => ({ ...item })),
      totalCount,
      totalAmount: totalCount * PRODUCT_PRICE_INR,
    });
    clearCart();
  };

  return (
    <div className="w">
      <div className="cart-head">
        <div>
          <span className="section-eyebrow">Cart</span>
          <h1>Your switch order list</h1>
        </div>
        <Link href="/#product" className="btn btn-secondary">
          Back to product
        </Link>
      </div>

      {submitted ? (
        <div className="cart-card cart-confirmed">
          <h2>Request saved</h2>
          <p className="cart-lead">
            Thank you, {submitted.name}. Your pre-launch request for{" "}
            {submitted.totalCount}{" "}
            {submitted.totalCount === 1 ? "unit" : "units"} (
            {formatPriceInr(submitted.totalAmount)}) has been noted for{" "}
            {submitted.contact}
            {submitted.city ? ` (${submitted.city})` : ""}.
          </p>
          <ul className="cart-summary-list">
            {submitted.items.map((item) => (
              <li key={item.color}>
                <span>
                  {PRODUCT_NAME} — {item.color} × {item.quantity}
                </span>
                <strong>
                  {formatPriceInr(item.quantity * PRODUCT_PRICE_INR)}
                </strong>
              </li>
            ))}
            <li className="cart-summary-total">
              <span>Total</span>
              <strong>{formatPriceInr(submitted.totalAmount)}</strong>
            </li>
          </ul>
          <p className="cart-note">
            Final pricing and dispatch timing will be shared directly before
            confirmation.
          </p>
          <div className="cart-confirmed-actions">
            <Link href="/" className="btn">
              Return home
            </Link>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSubmitted(null)}
            >
              Start another list
            </button>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="cart-card cart-empty">
          <h2>Your cart is empty</h2>
          <p className="cart-lead">
            Select a finish of the BMNP mechanical cut-off switch on the product
            page and click Buy now or Add to cart.
          </p>
          <Link href="/#product" className="btn">
            Explore our product
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => {
              const variant = getSwitchVariant(item.color);
              return (
                <article key={item.color} className="cart-card cart-item">
                  <div className="cart-thumb">
                    <Image
                      src={variant.src}
                      alt={`${variant.color} BMNP mechanical switch`}
                      width={variant.width}
                      height={variant.height}
                    />
                  </div>
                  <div className="cart-item-info">
                    <h2>{PRODUCT_NAME}</h2>
                    <p className="cart-variant">Finish: {variant.color}</p>
                    <p className="cart-item-meta">
                      {formatPriceInr(PRODUCT_PRICE_INR)} per unit · Line total:{" "}
                      <strong>
                        {formatPriceInr(item.quantity * PRODUCT_PRICE_INR)}
                      </strong>
                    </p>
                  </div>
                  <div className="cart-item-controls">
                    <div
                      className="cart-qty"
                      role="group"
                      aria-label={`Quantity for ${variant.color}`}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease ${variant.color} quantity`}
                        onClick={() =>
                          updateCartQuantity(item.color, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${variant.color} quantity`}
                        onClick={() =>
                          updateCartQuantity(item.color, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(item.color)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="cart-items-footer">
              <button
                type="button"
                className="cart-clear"
                onClick={clearCart}
              >
                Clear cart
              </button>
            </div>
          </div>

          <aside className="cart-card cart-summary">
            <h2>Order summary</h2>
            <ul className="cart-summary-list">
              {items.map((item) => (
                <li key={item.color}>
                  <span>
                    {item.color} finish × {item.quantity}
                  </span>
                  <strong>
                    {formatPriceInr(item.quantity * PRODUCT_PRICE_INR)}
                  </strong>
                </li>
              ))}
              <li className="cart-summary-total">
                <span>
                  Total ({totalCount} {totalCount === 1 ? "unit" : "units"})
                </span>
                <strong>{formatPriceInr(totalCount * PRODUCT_PRICE_INR)}</strong>
              </li>
            </ul>
            <p className="cart-note">
              BMNP is currently in pre-launch testing ({formatPriceInr(PRODUCT_PRICE_INR)}/unit).
              Submit your contact details to reserve units and receive launch
              availability updates.
            </p>

            <form className="cart-form" onSubmit={handleSubmit}>
              <label>
                <span>Full name</span>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                <span>Phone or email</span>
                <input
                  type="text"
                  required
                  placeholder="Phone number or email"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </label>
              <label>
                <span>City / Pincode (optional)</span>
                <input
                  type="text"
                  placeholder="e.g. Patna 800001"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </label>
              <button type="submit" className="btn cart-submit">
                Submit pre-launch request
              </button>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}
