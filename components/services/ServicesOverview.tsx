"use client";

import Image from "next/image";
import Reveal from "../Reveal";

const services = [
  {
    number: "01.",
    title: "Residential Interior Design",
    subtitle: "Homes that reflect your lifestyle.",
    image: "/images/s1.jpg",
    id: "service-1",
  },
  {
    number: "02.",
    title: "Commercial Interior Design",
    subtitle: "Spaces designed for business.",
    image: "/images/s2.jpg",
    id: "service-2",
  },
  {
    number: "03.",
    title: "3D Visualisation",
    subtitle: "Visualise before you build.",
    image: "/images/s3.jpg",
    id: "service-3",
  },
  {
    number: "04.",
    title: "Custom Furniture",
    subtitle: "Made around your needs.",
    image: "/images/s4.jpg",
    id: "service-4",
  },
  {
    number: "05.",
    title: "Interior Execution",
    subtitle: "From concept to completion.",
    image: "/images/s5.jpg",
    id: "service-5",
  },
];

export default function ServicesOverview() {
  return (
    <section className="bg-[#F5F0E8] px-6 py-20 md:px-12 md:py-24">

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <Reveal>
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.25em] text-accent">
             What We Do
          </p>

          <h2 className="mb-10 font-heading text-3xl text-ink md:text-4xl">
            Five ways we shape a space
          </h2>
        </Reveal>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">

          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.08}>

              <a
                href={`#${service.id}`}
                className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden p-5 text-cream md:min-h-[350px] md:p-6"
              >

                {/* BACKGROUND IMAGE */}
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 transition-opacity duration-500 group-hover:from-black/90" />

                {/* CARD NUMBER */}
                <span className="relative z-10 font-heading text-lg">
                  {service.number}
                </span>

                {/* CARD CONTENT */}
                <div className="relative z-10">

                  <h3 className="font-heading text-xl leading-tight md:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[10px] leading-relaxed text-white/80 md:text-xs">
                    {service.subtitle}
                  </p>


                </div>

              </a>

            </Reveal>
          ))}

        </div>

      </div>

    </section>
  );
}