"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { addToCart } from "@/lib/cart";
import {
  formatPriceInr,
  getSwitchVariant,
  PRODUCT_PRICE_INR,
  SWITCH_VARIANTS,
  type SwitchColor,
} from "@/lib/products";

export function ProductShowcase() {
  const router = useRouter();
  const [selectedColor, setSelectedColor] = useState<SwitchColor>("Green");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = getSwitchVariant(selectedColor);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleBuyNow = () => {
    addToCart(active.color);
    router.push("/cart");
  };

  const handleAddToCart = () => {
    addToCart(active.color);
    setAddedFeedback(true);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setAddedFeedback(false);
    }, 1800);
  };

  return (
    <div className="two product-top">
      <div>
        <span className="section-eyebrow">Product</span>
        <h2>The switch mechanism</h2>
        <p className="product-price">
          <strong>{formatPriceInr(PRODUCT_PRICE_INR)}</strong>{" "}
          <span>per unit</span>
        </p>
        <p className="section-lead">
          A threaded body mounts through the tank wall with a hex nut. Inside,
          a pivoting lever moves with the float to switch the motor off when
          the tank fills and back on when the water drops, keeping all wiring
          outside the tank.
        </p>

        <div className="finish-picker">
          <span className="finish-label">
            Finish: <strong>{active.color}</strong>
          </span>
          <div className="swatch-group" role="group" aria-label="Switch colour">
            {SWITCH_VARIANTS.map((variant) => (
              <button
                key={variant.color}
                type="button"
                className="swatch-btn"
                aria-pressed={active.color === variant.color}
                onClick={() => setSelectedColor(variant.color)}
              >
                <span
                  className="swatch-dot"
                  style={{ backgroundColor: variant.swatch }}
                  aria-hidden="true"
                />
                <span>{variant.color}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn product-buy-btn"
            onClick={handleBuyNow}
          >
            Buy now
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddToCart}
          >
            {addedFeedback ? "Added to cart" : "Add to cart"}
          </button>
        </div>
      </div>

      <figure className="shot">
        <div className="shot-preview">
          <Image
            src={active.src}
            alt={`${active.color} 3D render of the BMNP mechanical switch`}
            width={active.width}
            height={active.height}
          />
        </div>
        <figcaption className="shot-caption">
          <span>{active.color} finish</span>
          <span>{formatPriceInr(PRODUCT_PRICE_INR)} · Wall-mount unit</span>
        </figcaption>
      </figure>
    </div>
  );
}
