"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { addToCart } from "@/lib/cart";
import {
  getSwitchVariant,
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
        <p className="section-lead">
          A threaded body fits through the tank wall with a hex nut. Inside, a
          pivoting lever follows the float—switching the motor off when the
          water rises to full and back on when the level drops—so no sensors or
          electricity ever touch the water.
        </p>
        <p className="selected-finish">
          Selected finish: <strong>{active.color}</strong>
        </p>
        <div className="product-actions">
          <button type="button" className="btn" onClick={handleBuyNow}>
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
        <div className="sws" role="group" aria-label="Switch colour">
          {SWITCH_VARIANTS.map((variant) => (
            <button
              key={variant.color}
              type="button"
              className="btn sw"
              aria-pressed={active.color === variant.color}
              onClick={() => setSelectedColor(variant.color)}
            >
              {variant.color}
            </button>
          ))}
        </div>
      </figure>
    </div>
  );
}
