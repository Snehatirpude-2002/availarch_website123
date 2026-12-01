"use client";

import { FormEvent, useState } from "react";
import Reveal from "./Reveal";

const fieldClass =
  "w-full border-b border-ink/30 bg-transparent py-3 text-ink outline-none transition-colors duration-300 placeholder:text-ink/50 focus:border-accent";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: connect this to your backend or an email service
    setSent(true);
  };

  return (
    <section id="contact" className="bg-cream px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:gap-20">

        {/* Left: heading */}
        <Reveal>
          
          <h2 className="font-heading text-5xl text-ink md:text-6xl">
            Let’s talk
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
            Tell us a little about your project. Whether you already have a
            clear idea or are just exploring possibilities, we’d love to hear
            from you.
          </p>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.15}>
          {sent ? (
            <div className="border border-ink/20 px-8 py-12 text-center">
              <h3 className="font-heading text-3xl text-ink">Thank you.</h3>
              <p className="mt-3 text-ink/70">
                We’ve received your inquiry and will get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <input type="text" name="name" placeholder="Name" required className={fieldClass} />
              <input type="email" name="email" placeholder="Email" required className={fieldClass} />
              <input type="tel" name="phone" placeholder="Phone" className={fieldClass} />
              <textarea
                name="message"
                placeholder="Tell us about your project"
                rows={3}
                className={`${fieldClass} resize-none`}
              />

              <button
                type="submit"
                className="group relative mt-4 w-fit overflow-hidden border border-ink px-7 py-3 text-sm text-ink transition-transform duration-300 active:scale-95"
              >
                <span className="absolute inset-0 -translate-x-full bg-ink transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Send inquiry →
                </span>
              </button>
            </form>
          )}
        </Reveal>

      </div>
    </section>
  );
}