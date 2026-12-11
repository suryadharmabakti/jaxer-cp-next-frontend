"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full border-0 border-b border-white/30 bg-transparent px-0 py-3 text-lg text-white placeholder:text-white/30 outline-none transition-colors focus:border-white";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/itsupport@jaxergrup.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          subject: String(data.get("subject") || ""),
          message: String(data.get("message") || ""),
          _captcha: "false",
          _template: "table",
          _subject: String(data.get("subject") || "New message from website"),
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-brand py-20 text-white md:py-28">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow eyebrow-light">05 / Contact</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.02em] lg:text-5xl xl:text-6xl">
              Got a project?
              <br />
              <span className="text-white/50">Let&apos;s talk.</span>
            </h2>
            <p className="mt-6 max-w-md text-white/70">
              Partnerships, product questions, or a technology project in mind. Send us a
              note and the right person will get back to you.
            </p>
            <div className="mt-12 space-y-5">
              <div>
                <p className="font-mono text-xs text-white/60">Email</p>
                <a href="mailto:itsupport@jaxergrup.com" className="link-line mt-1 inline-block text-xl font-semibold md:text-lg lg:text-2xl">
                  itsupport@jaxergrup.com
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-white/60">Phone</p>
                <a href="tel:+622121390317" className="link-line mt-1 inline-block text-xl font-semibold md:text-lg lg:text-2xl">
                  +62 21 2139 0317
                </a>
              </div>
            </div>
          </Reveal>

          <form onSubmit={handleSubmit} className="space-y-8 md:col-span-6 md:col-start-7 md:pt-10">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="block font-mono text-xs text-white/60">Name</span>
                <input name="name" required className={inputClass} autoComplete="name" />
              </label>
              <label className="block text-sm">
                <span className="block font-mono text-xs text-white/60">Email</span>
                <input type="email" name="email" required className={inputClass} autoComplete="email" />
              </label>
            </div>
            <label className="block text-sm">
              <span className="block font-mono text-xs text-white/60">Subject</span>
              <input name="subject" required className={inputClass} />
            </label>
            <label className="block text-sm">
              <span className="block font-mono text-xs text-white/60">Message</span>
              <textarea name="message" rows={3} required className={inputClass} />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-light disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "success" && <p className="text-sm text-emerald-300">Thanks, your message has been sent.</p>}
              {status === "error" && <p className="text-sm text-red-300">Something went wrong. Please try again or email us directly.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
