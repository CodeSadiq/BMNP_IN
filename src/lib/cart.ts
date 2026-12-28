"use client";

import { useSyncExternalStore } from "react";
import { SWITCH_VARIANTS, type SwitchColor } from "@/lib/products";

export interface CartItem {
  color: SwitchColor;
  quantity: number;
}

const STORAGE_KEY = "bmnp_cart_v1";
const EMPTY_CART: CartItem[] = [];
const VALID_COLORS = new Set<string>(SWITCH_VARIANTS.map((v) => v.color));

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_CART;

function parseCart(raw: string | null): CartItem[] {
  if (!raw) return EMPTY_CART;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_CART;

    const clean: CartItem[] = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry === "object" &&
        "color" in entry &&
        "quantity" in entry &&
        typeof entry.color === "string" &&
        VALID_COLORS.has(entry.color) &&
        typeof entry.quantity === "number" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0
      ) {
        clean.push({
          color: entry.color as SwitchColor,
          quantity: entry.quantity,
        });
      }
    }
    return clean;
  } catch {
    return EMPTY_CART;
  }
}

function getSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    cachedItems = parseCart(raw);
    return cachedItems;
  } catch {
    return cachedItems;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function commit(next: CartItem[]) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedItems = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota or private browsing errors
  }

  for (const listener of listeners) {
    listener();
  }
}

export function addToCart(color: SwitchColor, amount = 1) {
  const current = getSnapshot();
  const existing = current.find((item) => item.color === color);
  if (existing) {
    commit(
      current.map((item) =>
        item.color === color
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
    );
    return;
  }
  commit([...current, { color, quantity: amount }]);
}

export function updateCartQuantity(color: SwitchColor, quantity: number) {
  const current = getSnapshot();
  if (quantity <= 0) {
    commit(current.filter((item) => item.color !== color));
    return;
  }
  commit(
    current.map((item) =>
      item.color === color ? { ...item, quantity } : item
    )
  );
}

export function removeFromCart(color: SwitchColor) {
  const current = getSnapshot();
  commit(current.filter((item) => item.color !== color));
}

export function clearCart() {
  commit(EMPTY_CART);
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    totalCount,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  };
}
