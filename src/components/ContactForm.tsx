"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

interface SubmittedEnquiry {
  name: string;
  contact: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted({
      name: name.trim(),
      contact: contact.trim(),
    });
    setName("");
    setContact("");
    setMessage("");
  };

  return (
    <div className="w contact-wrap">
      <div className="contact-head">
        <div className="contact-topbar">
          <span className="section-eyebrow">Contact</span>
          <Link href="/" className="btn btn-secondary contact-back-btn">
            Back to home
          </Link>
        </div>
        <h1>Talk to us</h1>
        <p className="section-lead">
          Questions about testing, partnering, or internships? Send us a quick
          note.
        </p>
      </div>

      <div className="cart-card">
        {submitted ? (
          <div className="contact-confirmed">
            <h2>Message noted</h2>
            <p className="cart-lead">
              Thank you, {submitted.name}. We have noted your enquiry for{" "}
              {submitted.contact}.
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
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form className="cart-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              Email or phone
              <input
                type="text"
                name="contact"
                required
                placeholder="Email or phone number"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                required
                placeholder="How can we help?"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            <button type="submit" className="btn cart-submit">
              Send message
            </button>
            <p className="contact-muted">
              Bihar Multinational Product (BMNP) · Bihar, India
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
