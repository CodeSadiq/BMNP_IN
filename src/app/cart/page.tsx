import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Cart — BMNP",
  description:
    "Review your selected BMNP mechanical water tank auto cut-off switches and submit a pre-launch unit request.",
};

export default function CartPage() {
  return (
    <>
      <Navbar />
      <main className="cart-page">
        <CartView />
      </main>
      <Footer />
    </>
  );
}
