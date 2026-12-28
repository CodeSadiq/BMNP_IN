import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contact — BMNP",
  description:
    "Contact Bihar Multinational Product (BMNP) for product testing, dealership, partnerships, or student internships.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="contact-page">
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
