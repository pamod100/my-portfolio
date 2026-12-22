"use client";

import { useState, type FormEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const endpoint = "https://formspree.io/f/mojydzbb";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return <form className="panel contact-form" action={endpoint} method="POST" onSubmit={submit}>
    <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
    <label>Email<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" /></label>
    <label>Message<textarea name="message" required rows={5} placeholder="Tell me about your project or opportunity" /></label>
    <button className="button primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"} <FiArrowUpRight /></button>
    {status === "sent" && <p role="status">Message sent. Thank you for reaching out.</p>}
    {status === "error" && <p role="alert">Your message could not be sent. Please try again or use the email link.</p>}
  </form>;
}
