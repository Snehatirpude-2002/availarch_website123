"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    tag: "Concept & Strategy",
    text: "We begin by understanding your lifestyle and vision. Through mood boards and initial sketches, we define the aesthetic direction of your space.",
  },
  {
    number: "02",
    title: "Development",
    tag: "Design & Visualization",
    text: "Our team drafts detailed layouts, selects materials, and creates photorealistic 3D renders so you can visualize every corner before construction begins.",
  },
  {
    number: "03",
    title: "Execution",
    tag: "Procurement & Build",
    text: "We handle the logistics, ordering furniture, coordinating contractors, and overseeing the site to ensure the design is executed flawlessly.",
  },
  {
    number: "04",
    title: "Completion",
    tag: "Styling & Handover",
    text: "The styling phase. We place every accessory and artwork, leaving you with a turnkey home ready for living.",
  },
];

export default function Process() {
  return (
    <section className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_2.2fr] lg:gap-20">

        {/* Left: stays pinned while the steps scroll */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
             <p className="mb-5 text-base font-bold uppercase tracking-[0.25em] text-accent">
              The Process
  </p>

            <h2 className="font-heading text-4xl text-ink md:text-6xl">
              The Process
            </h2>

            <p className="mt-6 max-w-xs text-xs uppercase leading-relaxed tracking-[0.2em] text-ink/50">
              A curated journey from initial concept to the final reveal. We
              handle the complexity so you can enjoy the creation.
            </p>
          </motion.div>
        </div>

        {/* Right: the steps */}
        <div>
          {steps.map((step) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group relative"
            >
              {/* Divider line that draws itself left to right */}
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="absolute left-0 top-0 h-px w-full origin-left bg-ink/15"
              />

              <div className="grid gap-4 py-10 md:grid-cols-[70px_1fr_1.3fr] md:gap-8 md:py-12">

                {/* Number */}
                <span className="font-mono text-sm text-ink/40 transition-colors duration-500 group-hover:text-accent">
                  ({step.number})
                </span>

                {/* Title + tag (slides slightly on hover) */}
                <div className="transition-transform duration-500 group-hover:translate-x-2">
                  <h3 className="font-heading text-3xl text-ink transition-colors duration-500 group-hover:text-accent">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ink/50">
                    {step.tag}
                  </p>
                </div>

                {/* Description */}
                <p className="leading-relaxed text-ink/70">{step.text}</p>

              </div>
            </motion.div>
          ))}

          {/* Closing line under the last step */}
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="block h-px w-full origin-left bg-ink/15"
          />
        </div>

      </div>
    </section>
  );
}